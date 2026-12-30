// V8. One business clock, independent of duel and menu time.
const scale8=()=>Math.min(3,1+.04*(s.lv-1))
const threshold8=()=>Math.round(28*scale8())
function sales8(e,price){
 let units=100+(v.carry8||0)+Math.min(200,4*(s.lv-1))
 v.carry8=units%100
 let n=Math.min(s.stock,Math.floor(units/100))
 for(let j=0;j<n;j++)sell6(e,price)
 ;(v.out8??=[]).push([v.time8||0,n])
}
function rate8(){
 let t=v.time8||0,a=v.out8??=[]
 while(a.length&&a[0][0]<t-15)a.shift()
 let sum=a.reduce((n,r)=>n+r[1],0)
 return a.length<2?0:sum/Math.min(15,Math.max(3,t))
}
function plan8(){
 let list=shipments5().sort((a,b)=>a.eta-b.eta),rate=rate8()
 let eta=s.stock?(rate?s.stock/rate:Infinity):0
 let until=eta,next=list[0]?.eta-s.t
 for(let q of list){
  if(q.eta-s.t>until)break
  until+=q.n/rate
 }
 let block=duel5()?'决斗期间物流暂停':active('停产')?'工厂停产 '+Math.ceil(office.until.停产-s.t)+'s':list.length>=3?'在途已满':''
 let options=shipping.map((_,i)=>quote3(i)),available=options.filter(q=>q.cost<=s.money)
 let best=available.filter(q=>q.t<=until).sort((a,b)=>a.cost/a.n-b.cost/b.n)[0]||available.at(-1)
 let why=block||(!best?'资金还差 '+cash(Math.min(...options.map(q=>q.cost))-s.money):'')
 return {list,rate,eta,next,until,block,options,best,why}
}
function supply(){
 if(!['play','shipping'].includes(state))return
 let {list,rate,eta,next,until,block,options,best}=plan8()
 let header='现货 '+s.stock+' 件　'+(duel5()?'物流冻结':!s.stock?'已断货':rate?rate.toFixed(2)+' 件/s · 约 '+Math.ceil(eta)+'s 售罄':'正在采样')+'　'+(block||'最多 3 批在途')
 let route=list.map(q=>q.name+'　'+q.n+' 件　<progress value="'+clamp(1-(q.eta-s.t)/q.t,0,1)+'"></progress>　'+Math.ceil(q.eta-s.t)+'s').join('<br>')
 let cards=options.map(q=>{
  let reason=block||(q.cost>s.money?'还差 '+cash(q.cost-s.money):'')
  let rec=!reason&&q===best&&(!list.length||until<=20)
  let gap=q.t-until
  return '<button class="ship8 '+(rec?'best8':'')+'" onclick="order3('+q.i+')" '+(reason?'disabled':'')+'><small>0'+(q.i+1)+'　'+(rec?'◆ 推荐':'运输 '+Math.ceil(q.t)+'s')+'</small><b>'+q.name+'</b>'+q.n+' 件 · '+cash(q.cost)+'<p>'+Math.ceil(q.t)+'s 到仓<br>'+(duel5()?'冻结中':!isFinite(gap)?'样本不足':gap>0?'缺货约 '+Math.ceil(gap)+'s':'提前 '+Math.floor(-gap)+'s')+'</p><em>'+(reason||'立即下单')+'</em></button>'
 }).join('')
 show('shipping','FBA 物流调度中心','<p>'+header+'</p>'+route+'<div class="row ships8">'+cards+'</div><p>LV.'+s.lv+'　销量与批量 ×'+scale8().toFixed(2)+' · 每级 +4%，最高 ×3<br>按在途衔接估算，优先推荐来得及且单价低的渠道。菜单中计时暂停。</p><button onclick="v.auto5=!v.auto5;supply()">库存 ≤ '+threshold8()+' 自动补货 · '+(v.auto5?'开':'关')+'</button> <button onclick="resume()">返回 R / Esc</button>','可用资金 '+cash(s.money))
}
function stock8(){
 let {rate,eta,next,until,why,best,list}=plan8(),box=$('supply8')
 let safe=next<=eta&&until>20,remain=Math.ceil(until)
 let tier=duel5()||safe?0:!s.stock?4:until<=5?3:until<=10?2:until<=20?1:0
 let msg=duel5()?'物流暂停':!s.stock?'已断货 · 伤害 −20%':safe?'在途可衔接 · '+Math.ceil(next)+'s 到仓':isFinite(until)?'预计 '+remain+'s 断货':'采样中'
 let hint=why||'按 R 补货 · '+best.name
 if(tier&&list.length&&next>eta){
   hint='到仓缺口约 '+Math.ceil(next-eta)+'s · '+(why||(best.t<next?'按 R 补货':'按 R 查看'))
 }
 if(tier&&why)hint+=' · R 查看';if(!tier)hint=duel5()?'决斗结束恢复':safe?'现货 '+s.stock+' 件':'R 补货'
 if(tier>(v.warned8||0)){
  v.warned8=tier
  tone7('sine',178,63,.32,.23,0,0,'alerts');tone7('sine',130,52,.27,.18,0,.36,'alerts')
  v.banner8=s.t+2.7
 }
 if(!tier&&(until>23||safe))v.warned8=0
 v.alert8=tier
 box.className=(tier>1?'danger8':tier||until<=30&&!safe?'warn8':'')+(tier&&s.t<v.banner8?' pop8':'')
 box.firstElementChild.textContent=(tier?'⚠ ':'')+msg
 box.lastElementChild.textContent=hint
 $('restock').classList.toggle('warn8',!!tier)
}
function dashboard8(){
 if(state!=='play')return
 let {list,rate}=plan8(),net=profit()-v.monthStart.profit,sales=s.sales-v.monthStart.sales,hr=hrTask8()
 let pwr=Math.round(playerPower8()),vol=bsrTier8()
 let rows=[['可用资金',cash(s.money)],['本月销售额',cash(sales)],['本月净利',cash(net)],['本月净利率',sales?(100*net/sales).toFixed(1)+'%':'—'],['现货 / 在途',s.stock+' / '+list.reduce((n,q)=>n+q.n,0)],['近 15s 出库',rate?rate.toFixed(2)+' 件/s':'采样中'],['转化系数',v.rate],['广告费系数',v.ads],['采购系数',v.buy],['物流耗时系数',v.ship],['账号健康',Math.ceil(p.hp)+' / '+maxhp()],['规模倍率',scale8()],['个人可用余额',yuan5(balance6())],['本局 / 生涯收入',yuan5(v.wealth)+' / '+yuan5(career5.wealth)],['已消费资产',yuan5(career5.spent)],['综合战力 / 卷度',pwr+' · '+['平稳','偏卷','高压','极卷','炼狱'][vol]]]
 show('board','经营驾驶舱','<div class="grid8">'+rows.map(([n,x])=>'<div>'+n+'<b>'+(typeof x==='number'?'×'+x.toFixed(2):x)+'</b></div>').join('')+'</div><div class="hrBar8"><b>随行员工 · 阿星</b><span>'+axingStatus8()+'</span></div><div class="archive log8">'+(v.ledger.join('<br>')||'暂无结算记录')+'</div><button onclick="resume()">返回 Tab / Esc</button> <button onclick="resume();supply()">R 补货</button>','BSR #'+v.rank+'　//　M'+v.month+'　基础系数未计临时加成')
}
function service8(o,r,prev){
 let g=o.grade,j=o.job,field=['ads','rate','ship',null,'buy','damage','clones'][j],n=jobs4[j][0]
 let name=['广告费用','转化系数','运输耗时','抵扣发票','采购成本','伤害系数','分身'][j]
 let detail=r.slice(r.indexOf('·')+1).trim(),fmt=x=>j===6?x+' 台':'×'+x.toFixed(2)
 if(g<3&&field&&v[field]!==prev[field])detail=name+'  '+fmt(prev[field])+' → '+fmt(v[field])+(j===1?'  · 本局永久':' · '+detail)
 if(g===3)detail+=' · 属性未变'
 if(g===4&&j===1)detail='7 英寸写成 7 英尺 · 退货潮来袭'
 if(g===5)detail=prev.invoice?'8 秒内击破可提升火力':'8 秒内击破逃跑机甲可退款'
 let title=n+(g===5?' · 诈骗警报':g===4?' · 事故':g===3?' · 无收益':j===1?' 优化完成':' · 已生效')
 ticket6(title,detail,g>=4?-1:g===3?-2:g===0?9:18,quality4[g]+'服务商　 /　'+(prev.invoice?'发票抵扣 · $0':'−$'+jobs4[j][1]),o)
}
function enqueue8(title,detail,kind,tag,src){
 let item={title,detail,kind,tag:tag||(kind===9?'★ LEGENDARY':'SYSTEM  /  已入账'),x:src?.x??p.x,y:src?.y??p.y}
 let q=v.cards8??=[]
 let priority=k=>k<0?2:k===9?1:0
 let index=q.findIndex(r=>priority(r.kind)<priority(kind))
 if(index<0)q.push(item);else q.splice(index,0,item)
 if(q.length>8)q.pop()
 v.ledger.unshift(title+'　'+detail+(tag?'　'+tag:''));v.ledger.length=Math.min(20,v.ledger.length)
 record(6,title+' · '+detail)
}
function receipts8(){
 let el=$('toast6'),held=s.warning||v.danger||s.boss?.laser||v.cut8>wall
 let r=v.receipt
 if(held){if(r)r.at+=Math.max(0,s.t-(v.last8??s.t));el.hidden=true}
 v.last8=s.t
 if(held)return
 if(!r||s.t-r.at>3.2){
  r=v.receipt=v.cards8?.shift()||null
  if(!r){el.hidden=true;return}
  r.at=s.t
  let tint=r.kind===9?yellow:r.kind===-1?red:r.kind===-2?'#ffbd64':cyan
  burst(p,tint,15);beam({x:r.x,y:r.y},p,tint,5)
  if(r.kind===9)braam7(58,.72,.18)
  else tone7('triangle',r.kind<0?202:78,r.kind<0?52:245,.31,.14,0,0,'alerts',720)
 }
 if(el.item8!==r){
   el.item8=r;el.className=r.kind===9?'gold8':r.kind===-1?'danger8':r.kind===-2?'warn8':''
   el.replaceChildren(...[r.tag||'SYSTEM',r.title,r.detail].map((x,i)=>{let a=document.createElement(['small','b','span'][i]);a.textContent=x;return a}))
   el.style.animation='none';void el.offsetWidth;el.style.animation='enter8 .32s ease-out'
 }
 el.hidden=false
}
function hud8(){
 stock8();receipts8();questStep8()
 let item=formulas7[v.track8]
 if(item)$('goal6').textContent+=' · ★ '+item[0]+' '+item[1].filter(has7).length+'/'+item[1].length
 if(v.bad>=3)highlight8(4,'服务商养活者','连续三次服务踩坑')
 if(v.team.length>=3&&v.team.every(q=>q.grade===5))highlight8(5,'全明星运营团队','全员神话品质')
 let a=Object.entries(office.until).filter(([k,t])=>t>s.t).map(([k,t])=>[k,t-s.t])
 if(s.boost>0)a.push(['售价×2',s.boost])
 if(s.surge>0)a.push(['爆单',s.surge])
 if(s.shield)a.unshift(['盾 ×'+s.shield,0])
 if(s.boss?.breach>s.t)a.unshift(['破防 ×2',s.boss.breach-s.t])
 $('buff8').replaceChildren(...a.slice(0,6).map(([k,t])=>{let b=document.createElement('span');b.textContent=k+(t?' '+Math.ceil(t)+'s':'');b.className=/停|附费|抢单|缩圈|降价|隐账/.test(k)?'danger8':t&&t<3?'warn8':'';return b}))
 let thief=v.thief,track=$('track8')
 track.hidden=duel5()||!(thief?.hp>0&&thief.born+8>s.t)
 if(!track.hidden)track.textContent=(thief.fraud?'追回 '+cash(thief.fraud):'击破目标')+'　'+(thief.born+8-s.t).toFixed(1)+'s　'+'→↘↓↙←↖↑↗'[(Math.round(angle(p,thief)*4/Math.PI)+8)%8]+' '+Math.round(dist(p,thief))+'m'
}

