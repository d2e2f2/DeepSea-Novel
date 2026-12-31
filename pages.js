'use strict';
// Each column is a page. Store locations in the original, unfragmented paragraph
// coordinates so the same bookmarks work in scroll mode and after reflow.
class PageFlow {
  constructor(paper, chapter, blocks){
    this.paper=paper;
    this.chapter=chapter;
    this.blocks=blocks;
    this.index=0;
    this.last=0;
    this.stride=0;
    this.first=[];
    this.parts=[];
  }
  measure(){
    const base=this.chapter.getBoundingClientRect();
    this.stride=base.width+parseFloat(getComputedStyle(this.chapter).columnGap);
    this.first=[];
    this.parts=[];
    this.last=0;
    Array.from(this.blocks.children).forEach((el,n)=>{
      if(el.hidden)return;
      const parts=[];
      let height=0;
      for(const r of el.getClientRects()){
        if(r.height<.5 || !r.width)continue;
        const page=Math.max(0,Math.round((r.left-base.left)/this.stride));
        parts.push({page,y:height});
        height+=r.height;
        this.last=Math.max(this.last,page);
      }
      for(const part of parts){
        part.d=part.y/height;
        if(!this.first[part.page])this.first[part.page]={n,d:part.d};
      }
      if(parts.length)this.parts[n]=parts;
    });
  }
  pageAt(a){
    if(a.p>=.9999)return this.last;
    if(a.n<0)return 0;
    let n=a.n;
    while(n<this.blocks.children.length && !this.parts[n])n++;
    if(!this.parts[n])return this.last;
    const list=this.parts[n];
    let page=list[0].page;
    for(const part of list){
      if(n!==a.n || part.d>a.d+1e-7)break;
      page=part.page;
    }
    return page;
  }
  get progress(){
    return this.last?this.index/this.last:0;
  }
  anchor(c){
    const a=this.first[this.index];
    if(!this.index || !a)return {c,n:-1,d:0,p:0};
    return {c,n:a.n,d:a.d,p:this.progress};
  }
  show(index,animate=false){
    const old=this.index;
    this.index=Math.max(0,Math.min(this.last,index));
    this.paper.scrollTop=0;
    this.paper.scrollLeft=this.index*this.stride;
    if(this.transition)this.transition.cancel();
    if(animate && old!==this.index && this.paper.animate &&
        !matchMedia('(prefers-reduced-motion:reduce)').matches){
      const x=this.index>old?16:-16;
      this.transition=this.paper.animate([{transform:'translateX('+x+'px)',opacity:.7},
        {transform:'translateX(0)',opacity:1}],{duration:150,easing:'ease-out'});
    }
  }
}

// Native horizontal scroll areas own their gesture, including at either end.
// No preventDefault on touchmove: leave scrolling, selection and pinch zoom intact.
function pageGestures(reader,mode,turn,toggle){
  let start=null,ignoreClickUntil=0;
  const selected=()=>window.getSelection() && !window.getSelection().isCollapsed;
  function begin(e,x,y){
    start=null;
    if(mode()!=='swipe' || e.target.closest('.bar,button:not(.artframe),input,a') || selected())return;
    const inner=e.target.closest('.hscroll,.katex');
    if(inner && (inner.scrollWidth>inner.clientWidth+1 || inner.closest('.hscroll')))return;
    start={x,y};
  }
  function finish(x,y){
    if(!start)return;
    const dx=x-start.x,dy=y-start.y;
    start=null;
    if(mode()!=='swipe' || selected() ||
        Math.abs(dx)<Math.max(36,Math.min(72,reader.clientWidth*.11)) ||
        Math.abs(dx)<Math.abs(dy)*1.5)return;
    ignoreClickUntil=performance.now()+400;
    turn(dx<0?1:-1);
  }
  reader.addEventListener('touchstart',e=>{
    if(e.touches.length!==1){start=null;return}
    ignoreClickUntil=0;
    const t=e.touches[0];
    begin(e,t.clientX,t.clientY);
  },{passive:true});
  reader.addEventListener('touchend',e=>{
    const t=e.changedTouches[0];
    if(t && e.touches.length===0)finish(t.clientX,t.clientY);
  },{passive:true});
  reader.addEventListener('touchcancel',()=>{start=null},{passive:true});
  reader.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse' && !e.button){
      ignoreClickUntil=0;begin(e,e.clientX,e.clientY);
    }
  });
  reader.addEventListener('pointerup',e=>{
    if(e.pointerType==='mouse')finish(e.clientX,e.clientY);
  });
  reader.addEventListener('click',e=>{
    if(e.detail && performance.now()<ignoreClickUntil){e.preventDefault();e.stopPropagation();return}
    if(e.target.closest('.bar,button,input,a') || selected())return;
    if(e.target.closest('.hscroll') && mode()==='scroll')return;
    if(mode()==='tap' && e.detail){
      const box=reader.getBoundingClientRect();
      const x=(e.clientX-box.left)/box.width;
      if(x<.34 || x>.66){turn(x<.34?-1:1);return}
    }
    toggle();
  },true);
}
