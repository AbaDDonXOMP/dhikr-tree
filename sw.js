// Opens the site without internet. Audio saved by the visitor lives in "srifa-audio".
const V='srifa-shell-v2';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(['./','duas.json'].map(u=>c.add(u)))))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.host);
  if(r.method!='GET'||r.headers.has('range')||u.pathname.endsWith('.mp3')||(u.origin!=location.origin&&!font))return;
  const net=fetch(r).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x});
  // network first, so updates arrive; saved copy if offline or slower than 4 seconds
  e.respondWith(caches.match(r,{ignoreSearch:r.mode=='navigate',ignoreVary:true}).then(h=>
    h?Promise.race([net.catch(()=>h),new Promise(ok=>setTimeout(ok,4000,h))]):net));
});
