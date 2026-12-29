// Provoz bez internetu. Číslo verze se mění s každým sestavením
const V='coffiles-245eb596c5',A=["./", "apple-touch-icon.png", "barlow-condensed-latin-600-normal.woff2", "barlow-condensed-latin-700-normal.woff2", "barlow-condensed-latin-ext-600-normal.woff2", "barlow-condensed-latin-ext-700-normal.woff2", "barlow-latin-400-normal.woff2", "barlow-latin-500-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-latin-ext-400-normal.woff2", "barlow-latin-ext-500-normal.woff2", "barlow-latin-ext-600-normal.woff2", "icon-192.png", "icon-512.png", "icon-maskable.png", "manifest.webmanifest", "pdf.min.js", "pdf.worker.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('coffiles-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // stránka: nejdřív síť (nejvýš 3 s), aby se nová verze ukázala hned, jinak uložená kopie
  if(r.mode==='navigate'){e.respondWith((async()=>{const old=()=>caches.match('./',{ignoreSearch:true});
    try{const n=await Promise.race([fetch(r.url,{cache:'no-cache'}),new Promise((_,x)=>setTimeout(x,3000))]);if(n&&n.ok)return n;return await old()||n}catch(_){return await old()||Response.error()}})());return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r)));
});
