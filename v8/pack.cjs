const fs=require('fs');
process.chdir(__dirname);
const read=x=>fs.readFileSync(x,'utf8');
let html=read('index.html').replace('<link rel="stylesheet" href="neon.css">',()=>'<style>'+read('neon.css')+'</style>').replace(/<script src="(.+?\.js)"><\/script>/g,(_,file)=>'<script>'+read(file)+'</script>');
for(let name of ['../hangar.png','arena.png','units.png','bugs.png','faces.png','gear.png','heroes.png','boss.png','icon-32.png','icon-180.png'])html=html.replace(name,()=> 'data:image/png;base64,'+fs.readFileSync(name==='arena.png'?'../arena.png':name).toString('base64'));
html=html.replace('navigator85.webp',()=> 'data:image/webp;base64,'+fs.readFileSync('navigator85.webp').toString('base64'));
fs.writeFileSync('play.html',html)
