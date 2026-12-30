// V8 • company, encounters and build progression
facilities.push('坂田银行','倒闭的办公室','跨境峰会','AI 黑客松','并购交易所')
towns.push('借款 · 发薪日还款','接手遗产或账单','听课 / 演讲 / 卖课','部署脚本 · 有裁员风险','老板专属 · 收购五家公司')
towns[6]='一次招募 $280 · 离开保留简历'
const people7=['阿星','厂二代','最终版阿辉','其他费用小陈','老板娘','数据分析师','两毛哥','离职前运营']
const quirks7=['靠击杀升级 · 三级选方向','采购共省 35% · 定期送货，偶遇亲爹抢单','PS 分身 · 濒危 Ctrl+Z','追讨费用 · 抵御冻结','拦截老板来电 · 提成 +30%','大招冷却 −25% · 数据联动','广告共省 40% · 没钱照样狙','带回上局装备 · 看穿弱点，可能跳槽']
const titles7=['实习生','采购','美工','财务','货代','程序员','广告专家','运营总监']
const branches7=['广告','开发','数据'],special7=['PPC 神射手','全站总监','蓝海猎人','供应链总监','AI 工程师','自动化架构师']
const staffName7=a=>a.i?people7[a.i]:a.major!=null?special7[a.major]:a.route!=null?branches7[a.route]+'专员':'实习生阿星'
function setup7(){
 v.links7??=[];v.firms7??=[];v.rareAt7??=s.t+29
 v.team.forEach(a=>{a.grade??=0;a.mood??=75})
 let markets=v.points.filter(o=>!o.type&&o.n===6)
 for(let o of markets.slice(2))remove4(o)
 if(!v.initial7){v.initial7=true;point4(0,-.58,390,pick3([17,18,19,20]))}
}
function debit7(n){s.money-=n;office.bill+=n}
function hire4(o){
 if(!v.points.includes(o))return
 let pool=[1,2,3,4,5,6,7].filter(i=>!v.staff.includes(i))
 if(!o.cv){
  o.cv=[]
  while(pool.length&&o.cv.length<2){
   let i=pool.splice(Math.floor(rand(pool.length)),1)[0],r=rand(100)
   o.cv.push([i,[35,63,83,95,99,101].findIndex(t=>r<t)])
  }
  checkpoint5()
 }
 function sign(i,g){
  if(!v.points.includes(o))return
  let hireCost=own6(15)?224:280
  if(s.money<hireCost)return notice('差 '+cash(hireCost-s.money)+' · 简历已保留')
  debit7(hireCost);remove4(o);v.nextHire7=s.t+28+rand(15);v.oldHire7={x:o.x,y:o.y}
  if(i&&!v.staff.includes(i)){
   join5(i);let a=v.team.find(a=>a.i===i)
   Object.assign(a,{grade:g,mood:75,lv:a.lv+g})
   if(i===1)v.buy*=.65/.85
   if(i===2)v.clones++
   if(i===6)v.ads*=.6/.7
   if(i===7){v.weak=true;let k=career5.keepsake7;if(Number.isInteger(k)&&k>=0&&k<6)s.gun[k]=Math.max(2,s.gun[k]);else point4(5,0,150).grade=4}
   ticket6('签约成功 · '+people7[i],quirks7[i],g>=4?9:6,rarity5[g]+'人才 / LV.'+a.lv)
  }else{v.team.forEach(a=>a.lv++);ticket6('带薪培训','全队等级 +1',6)}
  checkpoint5()
 }
 let hireCost=own6(15)?224:280
 let offers=o.cv.filter(([i])=>!v.staff.includes(i))
 modal4('坂田人才市场','签约 '+cash(hireCost)+(own6(15)?'（香蜜湖8折）':'')+'　/　余额 '+cash(s.money)+'　·　本站限签一次，离开保留简历',offers.length?offers.map(([i,g])=>['<span style="color:'+palette5[g]+'">'+rarity5[g]+' · '+people7[i]+'</span><br><small>'+titles7[i]+' / '+quirks7[i]+'</small>',()=>sign(i,g)]):[['全员培训 · 等级 +1',()=>sign()]])
}
function morale7(j){
 for(let a of v.team)a.mood=clamp((a.mood??75)+moodDelta7[j],0,100)
}
function hrTask8(){
 if(!v?.team)return null
 let a=v.team.find(q=>!q.i)
 if(!a)return null
 if(a.lv>=3&&a.route==null)return {kind:'convert',a,title:'实习生阿星 · 转正审批',sub:'LV.'+a.lv+' 达标 · 选择专精方向',danger:false}
 if(a.lv>=7&&a.major==null)return {kind:'promote',a,title:staffName7(a)+' · 晋升审批',sub:'LV.'+a.lv+' 达标 · 选择终极专长',danger:false}
 if(a.major!=null&&a.mood<=65&&!a.retained&&!v.depart7)return {kind:'offer',a,title:'留任谈判 · 阿星收到竞对 Offer',sub:'忠诚度 '+a.mood+'（≤65 触发）· 决定去留',danger:true}
 return null
}
function axingStatus8(){
 let a=v.team.find(q=>!q.i)
 if(!a)return v.depart7?'已离职（即将成为竞对强敌）':'已离开团队'
 let prog=a.lv<12?'（升下级 '+(a.kills%55)+'/55 击破）':'（已满级）'
 let next=a.route==null?' · 3 级自动触发转正':a.major==null?' · 7 级自动触发晋升':' · 忠诚 '+(a.mood??75)
 return staffName7(a)+' LV.'+a.lv+prog+next
}
function develop7(){
 if(v.axingIntro8&&s.t>=1.6&&!duel5()){
  v.axingIntro8=false
  let a=v.team.find(q=>!q.i)
  if(a)ticket6('随行员工已就位 · 实习生阿星','LV.'+a.lv+' 协同作战中 · 每击破 55 敌升级（3 级转正 / 7 级晋升）',6,'HR  /  团队入职')
 }
 let task=hrTask8()
 if(!task||state!=='play'||s.boss||paying5()||s.t<(v.hrAt7||0))return
 openHr8()
}
function openHr8(){
 let task=hrTask8()
 if(!task||!['play','board','pause'].includes(state))return
 let a=task.a,choices=[],intro='',tag='HR 事件　//　随行员工成长'
 let meta='<div class="hrMeta8"><span><b>随行员工</b>'+staffName7(a)+'（开局 0 号队友 · 每击破 55 敌升 1 级）</span><span><b>当前状态</b>LV.'+a.lv+' · 累计击破 '+a.kills+' · 忠诚度 '+(a.mood??75)+'</span></div>'
 if(task.kind==='convert'){
  intro='实习生阿星已通过实战升至 LV.'+a.lv+'，达到转正条件。本次选择的岗位将决定他在 <b>LV.7 晋升</b>时可解锁的终极专长：'
  const lv7Preview=[
   'LV.7 晋升可选：PPC 神射手（狙击满级） / 全站总监（全队火力 +40%）',
   'LV.7 晋升可选：蓝海猎人（售价 +30%） / 供应链总监（采购半价）',
   'LV.7 晋升可选：AI 工程师（AI 分身 +3） / 自动化架构师（大招就绪 + 复活 +1）'
  ]
  const fxDesc=['本局广告费 −15%','本局转化系数 +0.20','升级卡免费刷新 +3']
  choices=branches7.map((n,i)=>({
   title:n+'专员',
   effect:fxDesc[i],
   sub:lv7Preview[i],
   run:()=>{a.route=i;[()=>v.ads*=.85,()=>v.rate+=.2,()=>v.free+=3][i]();ticket6('转正完成 · '+n+'专员',fxDesc[i]+' · LV.7 解锁二阶晋升',9,'HR  /  转正生效')}
  }))
 }else if(task.kind==='promote'){
  intro=staffName7(a)+'已在实战中升至 LV.'+a.lv+'，可从所属方向二选一解锁永久终极专长：'
  const specFx=['精准狙击直接升至满级（LV.4）','全队与主机火力永久 +40%','商品基础售价永久 +30%','采购与补货成本永久半价','立即新增 3 台协同 AI 分身','大招立即就绪，且复活次数 +1']
  choices=[2*a.route,2*a.route+1].map(i=>({
   title:special7[i],
   effect:specFx[i],
   sub:'晋升后头衔变为「'+special7[i]+'」· 注意保持团队忠诚度 > 65',
   run:()=>{a.major=i;[()=>s.gun[1]=4,()=>v.damage*=1.4,()=>v.margin*=1.3,()=>v.buy*=.5,()=>v.clones+=3,()=>{s.ult=0;s.revive++}][i]();ticket6('晋升成功 · '+special7[i],specFx[i],9,'HR  /  终极专长')}
  }))
 }else{
  tag='HR 紧急事件　//　核心人才流失预警'
  intro='由于近期决策导致团队忠诚度降至 <b>'+(a.mood??75)+'</b>（≤ 65 触发），'+staffName7(a)+'收到了竞对的高薪 Offer。他说「只想回老家发展」，请选择处理方案：'
  let poor=s.money<300
  choices=[
   {
    title:'加薪 30% 留任（−$300）',
    effect:poor?'当前现金不足（余额 '+cash(s.money)+'，还差 '+cash(300-s.money)+'）':'立即扣除 $300，忠诚度拉满至 100，永久留任',
    sub:'保留 '+staffName7(a)+' 的全部协同火力与专长，不再触发离职',
    disabled:poor,
    run:()=>{if(s.money<300){notice('现金不足 · 可先暂缓赚钱');return false}debit7(300);a.mood=100;a.retained=true;ticket6('留任成功 · '+staffName7(a),'支付 $300 加薪 · 忠诚度 100 · 永久留任',9,'HR  /  人才留任')}
   },
   {
    title:'再画一次大饼（省 $300）',
    effect:'不花钱，阿星立刻离职并离开战斗编队',
    sub:'⚠ 警告：20 秒后他将以「竞对顶尖操盘手」身份杀回战场（隐藏 Boss 战）',
    danger:true,
    run:()=>{v.team=v.team.filter(q=>q!==a);v.staff=v.staff.filter(i=>i!==0);v.depart7=s.t+20;ticket6('工位已空 · 阿星离职','他已加入竞对，20 秒后将以顶尖操盘手身份杀回',-1,'HR  /  隐藏强敌预警')}
   }
  ]
 }
 v.hrActions8=choices
 let cards=choices.map((c,j)=>'<button class="hrOpt8 '+(c.danger?'danger8':'')+'" onclick="chooseHr8('+j+')" '+(c.disabled?'disabled':'')+'><small>0'+(j+1)+'　按 '+(j+1)+' 选择</small><b>'+c.title+'</b><em>'+c.effect+'</em><p>'+c.sub+'</p></button>').join('')
 show('hr',task.title,meta+'<p class="hrIntro8">'+intro+'</p><div class="hrGrid8 '+(choices.length===2?'two8':'')+'">'+cards+'</div><p><button onclick="closeHr8()">稍后再说（Esc · 90 秒后再议）</button></p><small>按 1'+(choices.length===3?' / 2 / 3':' / 2')+' 或点击卡片确认</small>',tag)
 tone7('triangle',160,320,.24,.09,0,0,'alerts');checkpoint5()
}
function chooseHr8(j){
 if(state!=='hr'||!v.hrActions8?.[j])return
 let item=v.hrActions8[j]
 if(item.disabled){notice('现金不足 · 可按 Esc 稍后攒够 $300 再留任',2.4);return}
 let ok=item.run()
 if(ok===false)return
 v.hrActions8=null;v.hrAt7=s.t+12;s.readyAt=Math.max(s.readyAt,s.t+8);v.npc=Math.max(v.npc,s.t+12);resume();checkpoint5()
}
function closeHr8(){
 if(state!=='hr')return
 v.hrActions8=null;v.hrAt7=s.t+90;s.readyAt=Math.max(s.readyAt,s.t+6);resume();notice('已暂缓 HR 审批 · 90 秒后在安全间隙再提醒',2.4)
}
const firms7=['广告工作室 · 广告半价','义乌工厂 · 采购半价','海外仓 · 到货提速 50%','设计所 · 转化 +50%','AI 公司 · 分身 +3']
function venue7(o){
 let k=o.n-17,done=msg=>{remove4(o);ticket6(name4(o),msg,5);checkpoint5()}
 let menu=(msg,list)=>modal4(name4(o),msg,list)
 if(k===0){
  if(v.loan7)return notice('已有贷款 · 第 '+v.loan7.due+' 月偿还 '+cash(v.loan7.sum))
  return menu('到账即用 · 逾期将遭遇追债人',[2000,10000,50000].map((n,i)=>['借 '+cash(n)+' · '+(i+1)+' 个发薪日后还 '+cash(n*1.1),()=>{s.money+=n;v.loan7={sum:Math.round(n*1.1),due:v.month+i};done('授信到账 '+cash(n))}]))
 }
 if(k===1)return menu('人走了，后台还挂着。',[['接手店铺 · 可能欠费',()=>{if(rand(1)<.33){fee(460);done('长期仓储费来了 · 最高 $460')}else{point4(5,0,130).grade=4;done('遗留传奇箱 · 向右领取')}}],['搬走显示器 · $120',()=>{s.money+=120;done('已挂闲鱼 +$120')}]])
 if(k===2)return menu('台下全是同行，台上全是服务商。',[['听课 · 刷新 +2',()=>{v.free+=2;done('听了两小时，终于等到资料包')}],['演讲 · 转化 +25%',()=>{v.rate+=.25;done('个人 IP 起飞 · 转化 +25%')}],['卖课 · $998，风险 +20',()=>{s.money+=998;v.risk+=20;done('已收学费 $998 · 风险 +20')}]])
 if(k===3)return menu('全自动运营，最后一步是优化运营本人。',[['全量上线 · 分身 +3，25% 几率降职',()=>{v.clones+=3;s.ai=true;let fired=rand(1)<.25&&!office.founder;if(fired)v.job=0;done(fired?'岗位被替代 · 从实习重新开始':'脚本接管 · 分身 +3')}],['仅在测试店部署 · 分身 +1',()=>{v.clones++;done('测试店先出单了 · 分身 +1')}]])
 if(!office.founder)return notice('仅老板可收购 · 离职单干可直接体验')
 if(v.firms7.length>=5)return notice('全行业都被你买下了')
 menu('每家 $1500 · 当前 '+cash(s.money),firms7.flatMap((n,i)=>v.firms7.includes(i)?[]:[[n,()=>{if(s.money<1500)return notice('余额不足');debit7(1500);v.firms7.push(i);[()=>v.ads*=.5,()=>v.buy*=.5,()=>v.ship*=.5,()=>v.rate+=.5,()=>v.clones+=3][i]();done('并购完成 · '+n)}]]))
}

