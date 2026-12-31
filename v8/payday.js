'use strict';
const modes5=['打工人','离职单干','老板今天不在','接盘侠','类目巅峰挑战'],modeDesc5=['领底薪和提成 · 实习生随行','无底薪 · 正净利分红 25%','自动补货 · 免广告费 · 无来电','库存 600 · 现金 $450 · 风险 45','直面 BSR 六连战 · 满级主炮'];
const palette5=['#edf7ff','#64ff9c','#41c9ff','#d896ff','#ffd054','#ff5268'],rarity5=['普通','精良','稀有','史诗','传奇','神话'];
const jobs5=['实习生','采购','美工','财务','货代','程序员','广告专家','运营总监'],traits5=['独立扫射，击杀成长','采购成本 −15%','转化 +30%','每分钟抵扣一次费用','运输提速 30%','大招冷却 −25%','广告费 −30%','全队伤害 +30%'];
const story5=['建议竞价 · CPC-999','义乌卷王','董事长 · 无限增长','库容锁链','退货海啸','代运营幻影','财务稽核员','绕港巨轮','黑帽之王','美国品牌堡垒','黑五吞噬者','Amazon 主脑'];
const taunts5=['您的竞价缺乏竞争力，建议降低竞价。','你报成本，我来包邮。','这个月目标翻倍。','预约已满，明年再来。','用了半年，和描述不符。','链接给我，人可以走。','这笔其他费用是什么？','预计到港时间待定。','凌晨三点，购物车没了。','只卖生活方式。','历史最低价还不够低。','系统发现您的生活与工作高度关联。'];
const titles5=['试用运营','正式运营','高级运营','小组长','运营主管','运营经理','运营总监','事业合伙人','独立老板','跨境大亨'],base5=[4500,6000,8000,12000,16000,25000,40000,60000,0,0],rates5=[1,2,3,4,5,6,8,15,0,0];
let mode5=0,career5={xp:0,wealth:0,spent:0,office:0,history:[],runs:[],low:false},pending5=false;
try{Object.assign(career5,JSON.parse(localStorage.cb8career||'{}'))}catch{}
const yuan5=x=>'¥'+Math.round(x).toLocaleString('en-US'),tier5=()=>[5,10,16,23].filter(n=>s.lv>=n).length,duel5=()=>s.boss?.side!=null,paying5=()=>v.payEnd>s.t;
function modeText(){
 $('mode').textContent=modes5[mode5]+'　⇄';$('continue5').hidden=!saved5();
 let bal=Math.max(0,(career5.wealth||0)-(career5.spent||0));
 $('best').textContent='职业 '+careerTitle5()+' · 余额 '+yuan5(bal)+'（累计 '+yuan5(career5.wealth||0)+'）　最高净利 '+cash(high);
 $('mode').title=modeDesc5[mode5]
}
function cycle4(){mode5=(mode5+1)%5;modeText();select(id)}
function init5(){
 Object.assign(v,{month:1,job:mode5===1?8:0,wealth:0,team:[],extraShip:[],auto5:true,totals:{},best:99999,beaten:false,autoSave:8,monthStart:{sales:0,orders:0,ads:0,kills:0,profit:0,cost:0,bill:0},reports:[],dry:0,dryGold:0,loot:[],cards:[],payEnd:0,burst5:0,hit5:0,npc:42+rand(8),scan:27,pointsAt:0,signature5:1,low:false,axingIntro8:true,hrNotified8:null,hold8:null,dashSeq8:0,dashOverdrive8:0,dashZones8:[],dashArcs8:[],dashDecoy8:null,pulseFx8:null,autoBlastAt8:40,hotspot8:null,nextHotspot8:30,hotspotSeq8:0,stage1Zone8:null,lastObjKey8:'',zoneBanner8:null,prevZone8:0});
 pending5=false;office.ask=1e9;office.founder=mode5===1;s.period=180;s.stage=0;v.damage+=career5.office*.04;s.shield+=career5.office;
 if(mode5===3){cargo(540,4);s.money=450;v.risk=45}
 if(mode5===2)v.ads=0;
 if(mode5===4){s.lv=13;s.shield+=6;s.revive+=2;s.gun[id]=4;s.tool[1]=1;v.damage+=.55;v.rush5=2}
 init6();join5(0);setup7();v.target=v.points.find(o=>o.type===5);$('salary5').hidden=true;
 setBoss5();checkpoint5()
}
function setBoss5(){s.stage=(v.month-1)%3;v.round=Math.floor((v.month-1)/12);let i=(v.month-1)%12;bosses[s.stage]=story5[i];quotes[s.stage]=taunts5[i]}
function roll5(){
 v.grades=s.opts.map(i=>{let n=rand(100),g=[28,55,78,93,99,101].findIndex(a=>n<a);return Math.max(g,i<6&&s.gun[i]===3?4:[24,25,26,27,28,43,49,70].includes(i)?3:0)});
 let j=Math.floor(rand(3));v.grades[j]=Math.max(v.grades[j],v.dryGold>=6?4:v.dry>=2?3:0)
}
function fallback5(i){return '坂田 义乌 盐田 华强北 关外 美西 龙岗 龙华 南山 前海'.split(' ')[Math.floor((i-200)/9)]+' · '+'加班餐 备用金 免租券 急救包 黑咖啡 重启键 通行证 充电桩 夜班车'.split(' ')[i%9]}
function extra5(j){return ['',' · 盾 +1',' · 攻击 +5%',' · 攻击 +10% / 冷却清零',' · 攻击 +18% / 复活 +1',' · 攻击 +32% / 双分身'][v.grades[j]]}
function gain5(j){
 let i=s.opts[j],g=v.grades[j],top=Math.max(...v.grades);v.dry=top>=3?0:v.dry+1;v.dryGold=top>=4?0:v.dryGold+1;
 v.cards.push([i,g]);if(g===1)s.shield++;v.damage+=[0,0,.05,.1,.18,.32][g];if(g===3)s.ult=0;if(g===4)s.revive++;if(g===5)v.clones+=2;if(g>=3)impact5(g)
}
function join5(i){
 let a=v.team.find(a=>a.i===i);if(a){a.lv=Math.min(15,a.lv+1);return jobs5[i]+' 升至 LV.'+a.lv}
 v.team.push({i,grade:0,mood:75,x:p.x+95,y:p.y,lv:own6(8)?3:1,next:0,kills:0,hits:0});v.staff.push(i);if(!i)badge(17);
 if(i===1)v.buy*=.85;if(i===2)v.rate+=.3;if(i===3)office.invoice++;if(i===4)v.ship*=.7;if(i===6)v.ads*=.7;if(i===7)v.damage*=1.3;
 if(v.staff.length===3){v.clones++;alert4('三人小组 · 解锁协同分身')}
 if(v.staff.length===8)s.revive++;
 return jobs5[i]+' 已入队'
}

