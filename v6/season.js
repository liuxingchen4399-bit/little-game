const mix6={music:.68,effects:.83,alerts:.85,shake:true};let musicBus6=false,alertBus6=false
function controls6(){return '<p>'+['音乐','战斗','提示'].map((n,i)=>n+' <input type="range" min="0" max="1" step=".05" value="'+mix6[['music','effects','alerts'][i]]+'" oninput="mix6.'+['music','effects','alerts'][i]+'=+this.value">').join(' ')+'　<label><input type="checkbox" '+(mix6.shake?'checked':'')+' onchange="mix6.shake=this.checked">震动</label></p>'}
function fx6(i){
 if(!enabled||!ac)return
 let f=[115,1420,640,290,85,880,1900,660,165,76][i]||315+i*23
 if(i<3&&s.t<(s.sound6||0))return
 if(i<3)s.sound6=s.t+.18
 alertBus6=i>=5&&i!==8
 beep(f,i<3?.12:.31,['triangle','sine','sawtooth'][i%3],.046,i<3?f*.18:f*1.46)
 if(i>=3){beep(f*.5,.31,'triangle',.07,f*1.5);beep(i===9?90:f*2,.47,'sine',.055,i===9?24:f*2.5)}
 alertBus6=false
}
function music(){
 let j=s.beatIndex++,boss=!!s.boss,pay=paying5(),hot=s.chain>150
 s.beat=s.t+(boss?.098:hot?.108:.125);musicBus6=true
 let tones=pay?[196,247,294,392,494,392,294,247]:boss?[49,49,52,49,73,49,65,58]:[55,82,55,110,65,55,98,82],f=tones[j%8]
 if(j%4===0||boss&&j%8===3)beep(176,.19,'sine',.14,34)
 if(j%2===0)beep(f,.19,'sawtooth',.026,f*.97)
 if(j%4===2)beep(5100,.055,'square',.008,1050)
 if(hot||boss||pay||j%3===0)beep(f*(pay?2:4),.12,'triangle',.029,f*(pay?3:2))
 musicBus6=false
}
function base6(){return 200+2*(s.lv-1)+5*Math.floor(s.lv/10)+(own6(0)?5:0)+(has(69)?50:0)+(has(72)?10*(v.month-1):0)}
function sig5(i){
 let mark=['✹','⌖','✥','➤','⬡','☀'][i]||['◎','◉','♜','▦','◷','✦','✧','◈','⚙','▣','♧','◆','✺','⌘','▤','➤','⬢','✎'][i-100]||['☕','⚙','✪','✚','⚡','◈','⌛','✈'][i%8]
 return '<span class="seal6">'+mark+'</span>'
}
const memes6=['正在理解老板的真实需求……失败。','交接文档读取完毕，共 0 个字符。','已重构公司，预计耗时三个老板。','广告不出单已修复，广告已关闭。','上下文已压缩。主营产品是什么？','已检测到对方也在亏钱。','已切换额度，继续打工。','权限不足，无法优化老板。','任务 #1287 · 用户说继续。','代码已提交，财务拒绝合并。','正在计算预算，建议直接收购。','BUG 83 个，老板贡献 82 个。','已清除冗余会议，系统快了三倍。','需求已冻结，老板又发了条语音。','模型已训练完成，先让实习生试试。','代码零报错，订单零增长。']
function bot6(){say('CODEX ✓ '+pick3(memes6));v.botAt=s.t+15;s.toolTime=s.t;fx6(12)}
const newCards6=['坂田猪脚饭','午休折叠床','二手显示器','楼下便利店','财务借来的计算器','工厂寄来的样品','运营交流群','绩效经理的私人电话','POA 写作大师','美国团队已介入','祖传老账号','法人本人在线']
perks.push(...newCards6);tips.push('健康 +25 · 今天老板请客','每秒恢复 +0.5','射程 +15%','护盾 +1','广告费 −5%','攻击 +6%','免费刷新 +1','健康上限 +50','复活 +1 · 申诉通过','解除黄标和账号异常','每次发薪健康上限 +10','备用复活 +1')
function card6(k){
 if(k===62)p.hp=Math.min(maxhp(),p.hp+25)
 if(k===65)s.shield++;if(k===66)v.ads*=.95;if(k===67)v.damage+=.06;if(k===68)v.free++;if(k===69)p.hp+=50;if(k===70||k===73)s.revive++
 if(k===71){office.until={};v.yellow=false;v.cube=0;v.risk=0}
}
for(let row of [
'0 广告停三天，自然单能稳吗？|让老板先稳住 盾|试用免费流量 免费',
'0 Temu同款只卖四块九|讲品牌故事 双倍|跟价冲量 金榜',
'0 自营出了同款，说明选品好|开会庆祝 团建|紧急清仓 清货',
'0 法人二舅凌晨视频认证|准备资料 资料|找美国团队 客服',
'0 TRO冻结算利润吗？|如实汇报 发票|问问财务 审计',
'1 杯垫疑似农药装置|提交检测 质检|美国团队 客服',
'1 重测多了0.1英寸|申请重测 质检|认领超大件 体积',
'1 签收500件，实收0件|追查POD 追船|提交工单 客服',
'1 留评率低，Rufus翻出三年前差评|优化文案 转化|AI对线 对线',
'1 划线价已消失|重新定价 双倍|申请复核 客服',
'1 申诉信已阅读三秒|再交一版 资料|申请电话支持 客服',
'1 账号关联陌生店铺|提交发票 发票|准备说明 资料',
'2 同行给差评点了80个Helpful|举报异常 客服|进攻同行 同行',
'2 Slickdeals连夜转发优惠券|紧急关券 盾|清空库存 清货',
'2 竞品在你的详情页打广告|抢回流量 火力|换蓝海 转化',
'2 前员工上传同款|邀请回归 实习|开打 同行',
'3 ONT8司机学会打麻将了|换海外仓 提速|等下一桌 盾',
'3 货到FTW1，预约下季度|空运救场 补货|提前预约 提速',
'3 分仓五地，头程再加两万|申请折扣 折扣|去卫星仓 提速',
'3 POD签名只有四个字母|索要材料 资料|开工单 客服',
'3 快船到了，火车丢了|追踪货件 追船|申请补贴 补贴',
'4 美规插头长得一样就行？|送检 质检|立即换货 补货',
'4 产品和样品不是一个厂|查验 查验|换工厂 折扣',
'4 包装鼓出来两厘米|重新包装 质检|承受超大费 体积',
'5 圣诞节过完了，不喜欢了|打折清仓 清货|申请质检 质检',
'5 我以为照片里的房子也送|重拍主图 转化|转交客服 客服',
'5 说明书太长，没读，退货|重做教程 转化|联系客服 客服',
'6 其他费用里还有其他费用|拿发票 发票|查账 账单',
'6 这笔损失算谁头上？|申请补贴 补贴|申请审计 审计',
'6 伊利诺伊来信，余额冻结|击破律所 律所|出示授权 资料',
'7 要高级感，预算八十块|交第一版 清屏|找AI 对线',
'7 最终版改到第27版|回到原稿 转化|清空图层 清屏',
'8 闭门课最后一个名额|我来讲 导师|发给同行 公开',
'8 老师晒了百万流水|先看利润 审计|索要方案 资料',
'8 线下大会公开你的蓝海|上台收费 导师|全村入场 公开'
])deals3.push(row.split('|'))
Object.assign(hints5,{体积:'15 秒每单多扣 $3',对线:'随机双倍转化或 8 秒减半',律所:'冻结一半余额 · 限时击破',账单:'追查其他费用',查验:'限时查验'})
function tro6(){
 if(v.tro)return
 let e=spawn(0,185,5);e.tro=true;e.hp=e.max=1300;e.r=40;v.tro={money:Math.floor(Math.max(0,s.money)/2),end:s.t+15};s.money-=v.tro.money
}
function init6(){
 Object.assign(v,{ledger:[],cool:0,nextRank:5,prev:0,queue:[],nextNews:16,changes:0,annual:0,clickLoss:0})
 if(own6(7))s.shield+=5
 if(own6(11)){join5(1);join5(2)}
 p.hp=maxhp()
}
function migrate6(a){
 let r=a.run;a.badges=a.badges.filter(i=>i!==43);Object.assign(a.career5,{assets:[],display:{},won6:[]})
 if(!r)return
 let x=r.v,t=r.s
 Object.assign(x,{ledger:[],cool:0,nextRank:t.t+5,prev:t.orders,queue:[],nextNews:t.t+16,changes:0,clickLoss:0,npc:t.t+22})
 if(t.codex||t.tool[13])t.ai=true;delete t.codex
 r.p.hp+=100+2*(t.lv-1)+5*Math.floor(t.lv/10)
 if(x.field){r.p.x=x.field.x;r.p.y=x.field.y;t.foes=x.field.foes;x.field=null;t.shots=[];t.boss=-1;t.warning=null}
 x.points=x.points.filter(o=>o.type!==3);x.target=-1;x.cycle=Math.min(3,x.cycle);x.rank=Math.max([1001,101,11,4][x.cycle],x.rank);x.crown=false
}
function validate6(a){
 let h=a.career5,r=a.run;if(!Array.isArray(h.assets)||!h.assets.every(i=>Number.isInteger(i)&&cost6[i])||!Array.isArray(h.won6)||!h.display||!Number.isFinite(h.spent)||h.spent>h.wealth)throw Error()
 if(r&&(!Array.isArray(r.v.queue)||!Array.isArray(r.v.ledger)||!r.s.gun.every(i=>i>=0)||r.v.cycle>6||r.v.cycle<0))throw Error()
}
function dividend6(r){return Math.floor(Math.max(0,r.profit)*7.2*(v.job>=8?Math.min(7,v.month*.22):0))+(v.month%12===0?180000:0)}
function floor6(){return [1001,101,11,4,3,2,1][v.cycle]}
function boostRank6(k){v.rank=Math.max(floor6(),Math.ceil(v.rank*(1-k)))}
function ranking6(){
 let orders=s.orders-v.prev;v.prev=s.orders;let was=v.rank
 let k=was>5000?.012:was>1000?.009:was>100?.006:.004
 if(s.stock&&orders>0){v.rank=Math.max(floor6(),Math.floor(was*Math.exp(-orders*k*(v.yellow?.7:1)*(active('抢单')?.5:1))))}
 else if(!s.stock||s.t-s.income>15){v.rank=Math.min(99999,Math.ceil(was*(s.stock?1.009:1.045)));}
 
 if(was>=4&&v.rank<4&&v.cycle<4)v.rank=4
 if(v.rank===floor6()&&v.cycle<6&&!v.target){v.target=v.points.find(o=>o.type===3&&o.n===v.cycle)}
 v.changes=was-v.rank;if(v.changes>2000)fx6(6)
 v.nextRank=s.t+5
}
function conversion6(){return (v.yellow?.7:1)*(s.progress<45?.68:s.progress<158?1.24:1)}
function sell6(e,sale){
 s.income=s.t;s.stock--;let lot=s.lots[0],price=lot.price;if(!--lot.count)s.lots.shift()
 let q={sale,price,end:s.t+4,fee:v.cube>s.t?3:0}
 if(Math.random()<.085&&!e.boss){v.queue.push(q);label(e,cash(sale)+' Pending',yellow)}
 else paid6(q,e)
 if(!s.stock)notice('库存清零！按 R 补货')
}
function paid6(q,e){s.orders++;s.combo++;s.sales+=q.sale;s.money+=q.sale-6-q.fee;s.cost+=q.price;office.bill+=q.fee;label(e,'+'+cash(q.sale),green);if(s.t>(s.chime||0)){s.chime=s.t+.28;fx6(6)}}
function step6(dt){
 let t=s.t
 if(t>=v.nextDps||!v.nextDps){let d=Object.values(v.totals).reduce((a,b)=>a+b.d,0);v.dps=d-(v.lastD||0);v.lastD=d;v.peak6=Math.max(v.dps,v.peak6||0);v.nextDps=t+1}
 if(duel5()){if(tool(13)&&p.hp<maxhp()*.3&&s.ult<=0)ult();raid6(s.boss,dt);for(let q of v.queue)q.end+=dt;if(v.tro)v.tro.end+=dt;v.nextNews+=dt;v.nextRank+=dt;s.income+=dt;if(v.cube)v.cube+=dt;return}
 if(t>=v.nextRank)ranking6()
 if(s.progress>=67.5&&s.progress<68&&v.wake!==v.month){v.wake=v.month;alert4('美国人醒了 · 中国运营下班失败');wave(40,2)}
 if(s.progress>=15&&s.progress<16&&v.ghost6!==v.month){v.ghost6=v.month;apply3('复制');notice('美西凌晨两点 · 幽灵跟卖上线')}
 if(s.ai&&t>(v.botAt||0))bot6()
 if(tool(13)>=2&&t>(v.agentsAt||0)){
 v.agentsAt=t+1.1
 for(let j=0;j<Math.min(3,s.tool[13]);j++){let e=s.foes[j];if(e){let a=s.t+j*tau/s.tool[13];beam({x:p.x+cos(a)*110,y:p.y+sin(a)*110},e,green,4);damage(e,68,green)}}
 }
 if(tool(13)>=2&&Math.floor(t/15)>Math.floor((t-dt)/15)){v.yellow=false;v.cube=0}
 if(combo4(13,3,5)&&t>(v.purge||0)){v.purge=t+20;s.gridUntil=t+2;say('DELETE FROM competitors');for(let e of s.foes.slice())damage(e,170,purple)}
 if(has(63))p.hp=Math.min(maxhp(),p.hp+dt*.5)
 if(v.cycle>=4&&t>(v.make||0)){cargo(10);v.make=t+20}
 if(v.cycle>=5&&t>(v.intercept||0)){s.shots=s.shots.filter(b=>!b.enemy);v.intercept=t+8}
 if(own6(10)&&t>(v.air||0)){v.air=t+9;s.barrage=true;label(p,'直升机支援',cyan)}
 if(v.tro&&(!s.foes.some(e=>e.tro&&e.hp>0)||t>v.tro.end)){s.money+=v.tro.money;if(t>v.tro.end)fee(Math.min(250,v.tro.money));v.tro=null;notice('律所结案 · 资金解冻')}
 while(v.queue.length&&t>=v.queue[0].end){let q=v.queue.shift();if(rand(1)<.7)paid6(q,p);else{cargo(1,q.price);label(p,'Canceled · 白高兴一场',yellow)}}
 if(!s.boss&&!paying5()){
 cityStep6()
 if(t>=v.nextNews&&v.npc-t>3){v.nextNews=t+15+rand(10);let i=Math.floor(rand(6));if(i===0){v.cube=t+15;alert4('重测 +0.1 英寸 · 15 秒配送 $9')}if(i===1){wave(28,6);v.yellow=true;alert4('高退货率黄标 · 开 Case 摘标')}if(i===2){u4('转化',15);alert4('美国退税季 · 转化翻倍')}if(i===3){s.boost=10;alert4('母亲节 · 礼品售价翻倍')}if(i===4){wave(45,7);alert4('返校季 · 宿舍大军来袭')}if(i===5){cargo(25);alert4('美西盘点 · 找回 25 件')}}
 if(v.cycle===6&&v.defense&&s.progress>90&&s.t>=v.rush5&&v.defended!==v.month){v.defended=v.month;begin4(7)}
 }
}
function stats6(){
 let sum=Object.values(v.totals).reduce((a,b)=>a+b.d,0)||1
 return '<p>秒伤 '+Math.round(v.dps||0)+' / 峰值 '+Math.round(v.peak6||0)+' · 火力 ×'+v.damage.toFixed(2)+' · '+(v.title6||'')+'</p>'+Object.entries(v.totals).map(([k,a])=>k+' '+Math.round(a.d/sum*100)+'%').join(' · ')+'<p>设施与奖励</p>'+v.ledger.join('<br>')
}
function hud6(){
 let t=s.t;$('toast6').hidden=!v.receipt||t-v.receipt.at>3.3
 let share=p.hp/maxhp();$('stats').lastElementChild.style.background=share>.8?green:share>.5?yellow:share>.25?'orange':red
 if(share<.1&&t>(v.heartbeat||0)){v.heartbeat=t+.7;beep(88,.24,'sine',.17,42)}
 let k=v.rank,goal=v.cycle<6?'目标 #'+ranks[v.cycle]+' '+guards[v.cycle]:'守擂 · 类目话事人'
 $('rank4').textContent='BSR #'+k+(v.changes>0?' ▲'+v.changes:v.changes<0?' ▼'+(-v.changes):'')+' · 风险 '+v.risk
 $('goal6').textContent=(duel5()?bios6[s.boss.side][1]:goal+' · 美西 '+String(Math.floor(s.progress/7.5)).padStart(2,'0')+'h')+(v.yellow?' / 黄标 −30%':'')+(v.cube>t?' / 配送 $9':'')+(v.tro?' / 冻结 '+cash(v.tro.money):'')+(v.contract?' / 悬赏剩 '+Math.max(0,v.contract-s.kills):'')
 if(duel5())$('clock').innerHTML=guards[s.boss.side]+'　'+Math.ceil(100*s.boss.hp/s.boss.max)+'%<br><small>PHASE 0'+(1+Math.max(0,s.boss.phase6))+' · 独立决斗</small>'
}
