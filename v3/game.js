'use strict';
const $=id=>document.getElementById(id),cv=$('world'),c=cv.getContext('2d'),tau=Math.PI*2,rand=n=>Math.random()*n,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),cos=Math.cos,sin=Math.sin,clamp=(x,a,b)=>Math.min(b,Math.max(x,a)),cash=n=>'$'+Math.round(n).toLocaleString('en-US'),time=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':');
const cyan='#45faff',red='#ff395b',yellow='#edff32',purple='#c084ff',green='#61ffab';
let W,H,Z,fast=true,id=0,state='home',s,p,keys={},stick,ac,enabled=true,previous=0,wall=0,high=0;
try{high=+localStorage.cbHighV3||0}catch{}
function resize(){Z=clamp(Math.min(innerWidth/1080,innerHeight/680),.64,1.6);W=innerWidth/Z;H=innerHeight/Z;cv.width=innerWidth;cv.height=innerHeight;c.setTransform(Z,0,0,Z,0,0)}
onresize=resize;resize()
const pilots=[['坂田赌神','WHALE',red,10000,'广泛加特林 · 越烧越快','老板的黑卡'],['捡漏仙人','SNIPER',cyan,1000,'穿透狙击 · 点击成本 −80%','凌晨三点'],['表哥','ANALYST',purple,3000,'无人机群 · 义体效果强化','全量导出']];
const guns=['广泛加特林','精准狙击','自动无人机','ASIN 导弹','否词护盾','自然流量炮'],evo=['全站流量风暴','SKAG 天基炮','无限蜂群','竞品歼灭矩阵','绝对流量隔离','Best Seller 神环'],tools=['Helium 10','Sif','卖家精灵','领星 ERP','Keepa','SparkX'],desc=['扇形弹幕撕开敌群','穿透整条直线，满级配 Sif 进化','环绕机体，自动齐射','追踪精英，范围爆破','切割近敌并清除红弹','零成本自动射击','扫描弱点，暴击率提高','预警敌人，增强穿透伤害','侦察蜂群额外射击并搜集经验','每隔数秒修复账号，补货降价','致命伤回到 5 秒前，冷却随等级缩短','优先高价值目标，降低广告费'];
const pairs=[[0,1,'全知之眼','暴击率 +30%'],[1,2,'同行研究员','猎杀精英触发弹幕'],[3,5,'全自动运营','分身同步开火'],[3,4,'财务纠错','返还 25% 广告费'],[0,2,'蓝海猎人','定时生成双倍收益圈'],[1,5,'精准托管','周期性扫射密集区']];
const perks=['瑞幸冰美式','双显示器','美国人起床了','今天不改 Listing','两毛捡漏','交接文档','竞品断货','工厂是我二舅','老板出差','核心大词上首页','否词专家','祖传老链接','老板的黑卡','Best Seller','一人一个公司','旺季奇迹','前运营背锅','已读不回','老板刚上完培训课','低价螺旋','大小周','同行交流群','双倍提成','免费样品','断货保护','物流专线','财务的算盘','卷王之王','淡季修整','老板画饼'];
const tips=['移速 +18%','射程 +35%','敌群与单笔收益 +25%','每秒恢复 1 点健康','广告费 −20%','随机强化已持武器','20 秒收入翻倍','补货成本 −40%','伤害和移速 +20%','伤害 +65%，消耗 +35%','减免 35% 伤害','自然炮升一级','获得 $5000 周转金，不计利润','自然炮直接进化','已装义体各升一级','30 秒内击杀必出单','免疫一次致命伤','免疫下一次受伤','获得 $3000，每 30 秒火力随机波动','射速翻倍，单价 −40%','立即再选一次，生命上限 −20','伤害 +50%，敌人加速','订单收益 +20%','库存 +80','缺货时自动补货','补货额外送 30 件','广告费返还 15%','暴击伤害翻倍','恢复全部健康','护盾抵挡 5 次伤害'];
const bosses=['建议竞价 · CPC-999','义乌卷王','董事长 · 无限增长'],quotes=['您的竞价缺乏竞争力。','$29.99？我直接包邮。','销售额翻倍了，利润呢？'];
const chats=['老板｜今天怎么还没出单？','采购｜年前肯定来得及。没说哪年。','美工｜再高级一点是多高级？','财务｜你先有个心理准备。','货代｜船到了，你的货没上船。','老板｜这个品先拿三百美金测一下。','运营群｜谁把优惠券叠加了？','仓库｜已送达，正在接收，正在接收……','同行｜不卷了，我只降一美分。','老板｜广告关了能保持销量吗？','人事｜旺季取消双休，收到请回复。','老板｜有空吗？来会议室一下。'];
function select(i){
 id=i;$('pilots').innerHTML=pilots.map(([n,k,col],j)=>'<button class="pilot '+(i===j?'on':'')+'" style="--p:'+col+'" onclick="select('+j+')"><small>0'+(j+1)+' / '+k+'</small>'+n+'</button>').join('');
 $('route').textContent=pilots[i][4]+'　/　'+cash(pilots[i][3]);$('art').style.filter='hue-rotate('+[0,205,275][i]+'deg)';
}
function modeText(){$('mode').innerHTML=(fast?'速玩　03:00':'标准　12:00')+'　⇄'}
function home(){
 state='home';stick=null;keys={};$('overlay').hidden=$('hud').hidden=true;$('art').hidden=$('home').hidden=$('brand').hidden=false;$('help').textContent='操作指南　?';$('best').textContent='最高净利　'+cash(high);select(id);modeText()
}
home()
function init(){if(!ac&&window.AudioContext)ac=new AudioContext();ac?.resume()}
function sound(){init();enabled=!enabled;if(!enabled)window.speechSynthesis?.cancel();$('audio').textContent='音效 '+(enabled?'ON':'OFF');beep(660)}
function beep(f,d=.09,type='sine',v=.045,end=f*.65){
 if(!enabled||!ac)return;let a=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;a.type=type;a.frequency.setValueAtTime(f,t);a.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);a.connect(g).connect(ac.destination);a.start();a.stop(t+d)
}
function show(mode,title,html,tag='BANTIAN　//　2077'){
 state=mode;keys={};stick=null;$('overlay').hidden=false;$('overlay').innerHTML='<section><small><em>'+tag+'</em></small><h2>'+title+'</h2>'+html+'</section>'
}
function resume(){state='play';$('overlay').hidden=true;keys={};stick=null}
function pause(){
 if(state==='pause')return resume();if(state==='guide')return home();if(!['play','home'].includes(state))return;
 let live=state==='play';
 show(live?'pause':'guide',live?'运营暂停':'上岗指南','<p>WASD / 方向键或拖动画面移动　·　自动锁敌开火<br>空格冲刺穿弹　·　E 发动大招　·　R 选择物流　·　Esc 暂停<br>黄标靠近完成任务，左上开 Case，档案查事件。<br>升级用 1 / 2 / 3 选卡。避开红弹，击败三位首领。</p><p>广告开火扣钱，库存充足才能出单。初始每件 $4，补货按批次核算，成交另扣 $6。<br>资金不足时自然炮仍能打，击杀可捡回少量资金。<br>武器 4 级进化，狙击另需 Sif。义体最多装三种。</p><em>'+pilots[id][0]+' · '+pilots[id][5]+'　'+['10 秒免费极速扫射','减速全场并连续暴击','冻结敌人，释放扫描射线'][id]+'</em><p>'+(live?'销售 '+cash(s.sales)+'　广告 '+cash(s.ads)+'　净利 '+cash(profit())+'<br>'+pairs.filter((_,i)=>link(i)).map(a=>a[2]+' · '+a[3]).join(' / '):'速玩 3 分钟 / 标准 12 分钟，首领战另计。最高净利保存在本机。')+'</p>'+(live?'<button class="primary" onclick="resume()">继续作战</button> <button onclick="home()">放弃本局</button>':'<button class="primary" onclick="home()">返回机库</button>'))
}
function start(){if(!ready){Promise.all([unit.decode(),bug.decode()]).then(()=>{if(ready&&state==="home")start()});return}
 init();resume();$('home').hidden=$('art').hidden=$('brand').hidden=$('chat').hidden=true;$('hud').hidden=false;$('help').textContent='Ⅱ　暂停';
 p={x:0,y:0,hp:100,a:0,dx:1,dy:0};s={lots:[{price:4,count:60}],t:0,stage:0,period:fast?60:240,progress:0,money:pilots[id][3],sales:0,ads:0,stock:60,orders:0,bought:0,cost:0,kills:0,lv:1,xp:0,need:6,spawn:0,foes:[],shots:[],fx:[],history:[],gun:[0,0,0,0,0,1],tool:[0,0,0,0,0,0],cd:Array(9).fill(0),perks:new Set(),dash:0,inv:0,ult:0,power:0,chat:4,msg:0,shield:0,revive:0,shake:0,beat:0,next:0,blue:0,repair:0,boost:0,surge:0,freeze:0,chaos:1,save:0,combo:0};
 officeStart();deploy();hud()
}
const has=i=>+s.perks.has(i),tool=i=>s.tool[i]*(id===2?1.3:1),link=i=>!!(s.tool[pairs[i][0]]&&s.tool[pairs[i][1]]),evolved=i=>s.gun[i]>=4&&(i!==1||tool(1)),maxhp=()=>100-20*has(20),profit=()=>s.sales-6*s.orders-s.cost-s.ads-office.bill;
function notice(str,t=2){$('note').classList.toggle('bossMsg',!!s.boss);$('note').textContent=str;s.msg=t}
function dash(){if(state!=='play'||s.dash>0)return;s.dash=2.2;s.inv=.38;s.rush=.16;beep(450,.2,'triangle',.09,55)}
function ult(){if(state==="play"&&s.ult<=0)office.lastUlt=s.t;supernova()}
function upgrade(){
 s.xp=0;s.lv++;s.need=Math.floor((80+s.lv*10)*(fast?1:Math.min(3.7,1+s.lv*.25)));s.readyAt=s.t+(fast?9:19);
 let pick=a=>a[Math.floor(rand(a.length))],g=[0,1,2,3,4,5].filter(i=>s.gun[i]<4),t=[0,1,2,3,4,5].filter(i=>s.tool[i]<3&&(s.tool[i]||s.tool.filter(Boolean).length<3)),k=perks.map((_,i)=>i).filter(i=>!has(i));
 let opts=[];if(g.length)opts.push(g.includes(id)&&Math.random()<.6?id:pick(g));if(t.length)opts.push(6+pick(t));while(opts.length<3&&k.length)opts.push(12+k.splice(Math.floor(rand(k.length)),1)[0]);while(opts.length<3)opts.push(40);s.opts=opts;
 show('choose','选择强化','<div id="cards" class="row">'+opts.map((i,j)=>{
 let l=i<6?s.gun[i]:s.tool[i-6],combo=i>=6&&i<12?pairs.find(a=>a.slice(0,2).includes(i-6)&&!s.tool[i-6]&&s.tool[a[0]+a[1]-i+6]):null;
 return '<button style="--p:'+([cyan,purple,yellow][i<6?0:i<12?1:2])+'" onclick="choose('+j+')"><small>0'+(j+1)+' / '+(i<6?'武器 LV.'+(l+1):i<12?'义体 LV.'+(l+1):'运营卡')+'</small>'+[...guns,...tools,...perks][i]+'<p>'+(i<12?desc[i]:tips[i-12])+'</p><em style="font-size:13px">'+(combo?combo[2]+' · '+combo[3]:i<6?'进化 / '+evo[i]:'')+'</em></button>'}).join('')+'</div>','LEVEL　'+s.lv+'　//　系统升级');beep(620,.3,'sine',.07,1230)
}
function choose(j){
 if(state!=='choose')return;let i=s.opts[j],k=i-12,old=guns.map((_,n)=>evolved(n)),before=pairs.map((_,n)=>link(n));
 if(i<6)s.gun[i]++;else if(i<12)s.tool[i-6]++;else{
 s.perks.add(k);if(k===5){let n=s.gun.findIndex(x=>x&&x<4);if(n>=0)s.gun[n]++;else s.money+=500}
 card(k);officeCard(k);if(k===6)s.boost=20;if(k===11)s.gun[5]=Math.min(4,s.gun[5]+1);if(k===12)s.money+=5000;if(k===13)s.gun[5]=4;if(k===14)s.tool=s.tool.map(x=>Math.min(3,x*2));if(k===15)s.surge=30;if(k===16)s.revive=1;if(k===17)s.shield++;if(k===18)s.money+=3000;if(k===20){s.xp+=s.need;p.hp=Math.min(p.hp,80)}if(k===23){s.stock+=80;s.lots.push({price:0,count:80})}if(k===28)p.hp=maxhp();if(k===29)s.shield+=5
 }
 resume();let n=old.findIndex((a,b)=>!a&&evolved(b)),m=before.findIndex((a,b)=>!a&&link(b));if(n>=0||m>=0){notice(n>=0?'觉醒 // '+evo[n]:'联动 // '+pairs[m][2]);s.shake=10;burst(p,yellow,36);beep(120,.55,'sawtooth',.07,990)}else beep(840)
}

