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
 let until=eta,next=(list.find(q=>!q.wait86)?.eta??Infinity)-s.t
 for(let q of list){
  if(q.wait86)continue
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
 if(state!=='play'){
  if(['decision','board','pause','map'].includes(state)){pending5=true;tip85('返回战斗时打开补货')}
  return
 }
 if(v.tab86==='stock')return closeStock88()
 v.stockOpen88=true;v.tab86='stock';draftState85()
}
function closeStock88(){
 v.stockOpen88=false;v.tab86=null;draftState85()
}
function quoteKey88(q){return [q.i,q.cost,q.n,q.t,shipments5().length].join('/')}
function displayStock88(){
 const body=$('choice86')
 body.innerHTML='<div id="stockHead88"></div><div class="routes88">'+shipping.map(([name],i)=>'<button data-route="'+i+'"><b>'+(i+1)+' '+name+'</b><small></small><span></span><em></em></button>').join('')+'</div><div class="stockRow88"><button id="auto88"></button><button id="held88">处理海盗</button><span id="eta88"></span></div>'
 body.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.id==='auto88'){v.auto5=!v.auto5;refreshStock88();checkpoint5()}
  else if(b.id==='held88')pickTab86('ship')
  else if(b.dataset.route!=null)order3(+b.dataset.route)
 }
 refreshStock88()
}
function refreshStock88(){
 if(v.tab86!=='stock'||!$('stockHead88'))return
 const {list,block,options,best,until}=plan8()
 $('stockHead88').textContent='现货 '+s.stock+' · '+(block||(!s.stock?'断货':isFinite(until)?'约 '+Math.ceil(until)+' 秒售罄':'采样中'))+' · '+cash(s.money)
 for(const q of options){
  const b=$('choice86').querySelector('[data-route="'+q.i+'"]')
  const key=quoteKey88(q)
  if(b.dataset.quote&&b.dataset.quote!==key)b.dataset.changed='1'
  b.dataset.quote=key
  const low=q.cost>s.money
  b.disabled=!!block||low
  b.classList.toggle('best88',q===best&&!b.disabled)
  b.children[1].textContent=q.n+' 件 · '+cash(q.cost)
  b.children[2].textContent=Math.ceil(q.t)+'s 到仓'
  b.children[3].textContent=block?'暂不可用':low?'差 '+cash(q.cost-s.money):b.dataset.changed?'报价更新':q===best?'推荐下单':q.t>until?'缺货 '+Math.ceil(q.t-until)+'s':'下单'
 }
 $('auto88').textContent='自动补货 '+(v.auto5?'开':'关')
 $('held88').hidden=!office.ship?.wait86
 $('eta88').textContent='在途 '+list.length+'/3 '+list.map(q=>q.wait86?'扣留':Math.max(0,Math.ceil(q.eta-s.t))+'s').join(' · ')
}
function confirmQuote88(b,q){
 if(!b)return false
 if(b.dataset.changed||b.dataset.quote!==quoteKey88(q)){
  refreshStock88();b.dataset.quote=quoteKey88(q);delete b.dataset.changed
  tip85('报价或在途已变 · '+q.n+' 件 '+cash(q.cost)+'，再点确认')
  return false
 }
 return true
}
function air88(){
 if(state!=='play'||$('air88').hidden)return
 order3(2,false,true)
}
function stock8(){
 let {rate,eta,next,until,why,best,list}=plan8(),box=$('supply8')
 let safe=Number.isFinite(next)&&next<=eta&&until>20,remain=Math.ceil(until)
 let tier=duel5()||safe?0:!s.stock?4:until<=5?3:until<=10?2:until<=20?1:0
 let msg=duel5()?'物流暂停':!s.stock?'已断货 · 伤害 −20%':safe?'在途可衔接 · '+Math.ceil(next)+'s 到仓':isFinite(until)?'预计 '+remain+'s 断货':'采样中'
 let hint=why||'按 R 补货 · '+best.name
 if(tier>0&&isFinite(next)&&next>eta){
   hint='到仓缺口约 '+Math.ceil(next-eta)+'s · '+(why||(best.t<next?'按 R 补货':'按 R 查看'))
 }
 if(why&&tier)hint+=' · R 查看';if(!tier)hint=duel5()?'决斗结束恢复':safe?'现货 '+s.stock+' 件':'R 补货'
 if(tier>(v.warned8||0)){
  v.warned8=tier
  tone7('sine',178,63,.32,.23,0,0,'alerts');tone7('sine',130,52,.27,.18,0,.36,'alerts')
  v.banner8=s.t+2.7
 }
 if(!tier&&(until>23||safe))v.warned8=0
 if(v.alert8===4&&s.stock>0)tip85('库存恢复 · 火力恢复')
 v.alert8=tier
 if(office.ship?.wait86)hint='海盗扣货 · 点此处理或补货'
 const air=$('air88'),q=quote3(2),key=quoteKey88(q)
 const hide=v.airAt88>s.t||!!why||q.cost>s.money||tier<3||v.tab86==='stock'||state!=='play'||!!duel5()
 if(hide)delete air.dataset.changed
 else if(!air.hidden&&air.dataset.quote!==key)air.dataset.changed='1'
 air.hidden=hide;air.dataset.quote=key
 if(!hide)air.textContent='✈ 空运 '+cash(q.cost)+' · '+Math.ceil(q.t)+'s'
 refreshStock88()
 box.dataset.tier=tier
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
 show('board','经营驾驶舱', (v.reports.length?'<details class="last88"><summary>上月到账 '+yuan5(v.reports[0].pay)+' · 查看工资条</summary>'+report5(v.reports[0])+'</details>':'')+'<div class="grid8">'+rows.map(([n,x])=>'<div>'+n+'<b>'+(typeof x==='number'?'×'+x.toFixed(2):x)+'</b></div>').join('')+'</div><div class="hrBar8"><b>随行员工 · 阿星</b><span>'+axingStatus8()+'</span></div><div class="archive log8">'+(v.ledger.join('<br>')||'暂无结算记录')+'</div><button onclick="resume()">返回 Tab / Esc</button> <button onclick="resume();supply()">R 补货</button>','BSR #'+v.rank+'　//　M'+v.month+'　基础系数未计临时加成')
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
 if(!r||s.t-r.at>2.2){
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
function pulseLogo8(el){
 if(!el||el._cd8>Date.now())return
 el._cd8=Date.now()+600
 el.classList.remove('amz-glitch');void el.offsetWidth;el.classList.add('amz-glitch')
 setTimeout(()=>el.classList.remove('amz-glitch'),420)
}
const SHARE_BASE_8='https://liuxingchen4399-bit.github.io/little-game/v8/'
let sharePrevState8=null,shareCtx8={url:SHARE_BASE_8,text:''}
function getShareUrl8(withBsr){
 let url=SHARE_BASE_8
 try{
  let loc=location,h=loc.hostname
  let local=!h||h==='localhost'||h==='127.0.0.1'||h==='::1'||/^10\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\./.test(h)
  if(/^https?:$/.test(loc.protocol)&&!local)url=loc.origin+loc.pathname
 }catch{}
 if(withBsr&&v?.rank>0&&v.rank<1000000)url+=(url.includes('?')?'&':'?')+'bsr='+Math.round(v.rank)
 return url
}
function buildSharePayload8(mode){
 let end=mode==='end'||state==='end'
 let live=state==='play'||state==='pause'||state==='board'
 let winRun=end&&s?.win
 let highLive=!end&&live&&v?.rank>0&&v.rank<=100&&s?.sales>0
 let useBsr=winRun||highLive
 let url=getShareUrl8(useBsr)
 let title=end?'晒出本局战绩':'分享给摸鱼搭子'
 let text
 if(winRun||highLive){
  text='刚在《跨境幸存者2077》冲上 BSR #'+v.rank+'，单局狂揽 '+cash(s.sales)+'！现实卷不动，游戏里当坂田大卖真爽，不服来破纪录（需科学上网）：'+url
 }else if(end&&!s?.win){
  text='惨，在《跨境幸存者2077》硬扛跟卖、差评潮和阿星背刺，还是资金链断了当场破产……来个运营大佬替我报仇（需科学上网）：'+url
 }else{
  text='被跟卖和差评气麻了？来坂田开重甲全突突了，顺手补货冲 BSR #1，手机电脑即开摸鱼（需科学上网）：'+url
 }
 return {title,text,url}
}
function openShare8(mode){
 let dlg=$('shareDlg8');if(!dlg)return
 if(state==='play'){checkpoint5();sharePrevState8='play';state='share';keys={};stick=null}
 else sharePrevState8=null
 shareCtx8=buildSharePayload8(mode)
 $('shareTitle8').textContent=shareCtx8.title
 $('shareCopyBox8').textContent=shareCtx8.text
 let btn=$('shareMainBtn8');btn.classList.remove('copied8');btn.textContent='一键复制分享文案'
 $('shareLinkBtn8').textContent='仅复制链接'
 let coarse=window.matchMedia?.('(pointer:coarse)')?.matches
 $('shareNativeBtn8').hidden=!(typeof navigator.share==='function'&&coarse)
 dlg.onclose=()=>{dlg.classList.remove('fallback8');if(sharePrevState8==='play'&&state==='share'){state='play';sharePrevState8=null}}
 dlg.onclick=e=>{if(e.target===dlg)closeShare8()}
 if(!dlg.open){
  try{if(typeof dlg.showModal==='function')dlg.showModal();else throw 0}
  catch{dlg.setAttribute('open','');dlg.classList.add('fallback8')}
 }
}
function closeShare8(){
 let dlg=$('shareDlg8')
 if(dlg){
  dlg.classList.remove('fallback8')
  try{if(dlg.open&&typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open')}catch{dlg.removeAttribute('open')}
 }
 if(sharePrevState8==='play'&&state==='share'){state='play';sharePrevState8=null}
}
function fallbackCopy8(str){
 let ta=document.createElement('textarea');ta.value=str;ta.readOnly=true
 ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0'
 document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,str.length)
 let ok=false;try{ok=document.execCommand('copy')}catch{}
 ta.remove();return ok
}
async function copyShare8(linkOnly){
 let payload=linkOnly?shareCtx8.url:shareCtx8.text
 let ok=false
 if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(payload);ok=true}catch{}}
 if(!ok)ok=fallbackCopy8(payload)
 let main=$('shareMainBtn8'),link=$('shareLinkBtn8')
 if(ok){
  if(linkOnly){link.textContent='✓ 链接已复制';setTimeout(()=>{if(link)link.textContent='仅复制链接'},1800)}
  else{main.classList.add('copied8');main.textContent='✓ 已复制，去群里粘贴';setTimeout(()=>{if(main){main.classList.remove('copied8');main.textContent='一键复制分享文案'}},1800)}
 }else{
  let box=$('shareCopyBox8'),r=document.createRange();r.selectNodeContents(box)
  let sel=window.getSelection();sel.removeAllRanges();sel.addRange(r)
  main.textContent='已选中文本，请手动复制'
 }
}
async function nativeShare8(){
 if(typeof navigator.share!=='function')return copyShare8(false)
 try{await navigator.share({title:'跨境幸存者 2077',text:shareCtx8.text,url:shareCtx8.url})}
 catch(e){if(e?.name!=='AbortError')copyShare8(false)}
}
function initRival8(){
 try{
  let raw=new URLSearchParams(location.search).get('bsr')
  let n=raw&&/^\d{1,6}$/.test(raw)?parseInt(raw,10):0
  let el=$('rival8')
  if(el&&n>=1&&n<=999999){el.textContent='◆ 好友战绩 BSR #'+n+' 等你来破';el.hidden=false}
 }catch{}
}
let gossipTimer8=0
function gossip8(group,msg){
 let el=$('gossip8');if(!el)return
 el.innerHTML='<small>💬 【'+group+'】</small><p>'+msg+'</p>'
 el.hidden=false
 clearTimeout(gossipTimer8)
 gossipTimer8=setTimeout(()=>{if(el)el.hidden=true},3800)
}
function hud8(){
 stock8();receipts8();questStep8()
 let vfx8=state==='home'?'home':duel5()?'boss':(s.surge>0||s.power>0)?'surge':'idle'
 if(document.body.dataset.vfx!==vfx8)document.body.dataset.vfx=vfx8
 let item=formulas7[v.track8]
 if(item)$('goal6').textContent+=' · ★ '+item[0]+' '+item[1].filter(has7).length+'/'+item[1].length
 if(v.bad>=3)highlight8(4,'服务商养活者','连续三次服务踩坑')
 if(v.team.length>=3&&v.team.every(q=>q.grade===5))highlight8(5,'全明星运营团队','全员神话品质')
 let a=Object.entries(office.until).filter(([k,t])=>t>s.t).map(([k,t])=>[k,t-s.t])
 if(v.king87>s.t)a.unshift(['供应链王者 +30%',v.king87-s.t])
 if(v.route87?.step)a.unshift([routeHint87(),0])
 if(v.kissBuff8>s.t)a.unshift(['⚓ 舰娘的谢礼',v.kissBuff8-s.t])
 if(v.ragePoor8>s.t)a.unshift(['🔥 莫欺少年穷',v.ragePoor8-s.t])
 if(v.guarCrit8>s.t)a.unshift(['⚡ 破绽必暴',v.guarCrit8-s.t])
 if(v.dashOverdrive8>s.t)a.unshift(['冲刺超频',v.dashOverdrive8-s.t])
 if(v.overclock8>s.t)a.unshift(['华强北超频',0])
 if(v.laHot8>s.t)a.unshift(['洛杉矶热力',0])
 if(s.boost>0)a.push(['售价×2',s.boost])
 if(s.surge>0)a.push(['爆单',s.surge])
 if(s.shield)a.unshift(['盾 ×'+s.shield,0])
 if(s.boss?.breach>s.t)a.unshift(['破防 ×2',s.boss.breach-s.t])
 $('buff8').replaceChildren(...a.slice(0,5).map(([k,t])=>{let b=document.createElement('span');b.textContent=k+(t?' '+Math.ceil(t)+'s':'');b.className=/停|附费|抢单|缩圈|降价|隐账/.test(k)?'danger8':/冲刺超频/.test(k)?'goldBuff8':t&&t<3?'warn8':'';return b}))
 let zb=$('zone8')
 if(zb){
  if(v.zoneBanner8&&v.zoneBanner8.end>s.t&&!duel5()){
   zb.hidden=false;zb.style.setProperty('--zt',biomeColors8[v.zoneBanner8.z]||cyan)
   zb.innerHTML='<b>◆ 进入 '+areas[v.zoneBanner8.z]+'</b><span>'+biomeMeta8[v.zoneBanner8.z][1]+'</span>'
  }else zb.hidden=true
 }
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
 let title=i===7?'阿星 · 顶尖操盘手':guards[i]
 let tier=s.boss?.tier8?'　/　动态适配 · 威胁 '+s.boss.tier8:''
 let tag=(i===7?'员工 0001　/　原实习生　→　竞对顶尖操盘手':i===6?'特殊事件':'BSR #'+ranks[i]+'　 /　 '+names[i])+tier
 const box=$('cut8')
 box.innerHTML='<strong>'+title+'</strong>　'+tag+'<br>'+bios6[i][1]
 box.classList.add('entry87');box.hidden=false;v.cut8=0
 clearTimeout(intro8.timer);intro8.timer=setTimeout(skip8,2300)
 if(s.boss){s.boss.cd=Math.max(s.boss.cd,2.3);s.boss.next6=Math.max(s.boss.next6||0,s.t+2.6)}
 career5.seen8??=[];if(!career5.seen8.includes(i))career5.seen8.push(i)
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
 drawPirates8()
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
function drawWeatheredBlade8(ctx,x,y,w,win){
 let sc=w/240
 ctx.save();ctx.translate(x,y);ctx.scale(sc,sc)
 // Beveled dark gunmetal plate with rivets
 ctx.fillStyle='rgba(7,19,31,.88)';ctx.strokeStyle=win?'#ffdc7688':'#50eeff66';ctx.lineWidth=1.6
 ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(240,0);ctx.lineTo(240,86);ctx.lineTo(230,96);ctx.lineTo(0,96);ctx.lineTo(0,8);ctx.closePath();ctx.fill();ctx.stroke()
 for(let [rx,ry] of [[10,10],[230,10],[10,86],[224,86]]){ctx.fillStyle='#1d3345';ctx.beginPath();ctx.arc(rx,ry,2.2,0,tau);ctx.fill()}
 // Title + crimson 2077 riveted tag (no version number)
 ctx.fillStyle='#eef8ff';ctx.font='900 18px Consolas';ctx.textAlign='left';ctx.fillText('CROSS-BORDER',14,32)
 ctx.fillStyle='#a82235';ctx.fillRect(166,14,60,22);ctx.strokeStyle='#ff7c8e88';ctx.lineWidth=1;ctx.strokeRect(166,14,60,22)
 ctx.fillStyle='#edff32';ctx.font='italic 900 15px Consolas';ctx.fillText('2077',177,30)
 // Dual-channel RGB glitch offset (L3 frozen frame)
 let arc=new Path2D('M18,54 C84,78 152,78 214,48'),tip=new Path2D('M196,42 L224,44 L211,64')
 ctx.save();ctx.globalAlpha=.46;ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=5
 ctx.strokeStyle='#50eeff';ctx.translate(-2.6,-1);ctx.stroke(arc);ctx.stroke(tip)
 ctx.strokeStyle='#fd465f';ctx.translate(5.2,2);ctx.stroke(arc);ctx.stroke(tip);ctx.restore()
 // Weathered hazard-striped steel smile blade
 let g=ctx.createLinearGradient(18,54,224,44);g.addColorStop(0,'#b58218');g.addColorStop(.58,'#e8b322');g.addColorStop(.84,'#ff6e1a');g.addColorStop(1,'#50eeff')
 ctx.lineCap='round';ctx.lineJoin='round';ctx.shadowColor='#ff8c1a';ctx.shadowBlur=12;ctx.strokeStyle=g;ctx.lineWidth=8;ctx.stroke(arc)
 ctx.shadowBlur=0;ctx.strokeStyle='#151b22';ctx.lineWidth=6;ctx.setLineDash([7,8]);ctx.stroke(arc);ctx.setLineDash([])
 // Glowing plasma edge & welding sparks
 ctx.shadowColor='#50eeff';ctx.shadowBlur=8;ctx.strokeStyle='#50eeff';ctx.lineWidth=4.5;ctx.stroke(tip)
 ctx.strokeStyle='#ffffff';ctx.lineWidth=1.6;ctx.stroke(arc)
 ctx.shadowBlur=0
 for(let [sx,sy,sr,col] of [[227,39,2.2,'#50eeff'],[232,48,1.7,'#edff32'],[220,62,1.6,'#ff7b24']]){ctx.fillStyle=col;ctx.fillRect(sx,sy,sr,sr)}
 // Subtle weathered scratches + scanlines
 ctx.strokeStyle='rgba(80,238,255,.1)';ctx.lineWidth=1;for(let sy=6;sy<94;sy+=5){ctx.beginPath();ctx.moveTo(2,sy);ctx.lineTo(238,sy);ctx.stroke()}
 ctx.fillStyle='#8fd8e8';ctx.font='bold 10px Consolas';ctx.fillText('NEON AWAKENING // BANTIAN',14,87)
 ctx.restore()
}
function drawMechaSeal8(ctx,cx,cy,r,win){
 ctx.save();ctx.translate(cx,cy);ctx.rotate(-.19)
 let sc=r/60;ctx.scale(sc,sc)
 // Heavy 45-deg beveled crimson-and-gunmetal mecha shield (Scheme D, no version number)
 ctx.fillStyle=win?'#241114':'#180d14';ctx.strokeStyle=win?'#ffdc76':'#7b8b99';ctx.lineWidth=4.2
 ctx.beginPath();ctx.moveTo(-44,-48);ctx.lineTo(44,-48);ctx.lineTo(54,-34);ctx.lineTo(46,24);ctx.lineTo(0,54);ctx.lineTo(-46,24);ctx.lineTo(-54,-34);ctx.closePath();ctx.fill();ctx.stroke()
 // Weathered crimson armor face
 ctx.fillStyle=win?'#b82436':'#9c1e2e';ctx.strokeStyle='#151b22';ctx.lineWidth=2
 ctx.beginPath();ctx.moveTo(-36,-38);ctx.lineTo(36,-38);ctx.lineTo(44,-26);ctx.lineTo(37,18);ctx.lineTo(0,42);ctx.lineTo(-37,18);ctx.lineTo(-44,-26);ctx.closePath();ctx.fill();ctx.stroke()
 // Battle scratches on crimson plate
 ctx.strokeStyle='rgba(235,246,255,.28)';ctx.lineWidth=1.4
 ctx.beginPath();ctx.moveTo(-30,-12);ctx.lineTo(-14,-24);ctx.moveTo(22,-18);ctx.lineTo(34,-6);ctx.moveTo(-22,12);ctx.lineTo(-10,20);ctx.stroke()
 // 6 steel rivets
 ctx.fillStyle='#2a333c';for(let [rx,ry] of [[-35,-28],[35,-28],[-37,6],[37,6],[-20,26],[20,26]]){ctx.beginPath();ctx.arc(rx,ry,2.5,0,tau);ctx.fill()}
 // Glowing cyan mecha visor slit
 ctx.shadowColor='#50eeff';ctx.shadowBlur=10;ctx.fillStyle='#50eeff'
 ctx.beginPath();ctx.moveTo(-26,-29);ctx.lineTo(0,-20);ctx.lineTo(26,-29);ctx.lineTo(21,-22);ctx.lineTo(0,-14);ctx.lineTo(-21,-22);ctx.closePath();ctx.fill()
 ctx.shadowBlur=0
 // Distressed military stencil "01"
 ctx.fillStyle='#f4f8fc';ctx.textAlign='center';ctx.font='900 29px Consolas';ctx.fillText('01',0,8)
 // Titanium plate banner "BSR #1 · 2077" / "SURVIVOR 2077"
 ctx.fillStyle='#242e38';ctx.strokeStyle='#96a9b8';ctx.lineWidth=1.6;ctx.fillRect(-52,13,104,17);ctx.strokeRect(-52,13,104,17)
 ctx.fillStyle=win?'#edff32':'#d9eff8';ctx.font='bold 10.5px Consolas';ctx.fillText(win?'BSR #1 · 2077':'SURVIVOR 2077',0,25)
 // Riveted yellow-black hazard smile-arrow sweeping underneath
 let arc=new Path2D('M-48,35 Q0,67 48,32'),tip=new Path2D('M36,27 L54,27 L47,44')
 ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#e0a41b';ctx.lineWidth=8;ctx.stroke(arc)
 ctx.strokeStyle='#151b22';ctx.lineWidth=6.5;ctx.setLineDash([6,7]);ctx.stroke(arc);ctx.setLineDash([])
 ctx.strokeStyle='#edff32';ctx.lineWidth=3.6;ctx.stroke(tip)
 // Hot welding sparks at arrowhead
 ctx.shadowColor='#ffaa22';ctx.shadowBlur=12;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(48,27,3.2,0,tau);ctx.fill()
 ctx.shadowBlur=0;ctx.strokeStyle='#ffdc76';ctx.lineWidth=1.4
 for(let a of [-1.2,-.5,.2,.8,1.5]){ctx.beginPath();ctx.moveTo(48+cos(a)*5,27+sin(a)*5);ctx.lineTo(48+cos(a)*14,27+sin(a)*14);ctx.stroke()}
 ctx.restore()
}
function finishArt8(ctx){
 let g=ctx.createLinearGradient(0,0,850,1450);g.addColorStop(0,'#14294a');g.addColorStop(.45,'#06101e');g.addColorStop(1,'#10373e')
 ctx.fillStyle=g;ctx.fillRect(0,0,850,1800);ctx.strokeStyle='#46dfd9';ctx.strokeRect(29,29,792,1392)
 // Center-field anti-counterfeit watermark (behind data grid)
 ctx.save();ctx.translate(425,860);ctx.rotate(-.24);ctx.globalAlpha=.045;ctx.strokeStyle='#50eeff';ctx.lineWidth=14;ctx.lineCap='round'
 ctx.beginPath();ctx.moveTo(-220,20);ctx.quadraticCurveTo(0,135,220,-10);ctx.stroke()
 ctx.fillStyle='#50eeff';ctx.textAlign='center';ctx.font='900 48px Consolas';ctx.fillText('CROSS-BORDER // 2077',0,-18);ctx.restore()
 ctx.fillStyle='#55ffe2';ctx.fillRect(56,66,70,6)
 ctx.textAlign='left';ctx.font='bold 24px Consolas';ctx.fillText('BANTIAN  /  2077',56,112)
 ctx.font='bold 36px Microsoft YaHei';ctx.fillText('坂田年度经营战报',56,172)
 drawWeatheredBlade8(ctx,548,54,244,s.win)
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
 ctx.fillStyle=yellow;ctx.font='bold 28px Microsoft YaHei';ctx.fillText(s.report[5],56,1292,580)
 ctx.font='22px Microsoft YaHei';ctx.fillStyle='#8bbbbd';ctx.fillText('跨境幸存者    /    霓虹觉醒     +     '+(s.win?'荣耀退休':'运营结束'),56,1365)
 drawMechaSeal8(ctx,720,1324,66,s.win)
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
// V8.3 • Touch, Rebuilt Dash, Surge Pulse, Biomes, Compass & Dynamic Hotspots
const biomeColors8=['#45faff','#3dffb8','#ffb845','#4eb8ff','#ff5e7e','#c084ff']
const biomeMeta8=[
 ['发育安全区','坂田工位网格 · 稳定发育，招聘与补给高刷'],
 ['超频测试圈','华强北主板电路 · 站圈攻速 +25% 火力 +15%'],
 ['采购 −20%','义乌商贸城 · 补货采购八折，供应链高刷'],
 ['海运提速 30%','盐田港 · 物流传送带加速拉扯，海运耗时 −30%'],
 ['转化 +35%','洛杉矶海外仓 · 转化 +35%，热力光环售价 +25%'],
 ['掉金 ×2 · 风控光束','平台总部 / 暗网 · 击杀美金翻倍，避开红色风控扫光']
]
function biomeTag8(zi){return biomeMeta8[zi]?.[0]||''}
function zoneIndex8(bx,by){
 if(bx===0&&by===0)return 0
 return ((bx+by*2)%6+6)%6
}
function zoneAt8(x,y){return zoneIndex8(Math.round(x/1400),Math.round(y/1100))}

function bindTouch8(el,fn){
 if(!el||el.dataset.t8)return
 el.dataset.t8='1'
 let last=0
 el.addEventListener('pointerdown',e=>{
  if(e.button&&e.button!==0)return
  e.preventDefault();e.stopPropagation();last=performance.now();el.blur();fn()
 },{passive:false})
 el.addEventListener('click',e=>{
  if(last&&e.detail!==0&&(e.pointerId!=null||performance.now()-last<700)){e.preventDefault();return}
  el.blur();fn()
 })
}
let resizeTimers8=[]
function scheduleResize8(){
 resizeTimers8.forEach(clearTimeout);resizeTimers8=[]
 resize()
 resizeTimers8=[setTimeout(resize,150),setTimeout(resize,350)]
}
function tryLandscape8(){
 let coarse=matchMedia?.('(pointer: coarse)')?.matches
 if(!coarse)return
 try{
  if(!document.fullscreenElement&&document.documentElement.requestFullscreen){
   document.documentElement.requestFullscreen().then(()=>{screen.orientation?.lock?.('landscape')?.catch?.(()=>{})}).catch(()=>{})
  }else{
   screen.orientation?.lock?.('landscape')?.catch?.(()=>{})
  }
 }catch{}
}
function updateRotateHint8(){
 let el=$('rotate8');if(!el)return
 let coarse=matchMedia?.('(pointer: coarse)')?.matches
 let vw=window.visualViewport?.width||innerWidth,vh=window.visualViewport?.height||innerHeight
 let dismissed=false;try{dismissed=sessionStorage.getItem('cb8rot')==='1'}catch{}
 el.hidden=!(coarse&&vh>vw&&!dismissed)
}
function dismissRotate8(){
 let el=$('rotate8');if(el)el.hidden=true
 try{sessionStorage.setItem('cb8rot','1')}catch{}
}
function initTouch8(){
 for(let id of ['restock','supply8'])bindTouch8($(id),supply)
 bindTouch8($('air88'),air88)
 bindTouch8($('dash'),dash)
 bindTouch8($('ult'),ult)
 bindTouch8($('act4'),spot4)
 bindTouch8($('scan4'),scan4)
 bindTouch8($('help'),pause)
 updateRotateHint8()
}

function dashCooldown8(){
 let base=Math.max(1.7,(own6(6)?2.0:2.8)-(own6(4)?.2:0)-(own6(13)?.1:0))
 if(v?.hotspot8?.kind==='pit'&&v.hotspot8.started)base*=.55
 return Math.max(.95,base)
}
function dashStart8(){
 v.dashSeq8=(v.dashSeq8||0)+1;v.dashActive8=true
 v.dashFrom8={x:p.x,y:p.y}
 // ORACLE: leave a 2.5s holographic taunt decoy at dash origin
 if(id===2){
  v.dashDecoy8={x:p.x,y:p.y,end:s.t+2.5}
  let near=s.foes.filter(e=>e.hp>0&&dist(e,p)<420).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,5)
  for(let e of near){beam(v.dashDecoy8,e,purple,4);damage(e,(34+s.lv*6)*v.damage,purple)}
 }
}
function dashTick8(dt){
 v.dashZones8=(v.dashZones8||[]).filter(z=>z.end>s.t)
 v.dashArcs8=(v.dashArcs8||[]).filter(a=>a.end>s.t)
 if(v.dashDecoy8&&v.dashDecoy8.end<=s.t)v.dashDecoy8=null
 for(let z of v.dashZones8){
  z.tick=(z.tick||0)-dt
  if(z.tick<=0){
   z.tick=.25
   for(let e of s.foes)if(e.hp>0&&dist(e,z)<z.r){e.vuln8=Math.max(e.vuln8||0,s.t+2.8);damage(e,(18+s.lv*3.5)*v.damage,'#ff8c38')}
  }
 }
 if(v.pulseFx8&&v.pulseFx8.end<=s.t)v.pulseFx8=null
 if(!v.dashActive8)return
 // During dash rush: invincible ram + knockback + clear touched enemy shots
 if(s.rush>0){
  let seq=v.dashSeq8,ram=(56+s.lv*9)*v.damage
  for(let e of s.foes.slice()){
   if(e.hp<=0||e.dashMark8===seq)continue
   if(dist(p,e)<e.r+56){
    e.dashMark8=seq
    if(!e.boss&&!e.fixed){let a=angle(p,e);e.kx=(e.kx||0)+cos(a)*460;e.ky=(e.ky||0)+sin(a)*460}
    let mult=e.pirate8?2.2:1
    damage(e,ram*mult,pilots[id][2]);burst(e,yellow,e.pirate8?10:4)
    if(e.pirate8){e.stunHook8=s.t+1.6;label(e,'⚡ 撞断钩索！',yellow)}
    if(v.hotspot8?.kind==='convoy'&&(e.raider8||e.pirate8))v.hotspot8.boost=Math.max(v.hotspot8.boost||0,s.t+2.5)
   }
  }
  s.shots=s.shots.filter(b=>{if(b.enemy&&dist(p,b)<76){v.dashCleared8=(v.dashCleared8||0)+1;burst(b,cyan,2);return false}return true})
  return
 }
 // Landing! Merged all-in-one shockwave (bullet clear + knockback + magnet + 1.8s fire overdrive + free volley + mech signature)
 v.dashActive8=false
 let from=v.dashFrom8||p,rad=own6(6)?290:230,cleared=v.dashCleared8||0;v.dashCleared8=0
 v.dashOverdrive8=s.t+1.8
 v.pulseFx8={x:p.x,y:p.y,start:s.t,end:s.t+.4,r:rad}
 let waveDmg=(52+s.lv*8)*v.damage
 for(let e of s.foes.slice()){
  if(e.hp<=0)continue
  if(dist(p,e)<rad){
   if(!e.boss&&!e.fixed){let a=angle(p,e);e.kx=(e.kx||0)+cos(a)*480;e.ky=(e.ky||0)+sin(a)*480}
   damage(e,waveDmg*(e.pirate8?1.6:1),pilots[id][2])
  }
 }
 s.shots=s.shots.filter(b=>{if(b.enemy&&dist(p,b)<rad+20){cleared++;burst(b,cyan,2);return false}return true})
 if(cleared>0){
  v.slow=Math.max(v.slow||0,s.t+.42);v.guarCrit8=Math.max(v.guarCrit8||0,s.t+2.0)
  s.dash*=.5;label(p,'⚡ 极限擦弹 · 必暴！',yellow)
 }
 for(let o of s.cores8||[])if(dist(p,o)<500){o.x=p.x;o.y=p.y}
 collect8()
 if(id===0){
  v.dashZones8.push({x:p.x,y:p.y,r:86,end:s.t+3.5,tick:0})
  if(v.dashZones8.length>4)v.dashZones8.shift()
 }else if(id===1){
  v.dashArcs8.push({x1:from.x,y1:from.y,x2:p.x,y2:p.y,end:s.t+.42})
  let dx=p.x-from.x,dy=p.y-from.y,len=Math.max(1,Math.hypot(dx,dy)),ux=dx/len,uy=dy/len
  for(let e of s.foes.slice()){
   if(e.hp<=0)continue
   let proj=(e.x-from.x)*ux+(e.y-from.y)*uy
   if(proj>=-30&&proj<=len+30&&Math.abs((e.x-from.x)*uy-(e.y-from.y)*ux)<e.r+44){
    damage(e,(115+s.lv*15)*v.damage,cyan);burst(e,cyan,6)
   }
  }
 }
 freeDashVolley8()
 s.shake=Math.max(s.shake,7);boom(p,rad,id,.38)
 tone7('sawtooth',148,44,.28,.19,0,0,'effects',1400);noise7(.18,.13,1050,180,'bandpass',1.1,0,0,'effects')
 if(cleared)label(p,'清弹 '+cleared+' · 攻速↑',cyan)
}
function autoBlast8(){
 if(!v||duel5()||v.blasting85)return
 v.autoBlastAt8??=40
 if(s.kills<v.autoBlastAt8)return
 v.autoBlastAt8=s.kills+40;v.blasting85=true
 let rad=320
 v.pulseFx8={x:p.x,y:p.y,start:s.t,end:s.t+.46,r:rad}
 for(let e of s.foes.slice())if(e.hp>0&&dist(p,e)<rad){
  if(!e.boss&&!e.fixed){let a=angle(p,e);e.x+=cos(a)*120;e.y+=sin(a)*120}
  damage(e,(85+s.lv*12)*v.damage,yellow)
 }
 s.shots=s.shots.filter(b=>!b.enemy||dist(p,b)>rad)
 for(let o of s.cores8||[]){o.x=p.x;o.y=p.y}
 collect8()
 s.shake=Math.max(s.shake,8);boom(p,rad,3,.48);braam7(58,.44,.16)
 v.blasting85=false;label(p,'40 连斩 · 自动清场吸金！',yellow)
}
function freeDashVolley8(){
 let targets=s.foes.filter(e=>e.hp>0).sort((a,b)=>dist(a,p)-dist(b,p))
 let aim=targets[0],a=aim?angle(p,aim):Math.atan2(p.dy,p.dx)
 let lv=Math.max(1,s.gun[id]||1),dmg=[14,68,24][id]*(1+(lv-1)*.42)*v.damage
 if(id===0){
  for(let j=-3;j<=3;j++)shot(p,a+j*.19,dmg*1.25,'#ffcb47')
 }else if(id===1){
  let end={x:p.x+cos(a)*1150,y:p.y+sin(a)*1150};beam(p,end,cyan,16)
  for(let e of targets){let d=dist(p,e),b=angle(p,e)-a;if(cos(b)>0&&Math.abs(sin(b)*d)<e.r+44)damage(e,dmg*1.3,cyan)}
 }else{
  for(let j=0;j<Math.min(6,targets.length);j++){beam(p,targets[j],purple,4);damage(targets[j],dmg*1.25,purple)}
 }
}
function drawActionFx8(){
 for(let z of v.dashZones8||[]){
  let f=clamp((z.end-s.t)/3.5,0,1)
  c.save();c.globalAlpha=.32*f
  c.fillStyle='#ff5a1f';c.beginPath();c.arc(z.x,z.y,z.r,0,tau);c.fill()
  c.globalAlpha=.75*f;ring(z.x,z.y,z.r,'#ffae42',2);ring(z.x,z.y,z.r*(.5+.25*sin(wall*9)),yellow,1.5)
  c.restore()
 }
 for(let a of v.dashArcs8||[]){
  let f=clamp((a.end-s.t)/.42,0,1)
  c.save();c.globalAlpha=f
  line(a.x1,a.y1,a.x2,a.y2,cyan,14*f);line(a.x1,a.y1,a.x2,a.y2,'#fff',4*f)
  let mx=(a.x1+a.x2)/2+sin(wall*60)*18,my=(a.y1+a.y2)/2+cos(wall*60)*18
  line(a.x1,a.y1,mx,my,yellow,3*f);line(mx,my,a.x2,a.y2,yellow,3*f)
  c.restore()
 }
 if(v.dashDecoy8?.end>s.t){
  let d=v.dashDecoy8,f=clamp((d.end-s.t)/2.5,0,1)
  c.save();c.globalAlpha=.55+.25*sin(wall*18)
  ring(d.x,d.y,34+10*sin(wall*10),purple,3);ring(d.x,d.y,58*f,'#c084ff66',2)
  c.drawImage(atlas,2*512,0,512,490,d.x-38,d.y-38,76,74)
  txt('全息分身',d.x,d.y-44,purple,13);c.restore()
 }
 if(v.pulseFx8?.end>s.t){
  let f=clamp((s.t-v.pulseFx8.start)/.42,0,1),r=30+f*v.pulseFx8.r
  c.save();c.globalAlpha=1-f
  ring(v.pulseFx8.x,v.pulseFx8.y,r,cyan,10*(1-f)+2)
  ring(v.pulseFx8.x,v.pulseFx8.y,r*.78,yellow,4*(1-f)+1)
  c.restore()
 }
}

// V8.3 • Procedural 6-Biome World & Themed Boss Arenas (0 new PNGs)
function biomeTick8(dt){
 if(duel5()){v.beltVx8=0;v.beltVy8=0;return}
 let zi=v.zone
 if(v.prevZone8!=null&&v.prevZone8!==zi&&s.t>3){
  v.zoneBanner8={z:zi,end:s.t+3.2}
  tone7('triangle',120+zi*22,220+zi*26,.22,.08,0,0,'alerts',1600)
 }
 v.prevZone8=zi
 let bx=Math.round(p.x/1400)*1400,by=Math.round(p.y/1100)*1100
 v.beltVx8=0;v.beltVy8=0
 // Zone 1 (Huaqiangbei): Overclock circle at biome center
 if(zi===1&&dist(p,{x:bx,y:by})<165){
  v.overclock8=s.t+.25
  if(s.t>(v.hqbWave8||0)){v.hqbWave8=s.t+5.5;wave(7,2)}
 }
 // Zone 3 (Yantian Port): Neon conveyor belt lanes along horizontal strips
 if(zi===3){
  let dy=p.y-by
  if(Math.abs(dy-210)<76){v.beltVx8=155}
  else if(Math.abs(dy+210)<76){v.beltVx8=-155}
 }
 // Zone 4 (LA Overseas Warehouse): Thermal surge halo at biome center
 if(zi===4&&dist(p,{x:bx,y:by})<175){v.laHot8=s.t+.25}
 // Zone 5 (Platform HQ / Darknet): Rotating red risk-audit scanner beam
 if(zi===5){
  let beamAng=(s.t*.55)%tau,pa=angle({x:bx,y:by},p),d=dist(p,{x:bx,y:by})
  let diff=Math.abs(Math.atan2(sin(pa-beamAng),cos(pa-beamAng)))
  if(d>45&&d<560&&diff<.16&&!paying5()&&s.inv<=0){
   v.risk=Math.min(99,v.risk+dt*2.4)
   if(s.t>(v.scanWarn8||0)){v.scanWarn8=s.t+2.2;label(p,'风控扫光 · 风险↑',red)}
  }
 }
}
function drawBiome8(){
 let gx0=Math.floor((p.x-W/2)/1400)-1,gx1=Math.ceil((p.x+W/2)/1400)+1
 let gy0=Math.floor((p.y-H/2)/1100)-1,gy1=Math.ceil((p.y+H/2)/1100)+1
 for(let gx=gx0;gx<=gx1;gx++)for(let gy=gy0;gy<=gy1;gy++){
  let cx=gx*1400,cy=gy*1100,zi=zoneIndex8(gx,gy),col=biomeColors8[zi]
  if(Math.abs(cx-p.x)>W/2+760||Math.abs(cy-p.y)>H/2+610)continue
  c.save()
  // Subtle biome ambient floor tint
  c.globalAlpha=.09;rect(cx-700,cy-550,1400,1100,col);c.globalAlpha=1
  // Neon Customs Border Lines
  c.strokeStyle=col+'77';c.lineWidth=3;c.setLineDash([24,18]);c.strokeRect(cx-700,cy-550,1400,1100);c.setLineDash([])
  // Sector landmark watermark & explicit buff label
  txt('SECTOR 0'+(zi+1)+' // '+areas[zi],cx,cy-486,col+'bb',22)
  txt(biomeMeta8[zi][0],cx,cy-456,'#ffffff88',14)
  if(zi===0){
   // Bantian cyber workstation grid
   c.strokeStyle='#45faff1f';c.lineWidth=1.5
   for(let k=-2;k<=2;k++){line(cx+k*240,cy-420,cx+k*240,cy+420,'#45faff1c',1.5);line(cx-520,cy+k*180,cx+520,cy+k*180,'#45faff1c',1.5)}
  }else if(zi===1){
   // Huaqiangbei motherboard traces + Overclock test ring
   c.strokeStyle='#3dffb835';c.lineWidth=2
   for(let k=-2;k<=2;k++){line(cx-460,cy+k*140,cx-180,cy+k*140,'#3dffb82e',2);line(cx+180,cy+k*140,cx+460,cy+k*140,'#3dffb82e',2)}
   ring(cx,cy,165,'#3dffb8aa',3);ring(cx,cy,145+10*sin(wall*4),'#3dffb844',2)
   c.globalAlpha=.14;c.fillStyle='#3dffb8';c.beginPath();c.arc(cx,cy,165,0,tau);c.fill();c.globalAlpha=1
   txt('⚡ 超频测试圈 · 攻速+25% 火力+15%',cx,cy-176,'#7affce',15)
  }else if(zi===2){
   // Yiwu amber cargo lanes (non-blocking visual aisles!)
   for(let k=-2;k<=2;k++){
    let ly=cy+k*175
    rect(cx-520,ly-18,1040,36,'#ffb84514')
    line(cx-520,ly-18,cx+520,ly-18,'#ffb84544',1.5);line(cx-520,ly+18,cx+520,ly+18,'#ffb84544',1.5)
   }
   txt('义乌货源带 · 本区补货采购八折 (−20%)',cx,cy+468,'#ffd27a',16)
  }else if(zi===3){
   // Yantian Port directional neon conveyor belts
   for(let dir of [1,-1]){
    let ly=cy+dir*210
    rect(cx-620,ly-72,1240,144,'#4eb8ff18')
    line(cx-620,ly-72,cx+620,ly-72,'#4eb8ff88',2);line(cx-620,ly+72,cx+620,ly+72,'#4eb8ff88',2)
    let shift=((wall*155*dir)%90+90)%90
    c.strokeStyle='#7ee0ffaa';c.lineWidth=3
    for(let x=-600+shift;x<600;x+=90){
     c.beginPath();c.moveTo(cx+x-dir*14,ly-28);c.lineTo(cx+x+dir*14,ly);c.lineTo(cx+x-dir*14,ly+28);c.stroke()
    }
    txt(dir>0?'▶▶ 盐田快线传送带 (顺行加速 · 海运−30%) ▶▶':'◀◀ 盐田快线传送带 (顺行加速 · 海运−30%) ◀◀',cx,ly-82,'#8fe8ff',14)
   }
  }else if(zi===4){
   // LA Overseas Warehouse thermal grid + hot order halo
   ring(cx,cy,175,'#ff5e7ebb',3);ring(cx,cy,150+12*sin(wall*5),'#ffd86b55',2)
   c.globalAlpha=.14;c.fillStyle='#ff5e7e';c.beginPath();c.arc(cx,cy,175,0,tau);c.fill();c.globalAlpha=1
   txt('🔥 洛杉矶爆单光环 · 转化+35% 售价+25%',cx,cy-186,'#ff9fb2',15)
  }else if(zi===5){
   // Platform HQ / Darknet rotating red audit scanner beam
   let a=(s.t*.55)%tau
   c.save();c.translate(cx,cy);c.rotate(a)
   c.fillStyle='#ff265735';c.beginPath();c.moveTo(0,0);c.arc(0,0,560,-.15,.15);c.closePath();c.fill()
   line(0,0,560,0,'#ff4068cc',3);c.restore()
   ring(cx,cy,560,'#c084ff44',2)
   txt('⚠ 风控扫光 · 避开红光（本区击杀美金 ×2）',cx,cy-570,'#ff8ba3',15)
  }
  c.restore()
 }
}
function bossArena8(){
 let side=s.boss?.side??0,cx=p.x,cy=p.y
 let bg=['#0c1224','#1d0816','#061926','#1c1308','#061428','#191204','#24050e','#130824'][side]||'#091020'
 let acc=['#ffd86b','#ff4262','#50eeff','#ff9b38','#42b4ff','#ffe45e','#ff3050','#c084ff'][side]||cyan
 rect(cx-W/2-80,cy-H/2-80,W+160,H+160,bg)
 let ox=Math.round(p.x/500)*500,oy=Math.round(p.y/500)*500
 c.save();c.strokeStyle=acc+'26';c.lineWidth=1.5
 for(let i=-3;i<=3;i++){line(ox+i*140,cy-H,ox+i*140,cy+H,acc+'22',1.5);line(cx-W,oy+i*140,cx+W,oy+i*140,acc+'22',1.5)}
 // Boss-centered thematic duel geometry
 let b=s.boss||p
 for(let r of [180,320,480]){ring(b.x,b.y,r,acc+'44',2)}
 if(side===1||side===5){
  // Octagon neon cage
  c.beginPath()
  for(let k=0;k<8;k++){let a=k*tau/8+wall*.15;c[k?'lineTo':'moveTo'](b.x+cos(a)*410,b.y+sin(a)*410)}
  c.closePath();c.strokeStyle=acc+'99';c.lineWidth=4;c.stroke()
 }else if(side===3){
  // Yiwu factory dual conveyor rails
  let sh=((wall*140)%80+80)%80
  for(let dy of [-170,170]){
   rect(b.x-540,b.y+dy-30,1080,60,'#ff9b3818')
   for(let x=-520+sh;x<520;x+=80)line(b.x+x,b.y+dy-26,b.x+x+20,b.y+dy+26,'#ff9b3855',3)
  }
 }else if(side===4){
  // Amazon Prime smile arc
  c.beginPath();c.arc(b.x,b.y-40,290,.25*Math.PI,.75*Math.PI);c.strokeStyle='#ffaa3399';c.lineWidth=8;c.stroke()
 }else if(side===6||side===2){
  // Audit / Patent courtroom cross-lasers
  for(let k=0;k<4;k++){let a=k*Math.PI/2+wall*.22;line(b.x,b.y,b.x+cos(a)*480,b.y+sin(a)*480,acc+'55',2)}
 }
 txt('DUEL ARENA  //  '+(guards[side]||'BOSS'),b.x,b.y-335,acc+'99',18)
 c.restore()
}

// V8.3 • Strong Directional Guidance (Compass + Sky Pillars + Guide Line) & Dual Dynamic Hotspots
function stage1Rate8(){
 return v.qStage8===0&&v.stage1Zone8&&dist(p,v.stage1Zone8)<v.stage1Zone8.r+14?2.5:1
}
function primaryObjective8(){
 if(!s||duel5())return null
 const gate=gatePoint85()
 if(gate&&!s.boss)return {x:gate.x,y:gate.y,col:yellow,label:'BSR #'+ranks[v.cycle]+' '+guards[v.cycle],short:'♛#'+ranks[v.cycle],reward:'击破晋级',prio:0,gate85:true}
 if(v.rescue87?.wait<=0&&!s.boss){
  const q=v.rescue87
  return {x:q.x,y:q.y,col:red,label:'营救'+fleet87[q.i][0],short:'SOS 营救',reward:'击破海盗头目',prio:1,sos87:true}
 }
 if(v.thief?.hp>0)return {x:v.thief.x,y:v.thief.y,col:red,label:'追回诈骗款',short:'☠追回',reward:'退款+火力',prio:0}
 if(office.task)return {x:office.task.x,y:office.task.y,col:yellow,label:'现场 '+office.task.k,short:'!'+office.task.k,reward:'限时任务',prio:1}
 if(v.hotspot8){
  let h=v.hotspot8
  if(h.kind==='pit')return {x:h.x,y:h.y,col:h.amped?'#ff4560':'#ff8a38',label:h.amped?'LD黄金坑 ×3 贪婪加码':'LD 黄金坑',short:'⚡黄金坑',reward:h.amped?'扛满8s爆×3':'站5s保底/8s×3',prio:2,hot:true}
  return {x:h.x,y:h.y,col:green,label:'美森快船护航',short:'🚢快船护航',reward:'护送到港爆仓',prio:2,hot:true}
 }
 let st=v.qStage8||0
 if(st===0&&v.stage1Zone8)return {x:v.stage1Zone8.x,y:v.stage1Zone8.y,col:yellow,label:'首单爆单圈',short:'★首单爆单圈',reward:'+$350 +40件',prio:3}
 if(st===1){
  let hire=v.points.filter(o=>o.type===0&&o.n===6).sort((a,b)=>dist(a,p)-dist(b,p))[0]
  if(hire)return {x:hire.x,y:hire.y,col:green,label:'招聘市场',short:'招 招聘市场',reward:'招队友+2盾',prio:3}
 }
 if(v.target&&v.points.includes(v.target))return {x:v.target.x,y:v.target.y,col:cyan,label:name4(v.target),short:'★'+name4(v.target).slice(0,5),reward:'已导航',prio:4}
 let hire=v.staff.length<3&&v.points.filter(o=>o.type===0&&o.n===6).sort((a,b)=>dist(a,p)-dist(b,p))[0]
 if(hire)return {x:hire.x,y:hire.y,col:green,label:'招聘市场',short:'招 招聘市场',reward:'招队友',prio:5}
 return null
}
function secondaryObjective8(prim){
 if(!s||duel5()||prim?.gate85)return null
 let list=[]
 if(v.hotspot8&&!prim?.hot){
  let h=v.hotspot8
  list.push({x:h.x,y:h.y,col:h.kind==='pit'?'#ff6b45':green,short:h.kind==='pit'?'⚡黄金坑':'🚢快船',reward:h.kind==='pit'?'爆单对赌':'护航撒钱'})
 }
 let st=v.qStage8||0
 if(st===0&&v.stage1Zone8&&prim?.short!=='★首单爆单圈'){
  list.push({x:v.stage1Zone8.x,y:v.stage1Zone8.y,col:yellow,short:'★首单圈',reward:'+$350'})
 }
 if(st===1&&prim?.short!=='招 招聘市场'){
  let hire=v.points.filter(o=>o.type===0&&o.n===6).sort((a,b)=>dist(a,p)-dist(b,p))[0]
  if(hire)list.push({x:hire.x,y:hire.y,col:green,short:'招 招聘',reward:'招队友'})
 }
 return list[0]||null
}
function drawHoloGuide8(x1,y1,x2,y2,col,fade,compact){
 let dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)
 if(len<24||fade<=.02)return
 let ux=dx/len,uy=dy/len,px=-uy,py=ux,a=Math.atan2(dy,dx)
 let pulse=.5+.5*sin(wall*7)
 c.save()
 // 1. Wide luminous cyber runway corridor glow
 c.lineCap='round'
 c.strokeStyle=col;c.lineWidth=compact?14:24;c.globalAlpha=(.15+.07*pulse)*fade
 c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
 // 2. Twin high-speed side rails (cyber runway borders)
 let off=compact?5:8.5
 c.lineWidth=1.8;c.globalAlpha=.54*fade
 c.setLineDash([16,14]);c.lineDashOffset=-wall*195
 c.beginPath()
 c.moveTo(x1+px*off,y1+py*off);c.lineTo(x2+px*off,y2+py*off)
 c.moveTo(x1-px*off,y1-py*off);c.lineTo(x2-px*off,y2-py*off)
 c.stroke()
 // 3. Center high-voltage core energy filament
 c.strokeStyle='#ffffff';c.lineWidth=compact?1.4:2.2;c.globalAlpha=(.34+.16*pulse)*fade
 c.setLineDash([22,24]);c.lineDashOffset=-wall*260
 c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
 c.setLineDash([])
 // 4. High-speed flowing neon chevrons (>>>) racing toward the target
 let step=compact?42:46,speed=245,shift=(wall*speed)%step
 let maxDraw=Math.min(len-14,compact?680:1150)
 let sz=compact?8:11.5
 for(let distOn=shift+12;distOn<maxDraw;distOn+=step){
  let cx=x1+ux*distOn,cy=y1+uy*distOn
  let wave=.55+.45*sin(wall*10-distOn*.028)
  let edgeFade=clamp(Math.min(distOn/40,(len-distOn)/48),0,1)
  c.save();c.translate(cx,cy);c.rotate(a)
  // Colored outer neon chevron
  c.strokeStyle=col;c.lineWidth=compact?3.2:4.2;c.lineJoin='miter';c.globalAlpha=(.48+.46*wave)*fade*edgeFade
  c.beginPath();c.moveTo(-sz,-sz*.86);c.lineTo(sz*.55,0);c.lineTo(-sz,sz*.86);c.stroke()
  // Crisp bright white inner core chevron
  c.strokeStyle='#ffffff';c.lineWidth=compact?1.2:1.6;c.globalAlpha=(.35+.55*wave)*fade*edgeFade
  c.beginPath();c.moveTo(-sz*.82,-sz*.68);c.lineTo(sz*.42,0);c.lineTo(-sz*.82,sz*.68);c.stroke()
  c.restore()
 }
 // 5. Subtle pulsing target anchor ring at destination
 if(!compact){
  let tr=16+((wall*42)%22)
  c.strokeStyle=col;c.lineWidth=2.2;c.globalAlpha=(1-(tr-16)/22)*.55*fade
  c.beginPath();c.arc(x2,y2,tr,0,tau);c.stroke()
 }
 c.restore()
}
function compass8(){
 if(!s||duel5()||state!=='play')return
 let prim=primaryObjective8()
 if(!prim)return
 let d=dist(p,prim),a=angle(p,prim),r=56
 let fade=clamp((d-95)/75,0,1)
 if(fade<=.02)return
 // Upgraded dynamic neon holo-runway guide straight to active objective
 drawHoloGuide8(p.x+cos(a)*(r+14),p.y+sin(a)*(r+14),prim.x,prim.y,prim.col,fade,false)
 c.save()
 // Double-layered luminous under-foot compass arc
 let pulse=.5+.5*sin(wall*7)
 c.globalAlpha=(.22+.12*pulse)*fade
 c.beginPath();c.arc(p.x,p.y,r,a-.82,a+.82);c.strokeStyle=prim.col;c.lineWidth=8;c.stroke()
 c.globalAlpha=.82*fade
 c.beginPath();c.arc(p.x,p.y,r,a-.74,a+.74);c.strokeStyle=prim.col;c.lineWidth=2.8;c.stroke()
 // Sharp glowing directional arrowhead on compass rim
 c.globalAlpha=.96*fade
 c.save();c.translate(p.x+cos(a)*(r+7),p.y+sin(a)*(r+7));c.rotate(a)
 poly(prim.col,16,0,-7,-10,-2,0,-7,10)
 poly('#ffffff',10,0,-4,-5,-1,0,-4,5);c.restore()
 // High-contrast pill distance readout
 let lx=p.x+cos(a)*(r+32),ly=p.y+sin(a)*(r+32)
 let label=Math.round(d)+'m'
 c.globalAlpha=.88*fade
 c.fillStyle='#04111ed8';c.strokeStyle=prim.col;c.lineWidth=1.4
 c.fillRect(lx-22,ly-9,44,18);c.strokeRect(lx-22,ly-9,44,18)
 txt(label,lx,ly+4,prim.col,12)
 // Secondary dot on compass if another objective coexists
 let sec=secondaryObjective8(prim)
 if(sec&&dist(p,sec)>140){
  let sa=angle(p,sec)
  c.globalAlpha=.82
  c.save();c.translate(p.x+cos(sa)*(r+4),p.y+sin(sa)*(r+4));c.rotate(sa)
  poly(sec.col,9,0,-4,-5,-1,0,-4,5);c.restore()
 }
 // When convoy is locked by pirates, pull a vivid crimson targeting laser to nearest pirate
 if(!prim.gate85&&v.hotspot8?.kind==='convoy'){
  let pir=s.foes.filter(e=>e.hp>0&&e.pirate8&&e.pirateCid8===v.hotspot8.cid).sort((a,b)=>dist(a,p)-dist(b,p))[0]
  if(pir){
   let pa=angle(p,pir)
   c.strokeStyle='#ff3358';c.lineWidth=2.6;c.globalAlpha=.85;c.setLineDash([10,8]);c.lineDashOffset=-wall*175
   c.beginPath();c.moveTo(p.x+cos(pa)*46,p.y+sin(pa)*46);c.lineTo(pir.x,pir.y);c.stroke();c.setLineDash([])
  }
 }
 c.restore()
}
function reserveFoeBudget8(need){
 let maxCap=cap()
 if(s.foes.length+need<=maxCap)return
 let rem=s.foes.length+need-maxCap,minDist=Math.max(W,H)*.56
 let far=s.foes.filter(e=>e.hp>0&&!e.boss&&!e.unit&&!e.mods7&&!e.pirate8&&!e.pitMob8&&!e.tro&&!e.corp&&!e.scam8&&!e.sos87&&dist(e,p)>minDist).sort((a,b)=>dist(b,p)-dist(a,p))
 for(let i=0;i<Math.min(rem,far.length);i++)far[i].hp=0
 s.foes=s.foes.filter(e=>e.hp>0)
}
function freezeHotspot8(dt){
 let h=v.hotspot8
 if(h){
  h.end+=dt
  if(h.waveAt)h.waveAt+=dt
  if(h.raidAt)h.raidAt+=dt
  if(h.boost)h.boost+=dt
  if(h.blockUntil)h.blockUntil+=dt
 }
 if(v.nextHotspot8)v.nextHotspot8+=dt
}
function spawnHotspot8(){
 let seq=(v.hotspotSeq8=(v.hotspotSeq8||0)+1)
 let kind=seq%2===1?'pit':'convoy'
 let a=rand(tau)
 if(kind==='pit'){
  let r=660+rand(140)
  v.hotspot8={kind:'pit',cid:seq,x:p.x+cos(a)*r,y:p.y+sin(a)*r,r:114,hold:0,elapsed:0,limit:8,started:false,stage1Done:false,wave2Done:false,coyote:0,kills:0,burstQ:[],burstAt:0,end:s.t+42}
  ticket6('⚡ LD 黄金坑现身！','顺着全息跑道奔袭进圈 · 瞬间爆发大怪潮 · 8 秒上限拿 ×3 大奖！',9,'HOTSPOT  /  8秒极速爆单')
 }else{
  let r=520+rand(100),sx=p.x+cos(a)*r,sy=p.y+sin(a)*r,da=a+(rand(1)-.5)*1.05
  let tx=sx+cos(da)*760,ty=sy+sin(da)*760
  v.hotspot8={kind:'convoy',cap87:nextCaptain87(),cid:seq,x:sx,y:sy,sx,sy,tx,ty,hp:100,maxHp:100,end:s.t+56,wavesDone:0,totalPirates:0,killedPirates:0,boost:0,blockUntil:0,ang:angle({x:sx,y:sy},{x:tx,y:ty})}
  ticket6('🚢 '+fleet87[v.hotspot8.cap87][0]+' 请求护航','护航驶向 FBA 卸货港 · 击败随机劫船海盗解锁加速，到港有神秘惊喜！',9,'HOTSPOT  /  美森快船护航')
 }
}
function triggerPitBurst8(h,big){
 let total=big?(lite?24:42):(lite?10:16)
 reserveFoeBudget8(total+3)
 h.burstQ=big?[{n:Math.round(total*.4),r1:195,r2:255,ks:[0,1],hpMul:.75},{n:Math.round(total*.38),r1:265,r2:335,ks:[4,7,6,1],hpMul:.88},{n:Math.round(total*.22),r1:340,r2:410,ks:[3,5,4],hpMul:1,elites:lite?1:2}]:[{n:total,r1:230,r2:340,ks:[1,4,7,0],hpMul:.85,elites:1}]
 h.burstAt=s.t
 if(big){
  s.dash=0;s.surge=Math.max(s.surge,3.2);s.shake=10
  boom(h,290,3,.52);braam7(54,.65,.22)
  notice('🔥 秒杀流量狂潮来袭！8 秒硬上限 · 冲刺冷却减半，狂砍清屏！',2.6)
 }
}
function flushPitBurst8(h){
 if(!h.burstQ?.length||s.t<h.burstAt)return
 h.burstAt=s.t+.18
 let b=h.burstQ.shift()
 for(let i=0;i<b.n&&s.foes.length<cap()+12;i++){
  let ang=i*tau/b.n+rand(.22),rad=b.r1+rand(b.r2-b.r1)
  let e=spawn(ang,rad,pick3(b.ks))
  e.x=h.x+cos(ang)*rad;e.y=h.y+sin(ang)*rad;e.pitMob8=true
  if(b.hpMul&&b.hpMul!==1){e.hp=e.max*=b.hpMul}
 }
 for(let j=0;j<(b.elites||0);j++){
  let ang=rand(tau),rad=330+rand(60)
  let e=spawn(ang,rad,pick3([3,4,5])),m=Math.floor(rand(10))
  e.x=h.x+cos(ang)*rad;e.y=h.y+sin(ang)*rad;e.pitMob8=true
  e.mods7=[m];e.shield7=m===0?6:0;e.facing7=angle(e,p);e.hp=e.max*=2.1;e.r=m===7?36:25
 }
}
function spawnConvoyPirates8(h,waveIdx){
 let cnt1=waveIdx===1?2:(Math.random()<.5?2:3)
 let cnt2=waveIdx===2?1:(waveIdx===3&&Math.random()<.65?1:0)
 reserveFoeBudget8(cnt1+cnt2+2)
 let pwr=playerPower8()
 for(let i=0;i<cnt1;i++){
  let a=h.ang+(i%2?1.2:-1.2)+(rand(.5)-.25),rad=245+rand(45)
  let e=spawn(a,rad,4)
  e.x=h.x+cos(a)*rad;e.y=h.y+sin(a)*rad
  e.pirate8=1;e.pirateCid8=h.cid;e.raider8=true;e.orbitDir8=i%2?1:-1
  e.hp=e.max=Math.round(Math.max(220*(1+s.lv*.13),pwr*.82))
  e.r=24;e.speed=128
  h.totalPirates++
 }
 for(let i=0;i<cnt2;i++){
  let a=h.ang+(rand(1)-.5)*1.6,rad=270
  let e=spawn(a,rad,5)
  e.x=h.x+cos(a)*rad;e.y=h.y+sin(a)*rad
  e.pirate8=2;e.pirateCid8=h.cid;e.raider8=true;e.orbitDir8=1
  e.hp=e.max=Math.round(Math.max(620*(1+s.lv*.15),pwr*2.15))
  e.r=34;e.speed=108;e.cd=1.4
  h.totalPirates++
 }
 h.blockUntil=s.t+16
 tone7('sawtooth',192,86,.32,.18,0,0,'alerts',900)
 notice('☠ 第 '+waveIdx+' 波海盗快艇劫船！击破锁船海盗解锁推进！',2.6)
}
function onPirateKill8(e){
 let h=v.hotspot8
 let isBoss=e.pirate8===2
 s.money+=isBoss?240:95
 spawnCore8(e.x,e.y,isBoss?2:1)
 label(e,isBoss?'☠ 海盗头目击沉 +$240':'☠ 海盗快艇击沉 +$95',yellow)
 if(isBoss)point4(5,angle(p,e),Math.min(180,dist(p,e))).grade=3
 if(!h||h.kind!=='convoy'||h.cid!==e.pirateCid8)return
 h.killedPirates=(h.killedPirates||0)+1
 let left=s.foes.filter(f=>f!==e&&f.hp>0&&f.pirate8&&f.pirateCid8===h.cid).length
 if(left===0){
  v.freeze5=Math.max(v.freeze5||0,wall+.04)
  boom(h,260,1,.52);braam7(64,.55,.2)
  h.boost=s.t+4.0;h.hp=Math.min(h.maxHp,h.hp+15);h.blockUntil=0
  s.money+=220;boostRank6(.04);s.dash=0
  notice('⛓ 钩索全断 · 赏金 +$220 · 冲刺已刷新 · 快船全速突进！',2.4)
 }
}
function navigator85(perfect,h){
 v.kissBuff8=s.t+8
 s.surge=Math.max(s.surge,8)
 for(let a of v.team)a.mood=clamp((a.mood??75)+15,0,100)
 comm87(captain87(h),'sail','+$750 · 库存 +120 · 护盾 +2'+(perfect?' · 物流 −8% · 传奇箱':''))
 if(v.route87?.step===2){
  v.route87.step=3;s.money+=300
  ticket6('供应链 3/5 · 护航成功','+$300 · 前往洛杉矶',9)
 }
}
function hotspotTick8(dt){
 if(duel5()||paying5()||state!=='play')return
 // Stage 1 First-Order Surge Zone (spawns further away so player follows holo-runway)
 if((v.qStage8||0)===0&&!v.stage1Zone8&&s.t>=2.5){
  let a=rand(tau),r0=560+rand(90)
  v.stage1Zone8={x:p.x+cos(a)*r0,y:p.y+sin(a)*r0,r:108,hold:0,need:5.0}
  notice('★ 首单爆单圈已开启 · 顺着霓虹光轨跑过去站 5 秒起飞',2.6)
 }
 if(v.stage1Zone8&&(v.qStage8||0)===0){
  let z=v.stage1Zone8
  if(dist(p,z)<z.r+14){
   z.hold+=dt
   if(z.hold>=z.need){
    v.stage1Zone8=null;v.qStage8=1
    s.money+=350;cargo(40);s.surge=Math.max(s.surge,4);spawnCore8(p.x+36,p.y,1)
    braam7(64,.5,.16);boom(p,220,3,.5)
    ticket6('首单起飞完成！','+$350 · +40 件 · 全息光轨已自动指向【招聘市场】',9,'QUEST  /  1/5')
   }
  }
 }
 // Dual Dynamic Hotspots (every 45s after t>=28s)
 rescueTick87(dt)
 if(!v.rescue87&&!v.hotspot8&&!s.boss&&s.t>=(v.nextHotspot8??28))spawnHotspot8()
 let h=v.hotspot8
 if(!h)return
 if(h.kind==='pit'){
  if(!h.started&&s.t>h.end){
   ticket6('LD 黄金坑已结束','错过本轮秒杀坑 · 45 秒后刷新下个热点',-2,'HOTSPOT  /  超时')
   v.hotspot8=null;v.nextHotspot8=s.t+45;return
  }
  let inside=dist(p,h)<h.r+16
  if(inside&&!h.started){
   h.started=true;h.elapsed=0;h.hold=0;h.end=s.t+h.limit
   triggerPitBurst8(h,true)
  }
  if(h.started){
   flushPitBurst8(h)
   h.elapsed+=dt
   if(inside){h.coyote=.35;h.hold+=dt}
   else if(h.coyote>0){h.coyote-=dt;h.hold+=dt}
   if(h.elapsed>=4.0&&!h.wave2Done){h.wave2Done=true;triggerPitBurst8(h,false)}
   if(h.hold>=4.2&&!h.stage1Done){
    h.stage1Done=true;s.money+=300;cargo(30);s.dash=0
    label(p,'⚡ 阶段赏金 +$300 · 冲刺刷新！',yellow)
   }
   // Hard 8.0s cap! Always resolves cleanly at <= 8s!
   if(h.elapsed>=h.limit||h.hold>=7.2){
    let full=h.hold>=6.4,mid=h.hold>=3.8
    v.hotspot8=null;v.nextHotspot8=s.t+45
    if(full){
     // Massive golden supernova clear!
     boom(h,460,3,.65);s.shake=14;braam7(54,.85,.26);impact5(5)
     for(let e of s.foes)if(e.hp>0&&!e.boss&&dist(e,h)<480)damage(e,e.max*2,yellow)
     s.money+=950;cargo(70);s.surge=Math.max(s.surge,6);s.boost=Math.max(s.boost,6);boostRank6(.18)
     point4(5,rand(tau),95).grade=4
     ticket6('🎰 LD 黄金坑 8秒满贯 ×3！','+$950 · +70 件 · 传奇宝箱 · BSR 飙升 18% · 黄金清屏！',9,'HOTSPOT  /  ×3 满贯')
     gossip8('亚马逊运营互助群','大卖阿伟：卧槽兄弟 8 秒硬扛百怪把 LD 秒杀坑打穿了？求带选品！')
    }else if(mid){
     boom(h,260,3,.5);braam7(64,.55,.18);impact5(3)
     s.money+=450;cargo(40);boostRank6(.10);point4(5,rand(tau),95).grade=3
     ticket6('⚡ LD 黄金坑稳健收割！','+$450 · +40 件 · 史诗宝箱 · BSR +10%',9,'HOTSPOT  /  8秒结算')
    }else{
     s.money+=220;cargo(20);braam7(68,.4,.14)
     ticket6('⚡ LD 黄金坑保底补贴','+$220 · +20 件 · 下次顶满 8 秒冲 ×3 满贯！',9,'HOTSPOT  /  8秒结算')
    }
   }
  }
 }else{
  // Convoy escort with random pirate waves & locking laser hooks
  if(s.t>h.end){
   for(let e of s.foes)if(e.pirateCid8===h.cid){e.pirate8=0;e.raider8=false;e.pirateCid8=0}
   if(!helped87(h))return missed87(h)
   comm87(captain87(h),'fail','超时未抵港 · 船员撤离')
   ticket6('美森快船延误','超时未抵港 · 下次速清海盗贴身护航',-2,'HOTSPOT  /  超时')
   v.hotspot8=null;v.nextHotspot8=s.t+45;return
  }
  let near=dist(p,h)<180,ang=h.ang=angle(h,{x:h.tx,y:h.ty})
  if(near)h.escort87=(h.escort87||0)+dt
  let totalD=Math.max(1,dist({x:h.sx,y:h.sy},{x:h.tx,y:h.ty})),remD=dist(h,{x:h.tx,y:h.ty})
  let prog=clamp(1-remD/totalD,0,1)
  // Trigger 3 pirate ambush waves along route (18% / 52% / 80%)
  let thresh=[.18,.52,.80]
  if(h.wavesDone<3&&h.intel88!==h.wavesDone&&prog>thresh[h.wavesDone]-.12&&bond88(career5.log87?.[h.cap87])>=3){
   h.intel88=h.wavesDone;tip85(fleet87[h.cap87][0]+' 来讯 · 前方第 '+(h.wavesDone+1)+' 波海盗，准备冲刺！')
  }
  if(h.wavesDone<3&&prog>=thresh[h.wavesDone]){
   h.wavesDone++;spawnConvoyPirates8(h,h.wavesDone)
  }
  let pirates=s.foes.filter(e=>e.hp>0&&e.pirate8&&e.pirateCid8===h.cid)
  // 16s anti-softlock Coast Guard safety net
  if(pirates.length&&h.blockUntil&&s.t>h.blockUntil){
   for(let e of pirates){boom(e,110,1,.4);e.hp=0}
   pirates=[];h.blockUntil=0;notice('⚓ 盐田海警支援炮清场 · 快船恢复航行！',2.2)
  }
  let hooked1=0,hooked2=0
  for(let e of pirates){
   let hooked=dist(e,h)<225&&!(e.stunHook8>s.t)
   e.hooked8=hooked
   if(hooked){if(e.pirate8===2)hooked2++;else hooked1++}
  }
  let locked=hooked2>=1||hooked1>=2
  h.locked8=locked;h.pirateCount8=pirates.length
  let spd=(near?88:42)*((h.boost||0)>s.t?1.85:1)
  if(locked)spd=0
  else if(hooked1===1)spd*=.3
  // Cannot dock while pirates remain alive
  if(remD<74&&pirates.length>0)spd=0
  h.x+=cos(ang)*spd*dt;h.y+=sin(ang)*spd*dt
  // Capped hull damage per frame (never instakills)
  let hitters=0
  for(let e of s.foes)if(e.hp>0&&dist(e,h)<56)hitters++
  let dps=Math.min(14,hooked1*2.4+hooked2*4.2+hitters*(near?2.2:5.2))*(near?.55:1)
  if(dps>0){h.hp-=dps*dt;if(Math.random()<.1)burst(h,red,2)}
  if(h.hp<=0){
   for(let e of pirates){e.pirate8=0;e.raider8=false;e.pirateCid8=0}
   v.hotspot8=null;v.nextHotspot8=s.t+45
   if(!helped87(h))return missed87(h)
   comm87(captain87(h),'fail','打捞 25 件 · 保险 $150')
   cargo(25);s.money+=150
   ticket6('货柜翻车 · 喜提不可售库存！','快船被海盗击沉，打捞回 25 件滞销货 + $150 保险残值',-2,'HOTSPOT  /  护航翻车')
   return
  }
  if(remD<56&&pirates.length===0){
   if(!helped87(h))return missed87(h)
   let perfect=h.killedPirates>0&&h.killedPirates===h.totalPirates&&h.wavesDone===3
   v.hotspot8=null;v.nextHotspot8=s.t+45
   s.money+=750;cargo(120);s.shield+=2;boostRank6(.12)
   if(perfect){v.ship*=.92;point4(5,rand(tau),105).grade=4}
   braam7(60,.75,.22);impact5(4)
   ticket6(perfect?'美森 · 完美护航':'美森 · 准时入仓','士气 +15 · 爆单 8 秒'+(perfect?' · 物流 −8% · 传奇箱':''),9,'护航谢礼')
   navigator85(perfect,h)
  }
 }
}
function drawBeaconPillar8(x,y,col,r,title,sub,opts={}){
 let col2=opts.col2||(col===green?cyan:col===yellow?cyan:'#edff32')
 c.save()
 // 1. Rich tri-tone radial cyber floor aura (ultra-light, no shadowBlur)
 let rg=c.createRadialGradient(x,y,r*.08,x,y,r*1.22)
 rg.addColorStop(0,'#ffffff48');rg.addColorStop(.32,col+'52');rg.addColorStop(.72,col2+'26');rg.addColorStop(1,col+'00')
 c.fillStyle=rg;c.beginPath();c.arc(x,y,r*1.22,0,tau);c.fill()
 // 2. Additive neon geometric star-array (dual counter-rotating cyber magic circles)
 c.save();c.translate(x,y);c.globalCompositeOperation='lighter'
 // Two expanding pulse ripples
 for(let k=0;k<2;k++){
  let f=((wall*.85+k*.5)%1),rr=r*(.28+f*.86)
  c.strokeStyle=k?col2:col;c.lineWidth=2.6*(1-f)+.8;c.globalAlpha=(1-f)*.72
  c.beginPath();c.arc(0,0,rr,0,tau);c.stroke()
 }
 c.globalAlpha=1
 // Sweeping holographic radar beam
 let sa=wall*2.4
 c.fillStyle=col+'2c';c.beginPath();c.moveTo(0,0);c.arc(0,0,r,sa,sa+.95);c.closePath();c.fill()
 // Outer segmented glowing ring + 12 rune ticks
 c.save();c.rotate(wall*.65)
 c.strokeStyle=col;c.lineWidth=4;c.setLineDash([24,10]);c.beginPath();c.arc(0,0,r,0,tau);c.stroke();c.setLineDash([])
 c.strokeStyle=col2+'cc';c.lineWidth=1.8;c.beginPath();c.arc(0,0,r*1.08,0,tau);c.stroke()
 for(let i=0;i<12;i++){
  let a=i*tau/12,px=cos(a)*r,py=sin(a)*r
  c.fillStyle=i%3?'#ffffffcc':col2;c.fillRect(px-2.2,py-2.2,4.4,4.4)
 }
 c.restore()
 // Counter-rotating interlaced cyber 8-point star (two beveled squares)
 c.save();c.rotate(-wall*1.1)
 for(let rot of [0,Math.PI/4]){
  c.save();c.rotate(rot)
  let s1=r*.58
  c.strokeStyle=rot?col2+'cc':col+'dd';c.lineWidth=2.2
  c.strokeRect(-s1,-s1,s1*2,s1*2)
  c.restore()
 }
 // Inner glowing diamond core ring
 c.strokeStyle='#ffffffaa';c.lineWidth=1.6;c.beginPath();c.arc(0,0,r*.36,0,tau);c.stroke()
 c.restore()
 // 4 orbiting holographic crystal beacons + pulsing mechanical corner brackets
 let bOff=r*.96+sin(wall*6)*6
 for(let i=0;i<4;i++){
  let ba=i*Math.PI/2+wall*.45,bx=cos(ba)*(r+14),by=sin(ba)*(r+14)
  poly(i%2?col2:col,bx,by-9,bx+6,by,bx,by+9,bx-6,by)
  poly('#ffffffcc',bx,by-4,bx+2.5,by,bx,by+4,bx-2.5,by)
  c.save();c.rotate(i*Math.PI/2+Math.PI/4)
  c.strokeStyle=col;c.lineWidth=3.4
  c.beginPath();c.moveTo(bOff-14,-12);c.lineTo(bOff,-12);c.lineTo(bOff,12);c.lineTo(bOff-14,12);c.stroke()
  c.restore()
 }
 c.restore()
 // 3. Multi-layer ascending holographic sky beam + twin helix light ribbons
 let g=c.createLinearGradient(x,y-480,x,y)
 g.addColorStop(0,col+'00');g.addColorStop(.52,col+'2a');g.addColorStop(1,col+'6e')
 c.fillStyle=g;c.fillRect(x-r*.42,y-480,r*.84,480)
 let g2=c.createLinearGradient(x,y-360,x,y)
 g2.addColorStop(0,'#ffffff00');g2.addColorStop(1,'#ffffff66')
 c.fillStyle=g2;c.fillRect(x-r*.11,y-360,r*.22,360)
 // Twin ascending sine helix ribbons inside the pillar (lightweight 10-point polyline)
 for(let side of [0,Math.PI]){
  c.strokeStyle=side?col2+'99':col+'bb';c.lineWidth=2.2;c.beginPath()
  for(let k=0;k<=10;k++){
   let hy=y-k*34,hx=x+sin(wall*5+k*.65+side)*r*.38*(1-k*.05)
   if(!k)c.moveTo(hx,hy);else c.lineTo(hx,hy)
  }
  c.stroke()
 }
 for(let i=0;i<6;i++){
  let py=y-((wall*150+i*76)%340),px=x+sin(wall*3+i*2.1)*r*.52
  c.fillStyle=i%2?'#ffffffcc':col2;c.fillRect(px-2,py-8,4,16)
 }
 // Optional giant translucent floor countdown number (for LD 8s pit!)
 if(opts.bigNum!=null){
  c.save();c.globalAlpha=.44+.2*sin(wall*10)
  txt(String(opts.bigNum),x,y+24,opts.urgent?'#ff4560':'#edff32',72)
  c.restore()
 }
 txt(title,x,y-r-24,col,16)
 if(sub)txt(sub,x,y+r+28,'#ffffff',13)
 c.restore()
}
function drawMatsonShip8(h){
 let near=dist(p,h)<180,locked=!!h.locked8,boosted=(h.boost||0)>s.t
 let spdMul=locked?.1:boosted?1.85:near?1.15:.65
 let ang=h.ang||angle(h,{x:h.tx,y:h.ty})
 c.save()
 // Layer 2 outer escort energy ring (world space)
 let rCol=locked?'#ff3358':boosted?'#edff32':near?'#61ffab':'#45faff'
 c.strokeStyle=rCol+(near||locked?'aa':'48');c.lineWidth=locked?3.5:2.4
 c.setLineDash([18,12]);c.lineDashOffset=-wall*(locked?120:65)
 c.beginPath();c.arc(h.x,h.y,180+(locked?sin(wall*14)*6:0),0,tau);c.stroke();c.setLineDash([])
 // Transform into rotating heavy-industrial ship local space (152x58)
 c.save();c.translate(h.x,h.y)
 c.rotate(ang+(locked?sin(wall*38)*.018:sin(wall*3.2)*.024))
 // Layer 1: Dynamic plasma V-wake + thruster exhaust
 let wLen=26+spdMul*92
 c.fillStyle='rgba(69,250,255,.22)'
 c.beginPath();c.moveTo(-70,-16);c.lineTo(-70-wLen,-36-spdMul*14);c.lineTo(-70-wLen*.65,0);c.lineTo(-70-wLen,36+spdMul*14);c.lineTo(-70,16);c.closePath();c.fill()
 for(let i=0;i<3;i++){
  let wx=-78-((wall*145+i*32)%Math.max(36,wLen))
  c.strokeStyle='#d8ffff66';c.lineWidth=2;c.beginPath();c.moveTo(wx,-12);c.lineTo(wx-10,0);c.lineTo(wx,12);c.stroke()
 }
 for(let ty of [-13,13]){
  flare(-78,ty,locked?12:22*spdMul,boosted?3:1)
  poly(boosted?'#edff32':'#45faff',-74,ty-5,-74,ty+5,-96-24*spdMul,ty)
 }
 // Layer 2b: Hull drop shadow
 c.fillStyle='rgba(2,8,20,.55)';c.beginPath();c.ellipse(4,8,80,32,0,0,tau);c.fill()
 // Layer 3: 8-point beveled cyber-industrial steel hull (152x58)
 c.fillStyle='#081e30';c.strokeStyle=locked?'#ff4560':'#45faff';c.lineWidth=2.4
 c.beginPath()
 c.moveTo(76,0);c.lineTo(54,-27);c.lineTo(-62,-29);c.lineTo(-76,-19);c.lineTo(-76,19);c.lineTo(-62,29);c.lineTo(54,27);c.closePath()
 c.fill();c.stroke()
 // Inner steel deck
 c.fillStyle='#102f47';c.beginPath()
 c.moveTo(64,0);c.lineTo(48,-22);c.lineTo(-56,-23);c.lineTo(-68,-14);c.lineTo(-68,14);c.lineTo(-56,23);c.lineTo(48,22);c.closePath();c.fill()
 // Bow ram blade & side yellow hazard chevrons
 poly('#45faff',78,0,56,-13,62,0,56,13)
 c.strokeStyle='#edff32cc';c.lineWidth=2.2
 for(let hx of [34,42,-30,-22]){c.beginPath();c.moveTo(hx,-26);c.lineTo(hx+4,-22);c.moveTo(hx,26);c.lineTo(hx+4,22);c.stroke()}
 // Layer 4: 2.5D stacked colorful cyber container cargo array (3x3 + 2 upper tier)
 let cols=['#ff7a29','#1ec8ff','#edff32','#ff3b6b','#3dffb8','#c084ff']
 for(let r=0;r<3;r++)for(let colI=0;colI<3;colI++){
  let cx=-22+colI*22,cy=-20+r*14,cc=cols[(r*3+colI)%6]
  rect(cx,cy,19,12,cc);rect(cx,cy,19,2,'rgba(255,255,255,.42)');rect(cx,cy+10,19,2,'rgba(0,0,0,.45)')
 }
 // Upper 2.5D offset high-cube containers
 for(let [cx,cy,cc] of [[-12,-11,'#edff32'],[10,1,'#ff7a29']]){
  rect(cx+2,cy+2,20,11,'rgba(0,0,0,.5)');rect(cx,cy,20,11,cc);rect(cx,cy,20,2,'rgba(255,255,255,.65)')
 }
 // Layer 5: Superstructure bridge + cyan panoramic window + spinning radar + nav lights
 rect(-60,-20,24,40,'#1c384f');c.strokeStyle='#6fdfff88';c.lineWidth=1.2;c.strokeRect(-60,-20,24,40)
 rect(-55,-14,15,28,'#cfe8f7');rect(-43,-12,4,24,'#45faff')
 let ra=wall*4.5;line(-48-cos(ra)*9,-sin(ra)*9,-48+cos(ra)*9,sin(ra)*9,'#edff32',2)
 c.fillStyle=sin(wall*8)>0?'#ff3b5c':'#661122';c.beginPath();c.arc(-54,-23,3,0,tau);c.fill()
 c.fillStyle=sin(wall*8)<0?'#3dffb8':'#115533';c.beginPath();c.arc(-54,23,3,0,tau);c.fill()
 // Layer 6: Bow dual sweeping searchlights + elliptical energy shield halo
 let sw=sin(wall*2.4)*.14,beamCol=locked?'rgba(255,42,85,.28)':'rgba(130,248,255,.22)'
 for(let sy of [-10,10]){
  c.fillStyle=beamCol;c.beginPath();c.moveTo(62,sy);c.lineTo(205,sy-36+sw*90);c.lineTo(205,sy+36+sw*90);c.closePath();c.fill()
 }
 c.strokeStyle=locked?'rgba(255,51,88,.72)':'rgba(80,238,255,.48)';c.lineWidth=2.5
 c.beginPath();c.ellipse(0,0,88,40,0,0,tau);c.stroke()
 c.restore()
 // Non-rotated crisp HUD bar & status text
 rect(h.x-48,h.y-52,96,7,'#000b14');rect(h.x-48,h.y-52,96*clamp(h.hp/h.maxHp,0,1),7,h.hp>40?green:red)
 txt('🚢 美森重工巨轮 '+Math.ceil(h.end-s.t)+'s',h.x,h.y-60,locked?'#ff6b81':green,14)
 txt(locked?'⛓ 海盗锁死！击破海盗解锁 ('+h.pirateCount8+')':h.pirateCount8?'☠ 清完 '+h.pirateCount8+' 艘海盗入港！':boosted?'⚡ 离子过载全速突进 ▶▶':near?'护航加速中 ▶▶':'靠近护航！',h.x,h.y+54,locked?'#ff4d6a':boosted?yellow:near?cyan:'#fff',13)
 c.restore()
}
function drawPirates8(){
 let h=v.hotspot8?.kind==='convoy'?v.hotspot8:null
 for(let e of s.foes){
  if(e.hp<=0||!e.pirate8)continue
  let boss=e.pirate8===2,ang=h?angle(e,h):e.a
  // Draw live red boarding laser hook cable to Matson ship
  if(h&&e.hooked8&&e.pirateCid8===h.cid){
   let mx=(e.x+h.x)/2+sin(wall*48+e.x)*5,my=(e.y+h.y)/2+cos(wall*48+e.y)*5
   c.save()
   c.strokeStyle='rgba(255,30,77,.4)';c.lineWidth=boss?11:7;c.beginPath();c.moveTo(e.x,e.y);c.quadraticCurveTo(mx,my,h.x,h.y);c.stroke()
   c.strokeStyle='#ff3358';c.lineWidth=boss?3.8:2.4;c.setLineDash([12,7]);c.lineDashOffset=-wall*165
   c.beginPath();c.moveTo(e.x,e.y);c.quadraticCurveTo(mx,my,h.x,h.y);c.stroke();c.setLineDash([])
   c.strokeStyle='#ffffffaa';c.lineWidth=1.1;c.beginPath();c.moveTo(e.x,e.y);c.quadraticCurveTo(mx,my,h.x,h.y);c.stroke()
   flare(h.x+(e.x-h.x)*.22,h.y+(e.y-h.y)*.22,14,4)
   c.restore()
  }
  // Draw custom vector pirate gunboat / raider boss
  c.save();c.translate(e.x,e.y);c.rotate(ang)
  let sc=boss?1.45:1
  c.scale(sc,sc)
  flare(-22,0,15,4);poly('#ff4522',-18,-5,-18,5,-32,0)
  // Crimson-black catamaran pirate hull
  c.fillStyle=e.hit>0?'#ffffff':'#1a0912';c.strokeStyle=boss?'#ffdc76':'#ff385c';c.lineWidth=2.2
  c.beginPath();c.moveTo(24,0);c.lineTo(6,-13);c.lineTo(-18,-14);c.lineTo(-12,-5);c.lineTo(-20,0);c.lineTo(-12,5);c.lineTo(-18,14);c.lineTo(6,13);c.closePath();c.fill();c.stroke()
  // Crimson armor stripe & twin gun barrels
  poly(boss?'#d92b43':'#b81e38',16,0,2,-8,-10,-7,-10,7,2,8)
  if(boss){line(8,-7,26,-7,'#ffdc76',3);line(8,7,26,7,'#ffdc76',3);ring(0,0,26,'#ffdc7677',2)}
  c.restore()
  // Crisp skull icon + overhead HP bar & tag (unrotated)
  let ty=e.y-(boss?44:32)
  c.save()
  rect(e.x-24,ty+8,48,5,'#14040a');rect(e.x-24,ty+8,48*clamp(e.hp/e.max,0,1),5,boss?yellow:'#ff385c')
  txt(boss?'☠ 海盗头目':'☠ 劫船海盗',e.x,ty,boss?yellow:'#ff6b81',boss?14:12)
  c.restore()
 }
}
function drawHotspot8(){
 if(duel5())return
 const q=v.rescue87
 if(q?.wait<=0&&!s.boss&&Math.abs(q.x-p.x)<W/2+100&&Math.abs(q.y-p.y)<H/2+100){
  drawBeaconPillar8(q.x,q.y,red,88,'SOS · '+fleet87[q.i][0],'击破海盗头目 · '+Math.ceil(q.left)+'s')
 }
 if(v.stage1Zone8&&(v.qStage8||0)===0){
  let z=v.stage1Zone8,frac=clamp(z.hold/z.need,0,1)
  drawBeaconPillar8(z.x,z.y,yellow,z.r,'★ 首单爆单圈 · 转化 ×2.5',frac>0?'站圈进度 '+Math.round(frac*100)+'%':'站进法阵 5.5 秒起飞！')
  if(frac>0){c.beginPath();c.arc(z.x,z.y,z.r+12,-Math.PI/2,-Math.PI/2+tau*frac);c.strokeStyle=green;c.lineWidth=7;c.stroke()}
 }
 let h=v.hotspot8
 if(!h)return
 if(h.kind==='pit'){
  let rem=h.started?Math.max(1,Math.ceil(h.limit-h.elapsed)):Math.ceil(h.end-s.t)
  let col=h.started?(rem<=3?'#ff3b5c':'#ffaa22'):'#ff8a38'
  let frac=h.started?clamp(h.hold/6.4,0,1):0
  drawBeaconPillar8(h.x,h.y,col,h.r,h.started?'🔥 百怪秒杀狂潮 · 剩 '+rem+'s':'⚡ 限时 LD 黄金坑 ('+rem+'s)',h.started?'8秒上限 · 冲刺CD减半 · 满贯进度 '+Math.round(frac*100)+'%':'踩进瞬间刷爆怪海 · 8 秒上限抢 ×3 超级大奖！',{bigNum:h.started?rem:null,urgent:rem<=3})
  if(h.started){
   c.beginPath();c.arc(h.x,h.y,h.r+12,-Math.PI/2,-Math.PI/2+tau*clamp(h.elapsed/h.limit,0,1));c.strokeStyle='#ff3b5c99';c.lineWidth=4;c.stroke()
   c.beginPath();c.arc(h.x,h.y,h.r+20,-Math.PI/2,-Math.PI/2+tau*frac);c.strokeStyle=yellow;c.lineWidth=7;c.stroke()
  }
 }else{
  // Convoy & FBA Port destination
  drawBeaconPillar8(h.tx,h.ty,green,72,'⚓ FBA 卸货港 · 舰娘迎接点','快船距港 '+Math.round(dist(h,{x:h.tx,y:h.ty}))+'m')
  if(!gatePoint85())drawHoloGuide8(h.x,h.y,h.tx,h.ty,h.locked8?'#ff385c':green,.88,true)
  drawMatsonShip8(h)
 }
}
function waypoints8(){
 if(!s||duel5()||state!=='play')return
 let prim=primaryObjective8(),sec=H<680?null:secondaryObjective8(prim)
 let list=[prim,sec].filter(Boolean)
 let invZ=clamp(1/(Z||1),1,1.5)
 let padX=Math.round(54*invZ),padTop=Math.round((H<680?66:112)*invZ),padBot=Math.round((H<680?78:112)*invZ)
 let fSize=Math.round(11.5*invZ),bw=Math.round(128*invZ),bh=Math.round(30*invZ)
 for(let t of list){
  let dx=t.x-p.x,dy=t.y-p.y
  if(Math.abs(dx)<W*.44&&Math.abs(dy)<H*.44)continue
  let d=Math.hypot(dx,dy),a=Math.atan2(dy,dx)
  let scale=Math.min((W/2-padX)/Math.max(1,Math.abs(dx)),(H/2-padTop)/Math.max(1,Math.abs(dy)))
  let sx=clamp(W/2+dx*scale,padX,W-padX),sy=clamp(H/2+dy*scale,padTop,H-padBot)
  if(sx<290*invZ&&sy<235*invZ)sy=235*invZ
  if(sx>W-240*invZ&&sy<255*invZ)sy=255*invZ
  c.save();c.translate(sx,sy)
  c.save();c.rotate(a);poly(t.col,22*invZ,0,-7*invZ,-10*invZ,-3*invZ,0,-7*invZ,10*invZ);c.restore()
  rect(-bw/2,12*invZ,bw,bh,'#031322ee');c.strokeStyle=t.col;c.lineWidth=2;c.strokeRect(-bw/2,12*invZ,bw,bh)
  txt((t.short||t.label)+' '+Math.round(d)+'m',0,12*invZ+bh*.46,t.col,fSize)
  if(t.reward)txt(t.reward,0,12*invZ+bh*.86,'#eaf7ff',Math.round(10*invZ))
  c.restore()
 }
}
function questStep8(){
 let box=$('quest8');if(!box)return
 if(duel5()){box.hidden=true;return}
 v.qStage8??=0
 let st=v.qStage8,done=false,title='',prog='',reward=''
 if(st===0){
  let z=v.stage1Zone8
  title='1/5 首单爆单圈'
  prog=z?Math.round(dist(p,z))+'m · 站6s起飞':'成交 '+Math.min(20,s.orders)+'/20单'
  if(s.orders>=20){done=true;v.stage1Zone8=null;s.money+=350;cargo(40);reward='资金 +$350 · 库存 +40 件'}
 }else if(st===1){
  let recruited=Math.max(0,v.staff.filter(i=>i!==0).length)
  title='2/5 招聘市场';prog='招1位队友 ('+recruited+'/1)'
  if(recruited>=1){done=true;s.shield+=2;for(let a of v.team)a.mood=clamp((a.mood??75)+10,0,100);reward='护盾 +2 · 全员士气 +10'}
 }else if(st===2){
  title='3/5 BSR #1000';prog=v.rank<=1001?'已达标 · 挑战守护者':'冲前1001 (#'+v.rank+')'
  if(v.cycle>=1){done=true;v.rate+=.15;prize6(20000,'阶段达成 · 千名破局');reward='转化 +0.15 · 个人奖金 ¥20,000'}
 }else if(st===3){
  let ok=(v.links7||[]).length>0||guns.some((_,i)=>evolved(i))
  title='4/5 构筑成型';prog='激活羁绊或武器觉醒'
  if(ok){done=true;office.invoice+=2;v.damage+=.15;reward='抵扣发票 +2 · 火力 +15%'}
 }else{
  title='终极 · BSR #1';prog='守护者 '+v.cycle+'/6 · #'+v.rank
 }
 if(done){v.qStage8++;ticket6('里程碑达成 · '+title,reward,9,'QUEST  /  阶段奖励');return questStep8()}
 let prim=primaryObjective8(),hot=prim?.gate85?null:v.hotspot8
 let objKey=hot?('hot:'+hot.kind+':'+!!hot.amped):('st:'+st)
 if(v.lastObjKey8&&v.lastObjKey8!==objKey){box.classList.remove('flashQ8');void box.offsetWidth;box.classList.add('flashQ8')}
 v.lastObjKey8=objKey
 let text=hot?(hot.kind==='pit'?(hot.amped?'🔥 黄金坑 ×3 · 剩'+Math.ceil(hot.need-hot.hold)+'s':'⚡ LD 黄金坑 · '+Math.round(dist(p,hot))+'m'):'🚢 美森快船 · '+Math.round(dist(p,hot))+'m · HP'+Math.ceil(hot.hp)+'%'):(title+' · '+(prim?Math.round(dist(p,prim))+'m · ':'')+prog)
 box.hidden=false
 box.classList.toggle('hotQuest8',!!hot)
 box.style.setProperty('--qc',prim?.col||yellow)
 if(prim?.gate85)text='♛ #'+v.rank+' → #'+ranks[v.cycle]+' · '+guards[v.cycle]+' '+Math.round(dist(p,prim))+'m · 击破晋级'
 if(prim?.sos87)text=prim.label+' · '+Math.round(dist(p,prim))+'m · '+Math.ceil(v.rescue87.left)+'s'
 box.textContent='◆ '+text
}
function playerPower8(){
 let gunLv=s.gun.reduce((a,b)=>a+b,0),evoCnt=guns.filter((_,i)=>evolved(i)).length
 let toolLv=s.tool.reduce((a,b)=>a+b,0),mythCnt=(v.links7||[]).filter(k=>k>=10).length
 let teamLv=(v.team||[]).reduce((a,q)=>a+q.lv*(1+.2*(q.grade||0)),0)
 let gear=135*(1+.22*gunLv+.5*evoCnt)*(1+.1*toolLv)*Math.pow(v.damage||1,.85)*(1+tier5()*.12)*(1+.18*mythCnt+.06*(v.clones||0)+.03*teamLv)*(1+.025*(s.lv-1))
 let live=Math.max(v.dps||0,(v.peak6||0)*.72)
 return Math.max(280,gear,Math.min(gear*1.35,live))
}
function threatLabel8(score){return score>=280000?'EX':score>=140000?'SSS':score>=65000?'SS':score>=28000?'S':score>=12000?'A':'B'}
function pressure8(){
 let calm=mode5===2?.72:1
 let ramp=s.t<40?1:1+Math.min(1.6,(s.t-40)/260)
 let lvScale=1+Math.max(0,s.lv-2)*.14
 let bsrScale=1+bsrTier8()*.22
 let mScale=1+((v.month??1)-1)*.2+.45*(v.round||0)
 return calm*ramp*lvScale*bsrScale*mScale
}

function need8(lv){return lv===1?650:Math.round(620+210*lv+22*lv*lv)}
function syncXP8(){
 // Preserve fractional progress when restoring an earlier build or jumping levels.
 let next=need8(s.lv)
 if(next!==s.need)s.xp=Math.min(1.25,s.xp/(s.need||next))*next
 s.need=next
 s.cores8??=[]
 if(v){
  v.dashZones8??=[];v.dashArcs8??=[];v.dashOverdrive8??=0
  v.autoBlastAt8??=Math.max(40,Math.ceil((s.kills+1)/40)*40)
  v.nextHotspot8??=s.t+30;v.hotspotSeq8??=0;v.prevZone8??=zoneAt8(p.x,p.y);v.lastObjKey8??=''
 }
}
function spawnCore8(x,y,n=1){
 if(duel5()||!s)return
 let a=s.cores8??=[]
 for(let i=0;i<n;i++){
  if(a.length>=6)a.shift()
  let ang=i*2.4+rand(.6),off=i?24:0
  a.push({x:x+cos(ang)*off,y:y+sin(ang)*off,end:(v.time8||0)+24,xp:Math.round((s.need||650)*.22)})
 }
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
 let hiddenHtml='<div class="mobSub8"><b>隐藏与惩罚首领</b> · <b>账号审判者</b>（风险满 100 触发，击败风险清零） / <b>阿星 · 顶尖操盘手</b>（登顶守擂或阿星离职 20 秒后杀回，复制你的武器并抢夺购物车）。<br><b>12 位月度首领（首月第 120 秒、次月第 112 秒、之后第 105 秒主图登场）</b>：'+story5.join(' · ')+'。<br><b>特殊事件敌军</b>：5 种竞对机甲（隔壁老王 / 义乌卷王 / 资金大卖 / 工厂直营 / 神秘品牌）、商战 4 波（投手→跟卖→主管→服务器）、诈骗逃跑机甲（8 秒内击破退款）、律所买手（15 秒内击破解冻一半余额）。</div>'
 return '<details class="bestiary8"><summary style="color:#ffd878;cursor:pointer">敌军 / 怪物图鉴（8 种小怪 · 10 种精英词缀 · 守护者与首领）</summary><div class="mobSec8">① 8 种基础敌军</div><div class="mobGrid8">'+mobHtml+'</div><div class="mobSec8">② 词缀精英（每 19～28 秒刷出 · 击杀必掉 $180 + 宝箱 + 22% 经验爆单核心）</div><div class="affixGrid8">'+affHtml+'</div><div class="mobSec8">③ 六大 BSR 守护者（点雷达找皇冠 ♛ 挑战 · 独立战场）</div><div class="mobGrid8">'+bossHtml+'</div>'+hiddenHtml+'</details>'
}

function tip85(msg,ms=2200){
 const el=$('tip85');el.textContent=msg;el.hidden=false
 clearTimeout(tip85.timer);tip85.timer=setTimeout(()=>el.hidden=true,ms)
}
function dashButton85(){
 const el=$('dash'),cd=s.dash>0
 el.textContent=cd?(Math.ceil(s.dash*10)/10).toFixed(1)+'s\n'+(s.money<50?'不足 $50':'超频 $50'):'爆单冲刺 ␣'
 el.classList.toggle('readyBtn8',!cd)
}
function showDraft85(html){
 const el=$('draft85')
 el.innerHTML='<div class="head85"><strong></strong></div><div>'+html+'</div>'
 for(let [j,btn] of [...el.querySelectorAll('.pick')].entries()){
  btn.addEventListener('pointerup',e=>{if(e.pointerType==='touch'&&!e.isPrimary&&document.elementFromPoint(e.clientX,e.clientY)?.closest('.pick')===btn){e.preventDefault();choose(j)}})
 }
 el.dataset.key='';draftState85()
}
function draftState85(){
 const el=$('draft85'),hide=state!=='play'||!inboxState86()||!v.picks85||v.cut8>wall
 if(el.hidden!==hide)el.hidden=hide
 if(hide)return
 const key=v.picks85+':'+s.lv+':'+!!(v.free||s.money>=120)
 if(el.dataset.key===key)return
 el.dataset.key=key
 el.querySelector('strong').textContent='LV.'+s.lv+'　强化 ×'+v.picks85

 el.querySelector('button[onclick="refresh4()"]').disabled=!v.free&&s.money<120
}


// V8.5 — world time excludes pause and cutscenes. Store overflow until the core opens.
function lead85(e,d){
 const moving=stick?.dx||stick?.dy||keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight
 return moving?Math.atan2(p.y+p.dy*d-e.y,p.x+p.dx*d-e.x):angle(e,p)
}
function staged85(e){return e.cpc85||e.side===0}
function armor85(e,n){
 if(!staged85(e)||n<=0)return n
 let age=s.t-e.born
 if(age>=40)return n*1.5
 let floor=e.max*(e.cpc85?(age<14?.80:age<28?.60:.42):(age<14?.7:age<28?.35:.08))
 let applied=Math.max(0,Math.min(n,e.hp-floor))
 if(n>applied){
  if(!e.bank85)label(e,'装甲击穿 · 储存伤害',cyan)
  e.bank85=Math.min(e.max*(e.cpc85?.10:1),(e.bank85||0)+n-applied)
 }
 return applied
}
function bossTick85(e,dt){
 if(!staged85(e))return
 let age=s.t-e.born,phase=age<14?0:age<28?1:age<40?2:3
 if(e.stage85!==phase){
  e.stage85=phase
  if(phase===3){tip85('核心暴露 · 储存伤害释放 · 易伤 +50%');e.attack85=null}
  else if(e.cpc85&&phase){say(phase===1?'您的广告预算已耗尽，是否追加预算？':'检测到无效点击。经核实，全部有效。');if(phase===1)wave(10,0)}
 }
 if(phase===3&&e.bank85){
  let bank=e.bank85;e.bank85=0
  // Apply stored damage without rolling crit or amplifying it a second time.
  damage(e,bank,cyan,0,true)
  if(e.hp<=0)return
 }
 if(!e.cpc85)return
 let count=0
 for(let t of s.foes)if(t.turret85&&t.hp>0){t.x=e.x+t.turret85*103;t.y=e.y;count++}
 e.guns85=count
 if(!phase||phase===3)return
 if(!e.attack85&&s.t>=(e.cast85||0)){
  let charge=phase===2&&e.chargeNext85
  e.attack85={x:p.x,y:p.y,charge,phase,end:s.t+1.1}
  e.chargeNext85=!e.chargeNext85
 }
 const a=e.attack85
 if(!a||s.t<a.end)return
 if(a.charge){
  let f=Math.min(1,dt*12)
  e.x+=(a.x-e.x)*f;e.y+=(a.y-e.y)*f
  if(dist(e,p)<85)hurt(60,'CPC-999 · 超频冲撞',angle(p,e))
  if(s.t<a.end+.28)return
 }else if(a.phase===1){
  if(Math.min(Math.abs(p.x-a.x),Math.abs(p.y-a.y))<32&&s.inv<=0&&(v.decoy||0)<=s.t&&!paying5()){
   let fee=Math.min(24,Math.max(0,s.money),96-(e.tax85||0))
   if(!s.shield){s.money-=fee;s.ads+=fee;e.tax85=(e.tax85||0)+fee;if(fee)label(p,'竞价 −$'+fee,purple)}
   hurt(35,'CPC-999 · 交叉激光',angle(p,e))
  }
 }else if(dist(p,a)<96)hurt(45,'CPC-999 · 预判重炮',angle(p,e))
 e.attack85=null;e.cast85=s.t+2.1
}
function fireCpc85(e){
 let phase=e.stage85||0,m=3+(e.guns85||0)*2-(e.bank85?2:0),a=lead85(e,46)
 if(phase===2){
  for(let j=1;j<m+3;j++)shot(e,a+j*tau/(m+4),20,red,true)
 }else for(let j=-Math.floor(m/2);j<=Math.floor(m/2);j++)shot(e,a+j*.22,20,red,true)
 e.cd=phase===3?2.1:1.55
}
function paintCombat85(){
 let m=v.mortar85;if(m){ring(m.x,m.y,39,'#ff314a33',78);ring(m.x,m.y,78,m.end-s.t>.5?yellow:red,3);txt('坦克炮击 · 移动',m.x,m.y-85,yellow,14)}
 let hit=v.lastHit85
 if(hit&&s.t-hit.t<.22){
  c.strokeStyle='#ff314a99';c.lineWidth=22;c.strokeRect(p.x-W/2,p.y-H/2,W,H)
  for(let i=0;i<7;i++){let a=i*.9+wall;line(p.x+cos(a)*19,p.y+sin(a)*19,p.x+cos(a+.4)*42,p.y+sin(a+.4)*42,red,3)}
 }
 for(let e of s.foes)if(e.wind85>s.t&&Math.abs(e.x-p.x)<W/2+190&&Math.abs(e.y-p.y)<H/2+190)
  line(e.x,e.y,e.x+cos(e.dir85)*177,e.y+sin(e.dir85)*177,e.wind85-s.t>.35?yellow:red,2)
 let e=s.boss;if(!e)return
 let a=e.attack85
 if(a){
  let col=a.end-s.t>.55?yellow:red
  if(a.charge){line(e.x,e.y,a.x,a.y,'#ff324833',150);line(e.x,e.y,a.x,a.y,col,3);ring(a.x,a.y,85,col,3)}
  else if(a.phase===1){
   rect(a.x-32,p.y-H,64,H*2,'#bf35ff44');rect(p.x-W,a.y-32,W*2,64,'#bf35ff44')
   for(let k of [-32,32]){line(a.x+k,p.y-H,a.x+k,p.y+H,col,2);line(p.x-W,a.y+k,p.x+W,a.y+k,col,2)}
   txt('竞价激光 · 扣费',a.x,a.y-62,purple,16)
  }else{ring(a.x,a.y,48,'#ff224633',96);ring(a.x,a.y,96,col,4)}
 }
 if(staged85(e)){
  let phase=e.stage85||0
  txt((e.cpc85?['竞价压制','预算燃烧','恶意点击','核心暴露']:['卫星防线','变体增援','历史核心','核心暴露'])[phase]+(phase<3?' · '+Math.ceil(40-s.t+e.born)+'s':'')+(e.bank85?' · 已破甲':''),e.x,e.y-124,yellow,15)
  if(e.cpc85)for(let t of s.foes)if(t.turret85&&t.hp>0){line(t.x,t.y,e.x,e.y,'#ffb45688',3);txt((t.turret85<0?'左':'右')+'炮台',t.x,t.y-32,yellow,12)}
 }
}

function pressureFire85(){
 if(mode5===2||s.boss||paying5()){v.mortar85=null;v.anchor85=null;return}
 const a=v.anchor85,m=v.mortar85
 if(m&&s.t>=m.end){
  v.mortar85=null;boom(m,78,4,.25)
  if(dist(p,m)<78)hurt(26,'重装坦克 · 定点炮击',angle(p,m))
 }
 if(!a||dist(a,p)>65){v.anchor85={x:p.x,y:p.y,next:s.t+4};return}
 if(s.t<a.next)return
 a.next=s.t+4.5
 let tank=s.foes.find(e=>!e.fixed&&!e.unit&&e.hp>0&&(e.k===3||e.k===2))
 if(!tank&&s.foes.length<cap())tank=spawn(rand(tau),310,3)
 if(tank){v.mortar85={x:p.x,y:p.y,end:s.t+1.1};beam(tank,p,yellow,2)}
}


let installPrompt86
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt86=e})
window.addEventListener('appinstalled',()=>{$('install86').hidden=true})
document.getElementById('install86').hidden=location.protocol==='file:'||!!navigator.standalone||matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches
async function install86(){
 if(installPrompt86){
  const event=installPrompt86;installPrompt86=null
  try{await event.prompt();return}catch{}
 }
 prompt8('请在系统浏览器打开线上版。iPhone 用 Safari 的分享菜单选「添加到主屏幕」，Android 用浏览器菜单选「安装应用」或「添加到主屏幕」。确认预览是红色补给箱再添加。')
}

