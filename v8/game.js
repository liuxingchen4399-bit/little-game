'use strict';
const $=id=>document.getElementById(id),cv=$('world'),c=cv.getContext('2d'),tau=Math.PI*2,rand=n=>Math.random()*n,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),cos=Math.cos,sin=Math.sin,clamp=(x,a,b)=>Math.min(b,Math.max(x,a)),cash=n=>'$'+Math.round(n).toLocaleString('en-US'),time=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':');
const cyan='#45faff',red='#ff395b',yellow='#edff32',purple='#c084ff',green='#61ffab';
let W,H,Z,fast=true,id=0,state='home',s,p,keys={},stick,ac,enabled=true,previous=0,wall=0,high=0;
try{high=+localStorage.cbHighV8||0}catch{}
function resize(){
 let vw=Math.round(window.visualViewport?.width||innerWidth),vh=Math.round(window.visualViewport?.height||innerHeight);
 Z=clamp(Math.min(vw/1080,vh/680),.64,1.6);W=vw/Z;H=vh/Z;
 let scale=Math.min(1,Math.sqrt(1600000/Math.max(1,vw*vh)));
 cv.width=Math.round(vw*scale);cv.height=Math.round(vh*scale);
 c.setTransform(cv.width/W,0,0,cv.height/H,0,0);frame.refresh8=true;
 if(typeof updateRotateHint8==='function')updateRotateHint8()
}
onresize=()=>scheduleResize8();
window.addEventListener('orientationchange',()=>scheduleResize8());
window.visualViewport?.addEventListener('resize',()=>scheduleResize8());
resize()
const pilots=[['坂田赌神','WHALE',red,10000,'广泛加特林 · 越烧越快','老板的黑卡'],['雷电剑仙','RAIJIN',cyan,1000,'穿透狙击 · 点击成本 −80%','万词归宗'],['算法先知','ORACLE',purple,3000,'无人机群 · 义体效果强化','CTRL+A 删除']];
const guns=['广泛加特林','精准狙击','自动无人机','ASIN 导弹','否词护盾','自然流量炮'],evo=['全站流量风暴','SKAG 天基炮','无限蜂群','竞品歼灭矩阵','绝对流量隔离','Best Seller 神环'],tools=['Helium 10','Sif','卖家精灵','领星 ERP','Keepa','SparkX'],desc=['扇形弹幕撕开敌群','穿透整条直线，满级配 Sif 进化','环绕机体，自动齐射','追踪精英，范围爆破','切割近敌并清除红弹','零成本自动射击','扫描弱点，暴击率提高','预警敌人，增强穿透伤害','侦察蜂群额外射击并搜集经验','每隔数秒修复账号，补货降价','致命伤回到 5 秒前，冷却随等级缩短','优先高价值目标，降低广告费'];
const pairs=[[0,1,'全知之眼','暴击率 +30%'],[1,2,'同行研究员','猎杀精英触发弹幕'],[3,5,'全自动运营','分身同步开火'],[3,4,'财务纠错','返还 25% 广告费'],[0,2,'蓝海猎人','定时生成双倍收益圈'],[1,5,'精准托管','周期性扫射密集区']];
const perks=['瑞幸冰美式','双显示器','美国人起床了','今天不改 Listing','两毛捡漏','交接文档','竞品断货','工厂是我二舅','老板出差','核心大词上首页','否词专家','祖传老链接','老板的黑卡','Best Seller','一人一个公司','旺季奇迹','前运营背锅','已读不回','老板刚上完培训课','低价螺旋','大小周','同行交流群','双倍提成','免费样品','断货保护','物流专线','财务的算盘','卷王之王','淡季修整','老板画饼'];
const tips=['移速 +18%','射程 +35%','敌群与单笔收益 +25%','每秒恢复 1 点健康','广告费 −20%','随机强化已持武器','20 秒收入翻倍','补货成本 −40%','伤害和移速 +20%','伤害 +65%，消耗 +35%','减免 35% 伤害','自然炮升一级','获得 $5000 周转金，不计利润','自然炮直接进化','已装义体各升一级','30 秒内击杀必出单','免疫一次致命伤','免疫下一次受伤','获得 $3000，每 30 秒火力随机波动','射速翻倍，单价 −40%','伤害与射速 +18%，生命上限 −20','伤害 +50%，敌人加速','订单收益 +20%','库存 +80','缺货时自动补货','补货额外送 30 件','广告费返还 15%','暴击伤害翻倍','恢复全部健康','护盾抵挡 5 次伤害'];
const bosses=['建议竞价 · CPC-999','义乌卷王','董事长 · 无限增长'],quotes=['您的竞价缺乏竞争力，建议降低竞价。','$29.99？我直接包邮。','销售额翻倍了，利润呢？'];
const chats=['老板｜今天怎么还没出单？','采购｜年前肯定来得及。没说哪年。','美工｜再高级一点是多高级？','财务｜你先有个心理准备。','货代｜船到了，你的货没上船。','老板｜这个品先拿三百美金测一下。','运营群｜谁把优惠券叠加了？','仓库｜已送达，正在接收，正在接收……','同行｜不卷了，我只降一美分。','老板｜广告关了能保持销量吗？','人事｜旺季取消双休，收到请回复。','老板｜有空吗？来会议室一下。'];
function select(i){
 id=i;$('pilots').innerHTML=pilots.map(([n,k,col],j)=>'<button class="pilot '+(i===j?'on':'')+'" style="--p:'+col+'" onclick="select('+j+')"><small>0'+(j+1)+' / '+k+'</small>'+n+'</button>').join('');
 $('route').textContent=pilots[i][4]+'　/　'+cash(mode5===3?450:pilots[i][3])+"　·　"+modeDesc5[mode5];$('art').style.filter='hue-rotate('+[0,205,275][i]+'deg)';
}
function home(){
 $('inbox86').hidden=$('draft85').hidden=$('radio85').hidden=true;
 $('receipt87').hidden=true;$('cut8').hidden=true;$('gossip8').hidden=$('tip85').hidden=true;state='home';stick=null;keys={};$('overlay').hidden=$('hud').hidden=true;$('boardBtn8').hidden=true;$('art').hidden=$('home').hidden=$('brand').hidden=false;$('help').textContent='操作指南　?';$('best').textContent='最高净利　'+cash(high);select(id);modeText()
}
function init(){if(!boot86.code)return;try{if(!ac&&window.AudioContext)ac=new AudioContext();ac?.resume().catch(()=>{});mix7()}catch{enabled=false}}
function sound(){init();enabled=!enabled;mix7();if(!enabled)window.speechSynthesis?.cancel();$('audio').textContent='音效 '+(enabled?'ON':'OFF');beep(660)}
function beep(f,d){uiSound7(f)}
function show(mode,title,html,tag='BANTIAN　//　2077'){
 $('inbox86').hidden=$('draft85').hidden=$('radio85').hidden=true;$('overlay').classList.toggle('half86',false);$('receipt87').hidden=true;$('cut8').hidden=true;$('gossip8').hidden=true;state=mode;keys={};stick=null;$('overlay').hidden=false;$('overlay').innerHTML='<section><small><em>'+tag+'</em></small><h2>'+title+'</h2>'+html+'</section>';$('overlay').scrollTop=0
}
function resume(){document.activeElement?.blur();state='play';$('overlay').hidden=true;keys={};stick=null}
function start(){if(!boot86.ok)return boot86.request()
 $('cut8').hidden=true;init();tryLandscape8();resume();$('home').hidden=$('art').hidden=$('brand').hidden=$('chat').hidden=true;$('hud').hidden=false;$('boardBtn8').hidden=false;$('help').textContent='Ⅱ　暂停';
 p={x:0,y:0,hp:200,a:0,dx:1,dy:0};s={lots:[{price:4,count:60}],t:0,stage:0,period:fast?60:240,progress:0,money:pilots[id][3],sales:0,ads:0,stock:60,orders:0,bought:0,cost:0,kills:0,lv:1,xp:0,need:need8(1),spawn:0,foes:[],shots:[],fx:[],history:[],gun:[0,0,0,0,0,1],tool:[0,0,0,0,0,0],cd:Array(9).fill(0),perks:new Set(),dash:0,inv:0,ult:0,power:0,chat:4,msg:0,shield:0,revive:0,shake:0,beat:0,next:0,blue:0,repair:0,boost:0,surge:0,freeze:0,chaos:1,save:0,combo:0};
 officeStart();reset4();$('inbox86').dataset.key='';deploy();init5();syncXP8();hud();tip85('冲刺就绪免费 · 冷却时再按每次扣公司 $50',4200)
}
const has=i=>+s.perks.has(i),tool=i=>s.tool[i]*(id===2?1.3:1),link=i=>!!(s.tool[pairs[i][0]]&&s.tool[pairs[i][1]]),evolved=i=>s.gun[i]>=4&&(i!==1||tool(1)),maxhp=()=>Math.max(50,base6()-20*has(20)-(v?.reduce||0)),profit=()=>s.sales-6*s.orders-s.cost-s.ads-office.bill;
function notice(str,t=2){$('note').classList.toggle('bossMsg',!!s.boss);$('note').textContent=str;s.msg=t}
function dash(){
 if(state!=='play')return;
 if(s.rush>0||v.cut8>wall)return
 const paid=s.dash>0
 if(paid){
  if(s.money<50)return tip85('超频需 $50 · 资金不足，等待免费冲刺')
  s.money-=50;office.bill+=50;label(p,'超频 −$50',yellow)
 }
 s.refund85=0
 let x=+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft)+(stick?.dx||0),y=+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)+(stick?.dy||0),len=Math.hypot(x,y);
 if(active("反向")){x=-x;y=-y}
 if(len){p.dx=x/len;p.dy=y/len}
 s.dash=dashCooldown8();
 if(!paid){s.inv=Math.max(s.inv,.5);v.decoy=tool(7)?s.t+Math.min(.8,tool(7)):0}s.rush=.19*(1+.3*!!tool(6)+.3*active("咖啡"));
 dashStart8();dashButton85();
 boom(p,own6(6)?160:100,id,.28);s.after.push({x:p.x,y:p.y,t:s.t});dashSound7(p.dx*.5)
}
function ult(){if(state==="play"&&s.ult<=0)office.lastUlt=s.t;supernova()}
function upgrade(){
 s.xp=Math.min(s.need*.25,s.xp-s.need);let h=maxhp();s.lv++;p.hp+=maxhp()-h;s.need=need8(s.lv);s.readyAt=s.t+14;v.npc=Math.max(v.npc,s.t+10);promote5();v.picks85=(v.picks85||0)+1;if(v.picks85===1)offer4();else{draftState85();checkpoint5()}
}
function choose(j){
 if(state!=='play'||v.tab86!=='draft'||!v.picks85||!Number.isInteger(s.opts[j])||v.cut8>wall)return;
 applyPick85(j);v.picks85--;s.opts=[];document.activeElement?.blur()
 if(v.picks85)offer4();else{draftState85();checkpoint5()}
}
function applyPick85(j){
 v.npc=Math.max(v.npc,s.t+10);let i=s.opts[j],k=i-12,old=guns.map((_,n)=>evolved(n)),before=pairs.map((_,n)=>link(n));
 gain5(j);remember4(i);if(i>=100)return equip4(i);if(i<6)s.gun[i]++;else if(i<12)s.tool[i-6]++;else{
 s.perks.add(k);if(k===5){let n=s.gun.findIndex(x=>x&&x<4);if(n>=0)s.gun[n]++;else s.money+=500}
 card(k);card6(k);officeCard(k);if(k===6)s.boost=20;if(k===11)s.gun[5]=Math.min(4,s.gun[5]+1);if(k===12)s.money+=5000;if(k===13)s.gun[5]=4;if(k===14)s.tool=s.tool.map(x=>Math.min(3,x*2));if(k===15)s.surge=30;if(k===16)s.revive++;if(k===17)s.shield++;if(k===18)s.money+=3000;if(k===20){v.damage+=.18;v.cool+=.18;p.hp=Math.min(p.hp,maxhp())}if(k===23){s.stock+=80;s.lots.push({price:0,count:80})}if(k===28)p.hp=maxhp();if(k===29)s.shield+=5
 }
 let n=old.findIndex((a,b)=>!a&&evolved(b)),m=before.findIndex((a,b)=>!a&&link(b));if(n>=0||m>=0){notice(n>=0?'觉醒 // '+evo[n]:'联动 // '+pairs[m][2]);s.shake=10;burst(p,yellow,36);beep(120,.55,'sawtooth',.07,990)}else beep(840)
}