function spawn(a=rand(tau),r=Math.min(W,H)*.59+rand(95),k=Math.floor(rand(3+Math.min(3,Math.floor(s.t/14)))),boss=false){
 let hp=boss?[3500,8200,15500][s.stage]*(fast?1:1.4):[12,14,22,48,16,63,19,12][k]*(1+s.stage*.65+s.progress/s.period*.4);
 let e={x:p.x+r*cos(a),y:p.y+r*sin(a),k,boss,hp,max:hp,r:boss?70:[13,14,16,22,15,20,15,14][k],speed:boss?63:[53,86,42,39,63,46,47,66][k],cd:1+rand(1),hit:0,a:0};e.born=s.t;s.foes.push(e);return e
}
function burst(o,col,n=9){for(let i=0;i<n;i++){let a=rand(tau),v=40+rand(220);s.fx.push({x:o.x,y:o.y,vx:cos(a)*v,vy:sin(a)*v,col,t:.15+rand(.32)})}}
function label(o,str,col){s.fx.push({x:o.x,y:o.y-14,vx:0,vy:-52,t:.72,str,col})}
function beam(o,b,col,width){s.fx.push({x:o.x,y:o.y,bx:b.x,by:b.y,t:.16,col,width})}
function hurt(n){
 if(s.inv>0||state!=='play')return;s.inv=fast?1.03:.92;if(s.shield){s.shield--;return}
 p.hp-=n*(1-.15*has(41)-.35*has(10));s.combo=0;s.shake=7;beep(125,.23,'sawtooth',.09,32);burst(p,red);
 if(p.hp<=0){if(tool(4)&&s.save<=0){Object.assign(p,s.history[0]||{hp:50});s.save=75-tool(4)*14;p.hp=Math.max(p.hp,30);notice('Keepa // 回溯成功');s.inv=2}else if(s.revive){s.revive--;if(has(37)){s.course=true;notice("不卖货了，改卖课！")}p.hp=50;notice('前运营已背锅')}else finish(false)}
}
function damage(e,n,col){
 if(state!=='play'||e.hp<=0)return;let crit=(s.power>0&&id===1)||Math.random()<.06+.3*active("暴击")+tool(0)*.09+.3*link(0)+(id===1?Math.min(.4,s.combo*.02):0);
 n*=(1+.16*has(30))*s.chaos*(1+.2*has(8)+.65*has(9)+.5*has(21))*(crit?(has(27)?4:2):1);
 n*=(active("狂热8")?3:active("样品")?2:active("塑料")?.5:active("火力")?1.6:1);if(e.boss){let age=s.t-e.born;n=Math.min(n,Math.max(0,e.hp-e.max*Math.max(0,1-age/(6+s.stage*2))))}e.hp-=n;e.hit=.075;if(crit&&Math.random()<.12)label(e,Math.round(n)+'!',yellow);if(e.hp>0)return;
 burst(e,col,e.boss?48:lite?2:4);s.kills++;kill(e,crit);s.xp+=e.boss?6:e.k===5?3:1+tool(2)*.09;s.money+=active("导师")?.535:.035;
 if(s.stock>0&&(s.t-s.income>(s.surge>0?.24:.52)||e.boss)&&(Math.random()<.048*(active("转化")?2:active("抢单")?.5:1)+(e.k===5?.12:0)||s.surge>0||e.boss)){
 if(active("附费"))fee(2);if(s.money<1)badge(2);let sale=20*(active("降价")?.7:1)*(1+.25*has(2)+.2*has(22)-.4*has(19))*(s.boost>0||s.zone&&dist(p,s.zone)<118?2:1);
 s.income=s.t;s.stock--;s.orders++;s.combo++;s.sales+=sale;s.money+=sale-6;s.cost+=s.lots.length?s.lots[0].price:0;if(s.lots.length&&!--s.lots[0].count)s.lots.shift();
 label(e,'+'+cash(sale),green);if(s.t>(s.chime||0)){s.chime=s.t+.12;beep(1020,.13,'sine',.025,1590)};if(s.stock===0)notice('库存清零！按 R 补货')
 }
 if(!e.boss&&e.k===5&&link(1))for(let j=0;j<16;j++)shot(e,j*tau/16,20,purple);
 if(e.boss){s.warning=null;s.stage++;s.progress=0;s.boss=null;s.shots=[];s.shake=14;if(s.stage<3)p.hp=Math.min(maxhp(),p.hp+45);s.money+=250;notice('首领击破　//　健康恢复 +45');beep(88,.7,'triangle',.18,720);if(s.stage===3)finish(true)}
}
function shot(o,a,n,col,enemy=false,target=null){
 let v=enemy?166:630;s.shots.push({x:o.x,y:o.y,vx:cos(a)*v,vy:sin(a)*v,n,col,enemy,target,t:enemy?4:1.45})
}
function fight(dt){
 let targets=s.foes.filter(e=>e.hp>0);for(let e of targets)e.d=dist(e,p);targets.sort((a,b)=>a.d-b.d);let near=targets[0];if(!near)return;p.a=angle(p,near);strike(targets);if(state!=="play")return;
 for(let i=0;i<9;i++){
 s.cd[i]-=dt;let l=i<6?s.gun[i]:[tool(2),+link(2),+link(5)][i-6];if((i===id&&s.lock>s.t)||!l||s.cd[i]>0||near.d>(i===4?108:510+180*has(1)))continue;
 if(active("停火")&&i===id)continue;let free=s.power>0&&id===0,cost=[2,3,2,3,0,0,0,0,0][i]*(id===1?.2:1)*(free?0:1)*(s.old>s.t?.2:1)*(1-.2*has(4)+.35*has(9)-.15*has(26)-.1*tool(5))*(link(3)?.75:1);
 cost*=active("免费")?0:active("狂热8")?5:1;cost*=id===0?.75:1;if(s.money-cost<(id===0?-180:0))continue;s.money-=cost;s.ads+=cost;
 let evoOn=i<6&&evolved(i),n=[9,58,16,38,23,10,10,28,35][i]*(1+(l-1)*.46)*(evoOn?1.6:1),col=[yellow,cyan,purple,'#ff853a',green,cyan,purple,green,cyan][i],aim=(i===3||tool(5)&&near.d>110)?targets.find(e=>e.boss||e.k===5)||near:near,a=angle(p,aim);
 s.cd[i]=[.115,.32,.28,1.64,.23,.38,.9,.5,1.6][i]/((free?2.5:1)*(1+has(19)+.3*has(35))*(id===0?1+Math.min(.45,s.ads/1600):1));
 if(active("机械狗"))s.cd[i]*=2;if(i===0){for(let j=-3-2*evoOn;j<=3+2*evoOn;j++)shot({x:p.x+Math.sign(j)*43,y:p.y+4},a+j*.22,n*1.55,"#ffb523");beep(146,.07,'triangle',.055)}
 else if(i===1||i===8){
 let end={x:p.x+cos(a)*1250,y:p.y+sin(a)*1250};beam(p,end,col,evoOn?22:10);
 for(let e of targets){let b=angle(p,e)-a;if(cos(b)>0&&Math.abs(sin(b)*e.d)<e.r+38+35*evoOn)damage(e,n*(1+tool(1)*.14),col)}
 if(evoOn)beam(aim,{x:aim.x,y:aim.y-900},yellow,26);beep(850,.22,'triangle',.08,85)
 }else if(i===4){for(let e of targets)if(e.d<110)damage(e,n,col);s.shots=s.shots.filter(b=>!b.enemy||dist(p,b)>104||Math.random()>.65)}
 else if(i===2||i===6||i===7){for(let j=0;j<(i===2?l+5+2*evoOn:1);j++){let o=drone(i,j),b=targets[j%Math.min(targets.length,12)];beam(o,b,col,3);damage(b,n,col)}}
 else for(let j=0;j<(evoOn?4:1);j++)shot(p,a+j*1.5,n,col,false,i===3?aim:null)
 }
}
function drone(i,j){let a=s.t*1.8+j*tau/(s.gun[2]+5+2*evolved(2))+i*2;return {x:p.x+cos(a)*84,y:p.y+sin(a)*84}}
function reply(i){
 if(state!=='play')return;$('chat').hidden=true;if(!i){s.shield++;notice('收到 · 护盾 +1')}else{s.ult=0;notice('正在优化 · 大招就绪')}
}
function tick(dt){
 if(state!=='play')return;s.t+=dt;if(!s.boss)s.progress+=dt;
 for(let k of ['inv','dash','ult','power','msg','save','boost','surge','rush','freeze'])s[k]=(s[k]||0)-dt;
 if(s.msg<=0)$('note').textContent='';
 if(s.t>=s.next){s.next=s.t+.1;s.history.push({x:p.x,y:p.y,hp:p.hp});if(s.history.length>50)s.history.shift()}
 if(s.t>=s.beat)music();direct(dt);if(s.t<.78)return;
 $('confirm').hidden=!s.codex;field3(dt);if(state!=="play")return;
 if(s.t>s.hide)$('chat').hidden=true;
 if(has(18)&&Math.floor(s.t/30)!==Math.floor((s.t-dt)/30))s.chaos=.5+rand(1.6);
 if(link(4)&&s.blue<=s.t){s.zone={x:p.x+90,y:p.y+90};s.blue=s.t+20}if(s.blue-s.t<12)s.zone=null;
 p.hp=Math.min(maxhp(),p.hp+dt*(.32+has(3)+tool(3)*.65));
 flight3();
 let x=+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft)+(stick?.dx||0),y=+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)+(stick?.dy||0),len=Math.hypot(x,y);
 if(active("反向")){x=-x;y=-y}if(len){p.dx=x/len;p.dy=y/len}if(len||s.rush>0){let v=dt*(s.rush>0?920:214*(1+.12*has(54)+.18*has(0)+.2*has(8)));p.x+=v*p.dx;p.y+=v*p.dy;if(s.rush>0){burst(p,cyan,3);s.after.push({x:p.x,y:p.y,t:s.t})}}
 if(s.progress>=s.period&&!s.boss){s.boss=spawn(-1.57,Math.min(245,H*.28),s.stage,true);speak(quotes[s.stage]);notice(bosses[s.stage]+' // '+quotes[s.stage],3);beep(99,1,'sawtooth',.09,45)}

 if(s.warning&&s.t>=s.warning.end){if(dist(p,s.warning)<96)hurt(20);burst(s.warning,red,20);s.warning=null}let speed=active("冻结")?0:s.power>0&&id===2?0:s.power>0&&id===1 ? .28:1;
 for(let e of s.foes){
 if(e.hp<=0)continue;let d=dist(e,p),a=e.a=angle(e,p),v=dt*e.speed*speed*(1+.18*has(21));e.hit-=dt;e.cd-=dt*speed;
 if(e.boss||e.k===2) v*=d<165?-.5:d<215?0:1;
 if(d>(e.boss?Math.min(W,H)*.64:Math.max(W,H)*.9)){let back=e.boss?Math.min(W,H)*.38:460;e.x=p.x-cos(a)*back;e.y=p.y-sin(a)*back}
 e.x+=cos(a)*v;e.y+=sin(a)*v;
 if(d<e.r+19)hurt(e.boss?19:6);
 if(e.cd<=0&&d<550){
 if(e.boss){if(e.hp<e.max*.6){s.warning={x:p.x,y:p.y,end:s.t+.95};e.cd=.3}let m=[10,14,20][s.stage];for(let j=0;j<m;j++)shot(e,a+j*tau/m,10,red,true);
 if(!s.stage){let loss=Math.min(18,Math.max(0,s.money));s.money-=loss;s.ads+=loss;beam(e,p,red,3)}
 if(s.stage===1){spawn(rand(tau),280,1);spawn(rand(tau),280,1)}
 if(s.stage===2&&e.hp<e.max*.45)for(let j=-2;j<=2;j++)shot(e,a+j*.14,12,yellow,true);
 e.cd=1.9-.24*s.stage
 }else{if((e.k===2||e.k===5)&&Math.random()<.36){shot(e,a,5,red,true);if(e.k===5&&Math.random()<.24)label(e,"原价 9980",yellow)};if(e.k===4){e.x+=cos(a)*55;e.y+=sin(a)*55}e.cd=2.6}
 }
 }
 if(state!=='play')return;fight(dt);grid();
 for(let b of s.shots){
 let step=dt*(b.enemy?speed:1);b.t-=step;
 if(b.curve>0)b.curve-=dt;else if(b.target&&b.target.hp>0){let a=angle(b,b.target);b.vx=560*cos(a);b.vy=560*sin(a)}
 b.x+=b.vx*step;b.y+=b.vy*step;
 if(b.enemy){if(dist(b,p)<19){hurt(b.n);b.t=0}}
 else {let e=collision(b);if(e){b.t=0;if(b.target){boom(b,56);burst(b,b.col,5);for(let f of s.foes)if(dist(f,b)<105)damage(f,b.n,b.col)}else damage(e,b.n,b.col)}}
 }
 s.foes=s.foes.filter(e=>e.hp>0);s.shots=s.shots.filter(b=>b.t>0);s.fx=s.fx.filter(f=>(f.t-=dt)>0);for(let f of s.fx){f.x+=f.vx*dt;f.y+=f.vy*dt}
 if(s.t>1&&s.t-s.killTime>2&&s.boss){beam(p,s.boss,pilots[id][2],6);damage(s.boss,75+s.lv*11,cyan);s.killTime=s.t}s.shake*=.89;if(state==='play'&&!s.boss&&s.t>s.readyAt&&s.xp>=s.need)upgrade()
}