const formulas7=[
 ['无人运营公司',[113,105,103],'自动化 · 全队伤害 +35%',()=>v.damage*=1.35],
 ['坂田铁三角',['运营','美工','采购'],'全队伤害 +35%',()=>v.damage*=1.35],
 ['祖传夫妻店',['老板','老板娘'],'免广告费',()=>v.ads=0],
 ['广告烧钱集团',['广告总监',105,100],'射速 +60%',()=>v.cool+=.6],
 ['义乌亲戚群',['厂二代','采购',116],'采购半价',()=>v.buy*=.5],
 ['数据邪教',[101,102,'数据分析师'],'转化翻倍',()=>v.rate*=2],
 ['财务自由',['财务',103,111],'发票 +20',()=>office.invoice+=20],
 ['设计地狱',['美工',117,112],'分身 +5',()=>v.clones+=5],
 ['深圳外包公司',['服务商 ×3'],'意外退款 $3000',()=>s.money+=3000],
 ['草台班子',['白色员工 ×3'],'全员 +5 级',()=>v.team.forEach(a=>a.lv+=5)],
 ['全站流量核弹',[0,105,'集团黑卡'],'周期核爆'],
 ['万词归宗终式',[1,101,102],'贯穿剑阵'],
 ['宇宙删除权限',[113,114,112],'删除敌弹并冻结'],
 ['FBA 死亡舰队',[3,'物流母舰'],'舰队齐射'],
 ['无限自然流量',[5,'祖传 ASIN',104],'自然炮满级 · 爆单'],
 ['采购成本归零',['厂二代',116,'源头工厂'],'采购归零，自动入库'],
 ['老板的终极黑卡',['集团黑卡','老板娘'],'免广告费 · 资金注入'],
 ['跨境天网',[106,107,113],'无人机满级 · 矩阵拦截']]
