const bossSheet=new Image(),bossURL86='boss.webp'
const bios6=[
['我上架的时候，你还不知道什么叫跨境。','击碎五星卫星和历史核心，阻止复活','祖传 ASIN · 自然炮增幅','链接还在，运营又换了一个。'],
['这个类目我亏了三年，你准备亏多久？','拆掉广告炮台，每座解除 5% 减伤。激光结束后集中反击','集团黑卡 · 广告费减半','这个项目我们早就战略性放弃了。'],
['我的品牌故事比你的保修期还长。','绕到背面，摧毁诉讼节点解冻资金','品牌翼盾 · 售价 +20%','我们正在全球业务重组。'],
['你说的成本价，是我的零售价。','靠近生产线优先拆厂，阻断量产','源头工厂 · 采购七折，自动供货','模具钱你还是要付一下。'],
['感谢您帮助我们验证市场需求。','站进青色购物车圈，夺回火力控制权','Prime 舰队 · 加速到货与拦截','您的 Case 已转交相关团队。'],
['坐在这个位置上，每天要花多少钱？','破盾、拆厂、十秒摧毁三枚排名核心，拿下最后一单','六翼机甲 · BEST SELLER','欢迎来到第一名。明天记得守擂。'],
['请证明你不认识陌生店铺。','避开审判区域，存活并反击','风险归零','我们理解您的沮丧。'],
['师傅，当年你说的股份，我今天自己来拿。','击败复制机甲，保住购物车','卫冕奖金','我真的只是回老家发展。']]
const crew6=['差评服务商','跟卖机器人','点击工作室','黑帽顾问','离职运营','低价清货部','广告总监']
function challenge4(o){
 let i=o.n;if(i!==v.cycle)return notice('先击破上一档守护者')
 if(!gateReady85()||!v.points.includes(o))return notice('先冲到 #'+floor6())
 let b=bios6[i]
 modal4('BSR #'+ranks[i]+' · '+guards[i],b[0]+'<br>'+b[1]+'<br>掉落　'+b[2]+'<br>独立战场 · 主线与物流冻结',[['接受挑战',()=>{begin4(i);if(s.boss?.side===i)remove4(o)}]])
}
function begin4(i){
 if(s.boss||i<6&&(i!==v.cycle||mode5!==4&&!gateReady85()))return
 $('radio85').hidden=true;arena5(i);s.msg=0;$('note').textContent='';v.savedTime=s.progress;v.target=null;s.warning=null;v.danger=null
 let e=s.boss=spawn(-1.57,210,Math.min(2,i),true);e.side=i
 if(mode5===4&&i<6){s.lv=Math.max(s.lv,13+i*5);syncXP8();p.hp=maxhp();v.damage+=.25;s.shield+=4;s.ult=0;if(i===5){s.revive++;s.gun[4]=Math.max(2,s.gun[4])}}
 e.hp=e.max=guardHp85(i);e.scaled85=true
 e.tier8=threatLabel8(e.max)
 Object.assign(e,{phase6:-1,cd:1.15,next6:s.t+2.6,cart:40,cast:0,face:Math.PI/2})
 v.intro6=0;intro8(i);bossSound7(i);impact5(4);say(bios6[i][0]);e.r=80
}
function guardHp85(i){
 let base=[9200,18000,21000,25000,28000,34000,36000,120000][i]
 let mult=[22,54,56,58,61,65,36,52][i]
 let pwr=playerPower8(),calm=mode5===2?.72:1
 return Math.round(Math.max(base,pwr*mult)*calm*(1+v.round*.4))
}
function summon6(e,names,fixed=false){
 for(let [j,n] of names.entries()){
 let u=spawn(j*tau/names.length+(fixed&&e.side===1?Math.PI/4:.4),170+rand(66),j%5);u.unit=n;u.fixed=fixed;u.hp=u.max=Math.round(Math.max(260,e.max*(e.side===1?.022:fixed?.038:.026)));u.r=23;u.speed=64;u.cd=.6+rand(.65);u.exp=s.t+22
 }
}
function linked6(e){return s.foes.filter(a=>a.unit&&a.hp>0&&a!==e)}
function gate6(e,n){
 if(!duel5()||e!==s.boss)return n
 if(e.guard8>s.t)return 0;let i=e.side,all=linked6(e)
 if(e.breach>s.t)n*=1.85
 if(all.some(a=>a.fixed))n*=i===1?1-.05*all.filter(a=>a.fixed).length:i===0?.75:.56
 if(all.some(a=>a.unit==='跟卖机器人'))n*=i===1?.9:.75
 if(i===2&&!e.broken8&&cos(angle(e,p)-e.face)>.38)n*=.38
 if(i===4)n*=e.cart>=60?1.75:.65
 if(i===5&&e.final&&!e.order)return 0
 if(i===5&&!e.final&&e.hp<=e.max*.25&&e.hp-n<=e.max*.01){e.final=true;e.phase6=4;e.deadline=s.t+12;summon6(e,['排名核心','排名核心','排名核心'],true);alert4('排名归零 · 十二秒内击破三枚核心');return Math.max(0,e.hp-e.max*.01)}
 if(i===0&&n>=e.hp&&!e.raised&&all.some(a=>a.unit==='历史核心')){e.raised=true;e.hp=e.max*.35;notice('老链接复活 · 35%');return 0}
 return n
}
function raid6(e,dt){
 let i=e.side,f=e.hp/e.max,t=s.t,phase=i===5?Math.min(3,Math.floor((1-f)*4+1e-7)):f>.7?0:f>.35?1:2
 if(e.phase6!==phase){
 e.phase6=phase;let group=[['五星卫星','五星卫星','五星卫星','历史核心'],['广告炮台','广告炮台','广告炮台','广告炮台'],['专利盾','品牌旗帜'],['流水线','流水线'],['无人机控制塔','配送无人机'],['左翼核心','右翼核心','左翼核心','右翼核心','左翼核心','右翼核心'],['审核专员'],['灰色分身']][i]
 if(!phase)summon6(e,group,true)
 if(phase===1){
 if(i===0)summon6(e,['红色变体','蓝色变体','灰色变体'])
 if(i===1||i===5){summon6(e,['差评服务商',...crew6.slice(1).sort(()=>rand(1)-.5).slice(0,2)]);say('张总，上次那个方案安排一下。')}
 if(i===2){e.lock=Math.floor(Math.max(0,s.money)/2);s.money-=e.lock;summon6(e,['专利文件','采购发票','品牌授权','产品证据'],true);alert4('TRO · 冻结 '+cash(e.lock)+' · 击破诉讼材料')}
 if(i===3)summon6(e,['量产版分身','量产版分身'])
 if(i===4)summon6(e,['美东分仓','美西分仓'],true)
 }
 if(phase===2){
 if(i===1)say('利润的事情，明年再说！')
 if(i===3||i===5){summon6(e,['流水线','流水线','流水线','流水线'],true);alert4('全村开始生产 · 靠近生产线集火')}
 if(i===4){e.cart=10;alert4('规则更新 · 重新抢回购物车')}
 e.next6=t+.6
 }
 }
 for(let a of linked6(e)){if(!a.fixed&&a.exp<t)a.hp=0}
 if(i===0&&linked6(e).some(a=>a.unit==='历史核心'))e.hp=Math.min(e.max,e.hp+dt*25)
 if(i===2){e.face+=dt*.6;if(e.lock&&!linked6(e).some(a=>a.fixed)){s.money+=e.lock;e.lock=0;notice('诉讼材料清除 · 资金解冻')}}
 if(i===4){if(!e.zone||dist(p,e.zone)>380)e.zone={x:p.x+120,y:p.y};e.cart=clamp(e.cart+dt*(dist(p,e.zone)<94?33:-8),0,100)}
 if(i===5&&e.final&&!e.order){e.laser=null;
 if(!linked6(e).some(a=>a.unit==='排名核心')){e.pending??=t+1.5;notice('最后一单 · Pending…',.2);if(t>=e.pending){e.order=true;e.phase6=4;alert4('ORDER CONFIRMED · 击碎核心')}}
 else if(t>e.deadline){e.hp=e.max*.16;e.final=false;for(let a of linked6(e))if(a.unit==='排名核心')a.hp=0;notice('守榜成功 · 首领恢复生命')}
 return
 }
 if(t>e.next6&&e.jammed7){e.jammed7=false;e.next6=t+6.4}
 if(t>e.next6&&!e.laser){
 e.next6=t+Math.max(4.6,6.8-i*.25-phase*.35);fx6(9)
 if(i===1&&phase===1&&!e.reinforced85&&linked6(e).length<2){e.reinforced85=true;summon6(e,[pick3(crew6),pick3(crew6)])}
 if(i===0){let left=linked6(e).filter(a=>a.unit.endsWith('变体'));e.hp=Math.min(e.max,e.hp+left.length*Math.round(e.max*.04));left.forEach(a=>a.hp=0)}
 if(i===1&&phase===2||i===5&&phase>=1||i===2||i===4){
 e.laser={x:p.x,y:p.y,start:t,axis:e.cast++%2};alert4(['','全站广告接管','专利封锁','全村生产','平台重排','全站广告接管'][i]+' · 走进青色空隙',1.6)
 }else{s.warning={x:p.x,y:p.y,end:t+1.15};if(i===3)say('出厂价 $'+[19.99,4.99,.99][phase]+'，机器不能停！')}
 }
 if(e.laser){
 let l=e.laser,h=t-l.start
 if(h>=1.35&&!l.hit){let d=l.axis?p.y-l.y:p.x-l.x;if(Math.abs(d)<570&&Math.abs(d-Math.round(d/100)*100)<27){hurt(24+i*3,"守护者激光",angle(p,e));l.hit=true}}
 if(h>2.05){e.laser=null;e.breach=t+3.6;notice(i===1?'预算耗尽 · 立即反击！':'破防 3.6 秒 · 高额增伤')}
 }
}
function rival4(e){
 let i=e.side,m=9+i*2-(i===5?Math.max(0,5-linked6(e).filter(a=>a.unit.includes('翼核心')).length):0),dmg=11+i*2+e.phase6*2
 for(let j=0;j<m;j++)shot(e,e.a+j*tau/m,dmg,red,true)
 if(i===7){for(let z=0;z<[9,5,14][id]+Math.min(5,s.gun[id]);z++)shot(e,e.a+(z-4)*.19,14+e.phase6*2,purple,true)}
 if(i===1&&linked6(e).some(a=>a.unit==='广告炮台')||i===7||i===3||i===5)for(let j=-2;j<=2;j++)shot(e,e.a+j*.13,14+i,yellow,true)
 if(i===4&&linked6(e).some(a=>a.unit==='无人机控制塔')&&e.cart<50&&linked6(e).length<5)summon6(e,['配送无人机'])
 e.cd=Math.max(1.15,2.35-i*.10-e.phase6*.16)
}
function fire6(u){
 if(u.unit==='灰色分身'&&s.boss?.side===7){u.cd=2.7;for(let j=0;j<3;j++)shot(u,u.a+(j-1)*.24,8,purple,true);return}
 if(u.unit==='流水线'&&s.foes.length<24)summon6(s.boss,['量产机'])
 if(u.unit==='点击工作室')v.clickLoss=(v.clickLoss||0)+2
 if(u.unit==='黑帽顾问')v.risk=Math.min(99,v.risk+1)
 if(u.unit==='差评服务商'){v.yellow=true;label(u,'★ 一星投放',red)}
 if(u.unit==='低价清货部')s.warning={x:p.x,y:p.y,end:s.t+1.4}
 if(u.unit==='广告总监')s.boss.cd-=.45
 let m=['离职运营','广告炮台','量产版分身'].includes(u.unit)?3:1
 for(let j=0;j<m;j++)shot(u,u.a+(j-(m-1)/2)*.17,8,red,true);u.cd=2.35
}
function drop6(e){
 if(e.unit){if(e.unit==='差评服务商'){v.yellow=false;s.shield+=2;label(e,'★★★★★ 护盾 +2',yellow)}
 else if(e.unit==='跟卖机器人')u4('火力',6);else if(e.unit==='流水线')cargo(20);else if(e.unit==='点击工作室')v.clickLoss=0;else if(e.unit==='黑帽顾问')v.risk=Math.max(0,v.risk-10);else if(e.unit==='广告炮台')s.money+=60;else s.ult-=1}
}
function win4(e){
 let i=e.side;$('flash4').textContent='';v.alarm=0;s.readyAt=s.t+3.6;v.npc=Math.max(v.npc,s.t+4);v.weak=false;leave5();s.boss=null;s.shots=[];s.warning=null;s.progress=v.savedTime;v.points=v.points.filter(o=>o.type!==3||o.n!==i)
 s.money+=500+(e.lock||0);if(v.clickLoss)fee(v.clickLoss);v.clickLoss=0;v.yellow=false;p.hp=Math.min(maxhp(),p.hp+55);say(bios6[i][3])
 if(i===6){badge(33);v.risk=0;return alert4('审判通过 · 风险清零')}
 if(i===7&&v.grudge7){badge(39);v.grudge7=false;return prize6(36000,"师徒对决 · 守住购物车")}if(i===7){v.defense=true;v.rank=1;v.title6='教会徒弟，差点饿死师傅';return prize6(120000,'卫冕成功')}
 v.title6=["老链接终结者","资本逆袭者","品牌溢价粉碎者","反向收购供应商","平台规则挑战者","类目话事人"][i];v.rank=ranks[i];v.best=Math.min(v.best,v.rank);v.cycle=i+1;v.damage+=.14;v.score6=0;v.last=s.orders
 if(!i)badge(38);if(i===1)v.ads*=.5;if(i===3)v.buy*=.7;if(i===4)v.ship*=.6
 if(i===5){v.gold=s.t+5;v.goldTitle8='ORDER CONFIRMED  ·  BSR #1';s.gun[5]=4;badge(37);career5.wings=true;v.defense=true;s.flashTitle=0;impact5(5)}
 syncGate85()
 let bonus=career5.won6.includes(i)?10000:[30000,90000,200000,400000,700000,1500000][i]
 if(!career5.won6.includes(i))career5.won6.push(i)
 ;(v.rewards88??=[]).push(i);draftState85()
 prize6(bonus,'#'+v.rank+' · '+bios6[i][2]);v.rush5=s.t+5
}
function paintBoss6(e,r){
 let i=e.side;if(i===6)return icon4(10,e.x,e.y,2*r)
 if(i===7)return c.drawImage(atlas,id*512,0,512,490,e.x-r,e.y-r,r*2,r*2)
 if(!bossSheet.naturalWidth){c.drawImage(atlas,0,506,512,518,e.x-r,e.y-r,2*r,2*r);return}
 c.drawImage(bossSheet,i%3*512+1,Math.floor(i/3)*512+1,510,510,e.x-r,e.y-r,2*r,2*r)
 if(e.breach>s.t)ring(e.x,e.y,r,green,5)
 if(i===2&&!e.broken8){c.beginPath();c.arc(e.x,e.y,r,e.face-1.15,e.face+1.15);c.strokeStyle=cyan;c.lineWidth=6;c.stroke()}
}
function drawRaid6(e){
 if(v.intro6>s.t){let n=v.intro6-s.t;c.save();c.globalAlpha=Math.min(1,n*2);rect(p.x-W/2,p.y+85,W,58,'#100c24cf');txt((ranks[e.side]?'BSR #'+ranks[e.side]+'   /   ':'')+(guards[e.side]),p.x,p.y+119,yellow,25);c.restore()}
 if(e.side===1){let towers=linked6(e).filter(t=>t.fixed).length;txt(towers?'广告炮台 ×'+towers+' · 减伤 '+towers*5+'%':e.breach>s.t?'破防 · 集中火力':'炮台已拆 · 全力输出',e.x,e.y+98,towers?yellow:green,14)}
 if(e.lock)txt('冻结 '+cash(e.lock)+' · 拆除文件盾',p.x,p.y-110,red,16)
 if(e.side===3)txt('出厂价 $'+[19.99,4.99,.99][Math.max(0,e.phase6)],e.x,e.y+96,yellow,17)
 for(let a of linked6(e)){ring(a.x,a.y,30,purple,2);txt(a.unit,a.x,a.y-37,'white',14);rect(a.x-24,a.y+30,48*a.hp/a.max,3,red)}
 if(e.zone){ring(e.zone.x,e.zone.y,94,cyan,5);txt('购物车 '+Math.round(e.cart)+'%',e.zone.x,e.zone.y,cyan,19)}
 if(e.laser){
 let l=e.laser;c.save();c.translate(l.x,l.y);if(l.axis)c.rotate(Math.PI/2)
 for(let j=-6;j<6;j++){let x=j*100;rect(x-26,-1100,52,2200,s.t-l.start<1.45?'#ff274d59':'#ff285fcd');rect(x-2,-1100,4,2200,'white');rect(x+26,-1100,48,2200,'#00ffdf35')}c.restore()
 }
 if(e.final&&!e.order)txt('核心倒计时 '+Math.max(0,Math.ceil(e.deadline-s.t)),p.x,p.y-136,yellow,24)
}


