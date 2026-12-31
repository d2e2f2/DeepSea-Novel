'use strict';
// The device hint changes help text only. Reading and saving test features directly.
const DeepSeaWeb=(()=>{
  function hint(){
    const btn=document.getElementById('offline');
    if(btn.dataset.state==='unavailable')return btn.textContent.trim();
    const ua=navigator.userAgent||'';
    const huawei=/HarmonyOS|OpenHarmony|HUAWEIBrowser|ArkWeb/i.test(ua);
    const apple=/iPhone|iPad|iPod/i.test(ua) ||
      (/Macintosh/i.test(ua) && navigator.maxTouchPoints>1);
    const how=huawei?'用华为浏览器打开，在菜单中选择添加至桌面。':
      apple?'用 Safari 打开，点分享，选择添加到主屏幕。':
      '可在浏览器菜单里安装此网站、添加到主屏幕或收藏。';
    return how+'从常用入口打开，点「保存全书到本机」。显示「可离线阅读」后，断网重开一次，确认保存成功。';
  }

  // Older mobile web views can parse <dialog> without supporting showModal().
  // Confine the fallback to those engines, including the gallery over the index.
  const panel=document.getElementById('panel');
  if(typeof panel.showModal!=='function' || typeof panel.close!=='function'){
    document.documentElement.classList.add('basic-dialog');
    const stack=[];
    const shade=document.createElement('div');
    shade.id='modal-shade';
    shade.hidden=true;
    document.body.appendChild(shade);
    const current=()=>stack[stack.length-1];
    const controls=dialog=>Array.from(dialog.querySelectorAll(
      'button:enabled,input:enabled,summary,[tabindex="0"]')).filter(el=>el.getClientRects().length);
    function restore(){
      shade.hidden=!stack.length;
      const top=current();
      for(const el of [document.querySelector('main'),panel,document.getElementById('light')]){
        if(top && top.dialog!==el)el.setAttribute('aria-hidden','true');
        else el.removeAttribute('aria-hidden');
      }
    }
    for(const dialog of document.querySelectorAll('dialog')){
      dialog.setAttribute('role','dialog');
      dialog.setAttribute('aria-modal','true');
      if(!('open' in dialog)){
        Object.defineProperty(dialog,'open',{get(){return this.hasAttribute('open')}});
      }
      dialog.showModal=()=>{
        if(dialog.open)return;
        stack.push({dialog,from:document.activeElement});
        dialog.setAttribute('open','');
        const first=dialog.querySelector('[autofocus]')||controls(dialog)[0];
        if(first)first.focus();
        restore();
      };
      dialog.close=()=>{
        const top=current();
        if(!top || top.dialog!==dialog)return;
        stack.pop();
        dialog.removeAttribute('open');
        restore();
        if(top.from && top.from.isConnected)top.from.focus();
        dialog.dispatchEvent(new Event('close'));
      };
    }
    shade.onclick=()=>{if(current() && current().dialog===panel)panel.close()};
    document.addEventListener('keydown',event=>{
      const top=current();
      if(!top)return;
      if(event.key==='Escape'){
        event.preventDefault();top.dialog.close();
      }else if(event.key==='Tab'){
        const items=controls(top.dialog);
        const index=items.indexOf(document.activeElement);
        if(items.length && (index<0 || (event.shiftKey?index===0:index===items.length-1))){
          event.preventDefault();
          items[event.shiftKey?items.length-1:0].focus();
        }
      }
    });
  }
  return {hint};
})();

