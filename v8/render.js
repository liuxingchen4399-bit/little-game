const heroes=new Image();heroes.src='heroes.webp';
// Sprite batches share one atlas. Canvas fallback also works on machines without WebGL.
const atlas=document.createElement('canvas'),brush=atlas.getContext('2d',{willReadFrequently:true});
atlas.width=1536;atlas.height=1152;
const unit=new Image(),bug=new Image();
unit.src='units.webp';bug.src='bugs.webp';
let ready=false, gpu=null, lite=innerWidth<700,slow=0;
const dots=Array.from({length:5},(_,i)=>{
 let b=document.createElement('canvas');b.width=b.height=96;
 let ctx=b.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48),col=['#ff5120','#21dfff','#b14aff','#fff880','#ff134e'][i];
 g.addColorStop(0,'#fff');g.addColorStop(.11,col);g.addColorStop(.4,col+'66');g.addColorStop(1,col+'00');ctx.fillStyle=g;ctx.fillRect(0,0,96,96);return b
});
function flare(x,y,r,i=0){c.drawImage(dots[i],x-r,y-r,r*2,r*2)}
function prepare(){
 brush.drawImage(unit,0,0,1536,1024);
 brush.clearRect(512,0,1024,500);brush.drawImage(heroes,512,0,1024,490);brush.drawImage(bug,0,1024,256,128);
 const im=brush.getImageData(0,1024,256,128),d=im.data;
 for(let i=0;i<d.length;i+=4)if(d[i+3]<215&&Math.min(d[i],d[i+1],d[i+2])>180)d[i+3]=0;
 brush.putImageData(im,0,1024);
 let tmp=document.createElement('canvas');tmp.width=256;tmp.height=128;tmp.getContext('2d').putImageData(im,0,0);window.bugSprite8=tmp.toDataURL();
 ready=true;
 try{gpu=createBatch()}catch(err){console.warn(err)}
}
function decode86(img,name){
 img.decode().then(()=>{
  if(++boot86.art===3){
   try{prepare()}catch{boot86.fail('图集',()=>location.reload());return}
  }
  boot86.paint();boot86.flush();boot86.background()
 },()=>boot86.fail(name,()=>{img.src=img.src;decode86(img,name)}))
}
decode86(unit,'机甲');decode86(bug,'怪物');decode86(heroes,'驾驶员')
function createBatch(){
 const surface=document.createElement('canvas'),gl=surface.getContext('webgl',{alpha:true,antialias:false});
 if(!gl)return null;
 surface.onwebglcontextlost=()=>{gpu=null};
 const program=gl.createProgram();
 function compile(type,src){
 let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)
 }
 compile(gl.VERTEX_SHADER,'attribute vec4 a; varying vec2 uv; void main(){gl_Position=vec4(a.xy,0.,1.);uv=a.zw;}');
 compile(gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 uv; uniform sampler2D tex; void main(){gl_FragColor=texture2D(tex,uv);}');
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());let loc=gl.getAttribLocation(program,'a');
 gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,4,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
 for(let key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 let vertices=new Float32Array(1024*24),count=0;
 return {add(x,y,r,k){
 let u=64*(k%4),v=1024+64*Math.floor(k/4);
 for(let q of [0,1,2,1,2,3]){
 let a=q%2,b=q>>1;vertices[count++]=(x-p.x+(a*2-1)*r)*2/W;vertices[count++]=(p.y-y-(b*2-1)*r)*2/H;
 vertices[count++]=(u+1+62*a)/1536;vertices[count++]=(v+1+62*b)/1152
 }
 },flush(){
 if(surface.width!==cv.width||surface.height!==cv.height){surface.width=cv.width;surface.height=cv.height;gl.viewport(0,0,cv.width,cv.height)}
 gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferData(gl.ARRAY_BUFFER,vertices.subarray(0,count),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,count/4);count=0;
 c.drawImage(surface,p.x-W/2,p.y-H/2,W,H)
 }}
}
function crowd(){
 let boss=s.boss;
 for(let e of s.foes){
 if(e.boss||e.pirate8||Math.abs(e.x-p.x)>W/2+50||Math.abs(e.y-p.y)>H/2+50)continue;
 let r=e.r*1.48,y=e.y+sin(wall*8+e.x*.02)*2;
 if(gpu)gpu.add(e.x,y,r,e.k);else c.drawImage(atlas,e.k%4*64+1,1025+64*Math.floor(e.k/4),62,62,e.x-r,y-r,r*2,r*2);
 if(e.hit>0)flare(e.x,y,27,0);
 }
 if(gpu)gpu.flush();
 if(boss){
 let r=87+boss.k*9+sin(s.t*4)*4;
 flare(boss.x,boss.y,145,4);if(boss.side!=null)paintBoss6(boss,r);else c.drawImage(atlas,boss.k*512,506,512,518,boss.x-r,boss.y-r,r*2,r*2);
 if(boss.k===1&&boss.side==null)txt(['$29.99','$19.99','$9.99','$0.99'][Math.min(3,Math.floor((1-boss.hp/boss.max)*4))],boss.x,boss.y+75,yellow,20);
 if(dist(p,boss)>Math.min(W,H)*.45)txt('◆',p.x+cos(angle(p,boss))*151,p.y+sin(angle(p,boss))*151,red,22)
 }
}
function pilot(){if(active("机械狗")){c.drawImage(atlas,65,1025,62,62,p.x-55,p.y-55,110,110);txt("404 · 汪",p.x,p.y-60,yellow,18);return}
 const col=pilots[id][2];
 for(let q of s.after){
  let fade=clamp(1-(s.t-q.t)/.26,0,1);if(fade<=0)continue;
  c.save();c.globalAlpha=.32*fade;ring(q.x,q.y,44*fade,col,3);
  c.drawImage(atlas,id*512,0,512,490,q.x-65,q.y-65,130,125);c.restore()
 }
 let r=(id?85:68)+tier5()*3+2*sin(s.t*5),lift=clamp((.78-s.t)/.72,0,1),y=p.y-lift*lift*H*.7;
 c.save();c.translate(p.x,y);c.rotate(p.dx*.095);c.scale(1+lift*.85,1+lift*.85);
 for(let side of [-1,1]){
 let x=side*27,len=72+rand(20)+(s.rush>0?70:0);
 poly(col,x-10,17,x, len,x+10,17);flare(x,len*.71,34,id);line(x,34,x,len*.85,'#fff',3)
 }
 c.drawImage(atlas,id*512,0,512,490,-r,-r,r*2,r*1.92);
 if(s.t>.75&&!id){
 // Independently aimed side turrets with recoil
 for(let side of [-1,1]){
 c.save();c.translate(side*54,10);c.rotate(p.a);
 let kick=s.cd[id]>.1?0:4;
 rect(-9,-7,24,14,'#081423');rect(-6,-6,14,12,col);rect(0,-4,29-kick,8,'#67748e');rect(2,-2,30-kick,3,'white');
 if(s.cd[id]>.09)flare(32,0,19,id);c.restore()
 }
 }
 c.restore();
 if(s.t<1.4)ring(p.x,p.y,75+15*sin(wall*19),col,3);
 let i=0;for(let j=0;j<6;j++)if(s.tool[j]){
 let a=s.t*.78+i++*tau/Math.max(1,s.tool.filter(Boolean).length),x=p.x+cos(a)*115,y=p.y+sin(a)*83;
 flare(x,y,23,j%3);ring(x,y,14,cyan);txt(['H₁₀','S','精','星','K','AI'][j],x,y+4,'white',12)
 }
 if(tool(1))ring(p.x,p.y,s.t*190%380,'#28fbff47',2);
 if(tool(5)){c.globalAlpha=.45;c.drawImage(atlas,id*512,0,512,490,p.x-130,p.y-85,75,72);c.globalAlpha=1}
}
function effects(){
 c.save();c.globalCompositeOperation='lighter';
 for(let e of s.nova){
 let f=(s.t-e.start)/e.life;if(f<0||f>1)continue;c.globalAlpha=1-f;
 if(e.pillar){rect(e.x-18,e.y-H,36,H,'#ff482a99');rect(e.x-4,e.y-H,8,H,'#ffe691')}
 flare(e.x,e.y,e.size*(.6+f),e.color);ring(e.x,e.y,e.size*(.1+.86*f),['#ff682b',cyan,purple,yellow,red][e.color],2+6*(1-f))
 }
 for(let b of s.shots)if(!b.enemy&&Math.abs(b.x-p.x)<W/2+45&&Math.abs(b.y-p.y)<H/2+45){
 line(b.x,b.y,b.x-b.vx*.05,b.y-b.vy*.05,b.col+'66',b.target?10:6);
 flare(b.x,b.y,b.target?22:9,b.target?0:3)
 }
 c.restore();
 if(s.gridUntil>s.t){
 for(let i=-10;i<=10;i++){line(p.x+100*i,p.y-H,p.x+100*i,p.y+H,'#3effab77');line(p.x-W,p.y+i*47,p.x+W,p.y+i*47,'#3effab77')}
 txt('=IF(ACOS>30%,"DELETE","KEEP")',p.x,p.y+145,green,19)
 }
 if(s.warning&&s.stage===2){let o=s.warning;ring(o.x,o.y,83,'#ffb41188',20);txt('明年给你股份',o.x,o.y+32,yellow,18)}
}
function score(){
 const busy=!$('inbox86').hidden,comm=!$('radio85').hidden||!$('receipt87').hidden
 if(s.chain>2&&s.last+3>s.t&&busy){
  const label=s.chain+' 连杀 · '+s.call
  rect(W/2-98,H/2+70,196,25,'#031524dc')
  txt(label,W/2,H/2+88,yellow,15)
 }else if(s.chain>2&&s.last+3>s.t){txt(s.chain+' × KILLS',W*.82,W<660?162:117,yellow,26);txt(s.call,W*.82,W<660?187:142,'white',15)}
 if(!comm&&!busy&&s.t<2.8&&!s.boss&&!s.speech&&$('tip85').hidden){txt('ADVERTISING  ENABLED',W/2,H*.73,yellow,26);txt('广告已开启　/　老板的钱已就位',W/2,H*.73+25,'white',15)}
 if(!comm&&s.speech&&s.t<s.speech.until)txt(s.speech.str,W/2,H*.72,cyan,17)
}
