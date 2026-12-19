/* O app mudou para ../treinos-ia/. Este arquivo só desliga a versão antiga. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