function invite5(){
 if(v.mail86!=null||mode5===2||s.boss||s.t<v.npc||s.progress>132&&!v.beaten||paying5())return;
 let ids=deals3.map((_,i)=>i).filter(i=>!((office.founder||v.staff.includes(4))&&deals3[i][0][0]==='0'));
 let left=ids.filter(i=>!office.asks.has(i));if(!left.length){office.asks.clear();left=ids}
 deal3(pick3(left))
}
const moodDelta7=[5,-9,0]
const hints5={直营:'出现会召集同行的竞对机甲',回血:'健康回满',围攻:'售价翻倍 8 秒，同行围攻',暴击:'10 秒暴击率 +30 个百分点',免费:'10 秒免广告费',补贴:'获得 $100 补贴',盾:'获得护盾',冻结:'全场冻结 4 秒',火力:'10 秒攻击 +60%',独立:'大招立即就绪',双倍:'售价翻倍 10 秒',金榜:'售价翻倍，同行围攻',直问:'返还 $80',提速:'快递加速',折扣:'补货八折',样品:'先双倍伤害，随后减半',发票:'费用抵扣一次',清货:'折价出售 45 件以内',团建:'回血，扣 $60',转化:'转化翻倍 15 秒',导师:'击破收学费',资料:'限时收集任务',公开:'同行蜂拥而入',客服:'尝试解除异常',创业:'启动金 $600，转为老板',注资:'获得 $500，遭遇围攻',查验:'限时查验任务',质检:'压制退货怪',狂热8:'8 秒三倍伤害，五倍广告费',实习:'实习生升级',审计:'扣费 $120',扫描:'拦截扫描器',同行:'遭遇竞对',清屏:'全屏攻击',追船:'追船任务',涨薪:'全员护盾 +3',补货:'库存 +40'};
function deal3(i){
 tone7('triangle',110,260,.28,.09,0,0,'alerts');fx6(16+Number(deals3[i][0][0]));office.deal=i;office.asks.add(i);let [title,...a]=deals3[i],n=+title[0];
 if(n!==0){v.mail86=i;draftState85();checkpoint5();return}
 show('decision',title.slice(2).replaceAll('_',' '),'<div class="menu4">'+a.map((r,j)=>{let [label,k]=r.split(' ');return '<button class="answer5" onclick="decide3('+j+')"><em>0'+(j+1)+'</em>　'+label+'<p>'+(hints5[k]||k)+(v.team.length?'<br>士气 '+(moodDelta7[j]===0?'不变':(moodDelta7[j]>0?'+':'')+moodDelta7[j]):'')+'</p></button>'}).join('')+'</div><p>战场已冻结　/　按 1、2、3 或点击选项回复</p>','<span class="face5">'+face3(n)+names3[n]+'　//　紧急决策</span>');beep(410,.28,'triangle',.1,990);checkpoint5()
}
function decide3(j){
 const live=state==='play'&&v.tab86==='mail'&&v.mail86!=null
 if((!live&&state!=='decision')||![0,1,2].includes(j))return
 if(live){office.deal=v.mail86;v.mail86=null}
 let a=deals3[office.deal],k=a[j+1].split(' ')[1];if(!live)resume();morale7(j);v.npc=s.t+52+rand(14);s.shield+=s.tool[15];s.money+=50*s.tool[12];ping(+a[0][0],apply3(k),true);if(office.founder)v.job=Math.max(v.job,8);s.inv=Math.max(s.inv,1);s.readyAt=Math.max(s.readyAt,s.t+8);draftState85();checkpoint5()
}
const shipments5=()=>[office.ship,...v.extraShip].filter(Boolean);
function order3(i,auto=false,air=false){
 if(!shipping[i]||state!=='play'||!auto&&!air&&v.tab86!=='stock')return
 let q=quote3(i),reason=duel5()?'决斗期间物流冻结':active('停产')?'工厂停产 '+Math.ceil(office.until.停产-s.t)+' 秒':shipments5().length>=3?'在途已满 · 最多 3 批':q.cost>s.money?'资金不足 · 还差 '+cash(q.cost-s.money):''
 if(reason){if(!auto)tip85(reason);return}
 if(!auto&&!confirmQuote88(air?$('air88'):$('choice86').querySelector('[data-route="'+i+'"]'),q))return
 s.money-=q.cost;q.eta=s.t+q.t;q.delay=false;
 if(office.ship)v.extraShip.push(q);else office.ship=q;
 if(!auto){
  if(air){$('air88').hidden=true;v.airAt88=s.t+2}else closeStock88()
  voice7("war_reloading");checkpoint5()
 }if(i===2)badge(27);notice((auto?'自动补货 · ':'')+q.name+' 已发出 · '+q.n+' 件 / '+Math.ceil(q.t)+'s')
}
const menuSpot8=o=>o.type===1||o.type===2||o.type===3||(o.type===0&&[2,6,7,11,12,15,18,19,20,21].includes(o.n));
function contact5(dt=.018){
 if(s.boss)return;
 for(let o of v.points.slice())if(dist(p,o)<65&&[4,5,6].includes(o.type)){if(o.type===5)chest5(o);else collect4(o)}
 let o=v.near;
 if(!o||o.visit87||o.away||dist(p,o)>64||s.t<v.pointsAt||!v.points.includes(o)){v.hold8=null;return}
 if(!menuSpot8(o)){
  o.away=true;v.pointsAt=s.t+1.6;v.hold8=null;collect4(o);return
 }
 if(!v.hold8||v.hold8.o!==o)v.hold8={o,t:0};
 v.hold8.t+=dt;
 if(v.hold8.t<.55)return;
 o.away=true;v.pointsAt=s.t+1.8;v.hold8=null;
 spot4(o)
}
const prizes5=['贝索斯黑卡 · 周转金 $3000','祖传购物车 · 转化 +60%','美西传送门 · 运输减半','金牌导师光环 · 击杀收学费','旺季免死金牌 · 复活 +1','永动广告机 · 广告费减半','工厂亲儿子 · 采购七折','全站秒杀 · 攻击 +35%','数字员工 · 双分身','带薪年假 · 8 层护盾'];
function chest5(o){
 fx6(5);remove4(o);let g=o.grade,i=Math.floor(rand(10)),msg=['补货 40 件','护盾 +3','周转金 $600','永久攻击 +18%',prizes5[i]][g];
 if(g===4){[()=>s.money+=3000,()=>v.rate+=.6,()=>v.ship*=.5,()=>s.course=true,()=>s.revive++,()=>v.ads*=.5,()=>v.buy*=.7,()=>v.damage+=.35,()=>v.clones+=2,()=>s.shield+=8][i]();v.loot.push(i)}
 else [()=>cargo(40),()=>s.shield+=3,()=>s.money+=600,()=>v.damage+=.18][g]();
 s.readyAt=Math.max(s.readyAt,s.t+6);
 burst(o,palette5[g],38);beam(o,p,palette5[g],10);impact5(g);alert4(rarity5[g]+'宝箱　/　'+msg,4);record(6,msg)
}

