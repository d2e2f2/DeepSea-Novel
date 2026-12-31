'use strict';
(()=>{
  const btn=document.getElementById('offline'),label=btn.querySelector('span');
  const glyph=btn.querySelector('svg'),line=glyph.querySelector('path');
  const note=document.getElementById('offline-error');
  let channel,timer,watch,serial=0;
  let sw;
  try{sw=navigator.serviceWorker}catch(_){/* Site permissions can block access. */}
  function paint(state,bytes=0,total=1){
    const percent=Math.min(99,Math.floor(100*bytes/total));
    const labels={
      idle:'保存全书到本机 · 约 130 MB',
      saving:'正在保存 '+percent+'%',
      ready:'可离线阅读',paused:'继续保存',quota:'继续保存',
      unavailable:'当前浏览器无法离线保存，可联网阅读。'
    };
    btn.dataset.state=state;
    btn.disabled=['ready','saving','unavailable'].includes(state);
    btn.setAttribute('aria-busy',String(state==='saving'));
    glyph.hidden=state==='saving'||state==='unavailable';
    glyph.style.display=glyph.hidden?'none':'';
    line.setAttribute('d',state==='ready'?'M4 12l5 5L20 6':'M12 3v13m-5-5 5 5 5-5M5 20h14');
    label.textContent=labels[state];
    const tip=document.querySelector('.install-tip');
    if(tip)tip.textContent=DeepSeaWeb.hint();
    note.hidden=state!=='quota';
    if(!note.hidden)note.textContent='本机空间不足，请腾出空间后再试。';
  }
  function end(){
    if(channel)channel.port1.close();
    clearTimeout(timer);clearTimeout(watch);
  }
  async function communicate(action){
    const id=++serial;
    end();
    const saving=action==='book-save';
    if(saving){
      paint('saving');
      try{
        if(navigator.storage && navigator.storage.persist)navigator.storage.persist().catch(()=>{});
      }catch(_){/* Persistent storage is optional. */}
    }
    const fail=()=>{
      if(id!==serial)return;
      end();paint(saving?'paused':'unavailable');
    };
    try{
      timer=setTimeout(fail,16000);
      let reg=sw.getRegistration && await sw.getRegistration('./');
      if(!reg || reg.scope!==new URL('./',location.href).href || !reg.active ||
         reg.active.scriptURL!==new URL('./sw.js',location.href).href){
        reg=await sw.register('./sw.js',{scope:'./',updateViaCache:'none'});
        if(!reg.active)reg=await sw.ready;
      }
      if(id!==serial)return;
      if(!reg.active || reg.scope!==new URL('./',location.href).href ||
         reg.active.scriptURL!==new URL('./sw.js',location.href).href){fail();return}
      channel=new MessageChannel();
      channel.port1.onmessage=({data})=>{
        if(id!==serial)return;
        clearTimeout(timer);clearTimeout(watch);
        paint(data.state,data.bytes,data.total);
        if(data.state==='saving')watch=setTimeout(()=>communicate('book-status'),55000);
        else end();
      };
      reg.active.postMessage(action,[channel.port2]);
    }catch(_){fail()}
  }
  if(!window.isSecureContext || !sw || !window.MessageChannel || !window.crypto ||
     !window.crypto.subtle || !window.crypto.subtle.digest ||
     (!('caches' in window) && !('indexedDB' in window))){
    paint('unavailable');return;
  }
  btn.onclick=()=>communicate('book-save');
  communicate('book-status');
  sw.addEventListener('controllerchange',()=>{
    if(btn.dataset.state!=='saving')communicate('book-status');
  });
  window.addEventListener('pageshow',event=>{if(event.persisted)communicate('book-status')});
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden)communicate('book-status');
  });
})();