function has7(k){
 if(typeof k==='number')return k<6?s.gun[k]>0:s.tool[k-100]>0
 let a=v.staff
 return !!({'集团黑卡':v.cycle>=2,'物流母舰':v.cycle>=5||a.includes(4),'祖传 ASIN':v.cycle>=1,'源头工厂':v.cycle>=4,'运营':a.includes(7)||a.includes(0),'美工':a.includes(2),'采购':a.includes(1),'老板':office.founder,'老板娘':a.includes(4),'广告总监':a.includes(6)||v.team.some(x=>x.major===1),'厂二代':a.includes(1),'数据分析师':a.includes(5),'财务':a.includes(3),'服务商 ×3':v.services7>=3,'白色员工 ×3':v.team.filter(a=>!a.grade).length>=3})[k]
}
function hint7(i){return mythHint8(i)}
function book7(live){
 let html='<details><summary style="color:#59ffe8;cursor:pointer">V8　/　公司羁绊与神话进化　'+(live?v.links7.length:0)+' / 18</summary>材料集齐自动触发，本局永久生效。物流母舰由货代或第五位守护者提供。<br>'
 for(let [i,[n,ks,tip]] of formulas7.entries()){
  html+=(live&&i>=10&&!v.links7.includes(i)?'<button style="padding:2px 6px;font-size:12px" onclick="trackMyth8('+i+')">'+(i===v.track8?'★ 追踪中':'追踪')+'</button> ':'')+'<b style="color:'+(live&&v.links7.includes(i)?yellow:i>=10?'#edafff':cyan)+'">'+(live&&v.links7.includes(i)?'✓ ':'')+n+'</b>　'+ks.map(k=>'<span style="color:'+(live&&has7(k)?green:'#bcc8d7')+'">'+(typeof k==='number'?cardName5(k):k)+'</span>').join(' + ')+'　/　'+tip+'<br>'
 }
 html+='</details>'
 if(live)html+='<p>'+v.team.map(a=>'<span style="color:'+palette5[a.grade||0]+'">'+staffName7(a)+' LV.'+a.lv+' · 忠诚 '+(a.mood??75)+'</span>').join('　')+(v.loan7?'<br>第 '+v.loan7.due+' 月还款 '+cash(v.loan7.sum):'')+'</p>'
 return html+'招聘点每站限用一次。员工独立攻击，每 20 次击破升级。阿星三级转正、七级晋升。决策 1 忠诚 +5，2 忠诚 −9。<br>'
}
function evolve7(){
 for(let [i,[n,ks,tip,apply]] of formulas7.entries()){
  if(v.links7.includes(i)||!ks.every(has7))continue
  if(v.track8===i)v.track8=null;v.links7.push(i);if(apply)apply()
  if(i>=10){
   v.damage*=1.25;impact5(5);fx6(15)
   if(i===14)s.gun[5]=4
   if(i===15)v.buy=0
   if(i===16)v.ads=0
   if(i===17)s.gun[2]=4
  }
  ticket6(n,tip,i>=10?9:6,i>=10?'MYTHIC / 神话进化':'LINK / 公司羁绊')
 }
}
function pulse7(){
 let foes=s.foes.filter(e=>e.hp>0)
 for(let i of v.links7){
  if(i<10)continue
  if(i===12||i===17){if(i===12)label(p,'DELETE · 清除 '+s.shots.filter(b=>b.enemy).length+' 枚敌弹',green);s.shots=s.shots.filter(b=>!b.enemy);if(i===12)u4('冻结',2)}
  if(i===14)s.surge=3
  if(i===15)cargo(30)
  if(i===16)s.money+=400
  mythSound7(i-10)
  if(i===10){boom(p,540,0,.75);s.shake=10;for(let e of foes.slice(0,6))boom(e,112,0,.6,true)}
  if(i===11)for(let j=0;j<12;j++){let a=s.t+j*tau/12;beam({x:p.x-78*cos(a),y:p.y-78*sin(a)},{x:p.x+540*cos(a),y:p.y+540*sin(a)},cyan,6)}
  if(i===12){v.mark8=s.t+.7;s.gridUntil=s.t+1.8;boom(p,420,2,.8)}
  if(i===13)for(let [j,e] of foes.slice(0,14).entries())shot({x:p.x+(j%2?240:-240),y:p.y-280},1.57,100,'#ff862f',false,e)
  if(i===14)for(let j=0;j<40;j++)shot(p,j*tau/40,60,green)
  if(i===15||i===16){label(p,i===15?'采购单价 $0':'集团注资 $400',yellow);boom(p,220,3,.5,true)}
  if(i===17)for(let j=0;j<8;j++){let a=tau*j/8,b=a+tau*3/8;beam({x:p.x+230*cos(a),y:p.y+230*sin(a)},{x:p.x+230*cos(b),y:p.y+230*sin(b)},purple,7)}
  for(let e of foes.slice(0,[65,25,15,18,12,8,8,30][i-10])){
   if(e.hp<=0||!s.foes.includes(e))continue
   let col=[yellow,cyan,purple][i%3];if(i===17||i===11)beam(p,e,col,5);damage(e,i===10?300:125,col)
  }
 }
}
const mods7=['护盾','急速','复活','分裂','正面装甲','镜像炮','TRO','巨型','狂暴','追踪弹']
function eliteTick7(e,dt){
 if(!e.mods7)return
 let m=e.mods7
 if(m.includes(1))e.cd-=dt
 if(m.includes(8)&&e.hp<e.max*.4&&!e.raged){e.raged=true;e.speed*=2.1;burst(e,red)}
 if(e.volley7>s.t)return
 e.volley7=s.t+2.5
 if(m.includes(5))for(let i=-1;i<=1;i++)shot(e,e.a+i*.15,6,[yellow,cyan,purple][id],true)
 if(m.includes(9)){shot(e,e.a,9,purple,true);s.shots.at(-1).seek7=s.t+.85}
}
function hit7(e,n){
 if(e.mods7){
  if(e.shield7>0){e.shield7--;burst(e,cyan,3);return 0}
  if(e.mods7.includes(4)&&cos(angle(e,p)-e.facing7)>.25)n*=.36
 }
 if(!e.boss&&!e.fixed&&n>80){e.x-=cos(e.a)*4;e.y-=sin(e.a)*4}
 hitSound7(e)
 return n
}
function revive7(e){
 if(!e.mods7?.includes(2)||e.return7)return false
 e.return7=true;e.hp=e.max*.45;label(e,'差评申诉成功',green);return true
}
function break7(e){
 if(e.boss)v.wreck8={x:e.x,y:e.y,t:s.t};if(e.unit||e.boss||e.mods7){
  burst(e,yellow,19);explodeSound7(e);v.slow=s.t+.14
 }
 if(e.unit&&s.boss&&e.fixed){
  let b=s.boss;b.breach=s.t+1.35;b.next6+=.6
  if(e.unit==='专利盾')b.broken8=true;if(!linked6(b).some(a=>a.fixed)){b.breach=s.t+3.4;b.jammed7=true;b.laser=null;v.breakBanner8=s.t+1.45;v.burst5=s.t+.45;label(e,'部件全毁 · 封锁大招一轮',yellow)}
 }
 if(e.mods7){
  v.eliteKills8=(v.eliteKills8||0)+1
  if(e.mods7.includes(3))for(let j=0;j<3;j++){let a=spawn(j*2,140,0);a.copy=true;a.x=e.x+cos(j*2)*30;a.y=e.y+sin(j*2)*30}
  let bonus=e.mods7.length>=3?280:180
  s.money+=bonus+(e.lock7||0);let o=point4(5,0,1);o.x=e.x;o.y=e.y;o.grade=e.mods7.length>1?4:3
  beam(e,p,yellow,8);label(e,(e.mods7.length>=3?'超级精英 +':'精英战利品 +')+cash(bonus),yellow)
 }
}
function paint7(){
 for(let e of s.foes)if(e.mods7&&e.hp>0){
  ring(e.x,e.y,e.r+6+sin(s.t*7)*3,e.shield7?cyan:yellow,3)
  txt(e.mods7.map(k=>mods7[k]).join(' · '),e.x,e.y-e.r-15,yellow,14)
  if(e.mods7.includes(4))line(e.x,e.y,e.x+cos(e.facing7)*36,e.y+sin(e.facing7)*36,cyan,4)
 }
 for(let o of v.points)if(o.type===5&&o.grade>=3&&!duel5()&&dist(o,p)<780){
  line(o.x,o.y,o.x,o.y-82-9*sin(s.t*4),o.grade===4?'#ffe37588':'#cc74ff88',5)
 }
}