// Each row is unlocked only by its BSR duel. Nothing here changes career stats.
const loot88=[
 [['好评弹幕','火力 +6%',()=>v.damage+=.06],['五星转化','转化 +12%',()=>v.rate*=1.12],['口碑屏障','护盾 +3',()=>s.shield+=3]],
 [['精准竞价','火力 +8%',()=>v.damage+=.08],['省钱投手','广告费 −12%',()=>v.ads*=.88],['流量护航','护盾 +4',()=>s.shield+=4]],
 [['品牌反击','火力 +9%',()=>v.damage+=.09],['品牌溢价','转化 +15%',()=>v.rate*=1.15],['品牌申诉','复活 +1',()=>s.revive++]],
 [['工厂火力','火力 +10%',()=>v.damage+=.10],['产地直采','采购 −10%',()=>v.buy*=.90],['质检防护','护盾 +6',()=>s.shield+=6]],
 [['平台制霸','火力 +11%',()=>v.damage+=.11],['优先配送','物流耗时 −15%',()=>v.ship*=.85],['订单护盾','护盾 +8',()=>s.shield+=8]],
 [['神话重炮','火力 +12%',()=>v.damage+=.12],['神话爆单','转化 +20%',()=>v.rate*=1.2],['神话重启','复活 +1，盾 +5',()=>{s.revive++;s.shield+=5}]]
]
function showLoot88(body){
 const i=v.rewards88[0]
 body.innerHTML=choiceBody86('BSR #'+ranks[i]+' · 本局战利品','<div class="answers86">'+loot88[i].map(([n,t],j)=>'<button data-loot="'+j+'">'+(j+1)+' '+n+'<small>'+t+'</small></button>').join('')+'</div>')
 body.onclick=e=>{const b=e.target.closest('[data-loot]');if(b&&v.rewards88?.[0]===i)reward88(+b.dataset.loot)}
}
function reward88(j){
 if(state!=='play'||v.tab86!=='reward'||!v.rewards88?.length)return
 const opt=loot88[v.rewards88[0]]?.[j]
 if(!opt)return
 v.rewards88.shift();opt[2]();ticket6(opt[0],opt[1],9,'BSR / 战利品')
 draftState85();checkpoint5()
}