function spawn(a=rand(tau),r=Math.min(W,H)*.59+rand(95),k=Math.floor(rand(3+Math.min(5,Math.floor(s.t/18)))),boss=false){
 let pr=boss?1:pressure8()
 let hp=boss?[4500,9800,18500][s.stage]*(fast?1:1.4):[13,15,24,52,18,68,21,14][k]*(1+s.stage*.6+s.progress/s.period*.35)*pr;
 let spMul=boss?1:Math.min(1.36,1+(pr-1)*.11)
 let e={x:p.x+r*cos(a),y:p.y+r*sin(a),k,boss,hp,max:hp,r:boss?70:[13,14,16,22,15,20,15,14][k],speed:(boss?70:[54,88,45,41,65,48,49,68][k])*spMul,cd:1+rand(1),hit:0,a:0};if(boss)e.hp=e.max*=1+.4*v.round+.1*(v.month-1);e.born=s.t;s.foes.push(e);return e
}
function burst(o,col,n=9){for(let i=0;i<n;i++){let a=rand(tau),v=40+rand(220);s.fx.push({x:o.x,y:o.y,vx:cos(a)*v,vy:sin(a)*v,col,t:.15+rand(.32)})}}
function label(o,str,col){s.fx.push({x:o.x,y:o.y-14,vx:0,vy:-52,t:.72,str,col})}
function beam(o,b,col,width){s.fx.push({x:o.x,y:o.y,bx:b.x,by:b.y,t:.16,col,width})}
function hurt(n,source='同行攻击',dir){
 if(paying5()||s.inv>0||v.decoy>s.t||state!=='play')return;s.inv=mode5===2?1.0:duel5()?.78:.68;if(s.shield){s.shield--;if(has(76))s.shots=s.shots.filter(b=>!b.enemy||dist(p,b)>180);shieldSound7();return}
 v.cause=duel5()?(guards[s.boss.side]):s.boss?bosses[s.stage]:"同行围攻";let hit=n*(1-.15*has(41)-.35*has(10));const before=Math.ceil(p.hp);p.hp-=hit;s.ui=0;v.lastHit85={before,source,dir,hit:Math.round(hit),t:s.t};
 const hits=v.hits87??=[];hits.push(v.lastHit85);if(hits.length>4)hits.shift()
 label(p,'−'+Math.round(hit)+' HP',red);if(p.hp<maxhp()*.15&&!v.alarm85){v.alarm85=true;tone7('sine',145,44,.55,.25,0,0,'alerts')}if(v.bounty8?.kind===3)v.bounty8.safeAt=s.t;if(has(76))s.shots=s.shots.filter(b=>!b.enemy||dist(p,b)>150);s.combo=0;s.shake=7;hurtSound7();burst(p,red);
 if(p.hp<maxhp()*.22&&v.staff.includes(2)&&s.t>=(v.undo7||0)){v.undo7=s.t+60;p.hp=Math.min(maxhp(),p.hp+65);s.shots=s.shots.filter(b=>!b.enemy);notice("Ctrl+Z · 撤回伤害 +65")}revive4();if(p.hp<=0){if(tool(4)&&s.save<=0){Object.assign(p,s.history[0]||{hp:50});s.save=75-tool(4)*14;p.hp=Math.max(p.hp,30);notice('Keepa // 回溯成功');s.inv=2}else if(s.revive){s.revive--;if(has(37)){s.course=true;notice("不卖货了，改卖课！")}p.hp=has(70)?80:50;notice('前运营已背锅')}else finish(false)}
}
function damage(e,n,col,chainDepth=0,stored=false){
 if(state!=='play'||e.hp<=0)return;let crit=(s.power>0&&id===1)||(v.guarCrit8>s.t)||Math.random()<.06+.3*active("暴击")+tool(0)*.09+.3*link(0)+(id===1?Math.min(.4,s.combo*.02):0)+(s.chain>=100?.15:0);
 if(!stored){n*=(1+.16*has(30))*s.chaos*(1+.2*has(8)+.65*has(9)+.5*has(21))*(crit?(has(27)?4:2):1);
 n*=(v.weak&&duel5()?1.25:1)*power5(e)*v.damage*(1+.03*tool(15))*(combo4(6,1,2)&&e.boss?1.6:1)*(s.stock?1:.8)*(e.vuln8>s.t?1.25:1)*(v.overclock8>s.t?1.15:1)*(v.ragePoor8>s.t?1.15:1);n*=(active("狂热8")?3:active("样品")?2:active("塑料")?.5:active("火力")?1.6:active("面子成功")?1.45:1);n=gate6(e,hit7(e,n));if(e.boss)n=armor85(e,phases8(e,n));}else crit=false;count5(e,n);e.hp-=n;e.hit=.075;
 if(!e.boss&&!e.fixed&&e.k!==3&&!(e.mods7&&s.t-e.born<2)){let ka=angle(p,e),kf=crit?150:42;e.kx=(e.kx||0)+cos(ka)*kf;e.ky=(e.ky||0)+sin(ka)*kf}
 if(crit&&n>40&&(!v.heavy8||s.t-v.heavy8.t>.22)){v.heavy8={x:e.x,y:e.y,t:s.t,a:angle(p,e)};if((e.boss||e.mods7)&&!v.low)v.freeze5=Math.max(v.freeze5||0,wall+.025)}
 if(crit&&(n>160||s.fx.length<28&&Math.random()<.22)){s.fx.push({x:e.x+(rand(16)-8),y:e.y-16,vx:0,vy:-62,t:.62,maxT:.62,str:Math.round(n)+(n>180?'★':'!'),col:n>180?'#ffae38':yellow,big:n>180?24:19})}
 if(e.hp>0)return;
 if(revive7(e))return;if(e.sos87)rescueKill87(e);if(e.turret85){s.shield++;label(e,'炮台击破 · 护盾 +1',green)}break7(e);burst(e,col,e.boss?48:e.pirate8?24:lite?2:4);s.kills++;kill(e,crit);after4(e);drop6(e);rewardXP8(e);autoBlast8();
 if(s.dash>0){let reduction=Math.min(.6-(s.refund85||0),e.pirate8||e.mods7?.35:.025);s.refund85=(s.refund85||0)+reduction;s.dash-=reduction}
 if(e.pirate8&&typeof onPirateKill8==='function')onPirateKill8(e);
 if(!e.boss&&chainDepth<1&&(crit||s.surge>0)&&Math.random()<.24&&(v.popFrame8!==s.t?(v.popFrame8=s.t,v.popCnt8=0,true):++v.popCnt8<=2)){
  boom(e,68,id,.24)
  for(let f of s.foes)if(f!==e&&f.hp>0&&dist(f,e)<78)damage(f,f.boss||f.fixed?Math.min(90,Math.max(18,e.max*.38)):Math.max(18,f.max*.38),col,chainDepth+1)
 }
 s.money+=(active("导师")?.535:.035)*(v.zone===5?2:1)+(e.vuln8>s.t?4:0);
 if(!duel5()&&s.stock>0&&(s.t-s.income>(s.surge>0?.22:.52)||e.boss)&&(Math.random()<.048*conversion6()*v.rate*(1+.3*tool(17))*(v.zone===4?1.35:1)*stage1Rate8()*(active("转化")?2:active("抢单")?.5:1)*(active("乐捐转化")?.85:1)*(active("误抓转化")?1.1:1)+(e.k===5?.12:0)||s.surge>0||e.boss)){
 if(active("附费"))fee(2);if(s.money<1)badge(2);let sale=20*(v.cycle>=3?1.2:1)*(v.rank<=5000?1.1:1)*(v.laHot8>s.t?1.25:1)*(active("降价")?.7:1)*(active("高手收益")?1.2:1)*(1+.25*has(2)+.2*has(22)-.4*has(19))*(s.boost>0||s.zone&&dist(p,s.zone)<118?2:1);
 sales8(e,sale*(v.king87>s.t?1.3:1))
 }
 if(!e.boss&&e.k===5&&link(1))for(let j=0;j<16;j++)shot(e,j*tau/16,20,purple);
 if(e.side!=null){win4(e);return}if(e.boss){defeat5();s.warning=null;s.boss=null;s.shots=[];s.shake=14;if(s.stage<3)p.hp=Math.min(maxhp(),p.hp+45);s.money+=250;notice('首领击破　//　健康恢复 +45');beep(88,.7,'triangle',.18,720);}
}
function warnElite88(o){v.eliteAlert88={dir:angle(p,o),end:s.t+.74}}
function shot(o,a,n,col,enemy=false,target=null){
 if(enemy&&o.mods7&&(Math.abs(o.x-p.x)>W/2||Math.abs(o.y-p.y)>H/2))warnElite88(o)
 let v=enemy?166:630;if(enemy)n=Math.max(n,o.boss?(o.side!=null&&o.side<6?12:20):o.mods7?30:12);s.shots.push({source85:enemy?(o.boss?'首领弹幕':o.mods7?'精英弹幕':'敌方射击'):null,x:o.x,y:o.y,vx:cos(a)*v,vy:sin(a)*v,n,col,enemy,target,t:enemy?4:1.45})
}
function fight(dt){
 let targets=s.foes.filter(e=>e.hp>0);for(let e of targets)e.d=dist(e,p);targets.sort((a,b)=>(a.unit?-220:0)+a.d-b.d+(b.unit?220:0));let near=targets[0];if(!near)return;p.a=angle(p,near);strike(targets);if(state!=="play")return;
 for(let i=0;i<9;i++){
 s.cd[i]-=dt;let l=i<6?s.gun[i]:[tool(2),+link(2),+link(5)][i-6];if((i===id&&s.lock>s.t)||!l||s.cd[i]>0||near.d>(i===4?108:510+180*has(1)+76*has(64)+(own6(14)?60:0)))continue;
 if(active("停火")&&i===id)continue;let free=duel5()||paying5()||s.power>0&&id===0,cost=[2,3,2,3,0,0,0,0,0][i]*(id===1?.2:1)*(free?0:1)*(s.old>s.t?.2:1)*(1-.2*has(4)+.35*has(9)-.15*has(26)-.1*tool(5))*(link(3)?.75:1);
 cost*=v.ads*(active("会员日")?1.4:1);cost*=active("免费")?0:active("狂热8")?5:1;cost*=id===0?.75:1;cost*=.32;if(cost>0&&s.money-cost<(id===0?-180:0))continue;s.money-=cost;s.ads+=cost;
 let evoOn=i<6&&evolved(i),n=[9,58,16,38,23,10,10,28,35][i]*(1+(l-1)*.46)*(evoOn?1.6:1),col=[yellow,cyan,purple,'#ff853a',green,cyan,purple,green,cyan][i],aim=(i===3||tool(5)&&near.d>110)?targets.find(e=>e.boss||e.k===5)||near:near,a=angle(p,aim);
 if(i===id){v.muzzle8=s.t;v.aim8=a;fx6(id,aim)}else if(i<6)extraWeapon7(i,aim);s.cd[i]=[.115,.32,.28,1.64,.23,.38,.9,.5,1.6][i]/((free?2.5:1)*(1+has(19)+.3*has(35))*(id===0?1+Math.min(.45,s.ads/1600):1));
 s.cd[i]/=(1+v.cool)*(v.dashOverdrive8>s.t?1.4:1)*(v.overclock8>s.t?1.25:1);if(active("乐捐攻速"))s.cd[i]*=1.14;if(i===5&&v.cycle)s.cd[i]*=.78;if(i===5&&v.rank<=50000)s.cd[i]/=v.rank===1?4:1.2;if(active("机械狗"))s.cd[i]*=2;if(i===0){for(let j=-3-2*evoOn;j<=3+2*evoOn;j++)shot({x:p.x+Math.sign(j)*43,y:p.y+4},a+j*.22,n*1.55,"#ffb523");}
 else if(i===1||i===8){
 let end={x:p.x+cos(a)*1250,y:p.y+sin(a)*1250};beam(p,end,col,evoOn?22:10);
 for(let e of targets){let b=angle(p,e)-a;if(cos(b)>0&&Math.abs(sin(b)*e.d)<e.r+38+35*evoOn)damage(e,n*(1+tool(1)*.14),col)}
 if(evoOn)beam(aim,{x:aim.x,y:aim.y-900},yellow,26)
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
 if(state!=='play')return;s.t+=dt;step5(dt);if(!s.boss&&s.t>=(v.gateCheck85||0)){syncGate85();v.gateCheck85=s.t+1}if(state!=="play")return;
 for(let k of ['inv','dash','ult','power','msg','save','boost','surge','rush','freeze'])s[k]=(s[k]||0)-dt;
 if(s.msg<=0)$('note').textContent='';
 if(s.t>=s.next){s.next=s.t+.1;s.history.push({x:p.x,y:p.y,hp:p.hp});if(s.history.length>50)s.history.shift()}
 direct(dt);collect8();if(s.t<.78)return;
 if(!duel5())tick4(dt);else if(tool(13))boost4();if(state!=="play")return;if(!duel5())field3(dt);if(state!=="play")return;
 if(s.t>s.hide)$('chat').hidden=true;
 if(has(18)&&Math.floor(s.t/30)!==Math.floor((s.t-dt)/30))s.chaos=.5+rand(1.6);
 if(link(4)&&s.blue<=s.t){s.zone={x:p.x+90,y:p.y+90};s.blue=s.t+20}if(s.blue-s.t<12)s.zone=null;
 p.hp=Math.min(maxhp(),p.hp+dt*(.32+has(3)+tool(3)*.65));
 if(!duel5())flight3();
 let x=+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft)+(stick?.dx||0),y=+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)+(stick?.dy||0),len=Math.hypot(x,y);
 if(active("反向")){x=-x;y=-y}if(len){p.dx=x/len;p.dy=y/len}if(len||s.rush>0){let spd=dt*(s.rush>0?1100:214*(1+(own6(5)?.08:own6(3)?.05:0)+(own6(13)?.06:0)+.12*has(54)+.18*has(0)+.2*has(8)+.1*has(74)+(v.ragePoor8>s.t?.12:0)+(s.chain>=30?.08:0))*(active("乐捐移速")?.88:1));p.x+=spd*p.dx;p.y+=spd*p.dy;if(s.rush>0){burst(p,cyan,3);s.after.push({x:p.x,y:p.y,t:s.t})}}
 if(!duel5()&&s.rush<=0){p.x+=(v.beltVx8||0)*dt;p.y+=(v.beltVy8||0)*dt}
 dashTick8(dt);biomeTick8(dt);chainRoute87(dt);hotspotTick8(dt);
 let enter85=entry87();
 if(s.progress>=enter85-5&&!s.boss&&!v.beaten&&v.warnMonth85!==v.month){v.warnMonth85=v.month;tip85('⚠ '+bosses[s.stage]+' 即将登场')}
 if(s.progress>=enter85&&!s.boss&&!v.beaten){v.near=null;s.boss=spawn(-1.57,Math.min(245,H*.28),s.stage,true);s.boss.month=v.month;boss5();bossSound7(s.stage);speak(quotes[s.stage]);notice(bosses[s.stage]+' // '+quotes[s.stage],3);beep(99,1,'sawtooth',.09,45)}

 pressureFire85();if(s.boss)bossTick85(s.boss,dt);if(state!=='play')return;
 if(s.warning&&s.t>=s.warning.end){if(dist(p,s.warning)<96)hurt(duel5()?28:45,'首领重炮',angle(p,s.warning));burst(s.warning,red,20);s.warning=null}let speed=active("冻结")?0:s.power>0&&id===2?0:s.power>0&&id===1 ? .28:1;
 for(let e of s.foes){
 if(e.hp<=0)continue;let d=dist(e,p),decoyTarget=!e.boss&&!e.pirate8&&v.dashDecoy8?.end>s.t&&dist(e,v.dashDecoy8)<340?v.dashDecoy8:null,convoyTarget=!e.boss&&(e.raider8||e.pirate8)&&v.hotspot8?.kind==='convoy'?v.hotspot8:null,aimPt=convoyTarget||decoyTarget||(v.decoy>s.t&&!e.boss?{x:p.x+Math.sign(e.x-p.x)*114,y:p.y}:p),a=e.a=angle(e,aimPt),stepDist=dt*e.speed*speed*(1+.18*has(21));if(e.fixed)stepDist=0;e.hit-=dt;e.cd-=dt*speed;eliteTick7(e,dt);
 if(e.kx||e.ky){let damp=Math.pow(.0008,dt);e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=damp;e.ky*=damp;if(Math.abs(e.kx)+Math.abs(e.ky)<3)e.kx=e.ky=0}
 if(e.pirate8&&convoyTarget){
  let cd=dist(e,convoyTarget),orb=e.pirate8===2?152:134
  if(cd>orb+18){e.x+=cos(a)*stepDist*1.3;e.y+=sin(a)*stepDist*1.3}
  else{let ta=a+(e.orbitDir8||1)*Math.PI/2;e.x+=cos(ta)*stepDist*.75;e.y+=sin(ta)*stepDist*.75}
  if(e.pirate8===2&&e.cd<=0&&d<560){for(let j=-1;j<=1;j++)shot(e,angle(e,p)+j*.22,10+Math.min(10,v.month),red,true);e.cd=2.2}
  if(d<e.r+19)hurt(10+Math.min(12,v.month*1.4),'海盗撞击',angle(p,e));
  continue
 }
 if(!e.boss&&!e.unit&&!e.fixed&&!e.pirate8&&aimPt===p){
  if(e.k===1&&d<245&&d>80&&s.t>=(e.leap85||0)&&!e.wind85){e.wind85=s.t+.68;e.leap85=s.t+4;e.dir85=lead85(e,42)}
  if(e.wind85){a=e.dir85;stepDist=s.t<e.wind85?0:dt*570*speed;if(s.t>e.wind85+.31)e.wind85=0}
  if(e.k===4&&d>95)a+=e.born%2<1?.63:-.63
 }
 if(e.fixed)stepDist=0;if(e.boss||e.k===2||e.k===5) stepDist*=d<165?-.5:d<215?0:1;
 if(!e.fixed&&!e.pirate8&&d>(e.boss?Math.min(W,H)*.64:Math.max(W,H)*.9)){let back=e.boss?Math.min(W,H)*.38:460;e.x=p.x-cos(a)*back;e.y=p.y-sin(a)*back}
 e.x+=cos(a)*stepDist;e.y+=sin(a)*stepDist;
 if(d<e.r+19){let touch=e.boss?35:e.mods7?24:e.k===3?28:e.k===1?20:14;hurt(touch+Math.min(14,(v.month-1)*2),e.boss?'首领撞击':e.mods7?'精英撞击':['点击虫','机械狗','审核无人机','重装坦克','跟卖无人机','培训导师','退货怪','分裂怪'][e.k],angle(p,e))}
 if(e.cd<=0&&d<550){
 if(e.side!=null){rival4(e)}else if(e.turret85){shot(e,a,20,red,true);e.cd=2.6}else if(e.unit){fire6(e)}else if(e.cpc85){fireCpc85(e)}else if(e.boss){pattern5(e);if(e.hp<e.max*.6){s.warning={x:p.x,y:p.y,end:s.t+.88};e.cd=.28}let m=[12,16,22][s.stage],bd=20+Math.min(14,(v.month-1)*1.5);for(let j=0;j<m;j++)shot(e,a+j*tau/m,bd,red,true);
 if(!s.stage){let loss=Math.min(24,Math.max(0,s.money));s.money-=loss;s.ads+=loss;beam(e,p,red,3)}
 if(s.stage===1){spawn(rand(tau),280,1);spawn(rand(tau),280,1);spawn(rand(tau),280,7)}
 if(s.stage===2&&e.hp<e.max*.5)for(let j=-3;j<=3;j++)shot(e,a+j*.13,bd+3,yellow,true);
 e.cd=Math.max(1.05,1.6-.2*s.stage-(e.hp<e.max*.5?.25:0))
 }else{if((e.k===2||e.k===5)&&Math.random()<.78){let sd=12+Math.min(11,2*(v.month-1));shot(e,e.k===2?lead85(e,70):a,sd,red,true);if(e.k===5&&Math.random()<.28)label(e,pick3(['原价 9980','底层逻辑','认知变现','AI 躺赚']),yellow);if(e.k===2&&Math.random()<.12)label(e,pick3(['扫脸认证','KYC 复审','关联警告']),cyan)};if(!e.fixed&&e.k===4){e.x+=cos(a)*60;e.y+=sin(a)*60}e.cd=Math.max(1.75,2.45-s.lv*.02)}
 }
 }
 if(state!=='play')return;team5(dt);fight(dt);grid();
 for(let b of s.shots){
 let step=dt*(b.enemy?speed:1);b.t-=step;
 if(b.seek7>s.t){let a=angle(b,p);b.vx=186*cos(a);b.vy=186*sin(a)}else if(b.curve>0)b.curve-=dt;else if(b.target&&b.target.hp>0){let a=angle(b,b.target);b.vx=560*cos(a);b.vy=560*sin(a)}
 b.x+=b.vx*step;b.y+=b.vy*step;
 if(b.enemy){if(dist(b,p)<19){hurt(b.n,b.source85,Math.atan2(-b.vy,-b.vx));b.t=0}}
 else {let e=collision(b);if(e){b.t=0;if(b.target){boom(b,56);burst(b,b.col,5);for(let f of s.foes)if(dist(f,b)<105)damage(f,b.n,b.col)}else damage(e,b.n,b.col)}}
 }
 s.foes=s.foes.filter(e=>e.hp>0);s.shots=s.shots.filter(b=>b.t>0);s.fx=s.fx.filter(f=>(f.t-=dt)>0);for(let f of s.fx){f.x+=(f.vx||0)*dt;f.y+=(f.vy||0)*dt}
 if(s.t>1&&s.t-s.killTime>4&&s.boss&&!duel5()){beam(p,s.boss,pilots[id][2],4);damage(s.boss,45+s.lv*6,cyan);s.killTime=s.t}s.shake*=.89;if(state==='play'&&!s.boss&&s.progress<178&&s.t>s.readyAt&&!paying5()&&s.xp>=s.need)upgrade()
}

