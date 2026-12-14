/// <reference lib="webworker"/>
export {}
const worker=self as unknown as ServiceWorkerGlobalScope
declare const VERSION:string, FILES:string[]
const key='tc-room-'+VERSION
worker.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(key)
 await Promise.all(FILES.map(async path=>{
  const res=await fetch(path,{cache:'reload',credentials:'same-origin',redirect:'error'})
  if(!res.ok||(!path.endsWith('.html')&&res.headers.get('Content-Type')?.includes('text/html')))throw Error('Unavailable asset '+path)
  await cache.put(path,res)
 }))
 await worker.skipWaiting()
})()))
worker.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('tc-room-')&&k!==key).map(k=>caches.delete(k)))
 await worker.clients.claim()
})()))
worker.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==worker.location.origin||u.search||req.headers.has('range'))return
 if(req.mode==='navigate'&&u.pathname==='/'){
  event.respondWith(fetch(req).catch(async()=>await (await caches.open(key)).match('/offline.html')||Response.error()))
 }else if(FILES.includes(u.pathname)){
  event.respondWith((async()=>await (await caches.open(key)).match(u.pathname)||fetch(req))())
 }
})
