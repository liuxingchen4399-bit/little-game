const estate6=['人体工学椅','双屏工位','顶配工作站','坂田电动车','新能源战车','商务座驾','超跑','行政座驾','南山写字楼','深圳湾一号','私人直升机','独立产业园','坂田城中村精装房','龙华网红刚需盘','前海海景大平层','华侨城香蜜湖豪宅','汤臣一品']
const cost6=[3999,12000,49999,68000,268000,580000,1680000,3800000,6600000,10000000,30000000,100000000,350000,1800000,4500000,6800000,25000000]
const bonus6=['健康上限 +5','经验 +5%','大招冷却 −1 秒','移速 +5%','冲刺冷却 −0.2 秒','移速 +8%','冲刺冷却 2.0s + 超大清弹波','开局护盾 +5','团队等级 +2','唯一黄金王冠','每 9 秒轰炸','开局赠送采购与美工','开局周转金 +$400','移速 +6% · 冲刺 −0.1s','射程 +12% · 转化 +10%','服务防踩坑 · 招聘 8 折','开局护盾 +6 · 火力 +12%']
const mansions8=[12,13,14,15,9,16]
const own6=i=>career5.assets.includes(i),balance6=()=>career5.wealth-career5.spent
function setup6(){career5.assets??=[];career5.display??={};career5.won6??=[]}
setup6()
function garage6(){
 let bal=balance6()
 show('garage','个人资产','<button class="back87" onclick="home()">退出 ×</button><p>个人可用 '+yuan5(bal)+'　累计 '+yuan5(career5.wealth)+'　·　车辆速度取最高值</p><div class="showcase6"><canvas id="preview6" width="350" height="360"></canvas><div class="archive">'+estate6.map((n,i)=>{
  let owned=own6(i),gap=cost6[i]-bal,can=!owned&&i!==9&&gap<=0,poor=!owned&&i!==9&&gap>0
  let tag=owned?(career5.display[i]===false?'显示外观':'隐藏外观'):i===9?'前往地图购买':can?'✓ 可全款入手 '+yuan5(cost6[i]):'🔒 缺 '+yuan5(gap)+' ('+yuan5(cost6[i])+')'
  return '<button class="asset6 '+(can?'canBuy8':poor?'cantBuy8':'')+'" onmouseenter="preview6('+i+')" onclick="asset6('+i+')"><em>'+n+'</em>　'+bonus6[i]+'　'+tag+'</button>'
 }).join('')+'</div></div><p><button onclick="home()">返回机库</button></p>','SHENZHEN　/　跨局保留');preview6(9)
}
function asset6(i){
 if(own6(i)){career5.display[i]=career5.display[i]===false;saveCareer5();return garage6()}
 if(i===9)return prompt8('前往地图上的「湾区售楼处」看房购买，点击雷达可导航。')
 let bal=balance6()
 if(bal<cost6[i])return showAssetRoast8(i,cost6[i]-bal,bal,false)
 prompt8('花费个人余额 '+yuan5(cost6[i])+' 购买'+estate6[i]+'？',()=>{buy6(i,false);garage6();showAssetDeal8(i,false)})
}
function buy6(i,livePopup=true){
 if(own6(i)||balance6()<cost6[i])return false
 career5.spent+=cost6[i];career5.assets.push(i);saveCareer5()
 if(state==='play'){
  if(i===0)p.hp=Math.min(maxhp(),p.hp+5)
  if(i===7)s.shield+=5
  if(i===11){join5(1);join5(2)}
  if(i===12)s.money+=400
  if(i===14)v.rate+=.1
  if(i===16){s.shield+=6;v.damage+=.12}
  if(i===9)badge(43)
  impact5(i===9||i===16?5:4)
  v.gold=Math.max(v.gold||0,s.t+(i===9||i===16?5.2:3.2))
  v.goldTitle8='★ 喜提 '+estate6[i]+' · '+bonus6[i]
  fx6(7)
  ticket6(estate6[i]+' · 成交！',bonus6[i]+' · 余额 '+yuan5(balance6()),9,'ASSET / 跨局永久生效')
  hud()
  if(livePopup)showAssetDeal8(i,true)
 }
 return true
}
const assetRoastMeta8={
 12:{npc:'🩴 坂田房东阿强',stamp:'押二付一都不够',btn:'捂脸滚回坂田搬砖',win:'房东阿强递上中华烟：「强哥以后喊你老板！整栋楼网线优先给你拉满！」',
  t0:['靓仔，握手楼单间都要 ¥35万，你这余额连楼下猪脚饭加蛋都得算计吧？','看房免费，但楼梯间声控灯也是要电费的，余额不到十万别把灯踩亮了。'],
  t1:['差一半？把亚马逊后台打开让我看看，是不是全给 Jeff 交广告费了？','你老板画的年终奖大饼我这儿不能抵首付，下楼左转挤五号线吧。'],
  t2:['就差 ¥{gap}！回去把那几个 ACOS 180% 的词否了，今晚拎包入住握手楼！','差点就够了——千万别这时候来个小红旗，不然只能去天桥支账篷！']},
 13:{npc:'👔 龙华宇宙中心顾问 Tony',stamp:'刚需梦碎',btn:'灰溜溜退回沙盘外',win:'顾问 Tony 激动到破音：「全体起立！恭喜坂田销冠全款拿下宇宙中心！」',
  t0:['别摸沙盘了哥，沙盘里那辆塑料小车都比你现在的流动资金值钱。','看您黑眼圈这么重，售楼处冷气吹够了记得把矿泉水放回原位。'],
  t1:['您这余额连早高峰四号线都挤不进去，还想挤龙华网红刚需盘？','按您这提成比例，大概还要在旺季熬穿 14 个黑五才够首付。'],
  t2:['哇塞就差 ¥{gap}！赶紧回去求老天爷别断货，明天就是尊贵龙华业主！','差一口气告别城中村！提醒一句：千万别手滑点黑帽，点一下首付归零。']},
 14:{npc:'👠 前海海景案场总监 Vivian',stamp:'验资未通过',btn:'假装接电话火速撤离',win:'Vivian 亲自端来手冲蓝山：「刚才都是误会！您才是前海最尊贵的跨境领袖！」',
  t0:['不好意思先生，我们这看海是要验资的；想免费看海建议去大梅沙下饺子。','您这余额买我们楼下一块玻璃幕墙，物业都要犹豫三秒。'],
  t1:['海景大平层看的是前海晚霞，您这余额只配看后台一片红的广告报表。','差了 ¥{gap} 呢——不如拿老板去年画的期权饼去前海银行抵押？'],
  t2:['离前海海景只差 ¥{gap}！稳住别招摸鱼新人，下波爆单就能签约！','资金曲线终于有点大卖样子了——只要美西今晚别 Pending，阳台给您留着。']},
 15:{npc:'🧤 香蜜湖老钱管家老陈',stamp:'圈层不符',btn:'被白手套礼貌请出大门',win:'白手套管家深深鞠躬：「欢迎回家先生，已通知整条香蜜湖林荫道为您亮灯。」',
  t0:['本小区门禁识别八位数余额，不认您的紫鸟浏览器多开账号。','香蜜湖住的都是大卖老板，您这余额更像是刚被扣完绩效的运营。'],
  t1:['距离老钱圈层还差 ¥{gap}。建议先把铺里 9.9 美金内卷货清清仓再来。','扣完头程海运、退货率和仓储费，剩这点连香蜜湖车位都拍不到。'],
  t2:['只差 ¥{gap} 跨入香蜜湖门楣！切记别在最后关头吃伊利诺伊 TRO！','管家已把茶泡好，就等您再爆一轮大单补齐尾款，别让茶凉在坂田夜里。']},
 9:{npc:'🕶 深圳湾一号 · 铁面保安队长',stamp:'外卖放门口',btn:'把外卖放门口默默离开',win:'保安队长立正敬礼：「敬礼！以后您点外卖我亲自开直升机给您送上楼！」',
  t0:['保安：外卖放南门铁架子上就行，别往大堂冲，业主等会儿要开超跑！','物业招保洁在负二层右转，售楼处验资一千万，您连零头都没够着。'],
  t1:['资产过半千万在坂田算一霸了，但这是深圳湾一号，还差 ¥{gap}！','销售微笑递名片：等你什么时候不靠 0.01 美金捡漏词活着再来刷卡。'],
  t2:['就差 ¥{gap} 就能戴上黄金王冠！千万别 Pending！千万别断货！','全售楼处都在盯你的余额——再干翻一个大卖 Boss，湾一今夜归你！']},
 16:{npc:'🥂 陆家嘴顶豪私行顾问',stamp:'降维劝退',btn:'收回仰望江景的脖子',win:'陆家嘴私行全员列队：「黄浦江今夜因一位深圳坂田亚马逊运营而失眠！」',
  t0:['别对着黄浦江流口水了，您这点余额在陆家嘴只够租个共享充电宝。','跨城看汤臣一品很有勇气，但您这余额连深圳飞上海包机油费都不够。'],
  t1:['身家千万在跨境圈算一方诸侯，但在汤臣一品门口还差 ¥{gap} 才能按门铃。','手握千万敢冲两千五百万？您当年炒海运柜杠杆一定加爆了吧？'],
  t2:['距顶豪天花板仅差 ¥{gap}！把竞品打到停广告，直接全款砸穿汤臣一品！','黄浦江的风已吹到坂田！差这临门一脚，全坂田打工人都在看你！']},
 car:{npc:'🏎 南山豪车中心 · 王牌销售',stamp:'试驾请排队',btn:'扫辆共享单车撤退',win:'销售经理跪地递钥匙：「红布已揭！今晚全南山最亮的尾灯就是您！」',
  t0:['哥，展车摸一次不收费，但您把脸贴车窗上哈气保洁阿姨会很为难的。','这台【{name}】的选配轮毂都比你全副身家贵，要不隔壁雅迪看看？'],
  t1:['买【{name}】还差 ¥{gap}。银行听说您是亚马逊运营，直接把贷款利率拉满了。','差一半就想提豪车？先把 ACOS 压到 20% 以下再回来听排气声浪吧！'],
  t2:['提【{name}】只差 ¥{gap}！回去多砍两波跟卖，今晚就能开回坂田惊艳全楼！','车钥匙都递嘴边了结果差 ¥{gap}——比黑五刚爆单就断货还让人血压高！']}
}
function sfxRoast8(tier){
 try{
  if(typeof duck7==='function')duck7(1.0)
  if(typeof tone7==='function'){
   tone7('sine',112,34,.22,.32,0,0,'alerts',260)
   let base=tier===0?146:tier===1?132:122
   tone7('sawtooth',base,base*.74,.18,.16,0,.11,'alerts',560)
   tone7('sawtooth',base*.72,base*.42,.34,.18,0,.28,'alerts',480)
  }
 }catch{}
}
function sfxDeal8(){
 try{
  if(typeof duck7==='function')duck7(1.4)
  if(typeof braam7==='function'){braam7(65,.85,.22,0);braam7(98,1.0,.24,.15);braam7(130.8,1.35,.28,.3)}
 }catch{}
}
function openDealDlg8(html,cls,fromPlay){
 let dlg=$('dealDlg8');if(!dlg)return
 if(fromPlay&&state==='play'){
  const box=$('receipt87')
  box.innerHTML=html;box.querySelector('button')?.remove()
  box.hidden=false;clearTimeout(openDealDlg8.timer)
  openDealDlg8.timer=setTimeout(()=>box.hidden=true,4600)
  return
 }
 dlg.className=cls
 dlg.innerHTML=html
 dlg.onclose=()=>{dlg.classList.remove('fallback8','shake8');if(v?.dealPrev8==='play'&&state==='deal'){state='play';v.dealPrev8=null}}
 dlg.onclick=e=>{if(e.target===dlg){let b=dlg.querySelector('.dealBtn8');if(b&&!b.disabled)closeDealDlg8()}}
 if(!dlg.open){
  try{if(typeof dlg.showModal==='function')dlg.showModal();else throw 0}
  catch{dlg.setAttribute('open','');dlg.classList.add('fallback8')}
 }
}
function closeDealDlg8(){
 let dlg=$('dealDlg8')
 if(dlg){
  dlg.classList.remove('fallback8','shake8')
  try{if(dlg.open&&typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open')}catch{dlg.removeAttribute('open')}
 }
 if(v?.dealPrev8==='play'&&state==='deal'){state='play';v.dealPrev8=null}
}
function showAssetRoast8(k,gap,money,fromMap){
 let meta=assetRoastMeta8[k]||assetRoastMeta8.car
 let cost=cost6[k],pct=clamp(Math.round(money/cost*100),0,99)
 let tier=money/cost<.35?0:money/cost<.8?1:2
 let pool=k===3&&tier===0?['连 ¥6.8万的赛博改装电动车都买不起？兄弟你还是扫辆共享单车蹬回坂田吧，顺便练腿。',...meta.t0]:meta['t'+tier]
 let quote=pick3(pool).replaceAll('{gap}',yuan5(gap).replace(/^¥/,'')).replaceAll('{name}',estate6[k])
 let rageTip=''
 if(fromMap&&s){
  v.roastCount8=(v.roastCount8||0)+1
  v.roastAt8=s.t;v.roastAsset8=k
  if(s.t>=(v.rageCd8||0)){
   v.rageCd8=s.t+45;v.ragePoor8=s.t+15
   rageTip='<div class="dealBuff8">🔥 触发「莫欺少年穷」红温 Buff：15s 内火力 +15% · 移速 +12%（30s 内凑够杀回可当场打脸！）</div>'
  }
  impact5(4)
  gossip8('坂田跨境摸鱼群','前同事老王：刚才在「'+estate6[k]+'」门口看见你被请出来了？还差 '+yuan5(gap)+' 加油搬砖哈 [偷笑]')
 }
 sfxRoast8(tier)
 openDealDlg8('<div class="dealBox8"><span class="dealStamp8">'+meta.stamp+'</span><div class="dealNpc8">'+meta.npc+'</div><div class="dealQuote8">“'+quote+'”</div><div class="dealBill8">目标：'+estate6[k]+'（'+yuan5(cost)+'）<br>当前可用：'+yuan5(money)+'　·　<b>还差 '+yuan5(gap)+'（进度 '+pct+'%）</b><div class="dealProg8"><i style="width:'+Math.max(3,pct)+'%"></i></div></div>'+rageTip+'<button type="button" class="dealBtn8" id="dealConfirm8" disabled onclick="closeDealDlg8()">'+meta.btn+' (0.6s)</button></div>','roast8 shake8',fromMap)
 setTimeout(()=>{let b=$('dealConfirm8');if(b){b.disabled=false;b.textContent=meta.btn+' (Space / Esc)'}},620)
}
function showAssetDeal8(k,fromMap){
 let meta=assetRoastMeta8[k]||assetRoastMeta8.car
 let slap=fromMap&&v?.roastAsset8===k&&s.t-(v.roastAt8||-99)<35
 let quote=slap?'销售瞳孔地震当场鞠躬：「卧槽！您刚才不是还差点钱吗？！怎么转眼全款砸过来了？！」':meta.win
 sfxDeal8()
 if(fromMap)gossip8('相亲相爱一家人','老板（画饼中）：听说你全款拿下【'+estate6[k]+'】了？明天取消下午茶，大家向你学习奋斗精神！')
 openDealDlg8('<div class="dealBox8"><span class="dealStamp8">'+(k>=3&&k<=7?'全款提车':'尊贵业主')+'</span><div class="dealNpc8">★ FULL PAYMENT · '+estate6[k]+' ★</div><div class="dealQuote8">'+quote+'</div><div class="dealBill8">永久生效加成：<b>'+bonus6[k]+'</b><br>实付：'+yuan5(cost6[k])+'　·　剩余个人余额：<b>'+yuan5(balance6())+'</b><div class="dealProg8"><i style="width:100%"></i></div></div><button type="button" class="dealBtn8" onclick="closeDealDlg8()">'+(k>=3&&k<=7?'一脚地板油炸街 (Space)':'淡定收下房产证 (Space)')+'</button></div>','victory8',fromMap)
}
function openAssetStore8(o,title,ids,emptyMsg){
 const money=balance6(),picks=ids.filter(k=>!own6(k)).slice(0,3)
 if(!picks.length)return modal4(title,emptyMsg,[])
 const purchase=k=>{
  if(own6(k))return notice('已持有该资产')
  const gap=cost6[k]-balance6()
  if(gap>0)return showAssetRoast8(k,gap,balance6(),true)
  const ready=performance.now()+350
  modal4('确认购买 · '+estate6[k],'个人余额 '+yuan5(balance6())+'　成交后 '+yuan5(balance6()-cost6[k]),[
   ['返回报价',()=>{openAssetStore8(o,title,ids,emptyMsg);return false}],
   ['确认全款 '+yuan5(cost6[k]),()=>{
    if(performance.now()<ready)return false
    if(buy6(k,true))remove4(o)
    else notice('余额或资产已变更')
   }]
  ])
  const pay=$('choice86').querySelector('[data-pick="1"]')
  pay.disabled=true
  setTimeout(()=>{if(pay.isConnected)pay.disabled=false},360)
  return false
 }
 modal4(title,'个人余额 '+yuan5(money)+' · 跨局保留',picks.map(k=>{
  const gap=cost6[k]-money
  return ['<span><b>'+estate6[k]+'</b> '+yuan5(cost6[k])+'<small>'+bonus6[k]+'</small></span><strong>'+(gap>0?'差 '+yuan5(gap):'可购买 ›')+'</strong>',()=>purchase(k),{cls:'quote87 '+(gap>0?'poor87':'')}]
 }))
}
function prize6(n,msg){v.wealth+=n;career5.wealth+=n;milestone7(n);saveCareer5();ticket6(msg,'个人奖金 +'+yuan5(n),8);checkpoint5()}
facilities.push('ONT8 黑洞','伊利诺伊法院','南山豪车中心','AI 算力中心')
towns.splice(0,towns.length,'恢复 40 · 加速 15 秒','能量盾 +2','超频芯片 / 水冷二选一','开箱查找遗失货物','击破 80 家 · $300','到货 45 件 · 在途提速','招募队友 $280','商战夺排名 / 侦察弱点','本局采购成本 −8%','解除异常 · 风险 −20','随机群聊情报大盲盒','装备竞拍 $240','6 大梯度豪宅售楼处','搜寻遗失货件','解冻资金 · 挑战买手','用个人余额购车','部署 AI 分身')
function hint6(o){return [towns[o.n],'线索鉴定 · 按需付费','接触扣健康 · 风险 +10',guards[o.n]+' · 自选挑战','恢复全部健康','接触自动开箱','解密 · 库存或同行情报'][o.type]}
function tag6(o){let n=hint6(o);rect(o.x-100,o.y+45,200,22,'#03131bef');txt(n,o.x,o.y+61,cyan,13)}
function ticket6(...args){enqueue8(...args)}
function collect4(o){
 if(!v.points.includes(o))return
 let i=o.n,n=name4(o),done=(str,k=i)=>{remove4(o);ticket6(n,str,k)}
 if(o.type===4){let h=p.hp;p.hp=maxhp();return done('健康 '+Math.ceil(h)+' → '+maxhp(),0)}
 if(o.type===5)return chest5(o)
 if(o.type===6){let m=Math.floor(rand(5));if(m===0){cargo(150);done('美西丢件找回 · 库存 +150',5)}
 if(m===1){v.intel=true;done('同行表格泄露 · 服务商品质已暴露',10)}
 if(m===2){u4('转化',20);done('竞品断货 · 转化翻倍 20 秒',10)}
 if(m===3){v.damage+=.15;done('前运营的 U 盘 · 火力 +15%',2)}
 if(m===4){v.free++;done('交接文档 0 KB · 补偿刷新 +1',10)}return}
 if(i>=17)return venue7(o);if(i===0){let h=Math.ceil(p.hp);p.hp=Math.min(maxhp(),p.hp+40);u4('咖啡',15);done('健康 '+h+' → '+Math.ceil(p.hp)+' · 加速 15 秒')}
 if(i===1){s.shield+=2;done('能量盾 +2 · 当前 '+s.shield+' 层')}
 if(i===2)modal4(n,'免费改装 · 原装的三千，这个三百。今天免单。',[['超频芯片 · 本局火力 +15%',()=>{let d=v.damage;v.damage+=.15;s.barrage=true;done('火力 ×'+d.toFixed(2)+' → ×'+v.damage.toFixed(2)+' · 试射！')}],['水冷系统 · 射速 +15%',()=>{v.cool+=.15;done('水冷装配完成 · 射速 +15%')} ]])
 if(i===3){let k=pick3([40,80,120]);cargo(k);done('集装箱开封 · 库存 +'+k+' → '+s.stock)}
 if(i===4){v.contract=s.kills+80;done('悬赏已接 · 击破 80 家后领取 $300')}
 if(i===5){cargo(45);for(let q of shipments5())q.eta=s.t+(q.eta-s.t)/2;done('库存 +45 → '+s.stock+' · 在途时间减半')}
 if(i===6)return hire4(o)
 if(i===7&&v.corp)return notice('商战进行中 · 先击破对手');if(i===7)modal4(n,'日均订单 2,186 · 利润拒绝透露',[['发起商战 · 四波夺流量',()=>{v.corp=1;done('广告投手 → 跟卖 → 主管 → 服务器')}],['侦察后台 · 首领弱点',()=>{v.intel=true;v.weak=true;point4(5,0,185);done('暴露服务商 · 下次决斗增伤 25%')} ]])
 if(i===8){let q=quote3(1).cost;v.buy*=.92;done('合同已签 · 美森 '+cash(q)+' → '+cash(quote3(1).cost))}
 if(i===9){v.risk=Math.max(0,v.risk-20);for(let a of ['机械狗','附费','缩圈','隐账','抢单'])u4(a,0);v.cube=0;v.yellow=false;done('异常已清除 · 风险降至 '+v.risk)}
 if(i===10){
  v.chatVisits8=(v.chatVisits8||0)+1
  let roll=Math.floor(rand(8))
  if(roll===0){s.surge=20;u4('转化',20);done('群友截图忘打码露出神级 ASIN！发现蓝海爆品 · 20s 爆单',9)}
  else if(roll===1){u4('禁言',15);s.money+=300;s.shield++;done('群友在群里开车导致群主被拘留 · 静音 15s · 捡漏群费 +$300 与护盾',10)}
  else if(roll===2){s.money+=888;prize6(50000,'软饭硬吃 · 富婆打赏');done('本来想靠技术吃饭，被群里富婆姐姐看上只能靠颜值吃饭 · +$888 & 个人余额 +¥50,000',9)}
  else if(roll===3){v.intel=true;done('群主发错内部表格 · 全图服务商品质已暴露',10)}
  else if(roll===4){u4('免费',12);done('群友半夜晒 0.01 美金捡漏大词 · 12s 免广告费',10)}
  else if(roll===5){v.risk+=8;for(let a of v.team)a.mood=clamp((a.mood??75)+12,0,100);done('拼团买防关联软件遇骗子 · 风险 +8 · 全员一起吐槽士气 +12',10)}
  else if(roll===6){s.money+=400;done('群里假招商经理卖 9980 课 · 反手卖他一套资料赚 $400',10)}
  else{v.damage+=.12;v.rate+=.12;done('匿名美国大卖发了份真实 SOP · 本局火力 +12% · 转化 +0.12',9)}
  return
 }
 if(i===11)modal4(n,'余额 '+cash(s.money),[['竞拍武器 $240',()=>{if(s.money<240)return notice('余额不足');fee(240);let k=12+Math.floor(rand(26));v.damage+=k/100;done('成交 $240 · 火力 +'+k+'%')} ]])
 if(i===12){openAssetStore8(o,'湾区豪宅售楼处',mansions8,'全套 6 大豪宅均已入手 · 深圳传奇业主');return}
 if(i===13){if(rand(1)<.45){cargo(200);done('找回遗失货件 +200',5)}else if(office.ship){for(let q of shipments5())q.eta=s.t;done('所有货物立即入库',5)}else{point4(5,0,132).grade=4;done('拆出错发的传奇箱 · 向右领取')}}
 if(i===14){tro6();done('击破律所买手 · 解冻余额')}
 if(i===15){openAssetStore8(o,'南山豪车中心',[3,4,5,6,7],'全车系均已解锁 · 南山车神');return}
 if(i===16){s.ai=true;v.clones++;bot6();done('AI 自动开火 · 战斗分身 +1')}
}
function cityStep6(){
 if(v.corp&&!s.foes.some(e=>e.corp&&e.hp>0)){
 if(v.corp===5){v.corp=0;s.money+=800;boostRank6(.12);s.surge=10;ticket6('竞品已暂停广告，原因是没钱。','资金 +$800 · 爆单 10 秒',7)}
 else{let j=v.corp++;notice(['','广告投手小队','跟卖无人机','运营主管','核心服务器'][j]);for(let k=0;k<[0,8,5,1,1][j];k++){let e=spawn(rand(tau),230,j);e.corp=j;e.hp=e.max=[0,180,320,1300,2900][j];e.r=14+j*6;e.fixed=j===4}}}
 if(!v.points.some(o=>o.type===0&&o.n===15))point4(0,rand(tau),680,15)
 if(!v.points.some(o=>o.type===0&&o.n===12)&&s.t>(v.nextHouse8||25)){v.nextHouse8=s.t+65;point4(0,rand(tau),760,12)}
}
function draw6(){
 let r=v.receipt,t=r?s.t-r.at:99
 if(t<1.45){
 let x=p.x,y=p.y;c.save();c.globalAlpha=Math.min(1,(1.45-t)*3)
 if(r.kind===0){for(let i=-2;i<=2;i++){let fy=y-60-(t*110+i*171+720)%126;flare(x+25*i,fy,25,1)}}
 else if(r.kind===1){for(let i=0;i<6;i++)ring(x+80*cos(i*tau/6),y+80*sin(i*tau/6),22,cyan,4)}
 else if(r.kind===6){icon4(6,x+68,y-Math.max(0,1-t)*300,78)}
 else if(r.kind===16){for(let i=0;i<6;i++)txt('0110  AGENT  0101',x+100,y-80+((t*65+i*18)%110),green,12)}
 else if(r.kind===2){for(let j of [-1,1]){line(x+150*j,y+60,x+j*90,y-45,cyan,11);line(x+j*90,y-45,x+48*j,y+sin(t*24)*18,yellow,7);flare(x+48*j,y,45,3)}}
 else if([3,5,13].includes(r.kind)){for(let i=0;i<6;i++)icon4(7,x+(1-t*.68)*(240+i*18),y+sin(i)*60,35)}
 else if(r.kind===7){ring(x,y,120+t*160,red,5);txt('⚠ 商战',x,y-125,red,20)}
 else if(r.kind===9){line(x-90,y-85+110*t,x+90,y-85+110*t,green,6)}
 else{ring(x,y,60+t*100,green,3);txt(['☕','盾','改','箱','令','货','聘','战','合同','客服','情报','成交','♛','仓','法','车','AI'][r.kind]||'◆',x,y-90-t*30,yellow,25)}
 c.restore()
 }
 if(v.gold>s.t){if(!paying5()&&$('receipt87').hidden&&$('radio85').hidden&&$('inbox86').hidden)txt(v.goldTitle8||(own6(9)&&r?.title==='深圳湾一号'?'深圳湾一号业主':'ORDER CONFIRMED  ·  BSR #1'),p.x,p.y+154,yellow,24);for(let i=-9;i<=9;i++){let h=60+45*cos(i*8);rect(p.x+i*50,p.y+210-h,43,h,'#ffcd403b');txt('$',p.x+i*49,p.y+(s.t*200+i*720)%550-280,yellow,32)}}
 let j=0;for(let k of career5.assets)if(career5.display[k]!==false&&k!==9){
 let a=j++*2.4+s.t*.36,x=p.x+cos(a)*138,y=p.y+sin(a)*116
 ring(x,y,16,yellow,2);txt(['▥','▣','◈','⚡','↯','◆','➤','✧','▤','','✈','▨','⌂','❖','★','♦','♛'][k]||'◆',x,y+6,yellow,17)
 if(k>=3&&k<=7)for(let d of [-1,1])poly(palette5[k%6],p.x+d*52,p.y+18,p.x+d*(84+k*3),p.y+55,p.x+d*57,p.y+80)
 }
 if(s.course||active('导师'))txt('◎ 金牌导师',p.x,p.y-107,yellow,15)
 if(career5.wings){txt('BEST SELLER',p.x,p.y-128,'#ffa633',17);for(let d of [-1,1])for(let k=0;k<3;k++)line(p.x+d*55,p.y,p.x+d*(130-14*k),p.y-65+k*36,'#ffa533ad',6)}
 if(s.ai&&s.tool[13]>=2&&!combo4(13,3,5)){for(let j=0;j<s.tool[13];j++){let a=s.t+j*tau/s.tool[13];c.save();c.globalAlpha=.7;c.drawImage(atlas,id*512,0,512,490,p.x+cos(a)*110-25,p.y+sin(a)*110-25,50,49);c.restore()}}
 if(s.ai){rect(p.x-134,p.y-73,89,28,'#031a23e8');txt('> CODEX ✓',p.x-90,p.y-54,green,13)}
 for(let a of s.foes)if(a.tro||a.corp)txt(a.tro?'律所买手':['','投手','跟卖','主管','核心服务器'][a.corp],a.x,a.y-a.r-10,yellow,14)
 
}

function preview6(i){
 let g=$('preview6').getContext('2d')
 g.clearRect(0,0,350,360);g.save();g.translate(175,168)
 let col=own6(i)?yellow:cyan;g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.arc(0,0,134,0,tau);g.stroke()
 if(i>=3&&i<=7){g.lineWidth=9;g.strokeStyle=palette5[i%6];for(let j of [-1,1]){g.beginPath();g.moveTo(j*64,0);g.lineTo(j*128,85);g.lineTo(j*84,103);g.stroke()}}
 g.drawImage(atlas,id*512,0,512,490,-108,-108,216,210)
 if(i===9&&parts.naturalWidth)g.drawImage(parts,3,3,parts.naturalWidth/4-6,332,-48,-155,96,72)
 else{g.fillStyle=col;g.font='32px Arial';g.fillText(['▥','▣','◈','⚡','↯','◆','➤','✧','▤','','✈','▨','⌂','❖','★','♦','♛'][i]||'◆',97,-62)}
 g.fillStyle=col;g.textAlign='center';g.font='bold 17px Microsoft YaHei';g.fillText((own6(i)?'已拥有':'外观预览')+' · '+estate6[i],0,171);g.restore()
}