function pickTab86(k){v.tab86=k;draftState85()}
function respond86(k,j){
 if(state!=='play'||v.tab86!==k)return
 if(k==='stock')return order3(j)
 if(k==='reward')return reward88(j)
 if(k==='spot')return accept4(j)
 if(k==='draft')return choose(j)
 if(k==='hr')return chooseHr8(j)
 if(k==='mail')return decide3(j)
 const q=office.ship,o=v.points.find(a=>a.black86)
 const fn=(k==='ship'&&q?.wait86?pirateChoices86(q):k==='black'&&o?shadowChoices86(o):[])[j]?.[1]
 if(!fn)return
 if(k==='ship')q.wait86=false
 else v.black86=false
 fn();draftState85();checkpoint5()
}
function choiceBody86(title,html){return '<b class="subject86">'+title+'</b>'+html}
function inboxState86(){
 const box=$('inbox86'),body=$('choice86')
 if(state!=='play'||v.cut8>wall){box.hidden=true;return false}
 const site=v.visits87?nextVisit87():null
 if(!site&&!v.stockOpen88&&!v.rewards88?.length&&!v.picks85&&!v.hr86&&v.mail86==null&&!office.ship?.wait86&&!v.black86){if(box.hidden&&!v.tab86)return false;v.pendingAt86=null;box.hidden=true;v.tab86=null;box.dataset.key='';return false}
 if(v.hr86&&hrTask8()?.kind!==v.hr86){v.hr86=null;v.hrActions8=null}
 const names={draft:'强化 ×'+v.picks85,hr:'阿星',mail:'来电',ship:'海盗',black:'黑帽',spot:'现场'+v.visits87,stock:'补货',reward:'战利品'}
 const tabs=[v.picks85&&'draft',v.hr86&&'hr',v.mail86!=null&&'mail',office.ship?.wait86&&'ship',v.black86&&'black',site&&'spot',v.rewards88?.length&&'reward',v.stockOpen88&&'stock'].filter(Boolean)
 if(!tabs.length){box.hidden=true;return false}
 if(!tabs.includes(v.tab86))v.tab86=tabs[0]
 const k=v.tab86
 const since=v.pendingAt86??={}
 let age=0
 for(const tab in names){
  if(!tabs.includes(tab)){delete since[tab];continue}
  if(tab==='stock')continue
  if(tab==='spot')since.spot=site.at87??s.t
  if(!Number.isFinite(since[tab]))since[tab]=s.t
  age=Math.max(age,s.t-since[tab])
 }

 const level=age>=20?'late':age>=12?'urgent':age>=5?'warn':'normal'
 const prompt=k==='stock'?'实时':level==='late'?'等待你的决定':'请选择'
 if(box.dataset.level!==level){box.dataset.level=level;const el=box.querySelector('.prompt86');if(el)el.textContent=prompt}
 const key=[tabs.join(),k,v.rewards88?.[0],v.visits87,v.picks85,v.hr86,v.mail86,k==='hr'&&s.money>=300,k==='spot'&&site?.visit87,k==='spot'&&site?.type===3&&!!s.boss].join('/')
 box.hidden=false
 if(key!==box.dataset.key){
  box.dataset.key=key;box.scrollTop=0
  box.querySelector('nav').innerHTML='<div class="tabs87">'+tabs.map(t=>'<button data-tab="'+t+'" class="'+(t===k?'selected86':'')+'">'+names[t]+'</button>').join('')+'</div><strong class="prompt86">'+prompt+'</strong>'+(k==='spot'||k==='stock'?'<button class="exit87" data-tab="exit">离开 ×</button>':'')
  box.querySelector('.selected86').scrollIntoView({block:'nearest',inline:'nearest'})
  box.querySelector('nav').onclick=e=>{let t=e.target.dataset.tab;if(t==='exit'){if(k==='stock')closeStock88();else decline4()}else if(t)pickTab86(t)}
  if(body.dataset.active!==k){body.dataset.active=k;body.scrollTop=0}
  body.hidden=k==='draft'
  if(!body.hidden){
   if(k!=='spot')body.onclick=null
   if(k==='spot'){
    if(body.dataset.visit!==String(site.visit87)||!v.actions||!body.querySelector('.offers87')||site.type===3){
     body.scrollTop=0;body.dataset.visit=site.visit87;visit87(site)
    }
   }
   else if(k==='stock')displayStock88()
   else if(k==='reward')showLoot88(body)
   else if(k==='hr')body.innerHTML=openHr8()||''
   else{
    const mail=deals3[v.mail86],q=office.ship
    const title=k==='mail'?names3[+mail[0][0]]+' · '+mail[0].slice(2).replaceAll('_',' '):k==='ship'?'红海拦截 · '+q.n+' 件暂缓入仓':'禁忌交易 · 风险 100 触发审判'
    const opts=k==='mail'?mail.slice(1).map(a=>{const [x,y]=a.split(' ');return x+'<small>'+(hints5[y]||y)+'</small>'}):k==='ship'?pirateChoices86(q).map(a=>a[0]):shadowGear
    body.innerHTML=choiceBody86(title,'<div class="answers86">'+opts.map((x,i)=>'<button data-answer="'+i+'"><em>0'+(i+1)+'</em> '+x+(k==='mail'?'<small>士气 '+(moodDelta7[i]>0?'+':'')+moodDelta7[i]+'</small>':'')+'</button>').join('')+'</div>')
    body.onclick=e=>{let btn=e.target.closest('[data-answer]');if(btn)respond86(k,+btn.dataset.answer)}
   }
  }
 }
 return k==='draft'
}