const phases5=['启动','超频','觉醒','天灾','神陨'],role5=()=>['赤焰重炮','雷霆剑阵','数据黑洞'][id]+' · '+phases5[tier5()];
function promote5(){if([5,10,16,23].includes(s.lv)){impact5(5);s.barrage=true;s.ult=0;s.power=4;s.inv=3;s.flashTitle=s.t+3;notice(role5())}}
function impact5(n){s.shake=v.low?0:6+n*2;v.burst5=s.t+.6;v.freeze5=wall+.065;boom(p,200+n*40,id,.58);beep(110,.32,'triangle',.1,1250)}
function power5(e){return (1+tier5()*.15)*(e.armor>s.t?.18:1)}
function count5(e,n){
 let i=v.source||'主机与义体',a=v.totals[i]??={d:0,k:0};a.d+=Math.min(e.hp,n);if(e.hp<=n)a.k++;
 if(e.boss&&e.hp<=n)impact5(5)
}
function team5(dt){
 for(let [j,a] of v.team.entries()){
 let b=s.t*.92+tau*j/v.team.length;
 a.x+=(p.x+cos(b)*129-a.x)*dt*10;a.y+=(p.y+sin(b)*112-a.y)*dt*10;
 a.mood??=75;a.grade??=0;if(a.slack8>s.t)continue;if(a.i===6&&s.money<=0)a.next-=dt*2;if(a.next>s.t)continue;
 let e=s.boss||s.foes.filter(e=>e.hp>0&&dist(a,e)<440).sort((x,y)=>dist(x,a)-dist(y,a))[0];if(!e)continue;
 a.next=s.t+Math.max(.19,(a.i?.81:.43)-a.lv*.026);let col=palette5[(a.i+2)%6];beam(a,e,col,4);v.source=jobs5[a.i];let hp=e.hp;damage(e,(14+a.lv*9)*(1+.24*(a.grade||0))*(a.route!=null?1.65:1)*(a.heartbreak8?1.25:1),col);a.hits+=Math.min(hp,hp-e.hp);v.source=null;
 let step=a.i===0?55:40;
 if(e.hp<=0&&++a.kills%step===0&&a.lv<12){a.lv=Math.min(12,a.lv+1);label(a,staffName7(a)+' LV.'+a.lv,yellow)}
 }
 if(s.t<v.signature5||s.t<1||!s.foes.length)return;
 let t=tier5(),list=s.foes.filter(e=>e.hp>0).sort((x,y)=>dist(x,p)-dist(y,p));if(!list.length)return;
 v.signature5=s.t+2.1-.24*t;v.source=role5().split(' ')[0];
 let center=s.boss||list[Math.min(4,list.length-1)];
 if(id===2){v.hole={x:center.x,y:center.y,until:s.t+.84};boom(center,140+25*t,2,.7)}
 for(let [j,e] of list.slice(0,7+5*t).entries()){
 if(id===0){boom(e,55+t*12,0,.4,true)}
 if(id===1){let x=e.x+(j%2?1:-1)*130;beam({x,y:e.y-290},e,cyan,9);beam(e,{x:e.x*2-x,y:e.y+290},cyan,3)}
 if(id===2){beam(e,center,purple,4);if(!e.boss){e.x+=(center.x-e.x)*.76;e.y+=(center.y-e.y)*.76}}
 damage(e,28+t*22,pilots[id][2])
 }
 v.source=null
}
function camera5(){
 if(!mix6.shake)s.shake=0;if(!mix6.shake||v.low){s.shake=0;return}
 let z=1+.1*Math.max(0,v.burst5-s.t)-.045*clamp(s.power,0,1);
 c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2,-H/2)
}
function aura5(){

 let col=pilots[id][2],t=tier5(),r=85+10*t;
 c.save();c.translate(p.x,p.y);c.globalCompositeOperation='lighter';
 for(let j=0;j<2+t*2;j++){
 let a=s.t*(j%2?1:-1)+tau*j/(2+t*2);
 c.beginPath();c.arc(0,0,r+j*3,a,a+.8);c.strokeStyle=col+'97';c.lineWidth=2;c.stroke()
 }
 for(let j=0;j<4+t*2;j++){
 c.save();c.rotate(j*tau/(4+t*2)+s.t*.75);c.translate(r+7*sin(s.t*4+j),0);c.rotate(s.t*.45);
 poly(col,0,-19-t*5,-5,9,0,4,5,9);line(0,-15,0,11,'white',2);if(t>1)flare(0,0,20,id);c.restore()
 }
 c.restore();
 if(v.hole?.until>s.t){let {x,y}=v.hole;c.save();c.translate(x,y);c.rotate(s.t*6);c.scale(1,.55);for(let i=0;i<5;i++)ring(0,0,34+i*9,i%2?purple:'#ff45f3',3);c.fillStyle='#090015';c.beginPath();c.arc(0,0,32,0,tau);c.fill();c.restore()}
}
function teamDraw5(){
 for(let a of v.team){
  let col=palette5[a.grade||0],slack=a.slack8>s.t
  flare(a.x,a.y,31,a.i%4);c.drawImage(atlas,0,0,512,490,a.x-22,a.y-22,44,43);ring(a.x,a.y,20,slack?'#8899aa':col,1.5);icon4(a.i,a.x,a.y,24)
  let step=a.i===0?55:40,tag=staffName7(a)+' LV.'+a.lv+(a.i===0&&a.lv<12?' ('+(a.kills%step)+'/'+step+')':'')
  txt(tag,a.x,a.y+31,slack?'#8899aa':col,12)
  if(slack)txt('摸鱼看招聘…',a.x,a.y-26,'#9ab3c7',11)
  else if(a.heartbreak8)txt('情伤爆发 ×1.25',a.x,a.y-26,yellow,11)
 }
 if(s.flashTitle>s.t)txt(role5(),p.x,p.y+166,yellow,32);
 if(s.boss?.armor>s.t){ring(s.boss.x,s.boss.y,100,cyan,5);txt('品牌护盾',s.boss.x,s.boss.y-120,cyan,15)}
}
function arena5(i){
 v.drift=0;
 v.field={x:p.x,y:p.y,foes:s.foes,at:s.t};s.foes=[];s.shots=[];s.fx=[];s.nova=[];s.inv=1;v.near=null;v.duelAt=s.t
}
function leave5(){
 let f=v.field;p.x=f.x;p.y=f.y;s.foes=f.foes;for(let e of s.foes){e.born+=s.t-f.at;if(e.next3)e.next3+=s.t-f.at}v.field=null;s.inv=2;s.shots=[];v.rush5=s.t+3;v.pointsAt=s.t+2;impact5(5)
}
function armor5(e){
 let n=Math.floor(3*(1-e.hp/e.max));if(n===e.round5)return;e.round5=n;e.armor=s.t+1.45;
 if(n){wave(3+2*e.side,2);s.warning={x:p.x,y:p.y,end:s.t+.9}}
}
function boss5(){
 let b=s.boss;b.theme=(v.month-1)%12;
 let pwr=playerPower8(),calm=mode5===2?.72:1
 let mult=40+2.4*Math.min(10,v.month-1)
 b.hp=b.max=Math.round(Math.max(9500+6200*v.month,pwr*mult)*calm*(1+.45*v.round))
 if(v.month===1){b.hp=b.max=Math.round(b.max*1.6);b.cpc85=true;for(let sign of [-1,1]){let t=spawn(0,120,3);Object.assign(t,{turret85:sign,fixed:true,hp:b.max*.045,max:b.max*.045,r:22,x:b.x+sign*103,y:b.y})}}
 b.tier8=threatLabel8(b.max);b.armor=s.t+1.35;s.phase=0;impact5(4)
}
function pattern5(e){
 let i=e.theme,a=e.a;
 if(i>=1){e.round=(e.round||0)+1;if(e.round%2===0){s.warning={x:p.x+p.dx*46,y:p.y+p.dy*46,end:s.t+.76};label(e,pick3(['绩效审判','建议降低竞价','AI 0.03s 秒拒']),red)}}
 if(i===0)return;
 if(i===1||i===4)wave(10,i===1?4:6);
 if(i===2||i===8||i===11)s.warning={x:p.x,y:p.y,end:s.t+.8};
 if(i===3||i===9)e.armor=s.t+.75;
 if(i===5)wave(10,7);
 if(i===6)fee(12);
 if(i===7||i===10||i===11)for(let j=-5;j<=5;j++)shot(e,a+j*.14,13+Math.min(10,v.month),red,true)
}
function defeat5(){for(let t of s.foes)if(t.turret85)t.hp=0;v.beaten=s.boss.month===v.month;v.bossCount=(v.bossCount||0)+1;if(!v.beaten)setBoss5()}
function step5(dt){
 step6(dt);if(state!=="play")return;if(s.boss&&!duel5()&&!s.boss.cpc85)hazards5();else v.danger=null;if(state!=="play")return;
 if(duel5()){
 for(let q of shipments5())q.eta+=dt;
 for(let k of ['npc','festival','scan','heat','payEnd'])v[k]+=dt;
 if(typeof freezeHotspot8==='function')freezeHotspot8(dt);
 if(office.task)office.task.end+=dt;
 for(let k in office.until)office.until[k]+=dt;
 s.swarm+=dt
 }else{
 if(paying5()&&typeof freezeHotspot8==='function')freezeHotspot8(dt);
 s.progress+=dt;v.best=Math.min(v.rank,v.best);
 for(let q of v.extraShip)if(q.eta<=s.t){if(s.stock<=3)highlight8(0,'极限补货',q.name+' 到仓 +'+q.n+' 件');cargo(q.n,q.cost/q.n);notice(q.name+' 入库 +'+q.n)}
 v.extraShip=v.extraShip.filter(q=>q.eta>s.t);if(!office.ship&&v.extraShip.length)office.ship=v.extraShip.shift();
 if(v.staff.includes(3)&&Math.floor(s.progress/60)>Math.floor((s.progress-dt)/60))office.invoice++;
 if(s.progress>=180)payday5();
 if(!s.boss&&!paying5()&&s.t>=v.scan){v.radar=s.t+1.2;v.scan=s.t+30;if(v.points.filter(o=>o.type===5).length<4){point4(5,rand(tau),245);if(tool(10))point4(5,rand(tau),270)}}
 if(mode5===4&&!paying5()&&!s.boss&&s.t>=v.rush5&&v.cycle<6)begin4(v.cycle)
 }
 if(v.staff.includes(5)&&s.ult>0)s.ult-=dt/3;
 if(!mix6.shake)s.shake=0;if(v.low){s.shake=0;lite=true}
 if(pending5){pending5=false;supply();return}
 if(s.t>=v.autoSave){v.autoSave=s.t+12;checkpoint5()}
}
function payday5(){
 $('radio85').hidden=true;let b=v.monthStart,now={sales:s.sales,orders:s.orders,kills:s.kills,profit:profit(),ads:s.ads,cost:s.cost,bill:office.bill},m=v.month;
 let r={month:m,rank:Math.min(v.rank,v.best),job:v.job};for(let k in now)r[k]=Math.round(now[k]-b[k]);
 r.base=base5[v.job];r.commission=Math.floor(Math.max(0,r.profit)*7.2*rates5[v.job]/100);r.bonus=v.job>=8?0:(v.beaten?1500:0)+(r.orders>=100?1000:0)+(r.rank<=100?2000:0);
 if(r.profit>0&&v.reports[0]?.profit<0)highlight8(1,'财务奇迹','扭亏为盈 · 净利 '+cash(r.profit));if(r.orders>=100)highlight8(2,'爆单机器','月度成交 '+r.orders+' 单');if(r.sales>500&&r.ads/r.sales<.02)highlight8(3,'两毛战神','广告费占销售额低于 2%');r.bonus+=dividend6(r);fx6(7);r.commission=Math.floor(r.commission*(v.staff.includes(4)?1.3:1));r.pay=r.base+r.commission+r.bonus;r.highlight=r.profit<0?pick3(['全产业链都赚钱了，除了公司。','你养活了工厂、货代和亚马逊，自己喜提大号折叠床。','老板喜提帕拉梅拉，你喜提公摊水电账单。']):r.rank===1?pick3(['类目登顶，同行开始抄你的水印。','你靠一己之力拉动了盐田港 0.01% 的吞吐量。']):r.orders>=100?pick3(['百单达成！老板已把峰值填进下月 KPI。','旺季没断货，但头发断货了。']):pick3(['广告在烧，工资到账，今晚准点下班。','明天老板又要讲「底层逻辑与降本增效」。','下月目标：按最高那天乘以三十。']);
 if(v.job<8&&(v.beaten||r.orders>=40||r.profit>=300))v.job++;if(v.job===8&&v.wealth+r.pay>=250000)v.job=9;
 if(v.job>=8)office.founder=true;
 if(v.team.length>=3&&r.orders>=50)r.highlight="全员爆单！财务已将团建升级为两杯奶茶。";r.next=v.job;v.wealth+=r.pay;career5.wealth+=r.pay;milestone7(r.pay);career5.xp+=100+Math.min(200,r.orders)+(v.beaten?80:0);
 payMeta88(r);v.reports.unshift(r);career5.history.unshift(r);career5.history.length=Math.min(60,career5.history.length);
 v.monthStart=now;v.best=v.rank;v.month++;v.beaten=false;s.progress-=180;v.npc=Math.max(v.npc,s.t+15);s.readyAt=Math.max(s.readyAt,s.t+12);if(!s.boss)setBoss5();v.payEnd=s.t+10;s.inv=10;s.barrage=true;p.hp=maxhp();
 if(m%12===0){yearMeta88(r);s.revive++}
 saveCareer5();checkpoint5();impact5(4);braam7(58,.72,.22);drawPay88()
}
function report5(r){
 return '第 '+r.month+' 月　'+titles5[r.job]+(r.job!==r.next?' → '+titles5[r.next]:'')+'　最佳 BSR #'+r.rank+'<br>订单 '+r.orders+' · 击破 '+r.kills+' · 销售 '+cash(r.sales)+' · 广告 '+cash(r.ads)+'<br>货本 '+cash(r.cost)+' · 配送 '+cash(6*r.orders)+' · 事件 '+cash(r.bill)+' · 净利 '+cash(r.profit)+'<br>'+(r.founder88?'老板分红 · 正净利 25%':'底薪 '+yuan5(r.base)+' + 提成 '+yuan5(r.commission)+' + 奖金 '+yuan5(r.bonus))+'　到账 '+yuan5(r.pay)+' '+payTag88(r)+'<br><em>'+r.highlight+'</em>'+(r.year?'<br>年度工资与分红 '+yuan5(r.year)+' · 复活 +1':'')
}
function rain5(){
 if(!paying5())return;
 c.save();c.globalAlpha=.5;
 for(let i=0;i<(v.low?30:95);i++){
 let d=v.payEnd-s.t,x=(i*193.37+35*sin(d+i)+W)%W,y=((10-d)*(130+i%6*46)+i*97)%H;
 c.save();c.translate(x,y);c.rotate(i+d);rect(-16,-8,32,16,'#097548');c.strokeStyle='#a3ff91';c.strokeRect(-15,-7,30,14);txt('¥',0,5,'#efff85',14);c.restore()
 }
 c.restore()
 const age=10-v.payEnd+s.t
 if(age>=0&&age<.85){c.save();c.globalAlpha=(1-age/.85)*.8;ring(W/2,H/2,35+age*340,'#ffd668',5);c.restore()}
}
function hud5(){
 let q=shipments5().filter(a=>!a.wait86);$('restock').textContent='R 补货'+(q.length?' · '+q.length+'批 '+Math.ceil(Math.min(...q.map(x=>x.eta))-s.t)+'s':'');
 let bal=Math.max(0,(career5.wealth||0)-(career5.spent||0));
 $('cash5').textContent=titles5[v.job]+'　余额 '+yuan5(bal)+'　/　'+phases5[tier5()];
 if(s.boss&&duel5())$('clock').innerHTML=(guards[s.boss.side])+'　'+Math.ceil(s.boss.hp/s.boss.max*100)+'%<br><small>独立决斗 · 威胁 '+(s.boss.tier8||'A')+'</small>';else if(s.boss)$('clock').innerHTML=bosses[s.stage]+'　'+Math.ceil(s.boss.hp/s.boss.max*100)+'%<br><small>月度首领 · 动态威胁 '+(s.boss.tier8||'A')+'</small>';else $('clock').innerHTML='M'+String(v.month).padStart(2,'0')+'　'+time(Math.ceil(180-s.progress))+'<br><small>发薪倒计时 · '+(v.beaten?'首领已击破':time(Math.max(0,Math.ceil((v.month===1?120:v.month===2?112:105)-s.progress)))+' 首领')+'</small>';
 drawPay88()
 $('rank4').textContent=areas[v.zone]+' · BSR #'+v.rank+' · 风险 '+v.risk+(biomeTag8(v.zone)?' · '+biomeTag8(v.zone):'');
 $('radar').style.opacity=s.boss?.side!=null?.25:1
}