function prompt8(msg,yes){
 let d=$('confirm8');d.querySelector('p').textContent=msg
 d.querySelector('button').hidden=!yes
 d.querySelector('b').textContent=yes?'取消':'返回'
 d.returnValue='';d.onclose=()=>{if(d.returnValue==='ok')yes?.()};d.showModal()
}
function intro8(i){
 let names=['LEGACY','OVERBID','PATENT','FOUNDRY','BUY BOX','APEX','AUDIT','PROTÉGÉ']
 let title=v.collect7?'坂田银行 · 追债人':i===7?'阿星 · 顶尖操盘手':guards[i]
 let tier=s.boss?.tier8?'　/　动态适配 · 威胁 '+s.boss.tier8:''
 let tag=(i===7?'员工 0001　/　原实习生　→　竞对顶尖操盘手':i===6?'特殊事件':'BSR #'+ranks[i]+'　 /　 '+names[i])+tier
 let face=i<6?'<canvas width="510" height="510"></canvas>':face3(i===7?0:3)
 let box=$('cut8')
 box.innerHTML=face+'<div><small>'+tag+'</small><strong>'+title+'</strong>“'+(v.collect7?'您说的下周究竟是哪一周？':bios6[i][0])+'”<p>'+bios6[i][1]+'</p><small>SPACE　/　点击跳过</small></div>'
 if(i<6&&bossSheet.naturalWidth)box.querySelector('canvas').getContext('2d').drawImage(bossSheet,i%3*512+1,Math.floor(i/3)*512+1,510,510,0,0,510,510);frame.refresh8=true;box.hidden=false;v.cut8=wall+(career5.seen8?.includes(i)?1.15:2.5)
 career5.seen8??=[];if(!career5.seen8.includes(i))career5.seen8.push(i)
 keys={};stick=null
}
function skip8(){v.cut8=0;$('cut8').hidden=true}
function ground8(){
 let x=p.x-W/2,y=p.y-H/2
 rect(x-70,y-70,W+140,H+140,'#020b2261')
 c.save();c.globalAlpha=.26
 for(let j=0;j<9;j++){
  let a=x+((j*523-x*.96)%(W+180)+W+180)%(W+180)-90,b=y+((j*323-y*.96)%(H+200)+H+200)%(H+200)-100
  c.save();c.translate(a,b);c.scale(1,2.5);flare(0,0,57,j%2?1:4);c.restore()
  for(let k=0;k<6;k++)rect(a+cos(j+k*2)*17,b+12*k,12+8*sin(k+wall),2,j%2?cyan:purple)
 }
 c.restore()
 c.fillStyle='#02041294';c.beginPath()
 for(let i=-1;i<Math.min(64,s.foes.length);i++){
  let e=i<0?p:s.foes[i]
  if(Math.abs(e.x-p.x)>W*.55||Math.abs(e.y-p.y)>H*.55)continue
  let r=e.r||32;c.moveTo(e.x+r,e.y+r*.8);c.ellipse(e.x,e.y+r*.8,r,r*.38,0,0,tau)
 }
 c.fill()
 if(duel5()){
  let b=s.boss
  for(let u of linked6(b))if(u.fixed){
   line(u.x,u.y,b.x,b.y,'#060a20',5);line(u.x,u.y,b.x,b.y,'#c779ffa8',2)
   let f=(wall*1.3)%1;flare(u.x+(b.x-u.x)*f,u.y+(b.y-u.y)*f,13,4)
  }
 }
}
function front8(){
 c.globalAlpha=1
 if(s.warning){
  let o=s.warning;ring(o.x,o.y,96,'#090821',7);ring(o.x,o.y,96,'#ff4466',4)
  ring(o.x,o.y,96*(1-clamp(o.end-s.t,0,1)),'#fff4c7',3)
 }
 drawDanger5()
 if(duel5()){
  let b=s.boss;drawRaid6(b)
  
  if(b.side<6&&!b.final){
   let edge=b.side===5?[.75,.5,.25,.01]:[.7,.35]
   for(let z of edge)rect(b.x-60+120*z,b.y-110,2,10,'white')
  }
  if(b.guard8>s.t)ring(b.x,b.y,94,yellow,4)
 }
 for(let b of s.shots)if(b.enemy&&Math.abs(b.x-p.x)<W/2+12&&Math.abs(b.y-p.y)<H/2+12){ring(b.x,b.y,5,'#140423',9);ring(b.x,b.y,5,'#ff2657',5);rect(b.x-2,b.y-2,4,4,'#fff')}
 let t=s.t-(v.wreck8?.t??-10)
 if(t<.85){
  let a=v.wreck8
  for(let i=0;i<4;i++)if(t>=i*.12)flare(a.x+sin(i*14)*48,a.y+cos(i*14)*38,Math.max(0,100-150*(t-i*.12)),i%2?3:0)
 }
 if(v.receipt?.kind===9&&s.t-v.receipt.at<.85){
  let t=s.t-v.receipt.at
  ring(p.x,p.y,48+155*t,yellow,2);ring(p.x,p.y,51+155*t,'#ffe89370',6)
 }
 if(v.thief?.hp>0)txt('▼ 追回',v.thief.x,v.thief.y-42,yellow,19)
}
function phases8(e,n){
 if(e.side==null||e.side>=6||e.final)return n
 if(e.guard8>s.t)return 0
 let edge=(e.side===5?[.75,.5,.25]:[.7,.35]).find(f=>e.hp>e.max*f&&e.hp-n<=e.max*f)
 if(edge){
  e.guard8=s.t+.55;label(e,'阶段护盾 · 反击波',yellow)
  let cnt=10+e.side*2
  for(let j=0;j<cnt;j++)shot(e,e.a+j*tau/cnt,11+e.side*2,'#ff6078',true)
  return e.hp-e.max*edge
 }
 return n
}
function finishArt8(ctx){
 let g=ctx.createLinearGradient(0,0,850,1450);g.addColorStop(0,'#14294a');g.addColorStop(.45,'#06101e');g.addColorStop(1,'#10373e')
 ctx.fillStyle=g;ctx.fillRect(0,0,850,1800);ctx.strokeStyle='#46dfd9';ctx.strokeRect(29,29,792,1392)
 ctx.fillStyle='#55ffe2';ctx.fillRect(56,66,70,6)
 ctx.textAlign='left';ctx.font='bold 24px Consolas';ctx.fillText('BANTIAN  /  2077      +      SEASON 08',56,112)
 ctx.font='bold 36px Microsoft YaHei';ctx.fillText('坂田年度经营战报',56,172)
 ctx.drawImage(atlas,id*512,0,512,490,408,184,382,366)
 ctx.fillStyle='#fff';ctx.font='bold 106px Consolas';ctx.fillText('#'+v.rank,54,340,392)
 ctx.fillStyle=yellow;ctx.font='bold 40px Microsoft YaHei';ctx.fillText(s.title,56,418,366)
 ctx.font='24px Microsoft YaHei';ctx.fillText(pilots[id][0]+'   /   LV.'+s.lv,56,478)
 let rows=[['累计销售额',cash(s.sales)],['累计净利润',cash(profit())],['个人累计收入',yuan5(v.wealth)],['成交订单',s.orders],['击破同行',s.kills],['神话进化',v.links7.filter(k=>k>=10).length+' / 8'],['守护者',v.cycle+' / 6'],['出战时长',time(s.t)]]
 rows.forEach(([n,x],j)=>{
  let a=58+j%2*382,b=555+Math.floor(j/2)*164
  ctx.fillStyle='#03101baa';ctx.fillRect(a,b,356,140);ctx.fillStyle='#8db5c3';ctx.font='24px Microsoft YaHei';ctx.fillText(n,a+22,b+44)
  ctx.fillStyle='white';ctx.font='bold 40px Microsoft YaHei';ctx.fillText(x,a+22,b+104,312)
 })
 ctx.fillStyle=yellow;ctx.font='bold 28px Microsoft YaHei';ctx.fillText(s.report[5],56,1292,740)
 ctx.font='22px Microsoft YaHei';ctx.fillStyle='#8bbbbd';ctx.fillText('跨境幸存者    /    霓虹觉醒     +     '+(s.win?'荣耀退休':'运营结束'),56,1365)
}