// V8.7 · Only names and numeric IDs cross save boundaries. Art loads on first contact.
const fleet87=[
 ['赤潮','这批货和我的心都安全到港啦！','赤焰炮台的指挥官，最爱带头破浪。'],
 ['霜月','坐标确认。还有……谢谢你来接我。','冰海雷达官，凭一段回声识破伏击。'],
 ['樱凪','今天的海盗全被你打跑啦！','喜欢把每次返航都过成樱花祭。'],
 ['夜鸦','我记住你的信号了，下次别迟到。','夜航侦察员，从不在同一片海域失手两次。'],
 ['金砂','这次的运费，就当是我请你的。','旗舰谈判官，能把滞港费谈成下午茶。'],
 ['深蓝','我一直在等你的雷达信号。','在深潜舱里录下过一百种鲸歌。'],
 ['绯焰','下次带我一起去炸他们的老巢！','机械臂上的每一道刻痕都来自一次断钩。'],
 ['碧海','辛苦啦，剩下的交给我吧。','医疗舰队长，曾在风暴里救起整船船员。'],
 ['雷鸣','哼，我自己也能搞定……谢谢啦。','把第一枚勋章送给了她的维修机器人。'],
 ['极光','全舰队，向我们的救命恩人致敬！','率领旗舰穿过极夜，永远最后一个离港。']
]
const faces87=['fleet87-0.webp','fleet87-1.webp','fleet87-2.webp','fleet87-3.webp','fleet87-4.webp','fleet87-5.webp','fleet87-6.webp','fleet87-7.webp','fleet87-8.webp','fleet87-9.webp']
function nextCaptain87(){
 if(!career5.deck87?.length){
  const a=career5.deck87=fleet87.map((_,i)=>i)
  for(let i=9;i>0;i--){const j=Math.floor(rand(i+1));[a[i],a[j]]=[a[j],a[i]]}
  if(a[9]===career5.last87)[a[0],a[9]]=[a[9],a[0]]
 }
 career5.last87=career5.deck87.pop();saveCareer5()
 return career5.last87
}
function captain87(h){
 if(!Number.isInteger(h.cap87)||!fleet87[h.cap87])h.cap87=nextCaptain87()
 return h.cap87
}
function fleetBook87(){
 const list=career5.log87||[],count=fleet87.filter((_,i)=>list[i]).length
 const cards=fleet87.map(([name,,story],i)=>{
  const a=list[i]
  return '<article class="'+(a?'':'locked87')+'"><img src="'+faces87[i]+'" alt=""><div><b>'+String(i+1).padStart(2,'0')+' · '+(a?name+' · '+bondTitle88(a):'未接通信号')+'</b><p>'+(a?story:'成功护航或营救解锁')+'</p><small>'+(a?'护航 '+a.sail+'　营救 '+a.save+'<br>初遇 '+new Date(a.first).toLocaleString('zh-CN'):'航线加密')+'</small></div></article>'
 }).join('')
 show('fleet','舰队通讯录 · '+count+'/10','<button class="back87" onclick="home()">返回 ×</button><div class="book87">'+cards+'</div>',count===10?'★ 美森舰队总指挥':'MATSON　/　集齐十位解锁总指挥称号')
}
function comm87(i,kind,bonus){
 $('tip85').hidden=true
 const el=$('radio85'),lost=kind==='lost',saved=kind==='save',ok=saved||kind==='sail'
 const [name,thanks]=fleet87[i],log=career5.log87??=[]
 if(ok){
  const a=log[i]??={sail:0,save:0,first:Date.now()}
  a[kind]++
  if(saved)v.save88=(v.save88||0)+1
  else v.sail88=(v.sail88||0)+1
  if(a.sail+a.save===1&&log.filter(Boolean).length===10)bonus+=' · ★ 美森舰队总指挥'
  saveCareer5()
 }
 el.classList.toggle('lost87',!ok)
 el.querySelector('img').src=faces87[i]
 el.querySelector('b').textContent=(lost?'⚠ 失联':saved?'⚓ 营救成功':ok?'⚓ 抵港':'⚠ 撤离')+' · '+name
 el.querySelector('p').textContent=lost?'你没赶上护航，海盗劫走了'+name+'！最后信号来自外海。':saved?'收到你的信号了！这次换你带我回家。':ok?thanks:'支援已收到，船体受损，我先撤离。你也要平安回来！'
 const level=bond88(log[i])
 if(ok&&level>=2){
  el.querySelector('b').textContent+=' · '+bondTitle88(log[i])
  if(saved&&level>=4)el.querySelector('p').textContent='我就知道是你！还记得我们的暗号吗？'+name+'号归队。'
  else if(!saved)el.querySelector('p').textContent=['这次我给你留了头等舱！','你的信号，我一直记得。','下次一起去看海上烟花吧！','你的坐标已加入最高优先级。','下次出航的咖啡，我请。','听见你的引擎声，我就安心了。','下趟咱们直接端了海盗老巢！','救生舱一直给你留着。','才没有偷偷等你……好吧，谢谢。','全舰列队，向老朋友致敬！'][i]
 }
 el.querySelector('small').textContent=bonus
 el.hidden=false;clearTimeout(navigator85.timer);navigator85.timer=setTimeout(()=>el.hidden=true,4800)
}
function helped87(h){return h.escort87>=3||h.killedPirates>0}
function missed87(h){
 const i=captain87(h),a=rand(tau)
 v.rescue87={cid:h.cid,i,x:p.x+cos(a)*610,y:p.y+sin(a)*610,wait:6,left:55}
 v.hotspot8=null;v.nextHotspot8=s.t+45
 comm87(i,'lost','6 秒后定位海盗据点 · 无护航奖励')
 ticket6('护航缺席 · '+fleet87[i][0]+' 被劫走','追踪红色求救信号，击破海盗头目',-2,'SOS / 救援')
}
function rescueTick87(dt){
 const q=v.rescue87
 if(!q||s.boss||gatePoint85())return
 if(q.wait>0){q.wait-=dt;return}
 if((q.left-=dt)<=0){
  for(const e of s.foes)if(e.sos87===q.cid)e.hp=0
  v.rescue87=null;notice('求救信号消失 · 海警接管后续搜救');return
 }
 if(dist(q,p)>385||s.foes.some(e=>e.sos87===q.cid))return
 reserveFoeBudget8(4)
 const e=spawn(0,1,2)
 Object.assign(e,{x:q.x,y:q.y,r:34,fixed:true,sos87:q.cid})
 e.hp=e.max=Math.round(Math.max(430+s.lv*50,playerPower8()*2.6))
 for(let i=0;i<3;i++){const f=spawn(i*2,220,4);f.x=q.x+cos(i*2)*110;f.y=q.y+sin(i*2)*110}
 notice('海盗头目：交出广告预算，放你们回去！')
}
function rescueKill87(e){
 const q=v.rescue87
 if(!q||q.cid!==e.sos87)return
 v.rescue87=null;s.money+=420;s.shield+=2
 point4(5,rand(tau),110).grade=3
 comm87(q.i,'save','隐藏补给 · $420 / 护盾 +2 / 稀有宝箱')
 checkpoint5()
}
function chainRoute87(dt){
 if(s.boss||paying5()||duel5()||v.rescue87)return
 const a=v.route87??={step:0,left:0,cd:0}
 if(a.cd>0){a.cd-=dt;return}
 if(a.step&&(a.left-=dt)<=0){a.step=0;notice('供应链超时 · 回义乌重新采购');return}
 if(!a.step&&v.zone===2){a.step=1;a.left=210;cargo(20);ticket6('供应链 1/5 · 义乌采购','库存 +20 · 前往盐田港',5)}
 else if(a.step===1&&v.zone===3){a.step=2;s.money+=120;ticket6('供应链 2/5 · 盐田起运','运费返还 $120 · 护送美森快船',5)}
 else if(a.step===3&&v.zone===4){a.step=4;a.base=s.orders;s.shield+=2;ticket6('供应链 4/5 · 洛杉矶入仓','护盾 +2 · 再出 5 单',5)}
 else if(a.step===4&&s.orders-a.base>=5){
  a.step=0;a.cd=90;v.king87=s.t+30;s.money+=880
  ticket6('★ 跨境供应链王者','奖励 $880 · 30 秒内单价 +30%',9,'SUPPLY CHAIN　/　5 连击')
 }
}
function routeHint87(){
 const a=v.route87
 if(!a?.step)return ''
 let next=['','去盐田','护航','去洛杉矶','再出'+Math.max(0,5-s.orders+a.base)+'单'][a.step]
 if(a.step===1||a.step===3){
  let best=Infinity,target
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const x=(Math.round(p.x/1400)+i)*1400,y=(Math.round(p.y/1100)+j)*1100
   if(zoneAt8(x,y)!==(a.step===1?3:4))continue
   const d=Math.hypot(x-p.x,y-p.y)
   if(d<best){best=d;target=Math.atan2(y-p.y,x-p.x)}
  }
  next+='→↘↓↙←↖↑↗'[(Math.round(target*4/Math.PI)+8)%8]
 }
 return a.step+'/5 '+next+' '+Math.ceil(a.left)+'s'
}

