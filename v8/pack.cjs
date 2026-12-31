const fs=require('fs'),crypto=require('crypto')
process.chdir(__dirname)
const read=x=>fs.readFileSync(x,'utf8').replace(/\r\n/g,'\n')
const write=(f,s)=>fs.writeFileSync(f,s)
const source=read('samples.js'),bank=JSON.parse(source.slice(source.indexOf('{'),source.lastIndexOf('}')+1))
// Retain original recordings. Heavy engine and thrust sets need only two takes.
const compact={}
for(const k of ['thrusterFire','impactMetal_heavy','lowFrequency_explosion','explosionCrunch','swish','forceField','glitch','engineCircular','spaceEngineLow','combo','fight','final_round','game_over','multi_kill','congratulations','level_up','mission_completed','war_reloading','war_target_destroyed']){
 compact[k]=bank[k].slice(0, k==='thrusterFire'||k==='engineCircular'||k==='spaceEngineLow'?2:4)
}
const sound='window.audio86='+JSON.stringify(compact)+';'
write('samples86.js',sound)
fs.copyFileSync('icon-180.png','apple-touch-icon.png')
const web=read('index.html')
const scripts=[...web.matchAll(/<script src="(.+?\.js)"><\/script>/g)].map(x=>x[1])
if(scripts.length!==17||scripts[14]!=='samples.js')throw Error('Check script order')
let html=web.replace('<link rel="stylesheet" href="neon.css">',()=>'<style>'+read('neon.css')+'</style>')
 .replace(/<link rel="manifest"[^>]*>/,'')
 .replace(/<template id="modules86">[\s\S]*?boot86.online\(\)<\/script>/,()=>scripts.map(f=>'<script>'+(f==='samples.js'?sound:read(f))+'</script>').join('')+'<script>boot86.finish()</script>')
const assets=['hangar','arena','units','bugs','faces','gear','heroes','boss'].map(n=>n+'.webp').concat(Array.from({length:10},(_,i)=>'fleet87-'+i+'.webp'),'icon-32.png','icon-192.png','apple-touch-icon.png')
for(const name of assets){
 if(html.split(name).length!==2)throw Error('Expected one asset reference: '+name)
 html=html.replace(name,()=> 'data:image/'+name.split('.')[1]+';base64,'+fs.readFileSync(name).toString('base64'))
}
write('play.html',html)
const hash=data=>crypto.createHash('sha256').update(data).digest('hex')
const files=['index.html','neon.css','manifest.json',...scripts.filter(f=>f!=='samples.js'),'samples86.js',...assets,'icon-192-maskable.png','icon-512.png','icon-512-maskable.png']
const hashes=Object.fromEntries(files.map(f=>[f,hash(/\.(html|js|css|json)$/.test(f)?read(f).replace(/^\uFEFF/,''):fs.readFileSync(f))]))
write('sw86.js','const digests='+JSON.stringify(hashes,null,1)+'\n'+read('cache86.inc'))
console.log('Offline bytes',Buffer.byteLength(html),'Audio bytes',sound.length)
