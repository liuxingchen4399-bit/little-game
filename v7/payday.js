'use strict';
const modes5=['打工人','离职单干','老板今天不在','接盘侠','类目巅峰挑战'],modeDesc5=['领底薪和提成 · 实习生随行','没有底薪 · 净利归你','自动补货 · 免广告费 · 无来电','库存 600 · 现金 $450 · 风险 45','直面 BSR 六连战 · 满级主炮'];
const palette5=['#edf7ff','#64ff9c','#41c9ff','#d896ff','#ffd054','#ff5268'],rarity5=['普通','精良','稀有','史诗','传奇','神话'];
const jobs5=['实习生','采购','美工','财务','货代','程序员','广告专家','运营总监'],traits5=['独立扫射，击杀成长','采购成本 −15%','转化 +30%','每分钟抵扣一次费用','运输提速 30%','大招冷却 −25%','广告费 −30%','全队伤害 +30%'];
const story5=['建议竞价 · CPC-999','义乌卷王','董事长 · 无限增长','库容锁链','退货海啸','代运营幻影','财务追债者','绕港巨轮','黑帽之王','美国品牌堡垒','黑五吞噬者','Amazon 主脑'];
const taunts5=['您的竞价仍缺乏竞争力。','你报成本，我来包邮。','这个月目标翻倍。','预约已满，明年再来。','用了半年，和描述不符。','链接给我，人可以走。','这笔其他费用是什么？','预计到港时间待定。','凌晨三点，购物车没了。','只卖生活方式。','历史最低价还不够低。','系统发现您的生活与工作高度关联。'];
const titles5=['试用运营','正式运营','高级运营','小组长','运营主管','运营经理','运营总监','事业合伙人','独立老板','跨境大亨'],base5=[4500,6000,8000,12000,16000,25000,40000,60000,0,0],rates5=[1,2,3,4,5,6,8,15,100,100];
let mode5=0,career5={xp:0,wealth:0,spent:0,office:0,history:[],runs:[],low:false},pending5=false;
try{Object.assign(career5,JSON.parse(localStorage.cb7career||'{}'))}catch{}
const yuan5=x=>'¥'+Math.round(x).toLocaleString('en-US'),tier5=()=>[6,13,21,31].filter(n=>s.lv>=n).length,duel5=()=>s.boss?.side!=null,paying5=()=>v.payEnd>s.t;
function modeText(){
 $('mode').textContent=modes5[mode5]+'　⇄';$('continue5').hidden=!saved5();
 $('best').textContent='职业 '+careerTitle5()+'  /  '+yuan5(career5.wealth)+'　最高净利 '+cash(high);
 $('mode').title=modeDesc5[mode5]
}
function cycle4(){mode5=(mode5+1)%5;modeText();select(id)}
function init5(){
 Object.assign(v,{month:1,job:mode5===1?8:0,wealth:0,team:[],extraShip:[],auto5:true,totals:{},best:99999,beaten:false,autoSave:8,monthStart:{sales:0,orders:0,ads:0,kills:0,profit:0,cost:0,bill:0},reports:[],dry:0,dryGold:0,loot:[],cards:[],payEnd:0,burst5:0,hit5:0,npc:20+rand(4),scan:27,pointsAt:0,signature5:1,low:career5.low});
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
 if(mode5===2||s.boss||s.t<v.npc||s.progress>132&&!v.beaten||paying5())return;
 let ids=deals3.map((_,i)=>i).filter(i=>!((office.founder||v.staff.includes(4))&&deals3[i][0][0]==='0'));
 let left=ids.filter(i=>!office.asks.has(i));if(!left.length){office.asks.clear();left=ids}
 deal3(pick3(left))
}
const hints5={盾:'获得护盾',冻结:'全场冻结 4 秒',火力:'10 秒攻击 +60%',独立:'大招立即就绪',双倍:'售价翻倍 10 秒',金榜:'售价翻倍，同行围攻',直问:'返还 $80',提速:'快递加速',折扣:'补货八折',样品:'先双倍伤害，随后减半',发票:'费用抵扣一次',清货:'折价出售 45 件以内',团建:'回血，扣 $60',转化:'转化翻倍 15 秒',导师:'击破收学费',资料:'限时收集任务',公开:'同行蜂拥而入',客服:'尝试解除异常',创业:'启动金 $600，转为老板',注资:'获得 $500，遭遇围攻',查验:'限时查验任务',质检:'压制退货怪',狂热8:'8 秒三倍伤害，五倍广告费',实习:'实习生升级',审计:'扣费 $120',扫描:'拦截扫描器',同行:'遭遇竞对',清屏:'全屏攻击',追船:'追船任务',涨薪:'全员护盾 +3',补货:'库存 +40'};
function deal3(i){
 fx6(16+Number(deals3[i][0][0]));office.deal=i;office.asks.add(i);let [title,...a]=deals3[i],n=+title[0];
 show('decision',title.slice(2).replaceAll('_',' '),'<div class="menu4">'+a.slice(0,2).map((r,j)=>{let [label,k]=r.split(' ');return '<button class="answer5" onclick="decide3('+j+')"><em>0'+(j+1)+'</em>　'+label+'<p>'+(hints5[k]||k)+'</p></button>'}).join('')+'</div><p>战场已冻结　/　按 1 或 2 回复 · 等你决定</p>','<span class="face5">'+face3(n)+names3[n]+'　//　紧急决策</span>');beep(410,.28,'triangle',.1,990);checkpoint5()
}
function decide3(j){
 if(state!=='decision'||![0,1].includes(j))return;
 let a=deals3[office.deal],k=a[j+1].split(' ')[1];resume();morale7(j);v.npc=s.t+24+rand(6);s.shield+=s.tool[15];s.money+=50*s.tool[12];ping(+a[0][0],apply3(k),true);if(office.founder)v.job=Math.max(v.job,8);s.inv=1;s.readyAt=Math.max(s.readyAt,s.t+2.4);checkpoint5()
}
const shipments5=()=>[office.ship,...v.extraShip].filter(Boolean);
function supply(){
 if(state!=='play'&&state!=='shipping')return;
 let list=shipments5(),block=duel5()?'决斗结束后恢复物流':active('停产')?'工厂停产 '+Math.ceil(office.until.停产-s.t)+' 秒':list.length>=3?'在途已满':'';
 let rate=(s.orders-v.monthStart.orders)/Math.max(1,s.progress);
 show('shipping','FBA 补货中心','<p>库存 '+s.stock+'　预计 '+(rate?Math.round(s.stock/rate)+' 秒后断货':'暂无销量')+'　'+(block||'可同时运输 3 批')+'<br>'+list.map(q=>q.name+' '+q.n+' 件 <progress value="'+Math.max(0,1-(q.eta-s.t)/q.t)+'" max="1"></progress> '+Math.ceil(q.eta-s.t)+' 秒').join('<br>')+'</p><div id="cards" class="row">'+shipping.map((_,i)=>{let q=quote3(i),reason=block||(q.cost>s.money?'余额不足，差 '+cash(q.cost-s.money):'');return '<button style="--p:'+cyan+'" onclick="order3('+i+')" '+(reason?'disabled':'')+'><small>0'+(i+1)+' / '+Math.ceil(q.t)+' 秒</small>'+q.name+'<p>'+q.n+' 件 · '+cash(q.cost)+'</p><em>'+(reason||'立即下单')+'</em></button>'}).join('')+'</div><p>下单扣款，到货入库，售出后计入成本。菜单中运输暂停。</p><button onclick="v.auto5=!v.auto5;supply()">低于 29 件自动补货 · '+(v.auto5?'开':'关')+'</button> <button onclick="resume()">返回 Esc</button>','余额 '+cash(s.money))
}
function order3(i,auto=false){
 if((!auto&&state!=='shipping')||duel5()||active('停产')||shipments5().length>=3)return;
 let q=quote3(i);if(q.cost>s.money)return;s.money-=q.cost;q.eta=s.t+q.t;q.delay=false;
 if(office.ship)v.extraShip.push(q);else office.ship=q;
 if(!auto){resume();voice7("war_reloading")}if(i===2)badge(27);notice(q.name+' 已发出 · '+q.n+' 件')
}
function contact5(){
 if(s.boss||paying5())return;
 for(let o of v.points.slice())if(dist(p,o)<65&&[4,5,6].includes(o.type)){if(o.type===5)chest5(o);else collect4(o)}
 let o=v.near;if(!o||o.away||dist(p,o)>64||s.t<v.pointsAt||!v.points.includes(o))return;
 o.away=true;v.pointsAt=s.t+1.8;
 if(o.type===0)collect4(o);else spot4()
}
const prizes5=['贝索斯黑卡 · 周转金 $3000','祖传购物车 · 转化 +60%','美西传送门 · 运输减半','金牌导师光环 · 击杀收学费','旺季免死金牌 · 复活 +1','永动广告机 · 广告费减半','工厂亲儿子 · 采购七折','全站秒杀 · 攻击 +35%','数字员工 · 双分身','带薪年假 · 8 层护盾'];
function chest5(o){
 fx6(5);remove4(o);let g=o.grade,i=Math.floor(rand(10)),msg=['补货 40 件','护盾 +3','周转金 $600','永久攻击 +18%',prizes5[i]][g];
 if(g===4){[()=>s.money+=3000,()=>v.rate+=.6,()=>v.ship*=.5,()=>s.course=true,()=>s.revive++,()=>v.ads*=.5,()=>v.buy*=.7,()=>v.damage+=.35,()=>v.clones+=2,()=>s.shield+=8][i]();v.loot.push(i)}
 else [()=>cargo(40),()=>s.shield+=3,()=>s.money+=600,()=>v.damage+=.18][g]();
 burst(o,palette5[g],38);beam(o,p,palette5[g],10);impact5(g);alert4(rarity5[g]+'宝箱　/　'+msg,4);record(6,msg)
}