function entry87(){return v.month===1?120:v.month===2?112:105}
function playerBar87(){
 const hp=clamp(p.hp/maxhp(),0,1),w=hp<.2?86:54,height=hp<.2?9:5,x=p.x-w/2,y=p.y-45
 c.save()
 defense88()
 rect(x-2,y-2,w+4,height+4,'#01101e')
 rect(x,y,w,height,'#532436');rect(x,y,w*hp,height,hp<.3?red:hp<.55?yellow:green)
 if(s.shield)rect(x,y+height+1,Math.min(w,s.shield*9),2,cyan)
 if(v.combo87>s.t)ring(p.x,p.y,32+8*(v.combo87-s.t),yellow,2)
 const h=v.lastHit85
 if(h&&s.t-h.t<.65)txt('−'+h.hit,p.x,y-5,red,13)
 c.restore()
}
function warning87(){
 const box=$('inbox86'),el=$('warn87')
 const danger=s.warning||s.boss?.attack85||s.boss?.laser||v.danger
 if(!danger||box.hidden||danger.hit){el.hidden=true;return}
 const dir=Math.hypot(danger.x-p.x,danger.y-p.y)<18?'◎':'→↘↓↙←↖↑↗'[(Math.round(angle(p,danger)*4/Math.PI)+8)%8]
 const msg=dir+(danger===s.boss?.laser?' 激光 · 找空隙':' 重击 · 躲开')
 if(el.textContent!==msg)el.textContent=msg
 el.hidden=false
}
// The primary pointer remains captured by the movement canvas during a second-finger tap.
function bindVisits87(){
 const box=document.getElementById('inbox86')
 let start=null,last=-Infinity
 box.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'&&!e.isPrimary)start={id:e.pointerId,x:e.clientX,y:e.clientY,b:e.target.closest('button')}
 })
 box.addEventListener('pointercancel',()=>start=null)
 box.addEventListener('pointerup',e=>{
  if(!start||e.pointerId!==start.id)return
  const a=start;start=null
  if(!a.b||!a.b.isConnected||Math.hypot(e.clientX-a.x,e.clientY-a.y)>10||document.elementFromPoint(e.clientX,e.clientY)?.closest('button')!==a.b)return
  e.preventDefault();e.stopPropagation();last=performance.now();a.b.click()
 },true)
 box.addEventListener('click',e=>{
  if(e.isTrusted&&e.pointerType==='touch'&&performance.now()-last<240){e.preventDefault();e.stopImmediatePropagation()}
 },true)
}
bindVisits87()

