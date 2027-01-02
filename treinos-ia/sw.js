/* Só mexe nos caches deste app, porque outros apps usam o mesmo endereço.
   Guarda o app no aparelho para abrir sem internet. A cada publicação, mude a versão aqui e nos ?v= do index.html. */
const V='treinos-102',IMG='treinos-img-4',BASE=['./','index.html','app.js?v=102','exercicios.js?v=102','corpo.js?v=102','config.js?v=102','manifest.webmanifest','icones/192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(carga|treinos)-/.test(x)&&x!=V&&x!=IMG&&x!='treinos-aviso').map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data&&e.data.imgs)e.waitUntil(caches.open(IMG).then(async c=>{for(const u of e.data.imgs){if(!await c.match(u))try{await c.add(u)}catch{return}}}))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
  if(u.origin==location.origin&&/\/(ex|mus|boneco)\//.test(u.pathname)||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(IMG).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type=='opaque')c.put(r,n.clone());return n}));return}
  if(u.origin!=location.origin)return;
  /* rede primeiro, para receber atualizações; sem rede, ou com rede parada por 3 s, a cópia guardada */
  const copia=async()=>await caches.match(r,{ignoreSearch:true})||(r.mode=='navigate'?caches.match('./'):null),
    rede=fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok){const k=n.clone();caches.open(V).then(c=>c.put(r,k))}return n});
  e.respondWith(Promise.race([rede,new Promise((_,x)=>setTimeout(x,3000))]).catch(async()=>await copia()||rede.catch(()=>Response.error())))});
/* fim do descanso e lembrete de treino: mostra o aviso; tocar nele volta para o treino */
self.addEventListener('push',e=>{const chegou=Date.now();let d={};try{d=e.data.json()}catch{}if(d.f)e.waitUntil(caches.open('treinos-aviso').then(c=>c.put('atraso',new Response(JSON.stringify({d:chegou-d.f})))).catch(()=>{}));e.waitUntil(self.registration.getNotifications().then(l=>l.forEach(x=>x.close())).catch(()=>{}).then(()=>self.registration.showNotification(d.t||'Descanso acabou',{body:d.c||'Hora da próxima série.',tag:d.tag||'descanso',renotify:!!d.som,silent:!d.som,icon:'icones/192.png',lang:'pt-BR'})))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus():clients.openWindow('./')}))});