function empire7(dt){
 let t=s.t
 if(t<(v.check7||0))return
 v.check7=t+.2
 evolve7()
 if(t>=(v.pulse7||0)){v.pulse7=t+6;pulse7()}
 if(s.boss)return
 if(v.points.filter(o=>!o.type&&o.n===6).length<2&&t>=(v.nextHire7||0)){
  let o=point4(0,rand(tau),360+rand(80),6)
  if(v.oldHire7&&dist(o,v.oldHire7)<220){o.x=2*p.x-o.x;o.y=2*p.y-o.y}
  v.nextHire7=t+32+rand(14)
  notice('坂田人才市场开新场 · 跟随绿色路标招募')
 }
 if(t>=v.rareAt7){
  v.rareAt7=t+34+rand(15)
  let pool=[17,18,19,20,21].filter(k=>(k!==21||office.founder)&&!v.points.some(o=>!o.type&&o.n===k))
  if(pool.length){let o=point4(0,rand(tau),325,pick3(pool));notice('发现 '+name4(o)+' · 雷达导航')}
 }
 if(paying5()||s.progress>135&&!v.beaten)return
 if(v.loan7&&v.month>v.loan7.due){
  let n=v.loan7.sum;v.loan7=null
  if(s.money>=n){s.money-=n;office.bill+=n/11;ticket6('贷款已清','自动划扣 '+cash(n),6)}
  else{v.collect7=true;begin4(6);ticket6('坂田银行 · 追债人','授信逾期 · 击破催收机甲核销坏账',9);return}
 }
 if(v.depart7&&t>=v.depart7){
  v.depart7=0;v.grudge7=true;begin4(7);ticket6('阿星 · 竞对顶尖操盘手','师傅，当年你说的股份，我今天自己来拿。',9);return
 }
 if(t>(v.eliteAt7??16)){
  v.eliteAt7=t+17+rand(8)
  let e=spawn(rand(tau),330,5),m=Math.floor(rand(10))
  e.mods7=[m]
  let p2=s.lv>=8?.58:.42
  if(rand(1)<p2)e.mods7.push((m+1+Math.floor(rand(9)))%10)
  if(s.lv>=14&&rand(1)<.26){let m3=(m+5+Math.floor(rand(4)))%10;if(!e.mods7.includes(m3))e.mods7.push(m3)}
  e.shield7=e.mods7.includes(0)?7:0;e.facing7=angle(e,p)
  e.r=e.mods7.includes(7)?42:26
  let pwr=playerPower8(),calm=mode5===2?.72:1
  e.hp=e.max=Math.round(Math.max((e.r===42?1150:620)*(1+s.lv*.14),pwr*(e.r===42?6.2:4.2))*calm*(1+.18*(e.mods7.length-1)))
  if(e.mods7.includes(6)&&!v.staff.includes(3)){e.lock7=Math.min(240,Math.max(0,s.money));s.money-=e.lock7;notice('TRO 精英 · 击破解冻 '+cash(e.lock7))}
  eliteSpawn7()
 }
 v.elite7=s.foes.some(e=>e.mods7&&e.hp>0)
 if(t>(v.perkAt7||20)){
  v.perkAt7=t+20
  if(v.staff.includes(1)){cargo(20);if(rand(1)<.22){wave(15,3);notice('厂长亲自下场 · 亲爹也要抢购物车')}}
  if(v.staff.includes(3)){let n=Math.min(45,office.bill);office.bill-=n;s.money+=n}
  if(v.staff.includes(7)&&rand(1)<.09){v.staff=v.staff.filter(i=>i!==7);v.team=v.team.filter(a=>a.i!==7);v.damage/=1.3;v.weak=false;point4(5,0,185);notice('前运营再次离职 · 留下一只交接箱')}
 }
 develop7()
 staffDrama8()
}
function staffDrama8(){
 let t=s.t
 // 1. Check returning colleagues (heartbroken lottery winner or escaped single-rest big seller)
 v.awayTeam8??=[]
 for(let i=v.awayTeam8.length-1;i>=0;i--){
  let item=v.awayTeam8[i]
  if(t<item.backAt)continue
  v.awayTeam8.splice(i,1)
  if(!v.staff.includes(item.mem.i)){
   let m=item.mem;m.x=p.x+95;m.y=p.y;m.mood=82
   if(item.kind==='lottery'){
    m.lv=Math.min(12,m.lv+1);m.heartbreak8=true
    ticket6(people7[m.i]+' 回来了！','被女友甩了且分文未得，默默回工位继续上链接 · LV.'+m.lv+' & 火力 ×1.25',9,'HR  /  人生大起大落')
   }else{
    ticket6(people7[m.i]+' 偷偷爬回来了','发现隔壁大卖是单休还扣绩效，连夜提桶回原工位继续打工',6,'HR  /  职场回流')
   }
   v.team.push(m);v.staff.push(m.i)
  }
 }
 if(s.boss||paying5()||t<(v.dramaAt8??55))return
 v.dramaAt8=t+46+rand(22)
 let peers=v.team.filter(a=>a.i>0)
 if(!peers.length)return
 let a=pick3(peers),mood=a.mood??75
 // Lower morale -> much higher chance of unexpected departure/slacking
 let badChance=mood<40?.68:mood<65?.42:mood<80?.2:.08
 if(rand(1)<badChance){
  let roll=rand(1)
  if(roll<.42){
   v.team=v.team.filter(q=>q!==a);v.staff=v.staff.filter(i=>i!==a.i)
   v.awayTeam8.push({kind:'lottery',mem:a,backAt:t+95})
   ticket6(people7[a.i]+' 辞职了！','他女朋友刮刮乐中了 100 万，连夜辞职环游世界去了！（士气 '+mood+'）',-2,'TEAM  /  突发离职')
  }else if(roll<.74){
   v.team=v.team.filter(q=>q!==a);v.staff=v.staff.filter(i=>i!==a.i)
   v.awayTeam8.push({kind:'poach',mem:a,backAt:t+60})
   ticket6(people7[a.i]+' 被隔壁挖走了','隔壁大卖加薪 500 挖角成功 · 团队暂时少一人（士气 '+mood+'）',-2,'TEAM  /  跳槽风波')
  }else{
   a.slack8=t+14
   ticket6(people7[a.i]+' 正在带薪摸鱼','工位偷偷刷招聘软件，14 秒内停止协同开火（提高士气可减少摸鱼）',-2,'TEAM  /  士气低落')
  }
 }else if(mood>=78&&rand(1)<.45){
  if(a.i===1){v.buy*=.92;ticket6('厂二代相亲立功','回老家相亲顺便谈了个亲戚厂 · 采购成本再降 8%',9,'TEAM  /  高士气惊喜')}
  else if(a.i===6){v.ads*=.92;ticket6('两毛哥看海悟道','去海南看海突然悟了否词玄学 · 广告费再降 8%',9,'TEAM  /  高士气惊喜')}
  else{u4('转化',15);ticket6(people7[a.i]+' 灵感爆发','高士气加持顺手优化详情页 · 15 秒转化翻倍',9,'TEAM  /  高士气惊喜')}
 }
}
function milestone7(n){
 for(let [i,k] of [1e6,1e7,1e8].entries())if(career5.wealth>=k&&career5.wealth-n<k){
  ticket6(['百万运营','千万俱乐部','跨境帝国'][i],['终于买得起工位旁边的车位了。','深圳湾一号保安开始主动敬礼。','你的公司已成为同行口中的大盘。'][i],9)
  v.gold=s.t+6;impact5(5);fx6(7)
 }
}

function pin7(o){
 if(o.type===0&&o.n===6)return ['招',green,6,0]
 if(o.type===0&&o.n>=17)return [['¥','箱','会','AI','购'][o.n-17],yellow,[7,9,4,11,10][o.n-17],1]
 return [marks[o.type],colors4[o.type],[8,6,5,4,8,7,9][o.type],o.type===3?2:3]
}
function sorted7(){return v.points.slice().sort((a,b)=>pin7(a)[3]-pin7(b)[3]||dist(a,p)-dist(b,p))}