function highlight8(k,name,detail){
 let seen=v.high8??=[]
 if(!seen.includes(k)){seen.push(k);ticket6(name,detail,8,'HIGHLIGHT  /  经营里程碑')}
}
function trackMyth8(index){
 v.track8=v.track8===index?null:index
 let a=$('overlay').querySelector('details')
 if(a){a.outerHTML=book7(true).split('</details>')[0]+'</details>';$('overlay').querySelector('details').open=true}
}
function mythHint8(i){
 let choices=formulas7.slice(10).filter(q=>q[1].includes(i)&&!has7(i))
 let missing=q=>q[1].filter(k=>!has7(k)).length
 let item=choices.sort((a,b)=>missing(a)-missing(b)||Number(b===formulas7[v.track8])-Number(a===formulas7[v.track8]))[0]
 if(!item)return ''
 if(missing(item)===1)return '<span class="ready8">解锁 '+item[0]+'</span>'
 return (item===formulas7[v.track8]?'★ ':'◆ ')+item[0]+' '+(item[1].length-missing(item))+'/'+item[1].length
}
function mech8(){
 let dt=s.t-(v.muzzle8??-1)
 if(dt<.13){
  c.save();c.globalAlpha=(.13-dt)*6
  let a=v.aim8,x=p.x+cos(a)*76,y=p.y+sin(a)*76
  if(id===0){flare(x,y,43,3);line(x,y,x+cos(a)*37,y+sin(a)*37,'#ffce70',4)}
  if(id===1){c.beginPath();c.arc(p.x,p.y,78+dt*195,a-.75,a+.75);c.strokeStyle='#b6faff';c.lineWidth=5;c.stroke()}
  if(id===2){ring(x,y,19+dt*130,'#c38bff',4);flare(x,y,33,4)}
  c.restore()
 }
 let hit=v.heavy8
 if(hit&&s.t-hit.t<.21){
  let f=(s.t-hit.t)/.21
  c.save();c.globalAlpha=1-f
  ring(hit.x,hit.y,12+f*245,'#ffe18d',3)
  let a=hit.a||0,len=28+f*56
  line(hit.x-cos(a)*len-3,hit.y-sin(a)*len,hit.x+cos(a)*len-3,hit.y+sin(a)*len,'#ff3868',3)
  line(hit.x-cos(a)*len+3,hit.y-sin(a)*len,hit.x+cos(a)*len+3,hit.y+sin(a)*len,cyan,3)
  c.restore()
 }
 if(v.mark8>s.t){
  let n=0
  for(let e of s.foes){if(e.hp>0){let r=e.r+6;line(e.x-r,e.y-r,e.x-r+9,e.y-r,green,2);line(e.x-r,e.y-r,e.x-r,e.y-r+9,green,2);if(++n===15)break}}
 }
}