function careerTitle5(){return ['坂田新人','投放高手','爆单操盘手','类目霸主','深圳湾传说'][[180,800,2400,6000].filter(n=>career5.xp>=n).length]}
function saveCareer5(){try{localStorage.cb8career=JSON.stringify(career5)}catch{notice('本机存储不可用，请导出进度')}}
function end5(){s.report.push((s.win?"退休":"停用 · "+(v.cause||"账号异常"))+" / 峰值 DPS "+Math.round(v.peak6||0));
 let result={name:pilots[id][0],month:v.month,k:s.kills,profit:Math.round(profit()),wealth:v.wealth,title:s.title,rank:v.rank};
 career5.runs.unshift(result);career5.runs.length=Math.min(100,career5.runs.length);saveCareer5();
 s.report.push(titles5[v.job]+' · 个人累计 '+yuan5(v.wealth)+' · 第 '+v.month+' 月');try{localStorage.removeItem('cb8run')}catch{}
}
function buyOffice5(){
 let price=(career5.office+1)*6000;
 if(career5.office<5&&career5.wealth-career5.spent>=price){career5.spent+=price;career5.office++;saveCareer5();hall5()}
}
function hall5(){
 let a=career5,m=a.history.slice().sort((x,y)=>y.pay-x.pay),b=a.runs.slice().sort((x,y)=>y.wealth-x.wealth||y.profit-x.profit);
 show('hall','职业生涯','<div class="archive"><em>'+careerTitle5()+'　'+a.xp+' XP　生涯收入 '+yuan5(a.wealth)+'　可用 '+yuan5(a.wealth-a.spent)+'</em><p>工位 LV.'+a.office+' · 每级开局 +4% 攻击、1 层盾　<button onclick="buyOffice5()" '+(a.office>=5||a.wealth-a.spent<(a.office+1)*6000?'disabled':'')+'>'+(a.office>=5?'满级':'升级 '+yuan5((a.office+1)*6000))+'</button></p><em>本机 · 个人收入榜</em><br>'+ (b.slice(0,10).map((x,i)=>'#'+(i+1)+'　'+x.name+' / '+x.title+'　'+yuan5(x.wealth)+' · 净利 '+cash(x.profit)+' · 第 '+x.month+' 月').join('<br>')||'完成一局后上榜')+'<p>最高到账 '+yuan5(Math.max(a.payHigh88||0,...m.map(r=>r.pay)))+' · '+(a.streak88>=6?'不可替代':a.streak88>=3?'职场黑马':'连续涨薪挑战')+'</p><p>单月收入榜　'+(m.slice(0,5).map((r,i)=>'#'+(i+1)+' '+yuan5(r.pay)).join('　')||'等待第一次发薪')+'</p><em>工资条 · 最近 60 期</em>'+a.history.map((r,i)=>'<p>'+report5(r)+(r.annual88?' <button onclick="annualCard88('+i+')">保存年度战报</button>':'')+' <button onclick="slip5('+i+')">保存 '+yuan5(r.pay)+'</button></p>').join('')+'</div><p><button onclick="home()">返回机库</button> <button onclick="home();archive3()">成就</button> <button onclick="export5()">导出存档</button> <button onclick="import5()">导入存档</button></p>','LOCAL RECORD　//　跨境生涯')
}
function slip5(i){
 let r=career5.history[i],el=document.createElement('canvas'),g=el.getContext('2d');el.width=960;el.height=950;g.fillStyle='#041325';g.fillRect(0,0,960,810);
 ['CROSS-BORDER   /   PAYDAY',yuan5(r.pay),...report5(r).replace(/<\/?em>/g,'').split('<br>')].forEach((l,j)=>{g.fillStyle=j===1?yellow:cyan;g.font='bold '+(j===1?72:28)+'px Microsoft YaHei';g.fillText(l,60,94+j*94,840)});
 let a=document.createElement('a');a.href=el.toDataURL();a.download='工资单-M'+r.month+'.png';a.click()
}
function pause(){
 if(state==='pause')return resume();if(['guide','hall'].includes(state))return home();if(!['home','play'].includes(state))return;
 let live=state==='play';if(live)checkpoint5();
 show(live?'pause':'guide',live?role5():'上岗指南','<div class="archive">'+book7(live)+bestiary8()+'方向键 / WASD / 拖动移动，自动射击。战斗只需 2 个爽键：空格「爆单冲刺」（无敌突进 + 落地清弹冲击波 + 半屏磁吸 + 1.8s 攻速爆发 + 免费齐射 + 三机甲专属技，就绪免费，冷却时再按每次消耗 $50 公司资金，超频不追加无敌时间）、E「大招」。强化卡选完消失，战斗不停，按 1/2/3 选择。每击破 40 只同行自动触发全屏重炮轰炸 + 吸金！<br>全自动 0 点击指引：无需点条幅，地面常驻柔和虚线 + 脚下罗盘自动指引当前目标（限时热点 LD 黄金坑 / 美森快船护航 / 招聘市场 / 守护者）。LD 黄金坑纯靠走位贪婪：站满 5s 稳拿奖，扛到 8s 自动爆出 ×3 超级大奖！<br>F 主动进建筑，R 补货，Tab 查看经营，Esc 暂停。六大生态分区自带显性 Buff 与非阻挡机关（华强北超频圈、义乌采购八折、盐田传送带+海运七折、洛杉矶转化+35%、暗网风控扫光+掉金×2）。<br>老板来电全屏暂停。阿星审批、普通来电和升级可切换，按数字键作答。现场待办按 Esc 离开，其他时候按 Esc 暂停。账号健康就是血量，归零且未能复活才会战败，资金耗尽不会直接战败。首月第 120 秒迎战首领，次月第 112 秒，之后第 105 秒，180 秒自动发薪。5 / 10 / 16 / 23 级进化。<br>'+modes5.map((m,i)=>m+' · '+modeDesc5[i]).join('<br>')+(live?'<p>'+titles5[v.job]+(v.job>=8?' · 正净利分红 25%':' · 提成 '+rates5[v.job]+'%')+' · 本月订单 '+(s.orders-v.monthStart.orders)+' · 下个挑战 '+(ranks[v.cycle]||'已登顶')+'</p><em>伤害 / 击破</em><br>'+Object.entries(v.totals).map(([n,a])=>n+'　'+Math.round(a.d)+' / '+a.k).join('<br>')+'<p>'+v.team.map(a=>staffName7(a)+' LV.'+a.lv+' · '+quirks7[a.i]).join('<br>')+'</p>战利品 '+v.loot.map(i=>prizes5[i]).join(' / ')+'<p>已选 '+v.cards.map(([i,g])=>'<span style="color:'+palette5[g]+'">'+cardName5(i)+'</span>').join(' · ')+'</p>'+v.reports.map(r=>'<p>'+report5(r)+'</p>').join(''):'')+(live?stats6():'')+controls6()+'<details><summary>装备图鉴</summary>'+[...guns,...tools,...perks].map((n,i)=>n+' · '+[...desc.slice(0,6),...details,...tips][i]).join('<br>')+'</details></div><p>'+(live?'<button onclick="resume()">继续</button> <button onclick="openShare8()">分享</button> <button onclick="home()">保存回机库</button> <button onclick="export5()">导出</button> <button onclick="prompt8(\'确定退休并结算本局？\',()=>{resume();finish(true)})">退休结算</button>':'<button onclick="home()">返回</button> <button onclick="openShare8()">分享</button>')+'</p>')
}
function cardName5(i){return i>=200?fallback5(i):i>=100?tools[i-100]:i<6?guns[i]:perks[i-12]}
function saved5(){try{return localStorage.cb8run}catch{return null}}
function checkpoint5(){
 try{
 let o={s:{...s,fx:[],nova:[],scars:[],after:[],shots:s.shots.map(b=>({...b,target:s.foes.indexOf(b.target)})),boss:s.foes.indexOf(s.boss)},p,v:{...v,stockOpen88:false,actions:null,hrActions8:null,hold8:null,focus:null,near:null,cut8:0,freeze5:0,dashZones8:[],dashArcs8:[],dashDecoy8:null,pulseFx8:null,kanmusu8:null,dealPrev8:null,target:v.points.indexOf(v.target),thief:s.foes.indexOf(v.thief),fieldThief8:v.field?.foes.indexOf(v.thief)},office,id,mode5,state};
 localStorage.cb8run=JSON.stringify(o,(k,x)=>x instanceof Set?[...x]:x===Infinity?1e12:x)
 }catch{notice('无法自动存档')}
}
function load5(){
 if(!boot86.ok)return boot86.request('load')
 let o=JSON.parse(saved5());if(!o)return;
 ({s,p,v,office,id,mode5}=o);s.boss=s.foes[s.boss]||null;v.target=v.points[v.target];v.thief=s.foes[v.thief]||v.field?.foes[v.fieldThief8];for(let b of s.shots)b.target=s.foes[b.target];
 for(let [obj,key] of [[s,'perks'],[v,'ban'],[office,'won'],[office,'seen'],[office,'asks']])obj[key]=new Set(obj[key]);
 // Retire bank slot 17 after restoring point indices. Boss 6 also handles real account reviews.
 const bank=o=>o?.type===0&&o.n===17
 if(bank(v.target))v.target=null
 v.points=v.points.filter(o=>!bank(o))
 if(v.collect7&&s.boss?.side===6){
  if(v.field)leave5()
  else s.foes=s.foes.filter(e=>e!==s.boss&&!e.unit)
  s.boss=null;s.shots=[];s.warning=null;v.danger=null;s.progress=v.savedTime??s.progress
 }
 delete v.loan7;delete v.collect7
 setup7();syncXP8();syncGate85();nextVisit87();$('inbox86').dataset.key='';
 if(s.boss?.side===1&&!s.boss.scaled85){
  const boss=s.boss,limit=guardHp85(1)
  for(let a of [boss,...linked6(boss)]){let next=Math.min(a.max,a===boss?limit:Math.max(260,limit*.022));if(a.max>0){a.hp*=next/a.max;a.max=next}}
  boss.scaled85=true
 }
 skip8();v.low=false;s.ui=0;pending5=false;init();resume();$('home').hidden=$('art').hidden=$('brand').hidden=true;$('hud').hidden=false;$('boardBtn8').hidden=false;$('help').textContent='Ⅱ 暂停';$('note').textContent=$('flash4').textContent='';setBoss5();if(s.boss?.theme!=null){s.stage=s.boss.k;bosses[s.stage]=story5[s.boss.theme]}
 hud();if(o.state==='decision')deal3(office.deal);if(o.state==='choose')v.picks85=1;if(v.picks85)panel4();else draftState85()
}
function export5(){
 let a=document.createElement('a');a.download='跨境幸存者-V8.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({version:8,career5,badges:[...collection],run:JSON.parse(saved5()||'null')})],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function import5(){
 let f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{
 try{
 let file=f.files[0];if(!file||file.size>4000000)throw Error();
 let a=JSON.parse(await file.text(),(k,x)=>{if(['__proto__','constructor','prototype'].includes(k)||typeof x==='string'&&/[<>]/.test(x)||/[<>]/.test(k)||typeof x==='number'&&!Number.isFinite(x))throw Error();return x});
 let r=a.run,h=a.career5;if(![5,6,7,8].includes(a.version)||![h.history,h.runs,a.badges].every(Array.isArray)||!Number.isFinite(h.wealth)||h.office>5||h.history.length>60||h.runs.length>100)throw Error();
 if(r&&(!Number.isInteger(r.id)||!Number.isInteger(r.mode5)||r.s.opts?.some(i=>!Number.isInteger(i))||!pilots[r.id]||!modes5[r.mode5]||!Number.isFinite(r.s.t)||!Number.isFinite(r.p.hp)||![r.s.foes,r.s.shots,r.s.lots,r.v.points,r.v.team,r.office.asks,r.v.cards,r.v.ban].every(Array.isArray)||r.s.foes.length>1000||r.v.ban.length>45||r.v.team.length>8||r.s.gun.some(n=>!Number.isInteger(n)||n>4)||r.s.stock!==r.s.lots.reduce((n,x)=>n+x.count,0)))throw Error();
 if(a.version===5)migrate6(a);validate6(a);prompt8('用此文件恢复职业记录和对局？建议先导出当前存档。',()=>{try{
 if(r)localStorage.cb8run=JSON.stringify(r);else localStorage.removeItem('cb8run');career5=h;setup6();collection=new Set(a.badges);localStorage.cb8badges=JSON.stringify(a.badges);saveCareer5();home()}catch{prompt8('本机存储不可用')}})
 }catch{prompt8('存档格式异常或版本不兼容')}
 };f.click()
}
onkeydown=e=>{
 let k=e.code,isSpace=k==='Space'||e.key===' '||e.keyCode===32,j=Number(e.key)-1;if($('confirm8').open)return
 if($('dealDlg8')?.open){if(k==='Escape'||isSpace||k==='Enter'){e.preventDefault();let b=$('dealDlg8').querySelector('.dealBtn8');if(!b||!b.disabled)closeDealDlg8()}return}
 if($('shareDlg8')?.open){if(k==='Escape')closeShare8();return}
 if(isSpace||k.startsWith('Arrow'))e.preventDefault();
 if(state==='play'&&v.cut8>wall){if(isSpace||k==='Escape'||k==='Enter')skip8();return}
 if(state==='board'){e.preventDefault();if(e.repeat)return;if(['Tab','Escape','KeyR'].includes(k)){resume();if(k==='KeyR')supply()}return}

 if(state==='play'&&k==='Tab'){e.preventDefault();if(!e.repeat)dashboard8();return}
 if(e.repeat)return;
 if(state==='garage'&&k==='Escape')return home();if(state==='decision'){if(k==='KeyR')return supply();return decide3(j)}
 if(state==='play'&&v.tab86&&!$('inbox86').hidden){
  if(v.tab86==='stock'&&(k==='KeyR'||k==='Escape'))return closeStock88()
  if(k==='Escape'&&v.tab86==='spot')return decline4()
  if(Number.isInteger(j)&&j>=0&&j<(v.tab86==='black'?6:v.tab86==='spot'?5:3)&&e.target.tagName!=='SELECT'){e.preventDefault();return respond86(v.tab86,j)}
 }
 if(state==='fleet'&&k==='Escape')return home()

 if(k==='Escape'){if(state==='archive')return $('return3').click();if(state==='map')return resume();return pause()}
 if(state!=='play')return;
 if(isSpace){if(document.activeElement?.tagName==='BUTTON')document.activeElement.blur();dash();return}
 keys[k]=true;if(k==='KeyE')ult();if(k==='KeyR')supply();if(k==='KeyF')spot4()
};
window.addEventListener('pagehide',()=>{if(['play','choose','decision','shipping','spot','pause','map','board','hr'].includes(state))checkpoint5()});
home()

