const areas=['坂田运营区','华强北','义乌商贸城','盐田港','洛杉矶海外仓','平台总部 · 暗网'];
const facilities=['瑞幸咖啡站','便利店','华强北改装铺','盐田集装箱','产业园','海外仓','招聘市场','竞品总部','供应链展会','客服中心','卖家交流群','拍卖行','湾区售楼处'];
const towns=['恢复 40 健康，冲刺加速','获得 2 层护盾','攻击 +12%','开箱盘点','接受蓝海悬赏','领取 45 件库存','招聘一名员工','击败竞对抢排名','采购成本 −8%','清除异常，风险 −20','查看同行情报','花 $240 竞拍增益','净利 $3000 解锁金冠'];
const colors4=[cyan,purple,red,yellow,green,'#ff812c','#ff73dc'];
const marks=['◇','◆','!','♛','✚','★','?'];
const ranks=[1000,100,10,3,2,1],guards=['千评老链接','深圳大卖','美国本土品牌','义乌供应链之神','Amazon 自营','类目之神','账号审判者','前实习生 · 顶尖操盘手'];
const festival4=['Prime Day · 流量和广告费上升','黑五 · 双倍销售','网一 · 无人机围攻','万圣节 · 南瓜虫潮','圣诞 · 赠送 60 件','节后 · 集体退货','春节 · 工厂停单','超级碗 · 橄榄球轰炸'];
const u4=(key,d)=>office.until[key]=s.t+d;
function point4(type,a=rand(tau),r=340+rand(320),n=0){
 if(type===3){
  if(!gateReady85()||n!==v.cycle)return null
  const old=gatePoint85();if(old)return old
 }
 let o={type,x:p.x+cos(a)*r,y:p.y+sin(a)*r,n,born:s.t};
 if(type===1){let t=rand(100);if(own6(15))t=Math.max(0,t-18);o.grade=[5,25,60,85,97,101].findIndex(b=>b>t);o.job=Math.floor(rand(7))}
 if(type===5)o.grade=v.firstBox?Math.floor(rand(5)):4;if(type===5)v.firstBox=true;v.points.push(o);return o
}
function seed4(){
 point4(1,0,300);point4(2,2,540);point4(4,-1,420);
 point4(0,.8,300,6);point4(0,-2.3,500,6);
 [0,10,2,5,8,15,9,3].forEach((n,i)=>point4(0,i*2.4+1.1,560+95*i,n));point4(5,-2.16,420);point4(6,.92,430)
}
function name4(o){return [facilities[o.n],jobs4[o.job]?.[0]+'服务商','黑帽 · 靠近扣健康','BSR #'+ranks[o.n],'恢复站',rarity5[o.grade||0]+'宝箱',['未知情报','蓝海产品','货代快线','竞对营地','隐藏奇遇'][o.n]][o.type]}
function scan4(){
 if(state!=='play'||s.boss)return notice('首领战结束后可扫描');
 if(s.t<v.scan){let cost=100*(1+v.paid);if(s.money<cost)return notice('余额不足');fee(cost);v.paid++}
 else{v.scan=s.t+30;v.paid=0}
 let r=rand(100),i=[25,45,60,70,80,90,95,101].findIndex(x=>x>r),type=[1,6,5,6,6,3,0,6][i];
 if(type===3&&!gateReady85())type=5;v.target=point4(type,rand(tau),225,[0,3,0,1,2,Math.min(5,v.cycle),8,4][i]);if(tool(10))point4(5,rand(tau),270);
 v.radar=s.t+1.2;beep(320,.55,'triangle',.07,1320);notice('发现 '+name4(v.target)+' · 跟随青色箭头')
}
function navigate4(i){v.target=v.points[i];resume();notice('已导航 · '+name4(v.target))}
function map4(){
 if(state==='map')return resume();if(state!=='play')return;
 show('map','跨境雷达','<div class="layout4"><canvas id="large4" width="540" height="540"></canvas><div class="places4">'+sorted7().map(o=>'<button onclick="navigate4('+v.points.indexOf(o)+')" style="color:'+pin7(o)[1]+'">'+pin7(o)[0]+' '+name4(o)+' / '+hint6(o)+' · '+Math.round(dist(p,o))+'m</button>').join('')+'</div></div><button onclick="resume()">返回 Esc</button>','点选导航 · 金色为稀有设施　/　'+(v.nextHire7>s.t?'招聘新场 '+Math.ceil(v.nextHire7-s.t)+' 秒':'绿色「招」为人才市场')+'')
 paintMap4($('large4'),true)
}
function paintMap4(el,big=false){
 let ctx=el.getContext('2d'),w=el.width,r=w/2,range=big?Math.max(1200,...v.points.map(o=>dist(p,o)+70)):760;
 ctx.fillStyle='#00121feb';ctx.fillRect(0,0,w,w);
 // Subtle biome zone tinting on radar
 for(let gx=-1;gx<=1;gx++)for(let gy=-1;gy<=1;gy++){
  let bx=Math.round(p.x/1400)+gx,by=Math.round(p.y/1100)+gy,zi=zoneIndex8(bx,by)
  let rx=r+(bx*1400-700-p.x)*r/range,ry=r+(by*1100-550-p.y)*r/range,rw=1400*r/range,rh=1100*r/range
  ctx.fillStyle=biomeColors8[zi]+'1a';ctx.fillRect(rx,ry,rw,rh)
  ctx.strokeStyle=biomeColors8[zi]+'44';ctx.lineWidth=1;ctx.strokeRect(rx,ry,rw,rh)
 }
 ctx.strokeStyle='#38cddd55';
 for(let i=1;i<=4;i++){ctx.beginPath();ctx.arc(r,r,r*i/4,0,tau);ctx.stroke()}
 for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(r,r);ctx.lineTo(r+r*cos(i*tau/8),r+r*sin(i*tau/8));ctx.stroke()}
 ctx.beginPath();ctx.moveTo(r,r);ctx.arc(r,r,r,s.t*2,s.t*2+.55);ctx.fillStyle='#1fd9ed2c';ctx.fill();
 let hits=[];function marker(o,symbol,col,size){
 let x=r+(o.x-p.x)*r/range,y=r+(o.y-p.y)*r/range;if(!big&&Math.hypot(x-r,y-r)>r-9)return;
 ctx.fillStyle=col;ctx.font='bold '+size+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(symbol,x,y);
 if(o===v.target)ctx.strokeRect(x-13,y-13,26,26);hits.push({x,y,o})
 }
 for(let e of s.foes)if(e.rival||e.boss)marker(e,'☠',red,22);
 if(v.stage1Zone8&&v.qStage8===0)marker(v.stage1Zone8,'★',yellow,24);
 if(v.rescue87?.wait<=0&&!s.boss)marker(v.rescue87,'SOS',red,14)
 if(v.hotspot8)marker(v.hotspot8,v.hotspot8.kind==='pit'?'⚡':'🚢',v.hotspot8.kind==='pit'?'#ff6644':'#55ffbb',24);
 if(office.ship)marker({x:p.x+Math.min(W*.4,280)*clamp((office.ship.eta-s.t)/office.ship.t,0,1),y:p.y-126},'▣',cyan,19);
 if(office.task)marker(office.task,'!',yellow,22);
 for(let o of v.points)marker(o,pin7(o)[0],pin7(o)[1],big?26:21);
 marker(p,'▲','white',18);
 el.onclick=e=>{if(s.boss)return notice("决战中 · 雷达导航暂停");let a=el.getBoundingClientRect(),x=(e.clientX-a.left)*w/a.width,y=(e.clientY-a.top)*w/a.height;let q=hits.filter(h=>v.points.includes(h.o)).sort((a,b)=>dist(a,{x,y})-dist(b,{x,y}))[0];if(q&&dist(q,{x,y})<22)navigate4(v.points.indexOf(q.o));else map4()}
}
function explore4(){if(v.disaster>s.t){c.save();c.strokeStyle=red;c.lineWidth=20;c.globalAlpha=.55+.4*sin(s.t*28);c.strokeRect(p.x-W/2,p.y-H/2,W,H);c.restore()}
 if(v.radar>s.t)ring(p.x,p.y,680*(1.2+s.t-v.radar),cyan,4);
 if(s.boss)return;
 for(let o of v.points){
 if(Math.abs(o.x-p.x)>W/2+102||Math.abs(o.y-p.y)>H/2+112)continue
 let d=dist(p,o);
 let col=o.type===5?palette5[o.grade]:pin7(o)[1],r=o.type===2?89:41;
 ring(o.x,o.y,r,col,2);ring(o.x,o.y,r+5+3*sin(s.t*3),col+'66');
 flare(o.x,o.y,52,o.type%5);icon4(pin7(o)[2],o.x,o.y-5*sin(wall*4),o.type===3?85:62);
 txt(name4(o),o.x,o.y-r-10,col,16);if(d<235)tag6(o);
 if(v.hold8?.o===o&&v.hold8.t>0){
  let frac=clamp(v.hold8.t/.55,0,1)
  c.beginPath();c.arc(o.x,o.y,r+11,-Math.PI/2,-Math.PI/2+tau*frac);c.strokeStyle=yellow;c.lineWidth=4;c.stroke()
  txt('停顿进入 · 或按 F',o.x,o.y+r+20,yellow,13)
 }
 }
 let prim8=typeof primaryObjective8==='function'?primaryObjective8():null
 if(v.target&&!prim8?.gate85&&(!prim8||Math.hypot(prim8.x-v.target.x,prim8.y-v.target.y)>24)){let a=angle(p,v.target);c.save();c.translate(p.x,p.y);c.rotate(a);poly(cyan,143,0,121,-10,126,0,121,10);c.restore();txt(Math.ceil(dist(p,v.target))+'m',p.x+cos(a)*164,p.y+sin(a)*164+5,cyan,15)}
}
function alert4(msg,d=3){$('flash4').textContent=msg;v.alarm=s.t+d;beep(420,.17,'triangle',.05,120)}
function hud4(){ $('hud').classList.toggle('boss4',!!s.boss);
 if(!v)return;
 paintMap4($('radar'));
 if(v.alarm<s.t)$('flash4').textContent='';
 $('rank4').textContent=areas[v.zone]+' · BSR #'+v.rank+' · 风险 '+v.risk+(endless?' · 员工 '+v.staff.length:'');
 $('scan4').textContent=s.t>=v.scan?'Q 扫描':'Q $'+100*(v.paid+1)+' · '+Math.ceil(v.scan-s.t)+'s';
 $('act4').textContent=v.near&&!s.boss?'F '+name4(v.near):!$('chat').hidden?'F 回复':'F 交互';
 if(s.boss&&s.boss.side!=null)$('clock').innerHTML=(v.collect7?'坂田银行 · 追债人':guards[s.boss.side])+'<br>'+Math.ceil(s.boss.hp/s.boss.max*100)+'%';
 else if(endless&&!s.boss)$('clock').innerHTML=time(s.t)+'<br><small>单干 · 第 '+(v.round+1)+' 轮</small>'
}
function remove4(o){v.points=v.points.filter(a=>a!==o);if(v.target===o)v.target=null;v.near=null}
// Store only the visit number on the point. Rebuild its callbacks on demand.
function spot4(o=v.near){
 if(state!=='play')return
 if(!o||s.boss||!v.points.includes(o))return notice('走入标记即可交互')
 if(o.type===2){if(!o.touched)return notice('进入红圈后可交易 · 初次接触扣健康');return shadow4(o)}
 if(!menuSpot8(o))return collect4(o)
 if(o.visit87)return
 if((v.visits87||0)>=6){o.away=true;return notice('现场待办已满，请先处理一项')}
 v.serial87=(v.serial87||0)+1;o.visit87=v.serial87;o.at87=s.t;o.away=true
 v.visits87=(v.visits87||0)+1
 draftState85();checkpoint5()
}
function nextVisit87(){
 let first=null,count=0
 for(let o of v.points)if(o.visit87){count++;if(!first||o.visit87<first.visit87)first=o}
 v.visits87=count
 return first
}
function modal4(title,msg,choices){
 v.actions=choices
 const body=$('choice86')
 body.innerHTML='<div class="desk87"><b>'+title+'</b><small>'+msg+'</small></div><div class="offers87">'+choices.map(([name,,opt],i)=>'<button class="'+(opt?.cls||'')+'" data-visit="'+v.focus.visit87+'" data-pick="'+i+'"><em>0'+(i+1)+'</em> '+name+'</button>').join('')+'</div>'
 body.onclick=e=>{const b=e.target.closest('[data-pick]');if(b&&+b.dataset.visit===v.focus?.visit87)accept4(+b.dataset.pick)}
}
function visit87(o){
 v.focus=o;v.actions=null
 if(o.type===1)shop4(o)
 else if(o.type===3){
  if(!s.boss&&gateReady85()&&o.n===v.cycle)challenge4(o)
 }else if(o.type===0&&menuSpot8(o))collect4(o)
 if(!v.actions)modal4(name4(o),'暂时无法办理，请离开或稍后再试。',[])
}
function accept4(i){
 if(state!=='play'||v.tab86!=='spot'||!v.actions?.[i])return
 let o=v.focus,fn=v.actions[i][1]
 if(!o?.visit87||!v.points.includes(o)||o!==nextVisit87())return
 if(o.type===3&&(s.boss||o.n!==v.cycle||!gateReady85()))return notice('当前无法挑战')
 if(o.type===0&&o.n===7&&v.corp)return notice('商战进行中')
 if(fn()===false)return
 endVisit87(o)
}
function decline4(){
 if(state==='play'&&v.tab86==='spot'&&v.focus?.visit87)endVisit87(v.focus)
}
function endVisit87(o){
 delete o.visit87;delete o.at87;o.ignore=s.t+12;o.away=true
 v.actions=null;v.focus=null;v.hold8=null;nextVisit87()
 s.readyAt=Math.max(s.readyAt,s.t+5);v.npc=Math.max(v.npc,s.t+6)
 $('inbox86').dataset.key='';draftState85();checkpoint5()
}

function hint4(k){return ({盾:"防御",独立:"重置大招",公开:"同行涌入",回血:"恢复",火力:"伤害提升",查验:"物流延误",注资:"预算与怪潮",审计:"可能扣费",降价:"收益下降",狂热8:"消耗五倍",围攻:"敌群来袭",样品:"先强后弱"})[k]||"触发运营事件"}