const phases5=['启动','超频','觉醒','天灾','神陨'],role5=()=>['赤焰重炮','雷霆剑阵','数据黑洞'][id]+' · '+phases5[tier5()];
function promote5(){if([6,13,21,31].includes(s.lv)){impact5(5);s.barrage=true;s.ult=0;s.power=4;s.inv=3;s.flashTitle=s.t+3;notice(role5())}}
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
 a.mood??=75;a.grade??=0;if(a.i===6&&s.money<=0)a.next-=dt*2;if(a.next>s.t)continue;
 let e=s.boss||s.foes.filter(e=>e.hp>0&&dist(a,e)<440).sort((x,y)=>dist(x,a)-dist(y,a))[0];if(!e)continue;
 a.next=s.t+Math.max(.19,(a.i?.81:.43)-a.lv*.026);let col=palette5[(a.i+2)%6];beam(a,e,col,4);v.source=jobs5[a.i];let hp=e.hp;damage(e,(14+a.lv*9)*(1+.24*(a.grade||0))*(a.route!=null?1.65:1),col);a.hits+=Math.min(hp,hp-e.hp);v.source=null;
 if(e.hp<=0&&++a.kills%20===0&&a.lv<12){a.lv=Math.min(12,a.lv+1);label(a,jobs5[a.i]+' LV.'+a.lv,yellow)}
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
 let z=1+.1*Math.max(0,v.burst5-s.t);
 c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2,-H/2)
}
function aura5(){
 drawDanger5();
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
 for(let a of v.team){let col=palette5[a.grade||0];flare(a.x,a.y,31,a.i%4);c.drawImage(atlas,0,0,512,490,a.x-22,a.y-22,44,43);ring(a.x,a.y,20,col,1.5);icon4(a.i,a.x,a.y,24);txt(staffName7(a)+' '+a.lv,a.x,a.y+31,col,12)}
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
 let b=s.boss;b.theme=(v.month-1)%12;b.hp=b.max=(6800+4400*v.month)*(1+.35*v.round);b.armor=s.t+1.3;s.phase=0;impact5(4)
}
function pattern5(e){
 let i=e.theme,a=e.a;
 if(i>=2){e.round=(e.round||0)+1;if(e.round%3===0){s.warning={x:p.x+p.dx*42,y:p.y+p.dy*42,end:s.t+.78};label(e,'绩效审判',red)}}
 if(i===0)return;
 if(i===1||i===4)wave(8,i===1?4:6);
 if(i===2||i===8||i===11)s.warning={x:p.x,y:p.y,end:s.t+.83};
 if(i===3||i===9)e.armor=s.t+.68;
 if(i===5)wave(8,7);
 if(i===6)fee(8);
 if(i===7||i===10||i===11)for(let j=-4;j<=4;j++)shot(e,a+j*.16,9,red,true)
}
function defeat5(){v.beaten=s.boss.month===v.month;v.bossCount=(v.bossCount||0)+1;if(!v.beaten)setBoss5()}
function step5(dt){
 step6(dt);if(state!=="play")return;if(s.boss&&!duel5())hazards5();else v.danger=null;if(state!=="play")return;
 if(duel5()){
 for(let q of shipments5())q.eta+=dt;
 for(let k of ['npc','festival','scan','heat','payEnd'])v[k]+=dt;
 if(office.task)office.task.end+=dt;
 for(let k in office.until)office.until[k]+=dt;
 s.swarm+=dt
 }else{
 s.progress+=dt;v.best=Math.min(v.rank,v.best);
 for(let q of v.extraShip)if(q.eta<=s.t){cargo(q.n,q.cost/q.n);notice(q.name+' 入库 +'+q.n)}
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
 let b=v.monthStart,now={sales:s.sales,orders:s.orders,kills:s.kills,profit:profit(),ads:s.ads,cost:s.cost,bill:office.bill},m=v.month;
 let r={month:m,rank:Math.min(v.rank,v.best),job:v.job};for(let k in now)r[k]=Math.round(now[k]-b[k]);
 r.base=base5[v.job];r.commission=Math.floor(Math.max(0,r.profit)*7.2*rates5[v.job]/100);r.bonus=v.job>=8?0:(v.beaten?1500:0)+(r.orders>=100?1000:0)+(r.rank<=100?2000:0);
 r.bonus+=dividend6(r);fx6(7);r.commission=Math.floor(r.commission*(v.staff.includes(4)?1.3:1));r.pay=r.base+r.commission+r.bonus;r.highlight=r.profit<0?'全产业链都赚钱了，除了公司。':r.rank===1?'类目登顶，同行开始抄你的水印。':r.orders>=100?'百单达成！老板已把峰值填进下月 KPI。':'广告在烧，工资到账，今晚准点下班。';
 if(v.job<8&&(v.beaten||r.orders>=40||r.profit>=300))v.job++;if(v.job===8&&v.wealth+r.pay>=250000)v.job=9;
 if(v.job>=8)office.founder=true;
 if(v.team.length>=3&&r.orders>=50)r.highlight="全员爆单！财务已将团建升级为两杯奶茶。";r.next=v.job;v.wealth+=r.pay;career5.wealth+=r.pay;milestone7(r.pay);career5.xp+=100+Math.min(200,r.orders)+(v.beaten?80:0);
 v.reports.unshift(r);career5.history.unshift(r);career5.history.length=Math.min(60,career5.history.length);
 v.monthStart=now;v.best=v.rank;v.month++;v.beaten=false;s.progress-=180;v.npc=Math.max(v.npc,s.t+15);s.readyAt=Math.max(s.readyAt,s.t+12);if(!s.boss)setBoss5();v.payEnd=s.t+10;s.inv=10;s.barrage=true;p.hp=maxhp();
 if(m%12===0){r.year=v.reports.slice(0,12).reduce((a,x)=>a+x.pay,0);s.revive++}
 saveCareer5();checkpoint5();impact5(4);beep(550,.7,'triangle',.15,1760)
}
function report5(r){
 return '第 '+r.month+' 月　'+titles5[r.job]+(r.job!==r.next?' → '+titles5[r.next]:'')+'　最佳 BSR #'+r.rank+'<br>订单 '+r.orders+' · 击破 '+r.kills+' · 销售 '+cash(r.sales)+' · 广告 '+cash(r.ads)+'<br>货本 '+cash(r.cost)+' · 配送 '+cash(6*r.orders)+' · 事件 '+cash(r.bill)+' · 净利 '+cash(r.profit)+'<br>底薪 '+yuan5(r.base)+' + 提成 '+yuan5(r.commission)+' + 奖金 '+yuan5(r.bonus)+'<br><em>'+r.highlight+'</em>'+(r.year?'<br>年度收入 '+yuan5(r.year)+' · 复活 +1':'')
}
function rain5(){
 if(!paying5())return;
 c.save();c.globalAlpha=.68;
 for(let i=0;i<(v.low?30:95);i++){
 let d=v.payEnd-s.t,x=(i*193.37+35*sin(d+i)+W)%W,y=((10-d)*(130+i%6*46)+i*97)%H;
 c.save();c.translate(x,y);c.rotate(i+d);rect(-16,-8,32,16,'#097548');c.strokeStyle='#a3ff91';c.strokeRect(-15,-7,30,14);txt('$',0,5,'#efff85',14);c.restore()
 }
 c.restore();txt('PAYDAY  /  发薪日  +'+yuan5(v.reports[0].pay),W*.5,H*.21,yellow,Math.min(38,W/22));txt('已自动到账  /  无敌 · 免费开火 '+Math.ceil(v.payEnd-s.t)+'s',W*.5,H*.21+28,'white',17)
}
function hud5(){
 let q=shipments5();$('restock').textContent='R 补货'+(q.length?' · '+q.length+'批 '+Math.ceil(Math.min(...q.map(x=>x.eta))-s.t)+'s':'');
 $('cash5').textContent=titles5[v.job]+'　'+yuan5(v.wealth)+'　/　'+phases5[tier5()];
 if(s.boss&&duel5())$('clock').innerHTML=(v.collect7?'坂田银行 · 追债人':guards[s.boss.side])+'　'+Math.ceil(s.boss.hp/s.boss.max*100)+'%<br><small>独立决斗 · 主线已冻结</small>';else if(!s.boss)$('clock').innerHTML='M'+String(v.month).padStart(2,'0')+'　'+time(Math.ceil(180-s.progress))+'<br><small>发薪倒计时 · '+(v.beaten?'首领已击破':time(Math.max(0,Math.ceil(140-s.progress)))+' 首领')+'</small>';
 $('salary5').hidden=v.payEnd-s.t<2;if(!$('salary5').hidden)$('salary5').innerHTML=report5(v.reports[0]);
 $('rank4').textContent=areas[v.zone]+' · BSR #'+v.rank+' · 风险 '+v.risk;
 $('radar').style.opacity=s.boss?.side!=null?.25:1
}

function careerTitle5(){return ['坂田新人','投放高手','爆单操盘手','类目霸主','深圳湾传说'][[180,800,2400,6000].filter(n=>career5.xp>=n).length]}
function saveCareer5(){try{localStorage.cb7career=JSON.stringify(career5)}catch{notice('本机存储不可用，请导出进度')}}
function end5(){s.report.push((s.win?"退休":"停用 · "+(v.cause||"账号异常"))+" / 峰值 DPS "+Math.round(v.peak6||0));
 let result={name:pilots[id][0],month:v.month,k:s.kills,profit:Math.round(profit()),wealth:v.wealth,title:s.title,rank:v.rank};
 career5.runs.unshift(result);career5.runs.length=Math.min(100,career5.runs.length);saveCareer5();
 s.report.push(titles5[v.job]+' · 个人累计 '+yuan5(v.wealth)+' · 第 '+v.month+' 月');try{localStorage.removeItem('cb7run')}catch{}
}
function buyOffice5(){
 let price=(career5.office+1)*6000;
 if(career5.office<5&&career5.wealth-career5.spent>=price){career5.spent+=price;career5.office++;saveCareer5();hall5()}
}
function hall5(){
 let a=career5,m=a.history.slice().sort((x,y)=>y.pay-x.pay),b=a.runs.slice().sort((x,y)=>y.wealth-x.wealth||y.profit-x.profit);
 show('hall','职业生涯','<div class="archive"><em>'+careerTitle5()+'　'+a.xp+' XP　生涯收入 '+yuan5(a.wealth)+'　可用 '+yuan5(a.wealth-a.spent)+'</em><p>工位 LV.'+a.office+' · 每级开局 +4% 攻击、1 层盾　<button onclick="buyOffice5()" '+(a.office>=5||a.wealth-a.spent<(a.office+1)*6000?'disabled':'')+'>'+(a.office>=5?'满级':'升级 '+yuan5((a.office+1)*6000))+'</button></p><em>本机 · 个人收入榜</em><br>'+ (b.slice(0,10).map((x,i)=>'#'+(i+1)+'　'+x.name+' / '+x.title+'　'+yuan5(x.wealth)+' · 净利 '+cash(x.profit)+' · 第 '+x.month+' 月').join('<br>')||'完成一局后上榜')+'<p>单月收入榜　'+(m.slice(0,5).map((r,i)=>'#'+(i+1)+' '+yuan5(r.pay)).join('　')||'等待第一次发薪')+'</p><em>工资条 · 最近 60 期</em>'+a.history.map((r,i)=>'<p>'+report5(r)+' <button onclick="slip5('+i+')">保存 '+yuan5(r.pay)+'</button></p>').join('')+'</div><p><button onclick="home()">返回机库</button> <button onclick="home();archive3()">成就</button> <button onclick="export5()">导出存档</button> <button onclick="import5()">导入存档</button></p>','LOCAL RECORD　//　跨境生涯')
}
function slip5(i){
 let r=career5.history[i],el=document.createElement('canvas'),g=el.getContext('2d');el.width=960;el.height=810;g.fillStyle='#041325';g.fillRect(0,0,960,810);
 ['CROSS-BORDER   /   PAYDAY',yuan5(r.pay),...report5(r).replace(/<\/?em>/g,'').split('<br>')].forEach((l,j)=>{g.fillStyle=j===1?yellow:cyan;g.font='bold '+(j===1?72:28)+'px Microsoft YaHei';g.fillText(l,60,94+j*94,840)});
 let a=document.createElement('a');a.href=el.toDataURL();a.download='工资单-M'+r.month+'.png';a.click()
}
function pause(){
 if(state==='pause')return resume();if(['guide','hall'].includes(state))return home();if(!['home','play'].includes(state))return;
 let live=state==='play';if(live)checkpoint5();
 show(live?'pause':'guide',live?role5():'上岗指南','<div class="archive">'+book7(live)+'方向键 / WASD / 拖动移动，自动射击。空格冲刺，E 大招，R 补货，Esc 暂停。<br>走近宝箱自动领取。点雷达导航，碰皇冠挑战 BSR。数字键或点击选卡、回复。<br>击破同行有机会出单，库存用尽仍可战斗。开火消耗美元，每单扣 $6 和货本。<br>第 140 秒迎战首领，180 秒自动发薪。月度击破首领或出 40 单或净赚 $300 晋升。<br>底薪 + 正净利提成（游戏汇率 7.2）+ 击破首领 ¥1500、百单 ¥1000、百强 ¥2000。<br>6 / 13 / 21 / 31 级进化。武器四级觉醒，狙击需 Sif。每三轮保底紫，每七轮保底金。<br>'+modes5.map((m,i)=>m+' · '+modeDesc5[i]).join('<br>')+(live?'<p>'+titles5[v.job]+' · 提成 '+rates5[v.job]+'% · 本月订单 '+(s.orders-v.monthStart.orders)+' · 下个挑战 '+(ranks[v.cycle]||'已登顶')+'</p><em>伤害 / 击破</em><br>'+Object.entries(v.totals).map(([n,a])=>n+'　'+Math.round(a.d)+' / '+a.k).join('<br>')+'<p>'+v.team.map(a=>staffName7(a)+' LV.'+a.lv+' · '+quirks7[a.i]).join('<br>')+'</p>战利品 '+v.loot.map(i=>prizes5[i]).join(' / ')+'<p>已选 '+v.cards.map(([i,g])=>'<span style="color:'+palette5[g]+'">'+cardName5(i)+'</span>').join(' · ')+'</p>'+v.reports.map(r=>'<p>'+report5(r)+'</p>').join(''):'')+(live?stats6():'')+controls6()+'<details><summary>装备图鉴</summary>'+[...guns,...tools,...perks].map((n,i)=>n+' · '+[...desc.slice(0,6),...details,...tips][i]).join('<br>')+'</details></div><p>'+(live?'<button onclick="resume()">继续</button> <button onclick="home()">保存回机库</button> <button onclick="export5()">导出</button> <button onclick="if(confirm(\'确定退休并结算本局？\')){resume();finish(true)}">退休结算</button>':'<button onclick="home()">返回</button>')+' <button onclick="toggle5()">'+(career5.low?'省电 · 无震动':'动态特效')+'</button></p>')
}
function cardName5(i){return i>=200?fallback5(i):i>=100?tools[i-100]:i<6?guns[i]:perks[i-12]}
function toggle5(){career5.low=!career5.low;lite=career5.low;saveCareer5();if(state==='pause'){v.low=lite;resume()}else home();pause()}
function saved5(){try{return localStorage.cb7run}catch{return null}}
function checkpoint5(){
 try{
 let o={s:{...s,fx:[],nova:[],scars:[],after:[],shots:s.shots.map(b=>({...b,target:s.foes.indexOf(b.target)})),boss:s.foes.indexOf(s.boss)},p,v:{...v,actions:null,focus:null,near:null,freeze5:0,target:v.points.indexOf(v.target),thief:s.foes.indexOf(v.thief)},office,id,mode5,state};
 localStorage.cb7run=JSON.stringify(o,(k,x)=>x instanceof Set?[...x]:x===Infinity?1e12:x)
 }catch{notice('无法自动存档')}
}
function load5(){
 let o=JSON.parse(saved5());if(!o)return;
 ({s,p,v,office,id,mode5}=o);s.boss=s.foes[s.boss]||null;v.target=v.points[v.target];v.thief=s.foes[v.thief];for(let b of s.shots)b.target=s.foes[b.target];
 for(let [obj,key] of [[s,'perks'],[v,'ban'],[office,'won'],[office,'seen'],[office,'asks']])obj[key]=new Set(obj[key]);
 setup7();s.ui=0;pending5=false;init();resume();$('home').hidden=$('art').hidden=$('brand').hidden=true;$('hud').hidden=false;$('help').textContent='Ⅱ 暂停';$('note').textContent=$('flash4').textContent='';setBoss5();if(s.boss?.theme!=null){s.stage=s.boss.k;bosses[s.stage]=story5[s.boss.theme]}
 hud();if(o.state==='decision')deal3(office.deal);if(o.state==='choose')panel4()
}
function export5(){
 let a=document.createElement('a');a.download='跨境幸存者-V7.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({version:7,career5,badges:[...collection],run:JSON.parse(saved5()||'null')})],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function import5(){
 let f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{
 try{
 let file=f.files[0];if(!file||file.size>4000000)throw Error();
 let a=JSON.parse(await file.text(),(k,x)=>{if(['__proto__','constructor','prototype'].includes(k)||typeof x==='string'&&/[<>]/.test(x)||/[<>]/.test(k)||typeof x==='number'&&!Number.isFinite(x))throw Error();return x});
 let r=a.run,h=a.career5;if(![5,6,7].includes(a.version)||![h.history,h.runs,a.badges].every(Array.isArray)||!Number.isFinite(h.wealth)||h.office>5||h.history.length>60||h.runs.length>100)throw Error();
 if(r&&(!Number.isInteger(r.id)||!Number.isInteger(r.mode5)||r.s.opts?.some(i=>!Number.isInteger(i))||!pilots[r.id]||!modes5[r.mode5]||!Number.isFinite(r.s.t)||!Number.isFinite(r.p.hp)||![r.s.foes,r.s.shots,r.s.lots,r.v.points,r.v.team,r.office.asks,r.v.cards,r.v.ban].every(Array.isArray)||r.s.foes.length>1000||r.v.ban.length>45||r.v.team.length>8||r.s.gun.some(n=>!Number.isInteger(n)||n>4)||r.s.stock!==r.s.lots.reduce((n,x)=>n+x.count,0)))throw Error();
 if(a.version===5)migrate6(a);validate6(a);if(!confirm('用此文件恢复职业记录和对局？建议先导出当前存档。'))return;
 if(r)localStorage.cb7run=JSON.stringify(r);else localStorage.removeItem('cb7run');career5=h;setup6();collection=new Set(a.badges);localStorage.cb7badges=JSON.stringify(a.badges);saveCareer5();home()
 }catch{alert('存档格式异常或版本不兼容')}
 };f.click()
}
onkeydown=e=>{
 let k=e.code,j=Number(e.key)-1;if(k.startsWith('Arrow')||k==='Space')e.preventDefault();if(e.repeat)return;
 if(state==='garage'&&k==='Escape')return home();if(state==='decision'){if(k==='KeyR')pending5=true;return decide3(j)}
 if(state==='choose'){if(k==='KeyR')pending5=true;if([0,1,2].includes(j))choose(j);return}
 if(state==='spot'){if(k==='KeyR'){decline4();supply();return}if(k==='Escape')decline4();else if(j>=0)accept4(j);return}
 if(state==='shipping'){if(k==='Escape'||k==='KeyR')resume();else if([0,1,2].includes(j))order3(j);return}
 if(k==='Escape'){if(state==='archive')return $('return3').click();if(state==='map')return resume();return pause()}
 if(state!=='play')return;keys[k]=true;if(k==='Space')dash();if(k==='KeyE')ult();if(k==='KeyR')supply()
};
window.addEventListener('pagehide',()=>{if(['play','choose','decision','shipping','spot','pause','map'].includes(state))checkpoint5()});
home()

function late5(i,apply=false){
 const j=i%9;
 if(apply)[()=>p.hp=Math.min(maxhp(),p.hp+25),()=>s.money+=800,()=>office.invoice+=2,()=>s.shield+=3,()=>u4('咖啡',35),()=>s.ult=0,()=>v.risk=Math.max(0,v.risk-25),()=>v.damage+=.08,()=>cargo(110)][j]();
 return ['恢复 25 点健康','增加 $800 周转金','抵扣两次事件费用','获得 3 层护盾','35 秒加速','大招就绪','风险降低 25','伤害增加 8%','库存增加 110 件'][j]
}
// Telegraph anchored to the arena, independent of bullet interception and freeze.
function hazards5(){
 let e=s.boss;if(e.side==null&&v.month<2||e.side!=null&&e.side<2)return;
 if(!v.danger){
 if(s.t<(e.nextHazard||e.born+2.5))return;
 let a=(e.step5||0)%3;e.step5=(e.step5||0)+1;
 v.danger={x:p.x,y:p.y,k:a,end:s.t+1.22};beep(380,.4,'triangle',.09,120);return
 }
 let d=v.danger;if(d.end>s.t)return;
 let dx=Math.abs(p.x-d.x),dy=Math.abs(p.y-d.y);
 if(d.k===0?dx<69:d.k===1?dy<69:Math.hypot(dx,dy)<125)hurt(26+Math.min(18,v.month));
 boom(d,160,4,.45,true);v.danger=null;e.nextHazard=s.t+(e.hp/e.max<.45?1.2:2.3)
}
function drawDanger5(){
 let d=v.danger;if(!d||!s.boss)return;
 let t=clamp((d.end-s.t)/1.22,0,1);
 c.save();c.translate(d.x,d.y);
 if(d.k===2){ring(0,0,62,'#ff244745',124);ring(0,0,125,red,3);ring(0,0,125*t,'#fff',3)}
 else{if(d.k===1)c.rotate(Math.PI/2);rect(-69,-1600,138,3200,'#ff204545');for(let j of [-1,1]){rect(j*69,-1600,3,3200,red);rect(j*69*t,-1600,2,3200,'#fff')}}
 c.restore();txt(['左右闪避 · 库容封锁','上下闪避 · 价格腰斩','离开红圈 · 绩效清零'][d.k],d.x,d.y-115,'#ffec96',20)
}
