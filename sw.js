'use strict';
// Each resource is addressed by its verified content. Keep this cache local
// to the installed book's directory even on a shared static host.
const manifest=[["index.html",6629,"308d49ab92c8664ff0a172538fca4d15f6c89a9c7602391090f4d8f3bba5f0db"],["art/cover.png",2500626,"b440b5f456bf61d53513582108b12b840a2bfecb173917450d9b2be9a71c3334"],["app.js",34635,"4fbd492718eb6cbdc287c51cbc9db4c6bb11e84d7ec8982ffa51b6c331437cb4"],["book.js",2477245,"06b0154fa9ba0494e5a7779d92f4594e1150d9775754987d6dcfcda2bf5b84d9"],["fonts/serif.woff2",1256012,"3b0b9447eb068e16203ae06b2fbd57d42e963e79ad2a59843bb6575bccf0dcb7"],["fonts/tide.woff2",1904,"24c4a9570e7d730f9c884f58323c299690e36b8c3510a6d312815465d7a40b08"],["icon-180.png",5150,"be32eda57d1d382c3e3df9bd439e38de9aaf795a4f0989c3b435aaae7944369c"],["icon-192.png",5399,"97c4322f8dae4f4f746cd97b99fdf28c7fc420cf3a70f07a5d7237c86e62817c"],["icon-512.png",14821,"05b3e7e6fa778912d8807248d333f6d2a4ccceef4a9d6116f7cee195e47f6674"],["katex/fonts/KaTeX_AMS-Regular.woff2",28076,"0cdd387c9590a1a9f9794560022dbb59654a7d86f187aa0c81495ad42d3a7308"],["katex/fonts/KaTeX_Caligraphic-Bold.woff2",6912,"de7701e42cf1f4cf0b766c03fb27977207eee2f4fd5d76fa82188406da43ea4c"],["katex/fonts/KaTeX_Caligraphic-Regular.woff2",6908,"5d53e70ad607c2352162dec9e0923fb54ecdafaccbf604cd8dcf7d00facb989b"],["katex/fonts/KaTeX_Fraktur-Bold.woff2",11348,"74444efd593c005e3f4573b44524704c0af0a937fe911cca9e94068d0d140d3f"],["katex/fonts/KaTeX_Fraktur-Regular.woff2",11316,"51814d270d06ff0255dba0799994fa4d8c84d11f09951d47595f4abb1f3602dc"],["katex/fonts/KaTeX_Main-Bold.woff2",25324,"0f60d1b897938ec918c8ce073092411baf9438f6739465693ff18b0f9d20b021"],["katex/fonts/KaTeX_Main-BoldItalic.woff2",16780,"99cd42a3c072d918f2f44984a807cf7aa16e13545fd0875fc07c6c65f99e715b"],["katex/fonts/KaTeX_Main-Italic.woff2",16988,"97479ca6cce906abc961ecac96faa5f9ca2e61b8e7670d475826bcdee9a7c267"],["katex/fonts/KaTeX_Main-Regular.woff2",26272,"c2342cd8b869e01752a9321dc17213fc40d4d04c79688c1d43f2cf316abd7866"],["katex/fonts/KaTeX_Math-BoldItalic.woff2",16400,"dc47344dbb6cb5b655c8460d561f4df5f501b90c804ad3c6cec65fe322351ab1"],["katex/fonts/KaTeX_Math-Italic.woff2",16440,"7af58c5ec8f132a2ddde9027c6d7814decce4d3b822a11192a42a20e2e973264"],["katex/fonts/KaTeX_SansSerif-Bold.woff2",12216,"e99ae51144bf1232efcc1bfe5add36262c6866b0faab24fa75740e1b98577a62"],["katex/fonts/KaTeX_SansSerif-Italic.woff2",12028,"00b26ac825e2095056396e0553b8ac26d3f8ad158c3826e28b4c45b385c4714a"],["katex/fonts/KaTeX_SansSerif-Regular.woff2",10344,"68e8c73ef42afd3ccec58bf0fba302cce448938e7fc020a5e31f8a952eee1342"],["katex/fonts/KaTeX_Script-Regular.woff2",9644,"036d4e95149b69ff9bcc0cd55771efeb25ffa3947293e69acd78d5ac328c684b"],["katex/fonts/KaTeX_Size1-Regular.woff2",5468,"6b47c40166b6dbe21a5dfca7718413f2147fd2399be1ba605d8ad39cedf25dfe"],["katex/fonts/KaTeX_Size2-Regular.woff2",5208,"d04c54219f9eaec6d4d4fd42dfb28785975a4794d6b2fc71e566b9cd6db842dd"],["katex/fonts/KaTeX_Size3-Regular.woff2",3624,"73d591271b1604960cb10bb90fee021670af7297017e0e98480b332d11f51995"],["katex/fonts/KaTeX_Size4-Regular.woff2",4928,"a4af7d414440a1c1790825cfb700cf9cf43b0f2c4b04f0ebc523011ad9853ec0"],["katex/fonts/KaTeX_Typewriter-Regular.woff2",13568,"71d517d67827787cfabdf186914cc3358eda539e37931941f2b2fd4a21f68c0b"],["katex/math.css",22659,"326efc183b9ef9f2d1925176f7e22f24cebefe16900677a6e59a4096bb5b992f"],["manifest.webmanifest",382,"c4a2990ff755aebd473b4dd9dcb2685654b618a0f42a35e2db3a0d842df48116"],["offline.js",3508,"e69ae855a8440d07c3bf8ca67f89f7c5b0fd42dc5450865f941772abaeaaf355"],["pages.js",4511,"0812215ae0a2250ef0d62c97957965064cedebec82643bf35f090e43bbdf801a"],["phone.css",5433,"bc99a4e84122a29d065baeb849596ce042b335cc39a2dae716c15ad727dcef00"],["style.css",19342,"5550b92f1d1bbe5ecc66830cbf24272810bf228e377126cb95f446534ecfdd78"],["lore.js",417757,"b26d165f479f847e9da44ea83d249359cdb66fa407fff2932a6415ec436799d9"],["art/1-01.png",2551502,"255975e7963ab69e2152bedac94af06145da04383b8568db488b78d5f1893d79"],["art/1-02.png",3325787,"519b2f6efe49321f75395f747e2f43caf8eac65052236d31844e7e4af9cd0006"],["art/1-03.png",3073657,"c979e9367b2c072a0e4f89d3329bfd79dd648b78d204db58171ea8ca5cc661b1"],["art/1-04.png",3397547,"4c0db5f671fb0be5694116888f9a3bf2e97b585fb6b43179fda8ba1f2314d1df"],["art/1-05.png",2911185,"86e942f636022a199d7783a90c082d33bf8f6ef0a9792a27961fad24ef40cf94"],["art/1-06.png",3385951,"20c60e0c1a80898a42d66bb5225b8cafffe261807504bfd6224619de98c0dd0d"],["art/1-07.png",2781839,"a9776fb08ae37486aa0f1c71df75dab432db6c21890a493f7a0154f38cca0278"],["art/1-08.png",2823340,"357d9e78e899e2b8edb14c10f2c413e90a5963a11dda11708415c70e618c6f64"],["art/2-01.png",3384850,"42d6f1b239becc4954d51d37f12b7b70b36974e3a48a1a792c8a9663e0a6aba2"],["art/2-02.png",2972836,"a27af9e8365ad6dee2cbc8146d6347aaa9aa5240df58a23f15c51d174ef93e90"],["art/2-03.png",3122113,"1cec01320fc2d6fdf76ff051cef64b92ebb054f89cdbe186ff84a5156191cd34"],["art/2-04.png",3484727,"484030374dab817158cdb4fc3534b1d13b246453ff01985a9f406835ff1a9a2f"],["art/2-05.png",2498728,"efcdc83b1e93153ab07bd5656f7e3f95c7b24612ec00f92514e8bd036b2d4499"],["art/2-06.png",3155096,"a530447e6ac073c7c7118ef36e7ce1278b108d8087943477dfeecbed8e916482"],["art/3-01.png",2935369,"c621cab6eb90df1df3670d9e31ea255174834a30f11c06b2e1948ac59f22d087"],["art/3-02.png",3216203,"497890ef0958b655cd77ccac8f15af379578969c0bbe688db87b6defd534b512"],["art/3-03.png",3424400,"85907823e8f1c1434a5940ed75ff626f63d743a06f508fb23b00633a337492bc"],["art/3-04.png",3706138,"3868c9960bf843fbf16c671d4244da4333b81bc94674e0e1b77c24d63894f2ad"],["art/3-05.png",2485638,"07582c0e0148f1e527d94c69786d736a33178807ad7311e5513d599b7da88bb8"],["art/4-01.png",3041363,"4226e94d9d2a21b5929a7c4020e6e622d1683075f0886198ffc95fcb3778433d"],["art/4-02.png",2184838,"728251cba44eb52b355de0260fb4aa5275cbf373fce28dfe4ba6cbd68db4d08f"],["art/4-03.png",3377411,"42121c3167f3bc7058ee37a2d008b741149f02dfbfd9c6e91ed74f75d5b0063c"],["art/4-04.png",2732316,"4005063d6794a43f2ed7e4f37b595c883472cd2d3c146dbe1e7b0b6453ad4d0a"],["art/4-05.png",2606828,"2a606ffdb1b8add84854beae72712c71a0fb81e51fa0cbdfae4c73633efeed8f"],["art/4-06.png",3086008,"c6ed43cd29da9c8c3f80a7a819fc4c2afe81556ef26a1862dc726a24836f7663"],["art/5-01.png",3322078,"0e128651a1050f3061e477b827f53d8e2e74f0b2e184ba1027a512659ef602d1"],["art/5-02.png",3406398,"93a43d71afd545a5506a4bc5dd9bc1735413ed29ab6ac0873ddf44b3782782b2"],["art/5-03.png",2806534,"ff4a3880d1a6ed1c806b6ec80cb05665fd529582c8b4b1e3af99fc835ae2617b"],["art/5-04.png",3039189,"49c35490bedf16eebad4bedfde780231e4f0886cc51b23846f40b0d3a7be9f91"],["art/5-05.png",2848586,"ab00bb6ecd9bedd196074d108de46224de41c124f2f0692faafcf9f112516992"],["art/5-06.png",3266147,"4006a81fa50bc0f6c236c3fa0836a80d36c64a56c67366547433d2251d795081"],["art/6-01.png",2795694,"faec985c7cb21e4819bfac334f0eb217fc82da594cae2cca2d792f6960004b87"],["art/6-02.png",2585677,"df6d87783dc120d581490b0f84405d3bcfdc1293e753645b3507d6eb7a593e8e"],["art/6-03.png",2829460,"630749e72aae06d350216cb6e0b48012074e15d10aa20ba4319714758f7aebe7"],["art/6-04.png",3212848,"7fac55f206aeb36d15b815ece58fde976fab5f05e7bd56e88e99691746306109"],["art/6-05.png",2381886,"a07c3c281d5b4822f77b6a841e6297165ec18a05a8e0b285f033eb2af87eda98"],["art/6-06.png",2909233,"49524c56198c7cc2e65849cc1cecd7b93ed1cd35336eac5a73b16b5c7b5a1ece"],["art/atlas-01.png",3506838,"3126cd6a076d00e6ca6d7f8b1565a04496f81b485ec3cf23524fa01c2f48baa5"],["art/atlas-02.png",3394391,"226afbf9188528ead0dad0e3b35db8c979ee74f24aa0208c214bf1e8a006a1db"],["art/atlas-03.png",3084880,"5ea6b75998f07ee75909f0b1d3e8c8c025c935c4aa6b491940101b07457cda0d"],["art/atlas-04.png",2258641,"401611a9c6230c2ac4da85038730c585d53d8505deb6cc25ccb531abfdfe98a8"],["art/atlas-05.png",1201691,"855a6b08f00d3ecee392fa1f7c637d745f8069985cd16c013e2f6976a3b587a8"]];
const scope=self.registration.scope;
const cacheName='deepsea.book:'+scope;
const files=manifest.map(([path,bytes,sha])=>{
  const url=new URL(path,scope).href;
  return {url,key:url+'?sha256='+sha,bytes,sha,path};
});
const home=new URL('index.html',scope).href;
const byUrl=new Map(files.map(f=>[f.url,f]));
const total=files.reduce((n,f)=>n+f.bytes,0);
const portSet=new Set();
let job=null;
let backend;

