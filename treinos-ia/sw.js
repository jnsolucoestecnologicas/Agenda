/* Só mexe nos caches deste app, porque outros apps usam o mesmo endereço.
   Guarda o app no aparelho para abrir sem internet. A cada publicação, mude a versão aqui e nos ?v= do index.html. */
const V='treinos-15',IMG='treinos-img-4',BASE=['./','index.html','app.js?v=15','exercicios.js?v=15','corpo.js?v=15','config.js?v=15','manifest.webmanifest','icones/192.png','icones/512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(carga|treinos)-/.test(x)&&x!=V&&x!=IMG).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data&&e.data.imgs)e.waitUntil(caches.open(IMG).then(async c=>{for(const u of e.data.imgs){if(!await c.match(u))try{await c.add(u)}catch{return}}}))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
  if(u.origin==location.origin&&/\/(ex|mus)\//.test(u.pathname)||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(IMG).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type=='opaque')c.put(r,n.clone());return n}));return}
  if(u.origin!=location.origin)return;
  /* rede primeiro, para receber atualizações; sem rede, a cópia guardada */
  e.respondWith(fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok){const k=n.clone();caches.open(V).then(c=>c.put(r,k))}return n}).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode=='navigate'?caches.match('./'):Response.error())))});