function bond88(a){
 const pts=(a?.sail||0)+(a?.save||0)*2
 return [1,2,4,7,10].filter(n=>pts>=n).length
}
function bondTitle88(a){return ['','初识','熟悉','信赖','默契','★ 生死之交'][bond88(a)]}
function dangerArc88(a,col,r){
 c.beginPath();c.arc(p.x,p.y,r,a-.42,a+.42);c.strokeStyle=col;c.lineWidth=4;c.stroke()
}
function defense88(){
 const hit=v.lastHit85
 if(hit&&Number.isFinite(hit.dir)&&s.t-hit.t<.48)dangerArc88(hit.dir,red,62)
 const elite=v.eliteAlert88
 if(elite&&elite.end>s.t)dangerArc88(elite.dir,yellow,73)
 const w=s.warning||s.boss?.attack85
 if(w&&!w.charge&&w.phase!==1&&w.end>s.t)ring(w.x,w.y,Math.max(5,96*clamp((w.end-s.t)/1.12,0,1)),yellow,2)
 const l=s.boss?.laser
 if(l&&!l.hit){
  const d=l.axis?p.y-l.y:p.x-l.x,off=d-100*Math.round(d/100)
  if(Math.abs(d)<570){
   const safe=Math.abs(off)>28
   txt(safe?'安全空隙':l.axis?(off<0?'↑ 上移':'↓ 下移'):(off<0?'← 左移':'右移 →'),p.x,p.y+58,safe?green:yellow,16)
  }
 }
}