function bsrTier8(){return v.rank<=10?4:v.rank<=100?3:v.rank<=1000?2:v.rank<=10000?1:0}
function atmosphere8(){
 if(!s||['home','guide'].includes(state))return
 // US West 24h neon atmosphere tint (ultra-light single pass)
 let tint=s.boss?'#2a041418':s.surge>0?'#3b120018':s.progress<45?'#020c2828':s.progress<158?'#051d2e14':'#1e0a261c'
 rect(0,0,W,H,tint)
 // High kill-streak dynamic speed lines at screen corners
 if(s.chain>=50&&s.last+3>s.t&&!v.low){
  let col=s.chain>=300?'#ff4fa0':s.chain>=100?yellow:cyan
  c.save();c.globalAlpha=Math.min(.42,.16+(s.chain-50)/500)
  for(let i=0;i<12;i++){
   let a=i*tau/12+(wall*.6%tau),r1=Math.min(W,H)*.48,r2=Math.max(W,H)*.74
   line(W/2+cos(a)*r1,H/2+sin(a)*r1,W/2+cos(a)*r2,H/2+sin(a)*r2,col,2)
  }
  c.restore()
 }
 // Ultimate / Mythic subtle scanline + vignette
 if((s.power>0||s.gridUntil>s.t)&&!v.low){
  c.save();c.strokeStyle='#48faff12';c.lineWidth=1
  for(let y=(wall*90)%24;y<H;y+=24)line(0,y,W,y,'#48faff12',1)
  c.strokeStyle=pilots[id][2]+'44';c.lineWidth=14;c.strokeRect(0,0,W,H)
  c.restore()
 }
 // Boss BREAK banner
 if(v.breakBanner8>s.t){
  let f=clamp((v.breakBanner8-s.t)/1.4,0,1)
  c.save();c.globalAlpha=Math.min(1,f*2.5)
  rect(0,H*.33-28,W,56,'#080d22d8')
  line(0,H*.33-28,W,H*.33-28,yellow,2);line(0,H*.33+28,W,H*.33+28,cyan,2)
  txt('BREAK  //  部件击破 · 破防反击',W/2,H*.33+9,yellow,Math.min(34,W/20))
  c.restore()
 }
}
function waypoints8(){
 if(!s||duel5()||state!=='play')return
 let list=[]
 if(v.thief?.hp>0)list.push({x:v.thief.x,y:v.thief.y,col:red,label:'☠ 追回',prio:0})
 if(office.task)list.push({x:office.task.x,y:office.task.y,col:yellow,label:'! '+office.task.k,prio:1})
 let guardReady=v.cycle<6&&(mode5===4||v.rank<=[2200,220,25,4,3,2][v.cycle])
 if(guardReady){
  let g=v.points.find(o=>o.type===3&&o.n===v.cycle)
  if(g)list.push({x:g.x,y:g.y,col:yellow,label:'♛ #'+ranks[v.cycle],prio:2})
 }
 if(v.staff.length<3){
  let hire=v.points.filter(o=>o.type===0&&o.n===6).sort((a,b)=>dist(a,p)-dist(b,p))[0]
  if(hire)list.push({x:hire.x,y:hire.y,col:green,label:'招 招聘市场',prio:3})
 }
 if(v.target&&v.points.includes(v.target)){
  list.push({x:v.target.x,y:v.target.y,col:cyan,label:'★ '+name4(v.target).slice(0,6),prio:4})
 }
 list.sort((a,b)=>a.prio-b.prio)
 let shown=0,pad=52
 for(let t of list){
  let dx=t.x-p.x,dy=t.y-p.y
  if(Math.abs(dx)<W*.46&&Math.abs(dy)<H*.46)continue
  let d=Math.hypot(dx,dy),a=Math.atan2(dy,dx)
  let scale=Math.min((W/2-pad)/Math.max(1,Math.abs(dx)),(H/2-pad)/Math.max(1,Math.abs(dy)))
  let sx=clamp(W/2+dx*scale,pad,W-pad),sy=clamp(H/2+dy*scale,pad+26,H-pad-20)
  c.save();c.translate(sx,sy)
  c.save();c.rotate(a);poly(t.col,18,0,-8,-9,-4,0,-8,9);c.restore()
  rect(-44,12,88,20,'#02111ee0');c.strokeStyle=t.col;c.lineWidth=1;c.strokeRect(-44,12,88,20)
  txt(t.label+' '+Math.round(d)+'m',0,26,t.col,11)
  c.restore()
  if(++shown>=3)break
 }
}
function questStep8(){
 let box=$('quest8');if(!box)return
 if(duel5()){box.hidden=true;return}
 v.qStage8??=0
 let st=v.qStage8,done=false,title='',prog='',reward=''
 if(st===0){
  title='阶段目标 1/5 · 初露锋芒';prog='累计成交 '+Math.min(20,s.orders)+' / 20 单'
  if(s.orders>=20){done=true;s.money+=350;cargo(40);reward='资金 +$350 · 库存 +40 件'}
 }else if(st===1){
  let recruited=Math.max(0,v.staff.filter(i=>i!==0).length)
  title='阶段目标 2/5 · 扩充班底';prog='沿绿色路标去【招聘市场】招 1 位队友（'+recruited+'/1）'
  if(recruited>=1){done=true;s.shield+=2;for(let a of v.team)a.mood=clamp((a.mood??75)+10,0,100);reward='护盾 +2 · 全员士气 +10'}
 }else if(st===2){
  title='阶段目标 3/5 · 千名破局';prog=v.rank<=2200?'排名已达标！沿金色路标挑战 BSR #1000':'冲入 BSR 前 2200（当前 #'+v.rank+'）'
  if(v.cycle>=1){done=true;v.rate+=.15;prize6(20000,'阶段达成 · 千名破局');reward='转化 +0.15 · 个人奖金 ¥20,000'}
 }else if(st===3){
  let ok=(v.links7||[]).length>0||guns.some((_,i)=>evolved(i))
  title='阶段目标 4/5 · 构筑成型';prog='激活 1 条公司羁绊 或 武器 4 级觉醒'
  if(ok){done=true;office.invoice+=2;v.damage+=.15;reward='抵扣发票 +2 · 火力 +15%'}
 }else{
  title='终极目标 · 剑指类目第一';prog='击败六大守护者（'+v.cycle+' / 6） · 当前 BSR #'+v.rank
 }
 if(done){v.qStage8++;ticket6('里程碑达成 · '+title.split('·')[1].trim(),reward,9,'QUEST  /  阶段奖励');return questStep8()}
 // Lightweight side bounty every 85s
 if(!v.bounty8&&s.t>=(v.nextBounty8??35)){
  let kind=Math.floor(rand(4))
  v.bounty8={kind,startOrders:s.orders,startElites:v.eliteKills8||0,startChat:v.chatVisits8||0,safeAt:s.t,end:s.t+60}
 }
 let bTxt=''
 if(v.bounty8){
  let b=v.bounty8,bDone=false,bRew=''
  if(b.kind===0){let c=(v.eliteKills8||0)-b.startElites;bTxt='赏金：击破 1 只词缀精英（'+c+'/1）';if(c>=1){bDone=true;s.money+=260;s.shield++;bRew='资金 +$260 · 护盾 +1'}}
  else if(b.kind===1){let c=s.orders-b.startOrders;bTxt='赏金：再成交 '+Math.min(12,c)+'/12 单';if(c>=12){bDone=true;cargo(45);bRew='库存 +45 件'}}
  else if(b.kind===2){let c=(v.chatVisits8||0)-b.startChat;bTxt='赏金：逛 1 次【卖家交流群】（'+c+'/1）';if(c>=1){bDone=true;s.money+=220;for(let a of v.team)a.mood=clamp((a.mood??75)+8,0,100);bRew='资金 +$220 · 士气 +8'}}
  else{let sec=Math.min(15,Math.floor(s.t-b.safeAt));bTxt='赏金：连续无伤 '+sec+'/15s';if(sec>=15){bDone=true;s.money+=200;s.ult=Math.max(0,s.ult-6);bRew='资金 +$200 · 大招冷却 −6s'}}
  if(bDone){ticket6('赏金完成',bRew,6,'BOUNTY  /  支线奖励');v.bounty8=null;v.nextBounty8=s.t+85}
  else if(s.t>b.end){v.bounty8=null;v.nextBounty8=s.t+75}
 }
 box.hidden=false
 box.innerHTML='<b>◆ '+title+'</b>'+prog+(bTxt?'<small>▸ '+bTxt+'</small>':'')
}
function playerPower8(){
 let gunLv=s.gun.reduce((a,b)=>a+b,0),evoCnt=guns.filter((_,i)=>evolved(i)).length
 let toolLv=s.tool.reduce((a,b)=>a+b,0),mythCnt=(v.links7||[]).filter(k=>k>=10).length
 let teamLv=(v.team||[]).reduce((a,q)=>a+q.lv*(1+.2*(q.grade||0)),0)
 let gear=135*(1+.22*gunLv+.5*evoCnt)*(1+.1*toolLv)*Math.pow(v.damage||1,.85)*(1+tier5()*.12)*(1+.18*mythCnt+.06*(v.clones||0)+.03*teamLv)*(1+.025*(s.lv-1))
 let live=Math.max(v.dps||0,(v.peak6||0)*.72)
 return Math.max(280,gear,live)
}
function threatLabel8(score){return score>=280000?'EX':score>=140000?'SSS':score>=65000?'SS':score>=28000?'S':score>=12000?'A':'B'}
function pressure8(){
 let calm=mode5===2?.72:1
 let ramp=s.t<40?1:1+Math.min(1.6,(s.t-40)/260)
 let lvScale=1+Math.max(0,s.lv-2)*.14
 let bsrScale=1+bsrTier8()*.22
 let mScale=1+(v.month-1)*.2+.45*(v.round||0)
 return calm*ramp*lvScale*bsrScale*mScale
}