'use strict';
(() => {
  if (!Element.prototype.replaceChildren) {
    Element.prototype.replaceChildren=function(...children){
      this.textContent=''; this.append(...children);
    };
  }
  const book=window.DEEPSEA, chapters=book.chapters;
  const fonts=document.fonts && document.fonts.ready ? document.fonts :
    {ready:Promise.resolve(),status:'loaded'};
  const $=s=>document.getElementById(s);
  const root=document.documentElement, home=$('home'), reader=$('reader'), paper=$('paper'), blocks=$('blocks');
  const panel=$('panel'), inside=$('inside'), light=$('light'), query=$('query');
  const icon=id=>'<svg aria-hidden="true"><use href="#i-'+id+'"/></svg>';
  const make=(tag,cls,text)=>{
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    if(text!=null) el.textContent=text;
    return el;
  };
  const button=(name,cls,callback)=>{
    const el=make('button',cls,name);
    el.type='button'; el.addEventListener('click',callback);return el;
  };
  const key='deepsea.edition1', finishKey='deepsea.finished', noteKey='deepsea.reference';
  const prefs={theme:'paper',font:'ink',size:20,line:1.86,art:true,turn:'scroll'};
  const pager=new PageFlow(paper,$('chapter'),blocks);
  const paged=()=>data.prefs.turn!=='scroll';
  const lastChapter=chapters.length-1;
  let storageOk=true, data={layout:3,prefs:{...prefs},last:null,marks:[]};
  let unlocked=false,notes=null,returnTo=null,reference=null,loading=false;
  const readingNotes=()=>current>lastChapter;
  const entry=c=>c<=lastChapter ? chapters[c] : unlocked && notes && notes[c-chapters.length];
  const good=a=>a && Number.isInteger(a.c) && !!entry(a.c) && Number.isInteger(a.n) && a.n>=-1 &&
    a.n<entry(a.c).items.length && Number.isFinite(a.d) && a.d>=0 && a.d<=1 &&
    Number.isFinite(a.p) && a.p>=0 && a.p<=1;
  const goodBook=a=>good(a) && a.c<=lastChapter;
  // Old reader positions counted pictures as blocks. The original six
  // chapters already had their plate. Only the 31 new insertions shift text.
  const originalPlates=new Set(['1-01','2-01','3-05','4-01','5-04','6-05']);
  function bookPosition(a,layout){
    if(!goodBook(a))return null;
    if(layout!==undefined || originalPlates.has(chapters[a.c].id))return a;
    const items=chapters[a.c].items,plate=items.findIndex(item=>item[1]==='art');
    if(plate<0 || a.n<plate)return a;
    if(a.n+1>=items.length)return null;
    return {...a,n:a.n+1};
  }
  try {
    const s=JSON.parse(localStorage.getItem(key));
    if(s){
      data.last=bookPosition(s.last,s.layout);
      if(data.last){
        // Version 0.1 had no turn preference and no dedicated completion flag.
        if(s.prefs && !s.prefs.turn && s.last.c===lastChapter && s.last.p>=.9999)unlocked=true;
      }
      if(Array.isArray(s.marks))data.marks=s.marks.map(a=>bookPosition(a,s.layout)).filter(Boolean);
      for(const [p,options] of Object.entries({theme:['paper','night','mist'],font:['ink','sans'],
          size:[16,17,18,19,20,21,22,23,24,25,26,27,28],line:[1.55,1.86,2.16],art:[true,false],
          turn:['scroll','tap','swipe']})){
        if(s.prefs && options.includes(s.prefs[p]))data.prefs[p]=s.prefs[p];
      }
    }
  } catch(_){storageOk=false}
  // Only a completed reading is migrated. Opening the chapter, a search hit or
  // the presence of a bookmark is not enough to unlock the appendix.
  try{if(localStorage.getItem(finishKey)==='1')unlocked=true}catch(_){}
  try{if(window.ReadingRecord && window.ReadingRecord.finished())unlocked=true}catch(_){}
  let current=-1,where=data.last,activePanel='',toastTimer,searchTimer,lastY=0,frame=0,changing=false,restoreSerial=0;
  let scrubbing=false,scrollTimer,highlightTimer,resizeFrame=0,reflowNeeded=false;
  function tint(){
    if(window.PaperTint)window.PaperTint.set(current<0 || light.open?'cover':data.prefs.theme);
  }
  const clamp=(value,min,max)=>Math.min(Math.max(value,min),max);
  const atTop=c=>({c,n:-1,d:0,p:0});
  const atEnd=c=>({c,n:entry(c).items.length-1,d:1,p:1});
  const range=()=>Math.max(1,paper.scrollHeight-paper.clientHeight);
  function progress(){
    if(paged())return pager.progress;
    const total=range();
    // Fractional CSS pixels on Android can leave the bottom just short of 1.
    if(paper.scrollTop>0 && total-paper.scrollTop<=1)return 1;
    return clamp(paper.scrollTop/total,0,1);
  }
  function enableNotes(){
    unlocked=true;
    let saved=false;
    try{localStorage.setItem(finishKey,'1');saved=true}catch(_){}
    try{if(window.ReadingRecord && window.ReadingRecord.finish())saved=true}catch(_){}
    if(!saved)toast('此设备暂时无法保存阅读进度');
    const tabs=$('switcher');
    if(!tabs.querySelector('[data-pane=notes]')){
      const b=button('设定集','',()=>pane('notes'));
      b.dataset.pane='notes';tabs.append(b);
      tabs.setAttribute('aria-label','章节、书签与设定集');
    }
  }
  function atLastTable(){
    if(current!==lastChapter || reader.hidden)return false;
    if(paged()?pager.index!==pager.last:range()-paper.scrollTop>1)return false;
    const table=blocks.lastElementChild && blocks.lastElementChild.querySelector('table.last');
    if(!table)return false;
    const box=table.parentElement.getBoundingClientRect(), view=paper.getBoundingClientRect();
    return box.height>0 && box.bottom<=view.bottom+2 && box.bottom>view.top &&
      box.left<view.right && box.right>view.left;
  }
  function libraryLink(){
    const end=atLastTable();
    if(end && !unlocked && !changing && !scrubbing && !panel.open && !light.open &&
        !document.hidden && fonts.status==='loaded'){
      enableNotes();
      quiet(false);
    }
    const useNotes=unlocked && (readingNotes() || end);
    const b=$('library'),dest=useNotes?'notes':'contents';
    if(b.dataset.open!==dest){
      b.dataset.open=dest;
      b.innerHTML=useNotes?icon('book')+'设定集':icon('list')+'目录';
    }
  }
  function toast(message){
    $('toast').textContent=message;$('toast').classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),1700);
  }
  function persist(){
    try{localStorage.setItem(key,JSON.stringify(data));storageOk=true}
    catch(_){if(storageOk)toast('此设备暂时无法保存阅读进度');storageOk=false}
  }
  function style(){
    let p=data.prefs;
    root.dataset.theme=p.theme;
    reader.classList.toggle('paged',paged());
    root.style.setProperty('--body-font',p.font==='ink'?'var(--font)':'system-ui,sans-serif');
    root.style.setProperty('--size',p.size+'px');
    root.style.setProperty('--leading',p.line);
    tint();
    for(let f of blocks.querySelectorAll('figure'))f.hidden=!p.art;
  }
  function quiet(v){
    reader.classList.toggle('quiet',v);
    if(v && document.activeElement && document.activeElement.closest('.bar'))paper.focus({preventScroll:true});
  }
  function anchor(){
    if(current<0)return data.last;
    if(paged())return pager.anchor(current);
    if(paper.scrollTop<3) return atTop(current);
    const y=paper.scrollTop+66, items=blocks.children, p=progress();
    let n=-1, top=0, height=1;
    for(let i=0;i<items.length;i++){
      const el=items[i];
      if(el.hidden)continue;
      if(el.offsetTop>y+.75)break;
      n=i;top=el.offsetTop;height=el.offsetHeight;
    }
    return {c:current,n,d:n<0 ? paper.scrollTop/Math.max(1,blocks.offsetTop):clamp((y-top)/Math.max(1,height),0,1),p};
  }
  function samePlace(m,a){
    return m.c===a.c && (paged()?pager.pageAt(m)===pager.index:
      m.n===a.n && Math.abs(m.d-a.d)<.36);
  }
  function calculate(){
    if(current<0)return;
    const p=progress(),isNote=readingNotes();
    $('progress').value=String(Math.round(p*1000));
    $('progress').style.setProperty('--value',p*100+'%');
    $('pct').value=(p>.999?100:Math.floor(p*100))+'%';
    $('progress').setAttribute('aria-valuetext',(isNote?'本节 ':'本章 ')+$('pct').value);
    $('slim').style.transform='scaleX('+p+')';
    const a=anchor();
    if(!isNote){
      const match=data.marks.some(m=>samePlace(m,a));
      $('mark').setAttribute('aria-pressed',String(match));
      $('mark').setAttribute('aria-label',match?'取消此处书签':'添加书签');
    }
    if(!changing)where=a;
    libraryLink();
  }
  function referencePlace(a){
    const section=entry(a.c),items=section.items;
    let h=a.n;
    while(h>=0 && items[h][1]!=='subhead')h--;
    return {...a,section:section.id,heading:h>=0?items[h][2]:null,offset:a.n-h};
  }
  function restoreReference(a){
    if(!a || !Number.isInteger(a.c) || a.c<=lastChapter)return null;
    if(a.section){
      const index=notes.findIndex(item=>item.id===a.section);
      if(index<0)return null;
      a.c=chapters.length+index;
      if(a.heading && Number.isInteger(a.offset) && a.offset>=0){
        const h=notes[index].items.findIndex(item=>item[1]==='subhead' && item[2]===a.heading);
        if(h>=0)a.n=h+a.offset;
      }
    }else if(entry(a.c) && entry(a.c).legacy){
      // 0.2.0 stored only a numeric paragraph index.
      const [before,after]=entry(a.c).legacy;
      if(a.n>=before)a.n+=after-before;
    }
    return good(a)?a:null;
  }
  function storeLocation(a){
    if(readingNotes()){
      reference=a;
      try{localStorage.setItem(noteKey,JSON.stringify(referencePlace(a)))}catch(_){}
    }else{
      data.last=a;persist();
    }
  }
  function remember(){
    if(current<0 || changing || reflowNeeded)return;
    clearTimeout(scrollTimer);
    where=anchor();
    storeLocation(where);
  }
  function locate(a){
    if(current<0 || !a || current!==a.c)return;
    if(paged()){
      pager.measure();
      pager.show(pager.pageAt(a));
    }else{
      const el=blocks.children[a.n];
      let y;
      if(a.p>=.9999)y=range();
      else if(a.n===-1)y=a.d*blocks.offsetTop;
      else if(!el || el.hidden){
        const next=blocks.children[a.n+1];y=next?next.offsetTop-66:a.p*range();
      }else y=el.offsetTop+el.offsetHeight*a.d-66;
      paper.scrollLeft=0;
      paper.scrollTop=clamp(y,0,range());lastY=paper.scrollTop;
    }
    calculate();
  }
  function restore(a){
    if(!a || current<0 || a.c!==current)return;
    changing=true;where=a;reflowNeeded=false;
    const serial=++restoreSerial;
    locate(a);
    requestAnimationFrame(()=>{
      if(serial!==restoreSerial || current!==a.c)return;
      // Pin the requested paragraph, not the temporary scroll position measured
      // while the local book and math fonts are still reflowing preceding lines.
      locate(a);
      fonts.ready.then(()=>{
        if(serial!==restoreSerial || current!==a.c || scrubbing)return;
        locate(a);
        changing=false;calculate();remember();
      });
    });
  }
  function manualPosition(){
    if(!changing)return;
    restoreSerial++;changing=false;
    calculate();
  }
  for(const type of ['wheel','touchstart','pointerdown']){
    paper.addEventListener(type,manualPosition,{passive:true});
  }
  function turnPage(delta){
    if(current<0 || !paged() || panel.open || light.open || scrubbing)return;
    const next=pager.index+delta;
    if(next>=0 && next<=pager.last){
      restoreSerial++;changing=false;
      pager.show(next,data.prefs.turn==='swipe');
      calculate();remember();
      if(atLastTable())quiet(false);
      return;
    }
    const target=current+delta;
    if(!!entry(target) && (target>lastChapter)===readingNotes()){
      const silent=reader.classList.contains('quiet');
      read(delta>0?atTop(target):atEnd(target));
      if(silent)quiet(true);
    }else quiet(false);
  }
  function homeView(){
    if(!reader.hidden)remember();
    current=-1;returnTo=null;restoreSerial++;changing=false;reflowNeeded=false;
    reader.hidden=true;home.hidden=false;tint();
    document.title='深海';
    $('start').firstElementChild.textContent=data.last?'继续阅读':'开始阅读';
    $('where').hidden=!data.last;
    if(data.last){
      const c=chapters[data.last.c];
      $('where').textContent=c.vn+' · '+c.title+'　'+Math.floor(100*(data.last.p||0))+'%';
    }
    if(!storageOk)toast('请检查设备的本地存储空间');
  }
  function drawChapter(c){
    const content=document.createDocumentFragment();
    c.items.forEach(([line,type,html,text],n)=>{
      const tag=({p:'p',quote:'blockquote',art:'figure',break:'hr',subhead:'h2',term:'p',body:'p'})[type]||'div';
      const el=make(tag,type);el.dataset.index=n;
      if(type==='art'){
        const b=button('', 'artframe',()=>showArt(c.id,html,text));
        b.setAttribute('aria-label','查看插图，'+html+'。'+text);
        const img=make('img');img.src='art/'+c.id+'.png';img.alt=text;
        [img.width,img.height]=book.images[c.id];
        img.decoding='async';
        b.append(img);b.insertAdjacentHTML('beforeend',icon('zoom'));
        el.append(b,make('figcaption','',html));el.hidden=!data.prefs.art;
      }else if(type!=='break'){
        // Only trusted local typesetting markup, compiled from the pinned edition.
        el.innerHTML=html;
        if(type==='equation'){
          el.classList.add('hscroll');el.tabIndex=0;el.setAttribute('role','region');el.setAttribute('aria-label','公式');
        }
        if(type==='table' && c.id==='6-06'){
          el.classList.add('final-ledger');el.querySelector('table').classList.add('last');
        }
      }
      content.append(el);
    });
    blocks.replaceChildren(content);
  }
  function read(a,spot=false){
    if(!good(a))return;
    const note=a.c>lastChapter;
    if(note && !readingNotes())returnTo=current<0?null:(where||anchor());
    if(!note)returnTo=null;
    if(panel.open)panel.close();
    if(light.open)light.close();
    clearTimeout(scrollTimer);
    cancelAnimationFrame(frame);frame=0;
    reflowNeeded=false;
    if(current!==a.c){
      current=a.c;
      const c=entry(current);
      reader.classList.toggle('reference',note);
      $('running').textContent=note?c.group:c.vn+' · '+c.volume;
      $('running').dataset.open=note?'notes':'contents';
      $('tohome').setAttribute('aria-label',note?(returnTo?'返回正文':'返回封面'):'返回封面');
      $('mark').hidden=$('search-book').hidden=note;
      $('chapter-number').textContent=c.cn;
      $('chapter-title').textContent=c.title;
      paper.setAttribute('aria-label',note?c.title:'章节正文');
      $('progress').previousElementSibling.textContent=note?'本节进度':'本章进度';
      document.title=c.title+' · 深海';
      $('prev').hidden=!current;
      $('next').hidden=current===lastChapter;
      $('turns').hidden=note || current===lastChapter;
      drawChapter(c);
    }
    home.hidden=true;reader.hidden=false;tint();
    where=a;storeLocation(a);
    quiet(false);
    $('chapter-title').focus({preventScroll:true});
    restore(a);
    const old=blocks.querySelector('.jump');if(old)old.classList.remove('jump');
    clearTimeout(highlightTimer);
    if(spot && a.n>=0){
      const el=blocks.children[a.n];el.classList.add('jump');
      highlightTimer=setTimeout(()=>el.classList.remove('jump'),2400);
    }
  }
  function leaveReader(){
    if(readingNotes() && returnTo){
      remember();
      read(returnTo);
    }else homeView();
  }
  function snip(a){
    const c=chapters[a.c], n=Math.max(a.n,0);
    const text=c.items[n][3] || (c.items[n+1] || [])[3] || c.title;
    return text.length>48?text.slice(0,48)+'…':text;
  }
  function bookmark(){
    const a=anchor();if(!a || readingNotes())return;
    const i=data.marks.findIndex(m=>samePlace(m,a));
    if(i===-1){
      data.marks.unshift(a);toast('已添加书签');
    }else{data.marks.splice(i,1);toast('已取消书签')}
    remember();calculate();
  }
  function contents(){
    const selected=current>=0&&!readingNotes()?current:(data.last?data.last.c:-1);
    const vol=chapters[Math.max(0,selected)].vn;
    let group,list;
    chapters.forEach((c,i)=>{
      if(c.id.endsWith('-01')){
        group=make('details');
        const title=make('summary');
        title.append(make('span','',c.vn),make('b','',c.volume));
        title.insertAdjacentHTML('beforeend',icon('down'));
        group.open=vol===c.vn;
        list=make('ol');group.append(title,list);inside.append(group);
      }
      const row=make('li');
      const b=button('','chapter-link',()=>read(atTop(i)));
      b.append(make('span','',c.id.slice(-2)),document.createTextNode(c.title));
      if(i===selected){b.setAttribute('aria-current','location');b.insertAdjacentHTML('beforeend',icon('book'))}
      row.append(b);list.append(row);
    });
    requestAnimationFrame(()=>{
      const active=inside.querySelector('[aria-current]');
      if(active && active.offsetTop+active.clientHeight>inside.offsetTop+inside.clientHeight){
        inside.scrollTop=active.getBoundingClientRect().top-inside.getBoundingClientRect().top-inside.clientHeight*.4;
      }
    });
  }
  function label(c){
    return c.vn+' · '+c.title;
  }
  function note(a){
    const li=make('li','note');
    const b=button('','',()=>read(a,true));
    b.append(make('span','mini',label(chapters[a.c])));
    li.append(b);return [li,b];
  }
  function marks(){
    if(!data.marks.length){
      const empty=make('p','no-result');empty.innerHTML=icon('bookmark')+'还没有书签<br>阅读时点右上角的书签图标即可添加';
      inside.append(empty);return;
    }
    const ol=make('ol');
    for(const a of data.marks){
      const [row,b]=note(a);
      b.append(make('span','snip',snip(a)));
      const del=button('','icon',()=>{
        data.marks=data.marks.filter(m=>m!==a);persist();
        row.remove();if(!data.marks.length){inside.replaceChildren();marks()}
        calculate();
      });
      del.setAttribute('aria-label','移除书签，'+snip(a));del.innerHTML=icon('close');
      row.append(del);ol.append(row);
    }
    inside.append(ol);
  }
  function search(){
    if(activePanel!=='search')return;
    const q=query.value.trim().toLowerCase();
    inside.replaceChildren();inside.scrollTop=0;$('hits').textContent='';
    if(!q)return;
    const matches=[];
    chapters.forEach((c,i)=>{
      if((c.volume+c.title).toLowerCase().includes(q))matches.push([i,-1,c.title,0]);
      for(let n=0;n<c.items.length;n++){
        const item=c.items[n];if(!item[3] || item[1]==='art')continue;
        const pos=item[3].toLowerCase().indexOf(q);
        if(pos>=0)matches.push([i,n,item[3],pos]);
      }
    });
    $('hits').textContent=matches.length?'找到 '+matches.length+' 处匹配':'没有找到匹配的章节或段落';
    const ol=make('ol'), more=button('显示更多','',batch);more.id='more';
    inside.append(ol,more);let shown=0;
    function batch(){
      const limit=Math.min(shown+32,matches.length);
      for(;shown<limit;shown++){
        const [c,n,text,index]=matches[shown];
        const [row,b]=note({c,n,d:0,p:0});
        const excerpt=make('span','snip');
        if(n>=0){
          const a=Math.max(0,index-18),z=index+q.length;
          excerpt.append(document.createTextNode((a>0?'…':'')+text.slice(a,index)),make('mark','',text.slice(index,z)),document.createTextNode(text.slice(z,z+38)+(z+38<text.length?'…':'')));
        }else excerpt.textContent=chapters[c].cn;
        b.append(excerpt);ol.append(row);
      }
      more.hidden=shown>=matches.length;
    }
    batch();
  }
  function notesIndex(){
    if(!unlocked)return;
    if(!notes){
      if(loading)return;
      loading=true;
      const script=document.createElement('script');
      script.src='./lore.js';
      script.onload=()=>{
        loading=false;notes=window.DEEPSEA_NOTES;
        try{
          reference=restoreReference(JSON.parse(localStorage.getItem(noteKey)));
        }catch(_){}
        if(activePanel==='notes' && panel.open)notesIndex();
      };
      script.onerror=()=>{loading=false;panel.close();toast('本机资料暂时无法打开')};
      document.head.append(script);
      return;
    }
    const selected=readingNotes()?current:reference && reference.c;
    for(const group of new Set(notes.map(n=>n.group))){
      const d=make('details'),title=make('summary'),list=make('ol');
      title.append(make('b','',group),make('span','',notes.filter(c=>c.group===group).length+' 节'));
      title.insertAdjacentHTML('beforeend',icon('down'));
      notes.forEach((c,i)=>{
        if(c.group!==group)return;
        const index=chapters.length+i;
        const row=make('li'),b=button('','chapter-link',()=>{
          const resume=reference && reference.c===index && reference.p<.999;
          read(resume?reference:atTop(index));
        });
        b.append(make('span','',c.id.slice(-2)),document.createTextNode(c.title));
        if(index===selected){
          b.setAttribute('aria-current','location');b.insertAdjacentHTML('beforeend',icon('book'));
        }
        row.append(b);list.append(row);
      });
      d.append(title,list);
      d.open=selected!=null?!!list.querySelector('[aria-current]'):group===notes[0].group;
      inside.append(d);
    }
    const atlas=window.DEEPSEA_ATLAS;
    if(atlas && atlas.items.length){
      const d=make('details','atlas'),title=make('summary'),list=make('ol');
      title.append(make('b','',atlas.title),make('span','',atlas.items.length+' 幅'));
      title.insertAdjacentHTML('beforeend',icon('down'));
      for(const item of atlas.items){
        const row=make('li'),b=button('','atlas-link',()=>showArt(item.id,item.title,item.alt));
        b.setAttribute('aria-haspopup','dialog');
        b.append(make('span','',item.id.slice(-2)),document.createTextNode(item.title));
        b.insertAdjacentHTML('beforeend',icon('zoom'));
        row.append(b);list.append(row);
      }
      d.append(title,list);d.open=true;inside.append(d);
    }
    requestAnimationFrame(()=>{
      if(activePanel!=='notes')return;
      const node=inside.querySelector('[aria-current]');
      if(node)node.scrollIntoView({block:'nearest'});
    });
  }
  function settings(){
    function apply(name,val){
      const a=where||anchor();
      data.prefs[name]=val;style();if(a)restore(a);persist();
    }
    function field(name){
      const fs=make('fieldset');
      fs.append(make('legend','',name));inside.append(fs);return fs;
    }
    function choose(name,key,opts){
      const box=make('div','choices');
      function update(){
        for(const btn of box.children)btn.setAttribute('aria-pressed',String(btn.dataset.value===String(data.prefs[key])));
      }
      opts.forEach(([val,text])=>{
        const b=button(text,'',()=>{apply(key,val);update()});
        b.dataset.value=val;box.append(b);
      });
      update();const fs=field(name);fs.append(box);return fs;
    }
    const flip=choose('翻页方式','turn',[['scroll','纵向滚动'],['tap','点击翻页'],['swipe','左右滑动']]);
    const hint=make('p','hint');flip.append(hint);
    function describe(){
      hint.textContent=({scroll:'上下滑动阅读，轻点正文收放工具栏。',tap:'点左侧上一页，右侧下一页，点中间收放工具栏。',swipe:'左滑下一页，右滑上一页，点中间收放工具栏。'})[data.prefs.turn];
    }
    describe();flip.addEventListener('click',describe);
    choose('纸色','theme',[['paper','暖纸'],['mist','青雾'],['night','夜读']]);
    const step=make('div','stepper'),out=make('output');
    function shift(delta){apply('size',clamp(data.prefs.size+delta,16,28));sync()}
    const less=button('A−','',()=>shift(-1)),more=button('A+','',()=>shift(1));
    less.setAttribute('aria-label','减小字号');more.setAttribute('aria-label','增大字号');
    function sync(){out.textContent=data.prefs.size;less.disabled=data.prefs.size===16;more.disabled=data.prefs.size===28}
    step.append(less,out,more);sync();field('字号').append(step);
    choose('行距','line',[[1.55,'紧凑'],[1.86,'标准'],[2.16,'宽松']]);
    choose('正文字体','font',[['ink','宋体'],['sans','系统字体']]);
    const label=make('label','toggle','显示随文插图'),input=make('input');
    input.type='checkbox';input.checked=data.prefs.art;
    input.addEventListener('change',()=>apply('art',input.checked));
    label.append(input);inside.append(label);
  }
  function about(){
    const count=chapters.reduce((total,c)=>total+c.count,0);
    inside.append(make('h2','','深海'),make('p','mini',book.author+' 著　·　六卷 37 章　·　'+count.toLocaleString('en-US')+' 字'));
    for(const t of ['柳河的洪峰早到了七分十秒，十七名石工没能爬出基槽。守闸人却一口咬定，他是看着秒针走到寅正二刻才拔的闸销。','刑部堂上，林准手里捏着一片薄如铜钱的黄铜垫片。照沿用百年的引力定律，摆钟搬上高原该走得慢些。可这口钟为什么反倒走得更快了？','一百六十五年后，北境的麦田在夏至结了冰。测光官顾行舟带着一本四栏账册，去量这场寒冬的边界。'])inside.append(make('p','',t));
    inside.append(make('p','mini',book.edition+' · '+book.version+'　封面与插图由生成式 AI 绘制。'));
    inside.append(make('p','install-tip',DeepSeaWeb.hint()));
    for(const [text,value] of [['作品许可与创作分工',book.license.replace(/^#{1,5} /gm,'').replace(/\*\*/g,'').replace(/^> /gm,'')],['字体与公式排版许可',book.notices]]){
      const d=make('details'),summary=make('summary','',text);
      summary.insertAdjacentHTML('beforeend',icon('down'));d.append(summary,make('div','legal',value));inside.append(d);
    }
  }
  function pane(name){
    if(name==='notes' && !unlocked)return;
    remember();clearTimeout(searchTimer);activePanel=name;
    const hasTabs=['contents','marks','notes'].includes(name);
    $('switcher').hidden=!hasTabs;
    for(const b of $('switcher').children)b.setAttribute('aria-pressed',String(b.dataset.pane===name));
    $('panel-search').hidden=!hasTabs;
    $('findbox').hidden=name!=='search';
    $('panel-title').textContent=({contents:'深海',marks:'深海',notes:'深海',settings:'阅读设置',about:'关于本书',search:'搜索全书'})[name];
    panel.className=name;inside.replaceChildren();
    if(name==='search'){query.value='';$('hits').textContent=''}
    ({contents,marks,notes:notesIndex,settings,about,search})[name]();
    if(!panel.open)panel.showModal();
    inside.scrollTop=0;
    if(name==='search')query.focus();
  }
  function showArt(id,caption,desc){
    if(!book.images[id] && (!unlocked || !notes || !window.DEEPSEA_ATLAS.items.some(i=>i.id===id)))return;
    remember();$('plate').src='art/'+id+'.png';$('plate').alt=desc;$('pic-caption').textContent=caption;
    light.classList.remove('zoom');light.showModal();tint();
  }
  light.addEventListener('close',()=>{
    if(!light.open)$('plate').removeAttribute('src');
    tint();
  });
  $('canvas').addEventListener('click',e=>{
    if(e.target!==$('plate')){light.close();return}
    const r=$('plate').getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    const zoom=light.classList.toggle('zoom');
    const a=$('canvas');
    if(zoom){a.scrollTop=a.scrollHeight*y-a.clientHeight/2;a.scrollLeft=a.scrollWidth*x-a.clientWidth/2}
    else {a.scrollTop=0;a.scrollLeft=0}
  });
  $('closeArt').onclick=()=>light.close();
  $('panel-close').onclick=()=>panel.close();
  $('panel-search').onclick=()=>pane('search');
  panel.addEventListener('close',()=>{activePanel='';quiet(false);reflow();if(current>=0)libraryLink()});
  if(!('closedBy' in panel)){
    let outside=false;
    const check=e=>e.target===panel&&e.clientY<panel.getBoundingClientRect().top;
    panel.addEventListener('pointerdown',e=>{outside=check(e)});
    panel.addEventListener('pointerup',e=>{if(outside && check(e))panel.close()});
  }
  document.querySelectorAll('[data-open],[data-pane]').forEach(b=>b.onclick=()=>pane(b.dataset.open||b.dataset.pane));
  $('start').onclick=()=>read(data.last||atTop(0));
  $('mark').onclick=bookmark;$('tohome').onclick=leaveReader;
  $('prev').onclick=()=>read(atTop(current-1));$('next').onclick=()=>read(atTop(current+1));
  query.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(search,135)});
  query.addEventListener('keydown',e=>{if(e.key==='Enter'){clearTimeout(searchTimer);search();query.blur()}});
  const slider=$('progress');
  slider.addEventListener('pointerdown',()=>{scrubbing=true;manualPosition()});
  const release=()=>{
    if(scrubbing){lastY=paper.scrollTop;scrubbing=false;calculate();remember()}
  };
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])slider.addEventListener(ev,release);
  slider.addEventListener('input',()=>{
    restoreSerial++;changing=false;
    const p=slider.value/1000;
    if(paged())pager.show(Math.round(pager.last*p));
    else{paper.scrollTop=range()*p;lastY=paper.scrollTop}
    calculate();
  });
  slider.addEventListener('change',()=>{calculate();remember()});
  paper.addEventListener('scroll',()=>{
    if(frame || current<0 || paged() || reflowNeeded)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      if(current<0 || paged() || reflowNeeded)return;
      const y=paper.scrollTop;
      if(!scrubbing&&!changing&&!panel.open&&!light.open){
        if(y<65 || y>range()-24)quiet(false);
        else if(y-lastY>12)quiet(true);
        else if(y-lastY< -12)quiet(false);
      }
      if(Math.abs(y-lastY)>12 || y<=0)lastY=y;
      calculate();clearTimeout(scrollTimer);scrollTimer=setTimeout(remember,160);
    });
  },{passive:true});
  pageGestures(reader,()=>data.prefs.turn,turnPage,
    ()=>quiet(!reader.classList.contains('quiet')));
  document.addEventListener('keydown',e=>{
    if(current<0||panel.open||light.open||e.target.matches('input,button'))return;
    if(e.key==='Tab')quiet(false);
    if(e.target.closest('.hscroll'))return;
    const d=['ArrowRight','PageDown'].includes(e.key)?1:['ArrowLeft','PageUp'].includes(e.key)?-1:0;
    if(!d)return;
    if(paged()){
      e.preventDefault();turnPage(d);
    }else if(e.key.startsWith('Arrow') && !!entry(current+d) && (current+d>lastChapter)===readingNotes()){
      read(atTop(current+d));
    }
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)remember();
    else if(current>=0)libraryLink();
  });
  window.addEventListener('pagehide',remember);
  function reflow(){
    if(current<0 || !where || panel.open || light.open || !reflowNeeded)return;
    cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(()=>{
      if(reflowNeeded && current>=0 && !panel.open && !light.open)restore(where);
    });
  }
  window.addEventListener('resize',()=>{
    if(current>=0){reflowNeeded=true;reflow()}
  });
  light.addEventListener('close',reflow);
  if(fonts.addEventListener)fonts.addEventListener('loadingdone',()=>{
    if(current===lastChapter && !changing)libraryLink();
  });
  window.DeepSeaBack=()=>{
    if(light.open){light.close();return true}
    if(panel.open){panel.close();return true}
    if(current>=0){leaveReader();return true}
    return false;
  };
  window.DeepSeaSave=remember;
  window.DeepSeaTint=tint;
  if(unlocked)enableNotes();
  style();homeView();
})();