function late5(i,apply=false){
 const j=i%9;
 if(apply)[()=>p.hp=Math.min(maxhp(),p.hp+25),()=>s.money+=800,()=>office.invoice+=2,()=>s.shield+=3,()=>u4('咖啡',35),()=>s.ult=0,()=>v.risk=Math.max(0,v.risk-25),()=>v.damage+=.08,()=>cargo(110)][j]();
 return ['恢复 25 点健康','增加 $800 周转金','抵扣两次事件费用','获得 3 层护盾','35 秒加速','大招就绪','风险降低 25','伤害增加 8%','库存增加 110 件'][j]
}
// Telegraph anchored to the arena, independent of bullet interception and freeze.
function hazards5(){
 let e=s.boss;if(e.side==null&&v.month<1||e.side!=null&&e.side<1)return;
 if(!v.danger){
 if(s.t<(e.nextHazard||e.born+2.2))return;
 let a=(e.step5||0)%3;e.step5=(e.step5||0)+1;
 v.danger={x:p.x,y:p.y,k:a,end:s.t+1.1};beep(380,.4,'triangle',.09,120);return
 }
 let d=v.danger;if(d.end>s.t)return;
 let dx=Math.abs(p.x-d.x),dy=Math.abs(p.y-d.y);
 if(d.k===0?dx<69:d.k===1?dy<69:Math.hypot(dx,dy)<125)hurt(43+Math.min(17,v.month*2+(e.side||0)*3),'首领重击',angle(p,e));
 boom(d,160,4,.45,true);v.danger=null;e.nextHazard=s.t+(e.hp/e.max<.45?1.0:1.9)
}
function drawDanger5(){
 let d=v.danger;if(!d||!s.boss)return;
 let t=clamp((d.end-s.t)/1.22,0,1);
 c.save();c.translate(d.x,d.y);
 if(d.k===2){ring(0,0,62,'#ff244745',124);ring(0,0,125,red,3);ring(0,0,125*t,'#fff',3)}
 else{if(d.k===1)c.rotate(Math.PI/2);rect(-69,-1600,138,3200,'#ff204545');for(let j of [-1,1]){rect(j*69,-1600,3,3200,red);rect(j*69*t,-1600,2,3200,'#fff')}}
 c.restore();txt(['左右闪避 · 库容封锁','上下闪避 · 价格腰斩','离开红圈 · 绩效清零'][d.k],d.x,d.y-115,'#ffec96',20)
}


