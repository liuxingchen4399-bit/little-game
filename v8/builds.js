let v,endless=false;
const parts=new Image();parts.src='gear.png';
tools.push('紫鸟','AdsPower','店小秘','马帮 ERP','Jungle Scout','Sellerboard','ChatGPT','Codex','Excel','飞书','1688','Photoshop');
const details=desc.slice(6).concat(['紫翼冲刺 +30% · 定时护盾，满级凤凰复活','冲刺生成诱敌镜像','召唤支援炮台','定时运送库存','扫描发现额外宝箱','透视服务商品质','决策后返还周转金','自动开火、修复，低于 30% 自动开大','周期冻结附近敌人','决策后获得额外护盾','采购折扣，每级 10%','提高转化并召唤幻影']);
awards3.push('紫鸟凤凰','我不做黑帽','富贵险中求','账号审判幸存者','韭菜中的战斗机','神仙服务商','退款成功','类目话事人','十年老链接','自己培养的对手','自动化反噬','跨境百晓生','甲方的觉醒','深圳湾一号业主','空箱鉴定师');
function reset4(){
 s.tool=Array(18).fill(0);
 v={round:0,holiday:Math.floor(rand(8)),rank:99999,risk:0,damage:1,ads:1,margin:1,buy:1,ship:1,rate:1,cycle:0,crew:0,staff:[],bad:0,no:0,
 points:[],free:3,wish:106,skip:{},ban:new Set(),recent:{},roll:0,scan:0,due:0,paid:0,alarm:0,festival:20,
 until:0,help:0,pulse:0,heat:0,last:0,hearts:0,clones:0,zone:0,bleed:0,drain:0,auto:0,judged:false,reduce:0};
 $('chat').hidden=true;$('radar').hidden=false;$('flash4').textContent='';
 seed4();s.readyAt=4;
}
const combo4=(...list)=>list.every(i=>s.tool[i]>0);
function mythNeedBonus8(i){
 if(typeof formulas7==='undefined'||typeof has7!=='function'||has7(i))return 1
 let best=1
 for(let q of formulas7.slice(10)){
  if(!q[1].includes(i))continue
  let miss=q[1].filter(k=>!has7(k)).length
  if(miss===1)best=Math.max(best,4.5)
  else if(miss===2&&q===formulas7[v.track8])best=Math.max(best,2.4)
 }
 return best
}
function take4(list){
 let weights=list.map(i=>(v.wish===i?9:1)*mythNeedBonus8(i)/(1+Math.min(6,v.skip[i]||0)**2)),r=rand(weights.reduce((a,b)=>a+b,0));
 return list.find((_,j)=>(r-=weights[j])<0)??list.at(-1)
}
function offer4(){
 let valid=i=>!v.ban.has(i)&&(v.recent[i]??-10)<s.lv-3;
 let g=guns.map((_,i)=>i).filter(i=>s.gun[i]<4&&valid(i)),t=tools.map((_,i)=>100+i).filter(i=>valid(i)&&s.tool[i-100]<3&&(s.tool[i-100]||s.tool.filter(Boolean).length<3)),k=perks.map((_,i)=>12+i).filter(i=>!has(i-12)&&valid(i));
 let a=[];if(g.length)a.push(take4(g));if(t.length)a.push(take4(t));
 while(a.length<3&&k.length){let n=take4(k);a.push(n);k.splice(k.indexOf(n),1)}
 for(let pass=0;pass<180&&a.length<3;pass++){let i=200+(v.roll++%90);if((valid(i)||pass>=90&&!v.ban.has(i))&&!a.includes(i))a.push(i)}
 if(a.length<3)return notice('可选卡不足')
 s.opts=a;roll5();for(let i of a)v.recent[i]=s.lv;
 panel4();checkpoint5()
}
function panel4(){
 let list=s.opts.map((i,j)=>{
 let t=i>=100&&i<200,g=i<6,u=i-100,level=g?s.gun[i]:s.tool[u],color=g?cyan:t?purple:yellow;
 color=palette5[v.grades[j]];let label=i>=200?fallback5(i):g?guns[i]:t?tools[u]:perks[i-12];
 let tip=i>=200?late5(i):g?desc[i]:t?details[u]:tips[i-12];
 let link=t&&pairs.find(a=>a.slice(0,2).includes(u)&&!level&&s.tool[a[0]+a[1]-u]);
 return '<article><button data-grade="'+v.grades[j]+'" class="pick" style="--p:'+color+'" onclick="choose('+j+')"><small>0'+(j+1)+'　'+rarity5[v.grades[j]]+' · '+(g||t?(g?'武器':'义体')+' LV.'+level+' → '+(level+1):'运营卡')+'</small><b class="sig5">'+sig5(i)+'</b>'+label+'<p>'+tip+extra5(j)+'</p><em style="font-size:13px">'+(hint7(i)||(link?link[2]+' · '+link[3]:g?'进化 / '+evo[i]:v.wish===i?'★ 心愿':''))+'</em></button><button class="tiny" onclick="block4('+i+')">本局屏蔽</button></article>'
 }).join('');
 let mythBar=''
 if(typeof formulas7!=='undefined'&&typeof has7==='function'){
  let near=formulas7.slice(10).map((q,idx)=>({q,idx:idx+10,have:q[1].filter(has7).length,tot:q[1].length})).filter(x=>x.have>0&&x.have<x.tot).sort((a,b)=>(a.tot-a.have)-(b.tot-b.have)||b.have-a.have).slice(0,2)
  if(near.length)mythBar='<p style="margin:6px 0 2px;font-size:12.5px;color:#ffdc76">★ 神话觉醒进度：'+near.map(x=>x.q[0]+' <b>'+x.have+'/'+x.tot+'</b>'+(x.tot-x.have===1?' ⚡差1件':'')).join('　·　')+'</p>'
 }
 fx6(10+Math.max(...v.grades));show('choose','选择强化','<div id="cards" class="row">'+list+'</div>'+mythBar+'<p><button onclick="refresh4()" '+(!v.free&&s.money<120?'disabled':'')+'>换一组 · '+(v.free?'免费 × '+v.free:'$120')+'</button>　心愿 <select onchange="v.wish=+this.value;panel4()">'+['随机',...tools].map((n,i)=>'<option value="'+(i?99+i:-1)+'" '+(v.wish===(i?99+i:-1)?'selected':'')+'>'+n+'</option>').join('')+'</select></p>','LEVEL '+s.lv+'　/　同卡间隔 3 次升级 · 义体 '+s.tool.filter(Boolean).length+'/3')
}
function block4(i){if(v.ban.size>=45)return;v.ban.add(i);if(v.wish===i)v.wish=-1;offer4()}
function refresh4(){if(v.free)v.free--;else if(s.money>=120)fee(120);else return;offer4()}
function remember4(i){for(let n of s.opts)if(i!==n)v.skip[n]=(v.skip[n]||0)+1}
function equip4(i){
 if(i>=200){late5(i,true);resume();return}
 s.tool[i-100]++;resume();if(i===113){s.ai=true;bot6()}boom(p,175,2);beep(300,.32,'triangle',.08,1100);
 let msg=combo4(6,1,2)?'紫翼情报之神':combo4(13,3,5)?'无人运营公司':tools[i-100]+' 已装配';
 notice(msg);if(combo4(6,1,2))badge(41)
}
function boost4(){
 if(v.help>s.t)return;v.help=s.t+1;
 if(tool(6)&&s.t>=v.pulse){v.pulse=s.t+15-2*tool(6);s.shield++;if(s.tool[6]===3){u4('降价',0);u4('反向',0);s.barrage=true}}
 if(tool(13)){p.hp=Math.min(maxhp(),p.hp+tool(13));if(p.hp<maxhp()*.3&&s.ult<=0)ult()}
 if(tool(14)&&Math.floor(s.t)%9===0)u4('冻结',.7*tool(14));
 if(tool(9)&&s.t>=v.auto){cargo(Math.ceil(tool(9)*4),3);v.auto=s.t+15}
 if(v.rank<=10000||v.crew||tool(8)||tool(17)||v.clones||combo4(13,3,5)||active('导师')||s.course){
 let n=Math.ceil((v.rank<=10000?1:0)+v.crew+tool(8)+tool(17)+v.clones+3*combo4(13,3,5)+3*(active('导师')||!!s.course));
 for(let j=0;j<n;j++){let a=s.t+tau*j/n,o={x:p.x+cos(a)*98,y:p.y+sin(a)*98};let e=s.foes[j];if(e){beam(o,e,purple,4);damage(e,55,purple)}}
 }
 if(combo4(13,3,5)&&!v.replaced){v.replaced=true;ping(0,'那你把系统教会我，明天可以不用来了。',true);badge(40)}
 if(v.risk>=90&&profit()>0)badge(32)
}
function revive4(){
 if(p.hp>0||v.phoenix||s.tool[6]<3)return;
 v.phoenix=true;v.fire=s.t+3;p.hp=maxhp();s.inv=3;boom(p,490,2);s.barrage=true;notice('ENVIRONMENT RESTORED · 紫鸟已重新连接');badge(30)
}
function icon4(n,x,y,w,h=w,a=0){
 if(!parts.naturalWidth)return;
 let dx=parts.naturalWidth/4,ys=[0,338,686,parts.naturalHeight],j=Math.floor(n/4);
 c.save();c.translate(x,y);c.rotate(a);c.drawImage(parts,n%4*dx+3,ys[j]+3,dx-6,ys[j+1]-ys[j]-6,-w/2,-h/2,w,h);c.restore()
}
function wings4(){
 let x=p.x,y=p.y,t=s.t;
 if(v.rank<=1000||tool(3)||tool(4)||active('导师')||s.course)icon4(2,x,y,177,177,t*.65);
 if(v.risk)ring(x,y,86,red,2);
 if(tool(6)){icon4(1,x,y-16,266+14*sin(t*5),142+25*sin(t*4));if(s.tool[6]===3)icon4(1,x,y+20,225,115)}
 if(v.fire>t)icon4(11,x,y-78,280);
 if(v.decoy>t){for(let q of [-1,1]){c.globalAlpha=.46;c.drawImage(atlas,id*512,0,512,490,x+q*99-50,y-55,100,100)}c.globalAlpha=1}
}
function trim4(){
 let x=p.x,y=p.y;
 if(own6(9)&&career5.display[9]!==false){flare(x,y-79,55,3);icon4(0,x,y-75+4*sin(s.t*4),79,62);for(let i=0;i<6;i++){let a=i*tau/6+s.t*2;flare(x+56*cos(a),y-78+15*sin(a),9,3)}}
 if(s.course||active('导师'))for(let j=0;j<3;j++)icon4(4,x+112*cos(s.t+j*tau/3),y+112*sin(s.t+j*tau/3),40);
 if(tool(13)||tool(14)||tool(17)){
 for(let sign of [-1,1]){
 let h=sin(s.t*2+sign)*13;
 line(x+sign*35,y,x+sign*85,y-36+h,'#24344d',11);line(x+sign*35,y,x+sign*85,y-36+h,cyan,2);
 rect(x+sign*85-21,y-47+h,42,22,'#031427');let clr=tool(14)?green:tool(17)?purple:cyan;
 for(let k=0;k<4;k++)line(x+sign*85-18,y-44+h+k*5,x+sign*85-11+rand(28),y-44+h+k*5,clr);
 }
 }
 if(tool(0))icon4(8,x,y,30);
 if(tool(1))icon4(3,x,y-119,43);
 if(tool(2)||tool(8)||v.clones)for(let i of [-1,1])icon4(9,x+i*88,y+17*sin(s.t*4+i),52);
 if(combo4(13,3,5))for(let i of [-1,0,1]){let a=s.t+i*2;c.globalAlpha=.58;c.drawImage(atlas,id*512,0,512,490,x+cos(a)*130-40,y+sin(a)*130-40,80,80);c.globalAlpha=1}
}