function need8(lv){return lv===1?650:Math.round(620+210*lv+22*lv*lv)}
function syncXP8(){
 // Preserve fractional progress when restoring an earlier build or jumping levels.
 let next=need8(s.lv)
 if(next!==s.need)s.xp=Math.min(1.25,s.xp/(s.need||next))*next
 s.need=next
 s.cores8??=[]
}
function rewardXP8(e){
 if(e.copy||e.unit)return
 s.xp+=(own6(1)?1.05:1)*(e.boss?38:e.mods7?8:1+tool(2)*.09)
 if(!(e.mods7||e.carrier8)||duel5())return
 let a=s.cores8
 if(a.length>=6)a.shift()
 a.push({x:e.x,y:e.y,end:(v.time8||0)+24,xp:Math.round(s.need*(e.mods7?.24:.16))})
}
function collect8(){
 if(duel5())return
 let a=s.cores8,t=v.time8||0
 for(let i=a.length-1;i>=0;i--){
  let o=a[i]
  if(t>=o.end){a.splice(i,1);continue}
  if(dist(p,o)>82)continue
  a.splice(i,1);s.xp+=o.xp
  label(p,'爆单核心  +'+o.xp+' XP',green);burst(o,green,8)
 }
}
function drawCores8(){
 if(duel5())return
 for(let o of s.cores8){
  let {x,y}=o
  if(Math.abs(x-p.x)>W/2+50||Math.abs(y-p.y)>H/2+50)continue
  let col=o.end-(v.time8||0)<5?yellow:green
  ring(x,y,17+3*sin(s.t*5),col,2)
  c.save();c.translate(x,y);c.rotate(Math.PI/4);rect(-10,-10,20,20,'#05242e');rect(-6,-6,12,12,col);c.restore()
  rect(x-34,y-39,68,17,'#001522ed');txt('爆单核心',x,y-26,col,13)
 }
}