// Some WebKit ports expose Cache Storage and resolve put() while dropping
// the entry. Probe a few bytes before asking the reader to transfer the book.
// Keep a single set of images. Never write both copies of the 130 MB edition.
async function openStore(){
  if('caches' in self){
    try{
      const cache=await caches.open(cacheName);
      const probe=scope+'__probe__';
      const first=(await cache.keys()).find(r=>r.url!==probe);
      if(first && await cache.match(first))return cache;
      await cache.put(probe,new Response('ok'));
      const saved=await cache.match(probe);
      await cache.delete(probe);
      if(saved && await saved.text()==='ok')return cache;
    }catch(_){/* Try the transactional store below. */}
  }
  return databaseStore();
}
function storage(){
  if(!backend)backend=openStore().catch(err=>{backend=null;throw err});
  return backend;
}
function databaseStore(){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('deepsea-'+encodeURIComponent(new URL(scope).pathname),1);
    open.onupgradeneeded=()=>open.result.createObjectStore('files');
    open.onerror=()=>reject(open.error);
    open.onblocked=()=>reject(new Error('storage blocked'));
    open.onsuccess=()=>{
      const db=open.result;
      db.onclose=()=>{backend=null};
      db.onversionchange=()=>{db.close();backend=null};
      function run(method,...args){
        return new Promise((ok,fail)=>{
          const write=method==='put'||method==='delete';
          const txn=db.transaction('files',write?'readwrite':'readonly');
          const req=txn.objectStore('files')[method](...args);
          txn.oncomplete=()=>ok(req.result);
          txn.onabort=()=>fail(txn.error||new Error('storage'));
        });
      }
      resolve({
        keys:async()=> (await run('getAllKeys')).map(url=>({url})),
        delete:req=>run('delete',req.url),
        async match(key,options){
          if(options && options.ignoreSearch){
            key=(await run('getAllKeys')).find(url=>url.split('?')[0]===key);
            if(!key)return;
          }
          const item=await run('get',key);
          if(item)return new Response(item.data,{headers:{'Content-Type':item.type}});
        },
        async put(key,response){
          const data=await response.arrayBuffer();
          await run('put',{data,type:response.headers.get('Content-Type')},key);
        }
      });
    };
  });
}

