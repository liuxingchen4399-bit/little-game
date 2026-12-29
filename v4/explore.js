const areas=['坂田运营区','华强北','义乌商贸城','盐田港','平台总部','美国海外仓','洛杉矶','培训大厦','暗网交易区'];
const facilities=['瑞幸咖啡站','便利店','华强北改装铺','盐田集装箱','产业园','海外仓','招聘市场','竞品总部','供应链展会','客服中心','卖家交流群','拍卖行','深圳湾一号'];
const towns=['恢复 40 健康，冲刺加速','获得 2 层护盾','攻击 +12%','开箱盘点','接受蓝海悬赏','领取 45 件库存','招聘一名员工','击败竞对抢排名','采购成本 −8%','清除异常，风险 −20','查看同行情报','花 $240 竞拍增益','净利 $3000 解锁金冠'];
const colors4=[cyan,purple,red,yellow,green,'#ff812c','#ff73dc'];
const marks=['◇','◆','!','♛','✚','★','?'];
const ranks=[1000,100,10,1],guards=['千评老链接','深圳大卖','美国本土品牌','类目之神','账号审判者'];
const festival4=['Prime Day · 流量和广告费上升','黑五 · 双倍销售','网一 · 无人机围攻','万圣节 · 南瓜虫潮','圣诞 · 赠送 60 件','节后 · 集体退货','春节 · 工厂停单','超级碗 · 橄榄球轰炸'];
const u4=(key,d)=>office.until[key]=s.t+d;
function point4(type,a=rand(tau),r=340+rand(320),n=0){
 let o={type,x:p.x+cos(a)*r,y:p.y+sin(a)*r,n,born:s.t};
 if(type===1){let t=rand(100);o.grade=[5,25,60,85,97,101].findIndex(b=>b>t);o.job=Math.floor(rand(7))}
 v.points.push(o);return o
}
function seed4(){
 point4(1,0,212);point4(3,Math.PI,260);point4(2,2,415);point4(4,-1,312);
 facilities.forEach((_,i)=>point4(0,i*2.4,480+55*i,i));point4(5,-2.16,342);point4(6,.92,340)
}
function name4(o){return [facilities[o.n],jobs4[o.job]?.[0]+'服务商','黑帽 · 靠近扣健康',o.n===4?'账号审判':'BSR #'+ranks[o.n],'恢复站','传奇宝箱',['未知情报','蓝海产品','货代快线','竞对营地','隐藏奇遇'][o.n]][o.type]}
function scan4(){
 if(state!=='play'||s.boss)return notice('首领战结束后可扫描');
 if(s.t<v.scan){let cost=100*(1+v.paid);if(s.money<cost)return notice('余额不足');fee(cost);v.paid++}
 else{v.scan=s.t+30;v.paid=0}
 let r=rand(100),i=[25,45,60,70,80,90,95,101].findIndex(x=>x>r),type=[1,6,5,6,6,3,0,6][i];
 if(type===3&&v.cycle>=4)type=5;v.target=point4(type,rand(tau),225,[0,3,0,1,2,Math.min(3,v.cycle),8,4][i]);if(tool(10))point4(5,rand(tau),270);
 v.radar=s.t+1.2;beep(320,.55,'triangle',.07,1320);notice('发现 '+name4(v.target)+' · 跟随青色箭头')
}
function navigate4(i){v.target=v.points[i];resume();notice('已导航 · '+name4(v.target))}
function map4(){
 if(state==='map')return resume();if(state!=='play')return;
 show('map','跨境雷达','<div class="layout4"><canvas id="large4" width="540" height="540"></canvas><div class="places4">'+v.points.map((o,i)=>'<button onclick="navigate4('+i+')" style="color:'+colors4[o.type]+'">'+marks[o.type]+' '+name4(o)+' · '+Math.round(dist(p,o))+'m</button>').join('')+'</div></div><button onclick="resume()">返回 M</button>','点选目标导航　/　红色 ! 接触会扣健康')
 paintMap4($('large4'),true)
}
function paintMap4(el,big=false){
 let ctx=el.getContext('2d'),w=el.width,r=w/2,range=big?Math.max(1200,...v.points.map(o=>dist(p,o)+70)):640;
 ctx.fillStyle='#00121feb';ctx.fillRect(0,0,w,w);ctx.strokeStyle='#38cddd55';
 for(let i=1;i<=4;i++){ctx.beginPath();ctx.arc(r,r,r*i/4,0,tau);ctx.stroke()}
 for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(r,r);ctx.lineTo(r+r*cos(i*tau/8),r+r*sin(i*tau/8));ctx.stroke()}
 ctx.beginPath();ctx.moveTo(r,r);ctx.arc(r,r,r,s.t*2,s.t*2+.55);ctx.fillStyle='#1fd9ed2c';ctx.fill();
 let hits=[];function marker(o,symbol,col,size){
 let x=r+(o.x-p.x)*r/range,y=r+(o.y-p.y)*r/range;if(!big&&Math.hypot(x-r,y-r)>r-9)return;
 ctx.fillStyle=col;ctx.font='bold '+size+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(symbol,x,y);
 if(o===v.target)ctx.strokeRect(x-13,y-13,26,26);hits.push({x,y,o})
 }
 for(let e of s.foes)if(e.rival||e.boss)marker(e,'☠',red,22);
 if(office.ship)marker({x:p.x+Math.min(W*.4,280)*clamp((office.ship.eta-s.t)/office.ship.t,0,1),y:p.y-126},'▣',cyan,19);
 if(office.task)marker(office.task,'!',yellow,22);
 for(let o of v.points)marker(o,marks[o.type],colors4[o.type],big?26:21);
 marker(p,'▲','white',18);
 el.onclick=e=>{let a=el.getBoundingClientRect(),x=(e.clientX-a.left)*w/a.width,y=(e.clientY-a.top)*w/a.height;let q=hits.filter(h=>v.points.includes(h.o)).sort((a,b)=>dist(a,{x,y})-dist(b,{x,y}))[0];if(q&&dist(q,{x,y})<22)navigate4(v.points.indexOf(q.o));else map4()}
}
function explore4(){if(v.disaster>s.t){c.save();c.strokeStyle=red;c.lineWidth=20;c.globalAlpha=.55+.4*sin(s.t*28);c.strokeRect(p.x-W/2,p.y-H/2,W,H);c.restore()}
 let i=v.zone;
 c.save();c.globalAlpha=.11;rect(p.x-W/2,p.y-H/2,W,H,colors4[i%7]);c.restore();
 let sx=Math.round(p.x/680)*680,sy=Math.round(p.y/570)*570;txt('SECTOR 0'+(i+1)+' // '+areas[i],sx,sy+146,'#95e8fb78',22);
 if(v.radar>s.t)ring(p.x,p.y,680*(1.2+s.t-v.radar),cyan,4);
 if(s.boss)return;
 for(let o of v.points){
 let d=dist(p,o);if(d>Math.max(W,H))continue;
 let col=colors4[o.type],r=o.type===2?89:41;
 ring(o.x,o.y,r,col,2);ring(o.x,o.y,r+5+3*sin(s.t*3),col+'66');
 flare(o.x,o.y,52,o.type%5);icon4([8,6,5,4,8,7,9][o.type],o.x,o.y-5*sin(wall*4),o.type===3?85:62);
 txt(name4(o),o.x,o.y-r-10,col,16);
 }
 if(v.target){let a=angle(p,v.target);c.save();c.translate(p.x,p.y);c.rotate(a);poly(cyan,143,0,121,-10,126,0,121,10);c.restore();txt(Math.ceil(dist(p,v.target))+'m',p.x+cos(a)*164,p.y+sin(a)*164+5,cyan,15)}
}
function alert4(msg,d=3){$('flash4').textContent=msg;v.alarm=s.t+d;beep(420,.17,'triangle',.05,120)}
function hud4(){ $('hud').classList.toggle('boss4',!!s.boss);
 if(!v)return;
 paintMap4($('radar'));
 if(v.alarm<s.t)$('flash4').textContent='';
 $('rank4').textContent=areas[v.zone]+' · BSR #'+v.rank+' · 风险 '+v.risk+(endless?' · 员工 '+v.staff.length:'');
 $('scan4').textContent=s.t>=v.scan?'Q 扫描':'Q $'+100*(v.paid+1)+' · '+Math.ceil(v.scan-s.t)+'s';
 $('act4').textContent=v.near&&!s.boss?'F '+name4(v.near):!$('chat').hidden?'F 回复':'F 交互';
 if(s.boss&&s.boss.side!=null)$('clock').innerHTML=guards[s.boss.side]+'<br>'+Math.ceil(s.boss.hp/s.boss.max*100)+'%';
 else if(endless&&!s.boss)$('clock').innerHTML=time(s.t)+'<br><small>单干 · 第 '+(v.round+1)+' 轮</small>'
}
function remove4(o){v.points=v.points.filter(a=>a!==o);if(v.target===o)v.target=null;v.near=null}
function spot4(){
 if(state!=='play')return;
 let o=v.near;
 if(!o||s.boss){if(!$('chat').hidden)return answer3(0);return notice('靠近地图标记再按 F')}
 v.focus=o;
 if(o.type===1)return shop4(o);
 if(o.type===2){if(!o.touched)return notice('进入红圈后可交易 · 初次接触扣健康');return shadow4(o)}
 if(o.type===3)return challenge4(o);
 let title=name4(o),msg=o.type===0?towns[o.n]:['回满健康','获得 15% 永久攻击加成','未知情报 / 探索后揭晓'][o.type-4];
 if(o.type===0&&o.n===6)return hire4();
 modal4(title,msg,[['确认',()=>collect4(o)]])
}
function collect4(o){
 let n=o.n,msg='已领取 · '+name4(o);
 if(o.type===4)p.hp=maxhp();
 if(o.type===5){v.damage+=.15;v.crown=true}
 if(o.type===6){
 if(n===1)apply3('双倍');else if(n===2)apply3('提速');else if(n===3)apply3('复制');else {v.crown=true;v.damage+=.08;apply3('战斗鹅');badge(44)}
 }else if(o.type===0){
 switch(n){
 case 0:p.hp=Math.min(maxhp(),p.hp+40);u4('咖啡',15);break;
 case 1:s.shield+=2;break;
 case 2:v.damage+=.12;break;
 case 3:msg=pick3(['找回两年前的库存 +40','收到别人的鹅','隐藏装甲 +2']);if(msg.includes('40'))cargo(40);else if(msg.includes('鹅'))apply3('战斗鹅');else s.shield+=2;break;
 case 4:v.contract=s.kills+80;msg='击破 80 个敌人 · 奖励 $300';break;
 case 5:cargo(45);break;
 case 7:apply3('轰炸');break;
 case 8:v.buy*=.92;break;
 case 9:v.risk=Math.max(0,v.risk-20);for(let k of ['机械狗','附费','缩圈','隐账'])u4(k,0);break;
 case 10:msg=tool(1)||tool(2)?'人均影帝 · 群主日销 2873':'大家都说准备转行了';s.shield++;break;
 case 11:if(s.money<240)return notice('余额不足');fee(240);v.damage+=.12+rand(.25);break;
 case 12:if(profit()<3000)return notice('净利不足 $3000');badge(43);v.crown=true;v.damage+=.35
 }
 }
 remove4(o);notice(msg);record(6,msg)
}
function hire4(){
 modal4('招聘市场','每人 $280 · 成为永久支援',[['运营 · 追加火力',()=>hireOne(0)],['采购 · 采购九折',()=>hireOne(1)],['美工 · 提升转化',()=>hireOne(2)]])
}
function hireOne(i){if(s.money<280)return notice('余额不足');fee(280);v.staff.push(i);if(!i)v.crew++;if(i===1)v.buy*=.9;if(i===2)v.rate+=.2;notice('招聘成功');if(v.staff.length===3){badge(39);apply3('复制')}}
function modal4(title,msg,choices){
 v.actions=choices;show('spot',title,'<p>'+msg+'</p><div class="menu4">'+choices.map(([n],i)=>'<button onclick="accept4('+i+')">'+(i+1)+'　'+n+'</button>').join('')+'</div><p><button onclick="decline4()">X　离开</button></p>','现场交互　//　F 选择第一项')
}
function accept4(i){if(state!=='spot'||!v.actions[i])return;let fn=v.actions[i][1];resume();fn()}
function decline4(){if(state==='spot'){if(v.focus?.type===2&&!v.focus.refused){v.focus.refused=true;if(++v.no>=3)badge(31)}resume()}else if(state==='play'){if(v.near){v.near.ignore=s.t+4;v.near=null}else if(!$('chat').hidden)answer3(2)}}

function hint4(k){return ({盾:"防御",独立:"重置大招",公开:"同行涌入",回血:"恢复",火力:"伤害提升",查验:"物流延误",注资:"预算与怪潮",审计:"可能扣费",降价:"收益下降",狂热8:"消耗五倍",围攻:"敌群来袭",样品:"先强后弱"})[k]||"触发运营事件"}