// Payroll snapshots are immutable after posting. Annual totals never credit a second payment.
function payMeta88(r){
 const prev=v.reports[0]
 r.founder88=r.job>=8
 r.delta88=prev?r.pay-prev.pay:null
 r.streak88=r.delta88>0?(prev.streak88||0)+1:0
 const high=Math.max(career5.payHigh88||0,...career5.history.map(x=>x.pay||0))
 r.record88=r.pay>high
 career5.payHigh88=Math.max(high,r.pay)
 r.tier88=[1e4,1e5,1e6,1e7].filter(n=>r.pay>=n).length
 r.sail88=v.sail88||0;r.save88=v.save88||0;v.sail88=v.save88=0
 if(r.streak88>=3)career5.streak88=Math.max(career5.streak88||0,r.streak88)
 if(r.record88)r.highlight=pick3(['财务反复检查了三次，小数点没错。','这张工资条，保安看完都喊你一声总。','财务把你的工资条单独装订成册。'])
}
function yearMeta88(r){
 const months=v.reports.slice(0,12)
 const sum=k=>months.reduce((n,x)=>n+(Number(x[k])||0),0)
 const a=r.annual88={year:r.month/12,pay:sum('pay'),sales:sum('sales'),profit:sum('profit'),kills:sum('kills'),orders:sum('orders'),rank:Math.min(...months.map(x=>x.rank)),sail:sum('sail88'),save:sum('save88')}
 a.stars=1+Number(a.profit>0)+Number(a.rank<=1000)+Number(a.rank<=100)+Number(a.rank<=10)
 r.year=a.pay
}
const payNames88=['','正式脱贫','坂田精英','跨境销冠','老板开始害怕']
function payTag88(r){
 return [r.record88?'新纪录':'',r.streak88>=6?'不可替代':r.streak88>=3?'职场黑马':payNames88[r.tier88]].filter(Boolean).join(' · ')
}
function drawPay88(){
 const el=$('salary5'),r=v.reports[0],age=10-(v.payEnd-s.t)
 if(!r||!paying5()||age>=8){el.hidden=true;return}
 el.hidden=false
 const large=age<3,annual=age>=5&&r.annual88
 const layout=large?'big88':annual?'annual88':'mini88'
 const key=[r.month,r.pay,layout,!!$('inbox86').hidden,innerWidth,innerHeight].join('/')
 if(el.dataset.key!==key){
  el.dataset.key=key;el.className=layout
  el.dataset.tier=r.tier88||0
  const delta=r.delta88==null?'首次结算':r.delta88===0?'与上月持平':(r.delta88>0?'比上月多 ':'比上月少 ')+yuan5(Math.abs(r.delta88))
  const title='第 '+r.month+' 月 · '+(r.founder88?'老板分红':'工资到账')
  const split=r.founder88?'正净利 × 25% · '+cash(r.profit)+' 本月净利':'底薪 '+yuan5(r.base)+'　提成 '+yuan5(r.commission)+'　奖金 '+yuan5(r.bonus)
  const sub=large?split:delta+' · 可用 '+yuan5(balance6())+(r.job!==r.next?' · 晋升'+titles5[r.next]:'')
  el.innerHTML='<small></small><b></b><span></span>'
  el.firstChild.textContent=annual?'第 '+annual.year+' 年 · 年度工资与分红':title+'　'+payTag88(r)
  el.lastChild.textContent=annual?'最佳 BSR #'+annual.rank+' · '+annual.kills+' 击破 · 生涯中保存年报':sub
  const width=el.clientWidth-18,len=yuan5(annual?annual.pay:r.pay).length+1
  el.children[1].style.fontSize=Math.max(18,Math.min(large?innerHeight*.13:36,width/(len*.64)))+'px'
 }
 const n=annual?annual.pay:r.pay
 const text='+'+yuan5(n*(1-Math.pow(1-clamp(age/.52,0,1),3)))
 if(el.children[1].textContent!==text)el.children[1].textContent=text
}
function annualCard88(i){
 const a=career5.history[i]?.annual88
 if(!a)return
 const cv=document.createElement('canvas'),g=cv.getContext('2d')
 cv.width=900;cv.height=1290
 const bg=g.createLinearGradient(0,0,900,1290);bg.addColorStop(0,'#153450');bg.addColorStop(.6,'#041120');bg.addColorStop(1,'#132132')
 g.fillStyle=bg;g.fillRect(0,0,900,1290)
 const label=(str,x,y,size,color='#eefbff',align='left')=>{
  g.fillStyle=color;g.font='bold '+size+'px Microsoft YaHei, sans-serif';g.textAlign=align;g.fillText(str,x,y,750)
 }
 g.strokeStyle='#d1aa56';g.lineWidth=3;g.strokeRect(34,34,832,1222)
 label('跨境幸存者 2077    /    YEAR '+String(a.year).padStart(2,'0'),77,121,32,'#6fffe8')
 label('年度经营报告',75,215,62)
 label('全年工资与分红（人民币）',78,304,28,'#c1dcec')
 label(yuan5(a.pay),70,415,92,'#ffe089')
 const rows=[['年度销售额',cash(a.sales)],['公司净利润',cash(a.profit)],['订单数',a.orders],['最佳排名','BSR #'+a.rank],['击破同行',a.kills],['成功护航',a.sail],['营救舰娘',a.save]]
 rows.forEach(([k,n],j)=>{
  const y=506+j*78
  g.fillStyle='#68ebff22';g.fillRect(74,y+20,752,2)
  label(k,78,y,30,'#9ac1d8');label(String(n),820,y,34,'#edfeff','right')
 })
 label('★'.repeat(clamp(a.stars,1,5))+'  '+['','初出茅庐','稳步经营','区域新星','跨境大卖','跨境传奇'][a.stars],75,1130,40,'#ffdd75')
 label('海上救援   /   第 '+a.year+' 年   ·   经营成绩单',78,1200,23,'#84aec4')
 const link=document.createElement('a');link.download='跨境幸存者-年度战报-'+a.year+'.png';link.href=cv.toDataURL();link.click()
}
