const cacheName='dugout-batting-redline-4'
const home=new URL('index.html',self.registration.scope).href
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.add(new Request(home,{cache:'reload'})))))
self.addEventListener('fetch',event=>{
 if(event.request.mode==='navigate'&&[home,self.registration.scope].includes(event.request.url))
  event.respondWith(fetch(event.request,{cache:'no-cache'}).catch(()=>caches.open(cacheName).then(cache=>cache.match(home))))
})
