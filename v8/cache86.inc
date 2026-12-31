// Content-addressed, scoped to the current game only. A new worker takes over
// after the last old tab closes. Failed installations leave the last version usable.
const root=self.registration.scope
const prefix='cb2077:'+root
const key=f=>root+'__assets__/'+digests[f]+'/'+f
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const cache=await caches.open(prefix)
 const jobs=Object.keys(digests)
 async function load(){
  while(jobs.length){
   const f=jobs.shift()
   if(await cache.match(key(f)))continue
   const res=await fetch(root+f,{cache:self.registration.active?'no-cache':'default'})
   if(!res.ok)throw Error(f)
   const data=/\.(html|js|css|json)$/.test(f)?new TextEncoder().encode((await res.clone().text()).replace(/\r\n/g,'\n')):await res.clone().arrayBuffer()
   const bytes=await crypto.subtle.digest('SHA-256',data)
   if([...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('')!==digests[f])throw Error('Incomplete release: '+f)
   await cache.put(key(f),res)
  }
 }
 await Promise.all([load(),load(),load()])
})()))
self.addEventListener('fetch',ev=>{
 const url=ev.request.url.split('?')[0]
 if(ev.request.method!=='GET'||!url.startsWith(root))return
 const f=url.slice(root.length)||'index.html'
 if(!Object.prototype.hasOwnProperty.call(digests,f))return
 ev.respondWith(caches.open(prefix).then(c=>c.match(key(f))).then(r=>r||fetch(ev.request)))
})