self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));

self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin!==self.location.origin)return;
  u.hash='';u.search='';
  const file=byUrl.get(u.href===scope?home:u.href);
  if(!file)return;
  // The end matter is never a standalone navigation.
  if(req.mode==='navigate' && (file.path==='lore.js'||file.path.startsWith('art/atlas-'))){
    event.respondWith(new Response('',{status:404}));return;
  }
  event.respondWith((async()=>{
    let cache;
    try{
      cache=await storage();
      const hit=await cache.match(file.key);
      if(hit)return hit;
    }catch(_){/* Online reading also works when the user blocks site storage. */}
    try{return await fetch(req)}
    catch(err){
      // If the server was updated since the last completed save, the last
      // full edition is still usable until the reader saves the new files.
      if(cache){
        const earlier=await cache.match(file.url,{ignoreSearch:true});
        if(earlier)return earlier;
      }
      throw err;
    }
  })());
});

async function inspect(cache){
  const keys=new Set((await cache.keys()).map(r=>r.url));
  const pending=files.filter(f=>!keys.has(f.key));
  return {pending,bytes:total-pending.reduce((n,f)=>n+f.bytes,0)};
}
function announce(state,bytes){
  for(const port of portSet){
    try{port.postMessage({state,bytes,total})}catch(_){portSet.delete(port)}
  }
}
async function saveFile(cache,file){
  const abort=typeof AbortController==='function'?new AbortController():null;
  let timeout;
  try{
    const options={mode:'same-origin',redirect:'error',cache:'no-cache'};
    if(abort)options.signal=abort.signal;
    const download=fetch(file.url,options).then(async res=>{
      if(res.status!==200)throw Error('download');
      return {raw:await res.arrayBuffer(),mime:res.headers.get('Content-Type')||'application/octet-stream'};
    });
    const deadline=new Promise((_,reject)=>{
      timeout=setTimeout(()=>{if(abort)abort.abort();reject(Error('timeout'))},45000);
    });
    const {raw,mime}=await Promise.race([download,deadline]);
    if(raw.byteLength!==file.bytes)throw Error('incomplete');
    const bytes=await crypto.subtle.digest('SHA-256',raw);
    const hex=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
    if(hex!==file.sha)throw Error('integrity');
    // Content-Encoding was already decoded by fetch. Reuse only the MIME type.
    await cache.put(file.key,new Response(raw,{headers:{'Content-Type':mime}}));
  }finally{clearTimeout(timeout)}
}
async function save(){
  let bytes=0;
  try{
    const cache=await storage();
    const initial=await inspect(cache);
    bytes=initial.bytes;
    announce('saving',bytes);
    // At most two full-size images in memory at any one time.
    const queue=initial.pending;
    let error;
    async function lane(){
      while(!error && queue.length){
        const file=queue.shift();
        try{
          await saveFile(cache,file);
          bytes+=file.bytes;announce('saving',bytes);
        }catch(e){error=e}
      }
    }
    await Promise.all([lane(),lane()]);
    if(error)throw error;
    const check=await inspect(cache);
    if(check.pending.length)throw Error('evicted');
    const live=new Set(files.map(f=>f.key));
    for(const req of await cache.keys()){
      if(!live.has(req.url))await cache.delete(req);
    }
    announce('ready',total);
  }catch(error){
    announce(error.name==='QuotaExceededError'?'quota':'paused',bytes);
  }finally{
    for(const port of portSet)port.close();
    portSet.clear();job=null;
  }
}
self.addEventListener('message',event=>{
  const port=event.ports[0];
  if(!port || !['book-status','book-save'].includes(event.data))return;
  if(!self.crypto || !self.crypto.subtle || !self.crypto.subtle.digest){
    port.postMessage({state:'unavailable'});port.close();return;
  }
  if(job || event.data==='book-save'){
    portSet.add(port);
    if(!job)job=save();
    event.waitUntil(job);
    return;
  }
  event.waitUntil((async()=>{
    try{
      const {pending,bytes}=await inspect(await storage());
      port.postMessage({state:pending.length?(bytes?'paused':'idle'):'ready',bytes,total});
    }catch(_){port.postMessage({state:'unavailable'})}
    finally{port.close()}
  })());
});
