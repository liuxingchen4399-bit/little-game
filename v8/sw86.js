const digests={
 "index.html": "97fd191e72b3ddc8e4bdef32c491b519e9eea82ed4cd4ab186af8453ef0f05fe",
 "neon.css": "fc047930734f1d67b58762019cd02b4aeaed610e86647c8783be7c8e1bc46935",
 "manifest.json": "82a5cbfd178250f603883b40745b2e115d6e63952e96c4a0ceb8b8ce53c3194e",
 "neon.js": "100280c880f158c0ee0d13e02905d9eee3060863609c955a1711bdc0e0e2ceac",
 "game.js": "3150f78aa6251be224138842c6d9a13901eb37ac1c8873015aba8139d2cce842",
 "render.js": "397d0413664dde2eb39bac370884e722dbe39cdb54bd5cf7bc14fed6febd3935",
 "overdrive.js": "345a945aa6f97a9e1bd638922bd5c3b03bf4803bc319a65d00625c6f69d615d6",
 "cast.js": "33d524e59f34deb70f5e29d77cbab531112d3927d1be81868b51f3595ce3e471",
 "office.js": "9c031dce08c133bea642e36b32c7cf8c8fb4f469166f612aa0abbb3d81cd7f32",
 "director.js": "506e0272b9fa7f1c3d917c8a7ba4538047e2a03603fc617e186732571c272735",
 "builds.js": "98a01fc03b858d163822fa55a675aa2405ad7ef3694f4b921d51e79c991fd431",
 "explore.js": "2b1fe23dfdfe2e93e216a6cbe07bad34dee37ab6380e3df3f7807a01dbb2023a",
 "deals.js": "5eb9441d05d70724002f9f4c264434ef13ac670a9d614a68a58a8ed6d7d2f2df",
 "payday.js": "d904ce6802cd28d9067eec33e68126530eed8cc777bea91eb48965a07d9a6260",
 "war.js": "442394e6243056e496bafcbbeb603a25da80f9234f7efc5a2eae580da95c6b36",
 "city.js": "b92481bf943923afacab6c0c9dd5dd731e8b6613cee1589e973a9fca5a39c7d7",
 "season.js": "7a2b45be5e9b501170d2569560435320446c63fc094f117953203bc9620225cf",
 "soundtrack.js": "31a7faf3fc4e6db91814f11b8e7bab29c950272a35092c707253545c091f4eec",
 "empire.js": "dbfb4ccc45cbe1f82a26631511c8dc7bb248af955eed44467041f9ca1db2291f",
 "samples86.js": "d9b3ee2c517fc5614ece2a59c6c30144bf15f725069ff151487e41343e2f98d8",
 "hangar.webp": "4b0679f01c9444c7a79051f0233a87820e85ebfbfabdd64d3d27d815f4fcb35a",
 "arena.webp": "da0e08bcfb249c7366c1a52d359f748a108538ad2431b186aaa79c268a2c2847",
 "units.webp": "5c7697a3e47592e1622c77ef4fe5ebc7854c24ba2e5c7d83bc76211f6e475a25",
 "bugs.webp": "a5273eb5d607cb2b2d740f2e4885d3581d83184544ab961055b16aeb90f3e05c",
 "faces.webp": "1653c2f88b8af6e340a5919157c5bdffb802008df819bd05e7eeb59440d4fb68",
 "gear.webp": "af636d7f2599f06f6b4d4eb9310cae3c6b5c2e9ce4885aa62fea996288bf3118",
 "heroes.webp": "95a67cda09f5181cb2d46c19f6a0b647d9a208fc4105af4b31a6a88be97501ac",
 "boss.webp": "c8dbbf3e2b65798bb699187f3e4c2072f5b772e19b7ec2087f146ffc7cda0d43",
 "navigator85.webp": "ad5abfb8bbe93dbc7ce0fad66dc1a9f8cf64ba394ba5b4582edefb342f82f21d",
 "icon-32.png": "924fdb8424f2b32e5a171db7cd462585c878bbc6773ec222799d89f5ed0209d7",
 "icon-192.png": "a369c2c467fda49c1969bc60bc9824241ae5ac66a311f8e790909f124490bd8a",
 "apple-touch-icon.png": "26bd2313171750cae5f8b29e10227c713ca08083c0faa7f7ba7d62a23a73cca4",
 "icon-192-maskable.png": "a189014b8b9d992b31881949173ac94c4fab0c5b48ba5023c69dfc85b8468c84",
 "icon-512.png": "d1eaee5b649cf361580795fb2468aa3f7c0b799469ddae612f1f44b493b274ff",
 "icon-512-maskable.png": "8f70d018c5dc4e941c4a833daeef9d0980722aaa89b6e64455eca7354fb5f8b8"
}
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