function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function line(x,y,u,v,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function ring(x,y,r,col,w=1){c.beginPath();c.arc(x,y,r,0,tau);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function poly(col,...a){c.fillStyle=col;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()}
function txt(t,x,y,col,size=14){c.fillStyle=col;c.font='bold '+size+'px Consolas,Microsoft YaHei';c.textAlign='center';c.fillText(t,x,y)}
function glow(col,n=12){c.shadowColor=col;c.shadowBlur=n}
function rain(){
 c.beginPath();c.strokeStyle='#bcfaff27';c.lineWidth=1
 for(let i=1;i<90;i++){let x=(i*137.37+W-(wall*98)%W)%W,y=(i*233.84+wall*(375+i))%H;c.moveTo(x,y);c.lineTo(x-4,y+15)}
 c.stroke()
}
const floor=new Image();floor.src='arena.webp';function road(){if(floor.naturalWidth){let size=910;for(let i=Math.floor((p.x-W/2-40)/size);i<=(p.x+W/2+40)/size;i++)for(let j=Math.floor((p.y-H/2-40)/size);j<=(p.y+H/2+40)/size;j++){c.save();c.translate(i*size,j*size);c.scale(i%2?-1:1,j%2?-1:1);c.drawImage(floor,i%2?-size:0,j%2?-size:0,size+1,size+1);c.restore()}rect(p.x-W/2-40,p.y-H/2-40,W+80,H+80,['#00091239','#24073436','#54001a38'][s.stage]||'#0004');return}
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
 c.clearRect(0,0,W,H);if(!s||['home','guide'].includes(state)){rain();return}
 c.save();camera5();c.translate(W/2-p.x+rand(s.shake)-s.shake/2,H/2-p.y+rand(s.shake)-s.shake/2);if(duel5())bossArena8();else{road();ground8();drawBiome8()}explore4();drawHotspot8();drawActionFx8();
 if(s.warning){let o=s.warning;ring(o.x,o.y,48,'#ff173c35',96);txt(['降低竞价','抢购物车','来开会'][s.stage],o.x,o.y-38,yellow,18)}if(s.zone)ring(s.zone.x,s.zone.y,118,green,4);
 if(s.power>0){ring(p.x,p.y,(wall*290)%365,pilots[id][2],3);ring(p.x,p.y,335,'#86faff44',5)}
 for(let o of s.scars){c.globalAlpha=(4-s.t+o.t)*.09;ring(o.x,o.y,13,"#000",18)}c.globalAlpha=1;crowd();effects();drawCores8();
 if(s.gun[4]){ring(p.x,p.y,104,'#50ffbc70',2);for(let i=0;i<s.gun[4]+2;i++){let a=i*tau/(s.gun[4]+2)+wall*3;line(p.x+104*cos(a),p.y+104*sin(a),p.x+104*cos(a+.25),p.y+104*sin(a+.25),green,5)}}
 for(let i of [2,6,7])for(let j=0;j<(i===2?(s.gun[2]?s.gun[2]+5+2*evolved(2):0):i===6?+!!tool(2):+link(2));j++){let o=drone(i,j);ring(o.x,o.y,7,i===7?green:purple,4);rect(o.x-3,o.y-3,6,6,'white')}
 ring(p.x,p.y,39,'#6affff66');compass8();wings4();aura5();pilot();mech8();teamDraw5();paint7();if(!duel5())world3();trim4();draw6();
 paintCombat85();if(s.boss){let o=s.boss;rect(o.x-60,o.y-108,120,6,'#001');rect(o.x-60,o.y-108,120*o.hp/o.max,6,red);for(let f of (o.cpc85?[.42,.60,.80]:o.side===5?[.25,.5,.75]:[.35,.7]))rect(o.x-60+120*f,o.y-110,2,10,yellow)}if(s.shield)ring(p.x,p.y,43,cyan,2);
 for(let b of s.shots){if(!b.enemy&&Math.abs(b.x-p.x)<W/2+45&&Math.abs(b.y-p.y)<H/2+45){line(b.x,b.y,b.x-b.vx*.03,b.y-b.vy*.03,b.col,b.target?7:3);rect(b.x-2,b.y-2,4,4,'white')}}
 for(let f of s.fx){if(f.bx==null&&(Math.abs(f.x-p.x)>W/2+110||Math.abs(f.y-p.y)>H/2+50))continue;c.globalAlpha=Math.min(1,f.t*6);if(f.str){let sz=f.big||17;if(f.maxT&&f.t>f.maxT-.12)sz=Math.round(sz*1.32);txt(f.str,f.x,f.y,f.col,sz)}else if(f.bx!=null){if(!lite&&s.fx.length<42)glow(f.col);line(f.x,f.y,f.bx,f.by,f.col,f.width);line(f.x,f.y,f.bx,f.by,'#fff',1.5);glow('',0)}else line(f.x,f.y,f.x+f.vx*.047,f.y+f.vy*.047,f.col,2)}
 front8();playerBar87();c.restore();atmosphere8();waypoints8();rain();score();rain5();
 if(stick){ring(stick.x,stick.y,55,'#66ffffaa',3);ring(stick.x+stick.dx*38,stick.y+stick.dy*38,15,cyan,6)}
 if(p.hp<maxhp()*.3){c.globalAlpha=.45+.25*sin(wall*5);c.strokeStyle=red;c.lineWidth=18;c.strokeRect(0,0,W,H);c.globalAlpha=1}
 if(p.hp<maxhp()*.16){c.strokeStyle=red;c.lineWidth=9;c.strokeRect(0,0,W,H)}
}
function health86(){
 $('stats').innerHTML='生命 HP '+Math.ceil(Math.max(0,p.hp))+'/'+maxhp()+'<span class="funds85"><em>'+cash(s.money)+'</em> 库存 '+s.stock+'</span><div style="width:'+Math.max(0,p.hp/maxhp()*100)+'%"></div>';
}
function hud(){
 health86()
 $('clock').innerHTML=time(s.t)+'<br><small>'+(s.boss?bosses[s.stage]+' '+Math.ceil(s.boss.hp/s.boss.max*100)+'%':['新品推广','同行入场','黑五大促'][s.stage]+'　'+time(s.period-s.progress))+'</small>';
 const secs=entry87()-s.progress
 if(!s.boss&&!v.beaten&&secs>0&&secs<=5)$('clock').innerHTML='⚠ 首领登场 '+Math.ceil(secs)+'s'
 $('xp').style.width=Math.min(100,s.xp/s.need*100)+'%';
 $('gear').innerHTML='<em>LV.'+s.lv+'　击破 '+s.kills+'　订单 '+s.orders+'　净利 '+cash(profit())+'</em><br>'+guns.map((g,i)=>s.gun[i]?evolved(i)?evo[i]:g+s.gun[i]:'').filter(Boolean).join(' / ')+'<br>'+tools.map((t,i)=>s.tool[i]?t+' '+s.tool[i]:'').filter(Boolean).join(' · ');
 warning87();dashButton85();
 $('ult').textContent=s.ult>0?'E '+Math.ceil(s.ult)+'s':'E '+pilots[id][5];
 $('ult').classList.toggle('readyBtn8',s.ult<=0);dashboard3();hud4();hud5();hud6()
}
function finish(win){
 if(state!=='play')return;
 career5.keepsake7=s.gun.indexOf(Math.max(...s.gun));voice7(win?'mission_completed':'game_over');let title=v.title6|| (profit()<0?'跨境慈善家':!win&&s.stage===2?'黑五受害者':win&&s.stock===0?'库存管理大师':win&&s.ads<100?'亚马逊公务员':s.ads>s.sales*.45?'广告公司年度客户':s.tool.filter(Boolean).length===3?'Excel 之神':win&&p.hp>90?'老板克星':id===1?'两毛战神':profit()>1000?'坂田巴菲特':'运营牛马');
 high=Math.max(high,Math.round(profit()));try{localStorage.cbHighV8=high}catch{}
 s.report=[pilots[id][0]+'　/　'+time(s.t)+'　/　击破 '+s.kills,'订单 '+s.orders+'　 销售额 '+cash(s.sales),'广告 '+cash(s.ads)+'　货本 '+cash(s.cost),'平台配送 '+cash(6*s.orders),'净利润 '+cash(profit()),profit()<0?'养活了整条产业链，除了自己。':win?'老板说，明天目标翻倍。':'老板说，先复盘一下。'];s.title=title;s.win=win;ending3(win);s.report.push("BSR #"+v.rank+" · 风险 "+v.risk+" · 挑战 "+v.cycle+"/6"+(endless?" · 第 "+(v.round+1)+" 年":""));end5();title=s.title;
 $('tip85').hidden=true
 let fatal=''
 if(!win&&v.lastHit85&&p.hp<=0){
  health86()
  const h=v.lastHit85
  fatal='<div class="fatal86"><b>账号健康归零 · '+h.before+' → 0 HP</b><br>'+String(h.source).replace(/[<>&]/g,'')+' −'+h.hit+' HP　护盾 '+s.shield+'　冲刺 '+Math.max(0,s.dash).toFixed(1)+'s<br>公司余额 '+cash(s.money)+' · 资金耗尽不会直接战败</div>'
 }
 if(fatal){
  const rows=v.hits87.slice(0,-1).map(h=>'<span>'+Math.max(0,s.t-h.t).toFixed(1)+' 秒前　'+String(h.source).replace(/[<>&]/g,'')+'　−'+h.hit+' HP</span>')
  if(rows.length)fatal+='<div class="history87">受击记录 · 致命一击前'+rows.join('')+'</div>'
 }
 show('end',title,fatal+'<p>'+s.report.join('<br>')+'</p><button class="primary" onclick="start()">再战一局</button> <button class="shareAct8" onclick="openShare8(\'end\')">分享战绩</button> <button onclick="saveReport()">战报 PNG</button> <button onclick="home()">机库</button> <button onclick="archive3()">档案</button>',win?'通关　//　老板已下线':'账号停用　//　运营结束')
}
function saveReport(){
 let el=document.createElement('canvas');el.width=850;el.height=1450;finishArt8(el.getContext('2d'));let a=document.createElement('a');a.download='跨境幸存者-'+s.title+'.png';a.href=el.toDataURL();a.click()
}
onkeyup=e=>delete keys[e.code];onblur=()=>{keys={};stick=null;if(state==='play')pause()};
cv.onpointerdown=e=>{if(state==='play'&&!stick){cv.setPointerCapture(e.pointerId);stick={id:e.pointerId,x:e.clientX/Z,y:e.clientY/Z,dx:0,dy:0}}};
cv.onpointermove=e=>{if(stick?.id===e.pointerId){let x=e.clientX/Z-stick.x,y=e.clientY/Z-stick.y,l=Math.max(36,Math.hypot(x,y));stick.dx=x/l;stick.dy=y/l}};
cv.onpointerup=cv.onpointercancel=e=>{if(stick?.id===e.pointerId)stick=null};
function frame(t){
 let dt=Math.min(.08,(t-previous)/1000);previous=t;wall=t/1000;
 if(state==='play'&&v.cut8){if(v.cut8>wall)dt=0;else skip8()}if(state==="play"&&v.freeze5>wall)dt=0;if(state==="play"&&v.slow>s.t)dt*=.48;if(dt>.039&&++slow>55)lite=true;if(state==='play'){draftState85(); while(dt>0&&state==='play'&&!(v.cut8>wall)){tick(Math.min(dt,.018));dt-=.018}if(state==='play'&&wall>(s.ui||0)){hud();s.ui=wall+.09}}
 if(state==='play'&&!(v.cut8>wall)||frame.refresh8||frame.mode8!==state||state==='home'&&wall>=(frame.next8||0)){
  draw();frame.mode8=state;frame.refresh8=false;frame.next8=wall+.04
 }
 requestAnimationFrame(frame)
}