function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function line(x,y,u,v,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function ring(x,y,r,col,w=1){c.beginPath();c.arc(x,y,r,0,tau);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function poly(col,...a){c.fillStyle=col;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()}
function txt(t,x,y,col,size=14){c.fillStyle=col;c.font='bold '+size+'px Consolas,Microsoft YaHei';c.textAlign='center';c.fillText(t,x,y)}
function glow(col,n=12){c.shadowColor=col;c.shadowBlur=n}
function rain(){
 for(let i=1;i<120;i++){let x=(i*137.37+W-(wall*98)%W)%W,y=(i*233.84+wall*(375+i))%H;line(x,y,x-4,y+15,'#bcfaff27')}
}
const floor=new Image();floor.src='arena.png';function road(){if(floor.naturalWidth){let size=910;for(let i=Math.floor((p.x-W/2-40)/size);i<=(p.x+W/2+40)/size;i++)for(let j=Math.floor((p.y-H/2-40)/size);j<=(p.y+H/2+40)/size;j++){c.save();c.translate(i*size,j*size);c.scale(i%2?-1:1,j%2?-1:1);c.drawImage(floor,i%2?-size:0,j%2?-size:0,size+1,size+1);c.restore()}rect(p.x-W/2-40,p.y-H/2-40,W+80,H+80,['#00091239','#24073436','#54001a38'][s.stage]||'#0004');return}
 let base=['#081622','#161629','#241222'][s.stage]||'#091521';rect(p.x-W/2-30,p.y-H/2-30,W+60,H+60,base);
 for(let i=Math.floor((p.x-W/2)/420)-1;i<=(p.x+W/2)/420+1;i++)for(let j=Math.floor((p.y-H/2)/330)-1;j<=(p.y+H/2)/330+1;j++){
 c.save();c.translate(i*420,j*330);let col=(i+j)%2?'#ff276b':'#1ceafa';
 rect(2,2,416,326,'#0002');for(let k=0;k<6;k++)line(0,55*k,420,55*k,'#87eaff0b');for(let k=0;k<7;k++)line(60*k,0,60*k,330,'#87eaff0b');
 rect(0,0,420,64,'#020814a6');rect(0,4,420,3,col+'40');rect(0,58,420,2,col+'60');
 for(let k=0;k<14;k++){rect(k*30,29,18,3,'#aacddd35');rect(9+k*29,67,1,18+(k*13)%52,col+'1f')}
 for(let k=0;k<9;k++)line(305+9*k,307,315+9*k,292,'#ffda4044',4);
 rect(16,92,102,52,'#040b16');rect(18,93,98,2,col+'99');for(let k=0;k<8;k++)rect(22+k*12,99,7,40,'#132335');
 txt(['FBA // 04','坂田物流','AMZ • 77','黑五大促'][Math.abs(i+j*3)%4],282,130,col+'66',21);txt('BANTIAN  /  SECTOR 0'+Math.abs((i+j)%9),281,149,'#badfff42',10);
 let g=c.createRadialGradient(70,60,1,70,60,161);g.addColorStop(0,col+'23');g.addColorStop(1,col+'00');rect(-95,-110,330,340,g);c.restore()
 }
}
function draw(){
 c.clearRect(0,0,W,H);if(['home','guide'].includes(state)){rain();return}
 c.save();c.translate(W/2-p.x+rand(s.shake)-s.shake/2,H/2-p.y+rand(s.shake)-s.shake/2);road();
 if(s.warning){let o=s.warning;ring(o.x,o.y,96,red,3);ring(o.x,o.y,96*(1-clamp(o.end-s.t,0,1)),red,5);txt(['加价','抢购物车','来开会'][s.stage],o.x,o.y-38,yellow,18)}if(s.zone)ring(s.zone.x,s.zone.y,118,green,4);
 if(s.power>0){ring(p.x,p.y,(wall*290)%365,pilots[id][2],3);ring(p.x,p.y,335,'#86faff44',5)}
 for(let o of s.scars){c.globalAlpha=(4-s.t+o.t)*.09;ring(o.x,o.y,13,"#000",18)}c.globalAlpha=1;crowd();effects();
 if(s.gun[4]){ring(p.x,p.y,104,'#50ffbc70',2);for(let i=0;i<s.gun[4]+2;i++){let a=i*tau/(s.gun[4]+2)+wall*3;line(p.x+104*cos(a),p.y+104*sin(a),p.x+104*cos(a+.25),p.y+104*sin(a+.25),green,5)}}
 for(let i of [2,6,7])for(let j=0;j<(i===2?(s.gun[2]?s.gun[2]+5+2*evolved(2):0):i===6?+!!tool(2):+link(2));j++){let o=drone(i,j);ring(o.x,o.y,7,i===7?green:purple,4);rect(o.x-3,o.y-3,6,6,'white')}
 ring(p.x,p.y,39,'#6affff66');pilot();world3();
 if(s.boss){let o=s.boss;rect(o.x-60,o.y-108,120,6,'#001');rect(o.x-60,o.y-108,120*o.hp/o.max,6,red)}if(s.shield)ring(p.x,p.y,43,cyan,2);
 for(let b of s.shots){if(b.enemy){ring(b.x,b.y,5,b.col,5);rect(b.x-2,b.y-2,4,4,'white')}else{line(b.x,b.y,b.x-b.vx*.03,b.y-b.vy*.03,b.col,b.target?7:3);rect(b.x-2,b.y-2,4,4,'white')}}
 for(let f of s.fx){c.globalAlpha=Math.min(1,f.t*6);if(f.str)txt(f.str,f.x,f.y,f.col,17);else if(f.bx!=null){if(!lite)glow(f.col);line(f.x,f.y,f.bx,f.by,f.col,f.width);line(f.x,f.y,f.bx,f.by,'#fff',1.5);glow('',0)}else line(f.x,f.y,f.x+f.vx*.047,f.y+f.vy*.047,f.col,2)}
 c.restore();rain();score();
 if(stick){ring(stick.x,stick.y,55,'#66ffffaa',3);ring(stick.x+stick.dx*38,stick.y+stick.dy*38,15,cyan,6)}
 if(p.hp<28){c.strokeStyle=red;c.lineWidth=9;c.strokeRect(0,0,W,H)}
}
function hud(){
 $('stats').innerHTML='健康 '+Math.ceil(Math.max(0,p.hp))+'　<em>'+cash(s.money)+'</em>　库存 '+s.stock+'<div style="width:'+Math.max(0,p.hp/maxhp()*100)+'%"></div>';
 $('clock').innerHTML=time(s.t)+'<br><small>'+(s.boss?bosses[s.stage]+' '+Math.ceil(s.boss.hp/s.boss.max*100)+'%':['新品推广','同行入场','黑五大促'][s.stage]+'　'+time(s.period-s.progress))+'</small>';
 $('xp').style.width=Math.min(100,s.xp/s.need*100)+'%';
 $('gear').innerHTML='<em>LV.'+s.lv+'　击破 '+s.kills+'　订单 '+s.orders+'　净利 '+cash(profit())+'</em><br>'+guns.map((g,i)=>s.gun[i]?evolved(i)?evo[i]:g+s.gun[i]:'').filter(Boolean).join(' / ')+'<br>'+tools.map((t,i)=>s.tool[i]?t+' '+s.tool[i]:'').filter(Boolean).join(' · ');
 $('dash').textContent=s.dash>0?s.dash.toFixed(1)+' s':'冲刺 ␣';$('ult').textContent=s.ult>0?'E '+Math.ceil(s.ult)+'s':'E '+pilots[id][5];dashboard3()
}
function finish(win){
 if(state!=='play')return;
 let title=profit()<0?'跨境慈善家':!win&&s.stage===2?'黑五受害者':win&&s.stock===0?'库存管理大师':win&&s.ads<100?'亚马逊公务员':s.ads>s.sales*.45?'广告公司年度客户':s.tool.filter(Boolean).length===3?'Excel 之神':win&&p.hp>90?'老板克星':id===1?'两毛战神':profit()>1000?'坂田巴菲特':'运营牛马';
 high=Math.max(high,Math.round(profit()));try{localStorage.cbHighV3=high}catch{}
 s.report=[pilots[id][0]+'　/　'+time(s.t)+'　/　击破 '+s.kills,'订单 '+s.orders+'　 销售额 '+cash(s.sales),'广告 '+cash(s.ads)+'　货本 '+cash(s.cost),'平台配送 '+cash(6*s.orders),'净利润 '+cash(profit()),profit()<0?'养活了整条产业链，除了自己。':win?'老板说，明天目标翻倍。':'老板说，先复盘一下。'];s.title=title;s.win=win;ending3(win);title=s.title;
 show('end',title,'<p>'+s.report.join('<br>')+'</p><button class="primary" onclick="start()">再干一个月</button> <button onclick="saveReport()">保存战报</button> <button onclick="home()">机库</button> <button onclick="archive3()">档案</button>',win?'通关　//　老板已下线':'账号停用　//　运营结束')
}
function saveReport(){
 let el=document.createElement('canvas');el.width=850;el.height=1080;let ctx=el.getContext('2d');ctx.fillStyle='#061425';ctx.fillRect(0,0,850,1080);ctx.textAlign='center';
 ['跨境幸存者   //   2077',s.win?'运营通关':'账号停用',s.title,...s.report].forEach((t,i)=>{ctx.fillStyle=i===2?yellow:i===7?green:cyan;ctx.font='bold '+(i===2?70:34)+'px Microsoft YaHei';ctx.fillText(t,425,115+i*107,790)});
 let a=document.createElement('a');a.download='跨境幸存者-'+s.title+'.png';a.href=el.toDataURL();a.click()
}
onkeydown=e=>{if(e.repeat)return;if(state==="archive"&&e.code==="Escape")return $("return3").click();if(state==="shipping"&&e.code==="Escape")return resume();if(["decision","shipping"].includes(state)&&/^[123]$/.test(e.key))return (state==="decision"?decide3:order3)(+e.key-1);keys[e.code]=true;if(e.code==='Escape')pause();else if(state==='choose'&&'123'.includes(e.key)&&e.key.length===1)choose(+e.key-1);else if(state==='play'){if(e.code==='Space'){e.preventDefault();dash()}if(e.code==='KeyE')ult();if(e.code==='KeyR')supply()}};
onkeyup=e=>delete keys[e.code];onblur=()=>{keys={};stick=null;if(state==='play')pause()};
cv.onpointerdown=e=>{if(state==='play'){cv.setPointerCapture(e.pointerId);stick={id:e.pointerId,x:e.clientX/Z,y:e.clientY/Z,dx:0,dy:0}}};
cv.onpointermove=e=>{if(stick?.id===e.pointerId){let x=e.clientX/Z-stick.x,y=e.clientY/Z-stick.y,l=Math.max(36,Math.hypot(x,y));stick.dx=x/l;stick.dy=y/l}};
cv.onpointerup=cv.onpointercancel=e=>{if(stick?.id===e.pointerId)stick=null};
function frame(t){
 let dt=Math.min(.08,(t-previous)/1000);previous=t;wall=t/1000;
 if(dt>.039&&++slow>55)lite=true;if(state==='play'){while(dt>0&&state==='play'){tick(Math.min(dt,.018));dt-=.018}if(state==='play'&&wall>(s.ui||0)){hud();s.ui=wall+.09}}
 draw();requestAnimationFrame(frame)
}
window.addEventListener('load',()=>requestAnimationFrame(frame))