const mobs8=[
 ['点击虫','基础杂兵','血薄量多，开局与「类目漂移虫潮」的主力单位。'],
 ['突袭机械狗','高速突进','移速最快、专冲脸；中「链接变狗」异常时机甲也会变成它。'],
 ['审核 / 跟卖无人机','中距弹幕','保持中距离风筝并发射红弹；账号风险升高时成群来袭。'],
 ['重装大卖坦克','高血肉盾','体型大、血量厚、移速慢的前排压制单位。'],
 ['冲锋蜘蛛','定时突刺','每隔 2.6 秒向前猛冲一段，黑五 / 金榜怪潮常见。'],
 ['培训导师（精英原型）','高值远程','基础怪中最耐打，发射红弹并喊「原价 9980」，击杀额外 +12% 出单概率。'],
 ['退货怪','复活再生','无「质检」压制时，死亡有 32% 概率触发「退款重来」复活一只。'],
 ['分裂纸箱怪','死亡分裂','死亡必定分裂成 2 只小纸箱（分裂小怪不重复给经验）。']
]
const affixInfo8=[
 ['护盾','自带 6 次完全免伤盾'],['急速','弹幕与技能冷却加倍'],
 ['复活','首次击杀差评申诉回 45% 血'],['分裂','死亡分裂出 3 只小怪'],
 ['正面装甲','正面受击减伤 64%，建议绕后'],['镜像炮','周期发射三连散射弹'],
 ['TRO','出场冻结最高 $200，击破解冻'],['巨型','体型放大、血量几乎翻倍'],
 ['狂暴','血量低于 40% 时移速 ×2.1'],['追踪弹','发射短程制导紫色追踪弹']
]
function bestiary8(){
 let bUrl=window.bugSprite8||bug?.src||'',sUrl=bossSheet?.src||''
 let mobHtml=mobs8.map(([n,tag,info],i)=>'<div class="mobCard8"><i class="mobIcon8" style="background-image:url(\''+bUrl+'\');background-position:'+((i%4)*33.333)+'% '+(Math.floor(i/4)*100)+'%"></i><div><b>'+n+'</b><small>'+tag+'</small><p>'+info+'</p></div></div>').join('')
 let affHtml=affixInfo8.map(([n,info])=>'<div><b>'+n+'</b><span>'+info+'</span></div>').join('')
 let bossHtml=guards.slice(0,6).map((n,i)=>'<div class="mobCard8"><i class="bossIcon8" style="background-image:url(\''+sUrl+'\');background-position:'+((i%3)*50)+'% '+(Math.floor(i/3)*100)+'%"></i><div><b>#'+ranks[i]+' '+n+'</b><small>掉落 · '+bios6[i][2]+'</small><p>'+bios6[i][1]+'</p></div></div>').join('')
 let hiddenHtml='<div class="mobSub8"><b>隐藏与惩罚首领</b> · <b>账号审判者</b>（风险满 100 触发，击败风险清零） / <b>坂田银行 · 追债人</b>（贷款逾期触发，击败核销坏账） / <b>阿星 · 顶尖操盘手</b>（登顶守擂或阿星离职 20 秒后杀回，复制你的武器并抢夺购物车）。<br><b>12 位月度首领（每月第 140 秒主图登场）</b>：'+story5.join(' · ')+'。<br><b>特殊事件敌军</b>：5 种竞对机甲（隔壁老王 / 义乌卷王 / 资金大卖 / 工厂直营 / 神秘品牌）、商战 4 波（投手→跟卖→主管→服务器）、诈骗逃跑机甲（8 秒内击破退款）、律所买手（15 秒内击破解冻一半余额）。</div>'
 return '<details class="bestiary8"><summary style="color:#ffd878;cursor:pointer">敌军 / 怪物图鉴（8 种小怪 · 10 种精英词缀 · 守护者与首领）</summary><div class="mobSec8">① 8 种基础敌军</div><div class="mobGrid8">'+mobHtml+'</div><div class="mobSec8">② 词缀精英（每 19～28 秒刷出 · 击杀必掉 $180 + 宝箱 + 22% 经验爆单核心）</div><div class="affixGrid8">'+affHtml+'</div><div class="mobSec8">③ 六大 BSR 守护者（点雷达找皇冠 ♛ 挑战 · 独立战场）</div><div class="mobGrid8">'+bossHtml+'</div>'+hiddenHtml+'</details>'
}
