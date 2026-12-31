const mix6={music:.68,effects:.83,alerts:.85,shake:true};let musicBus6=false,alertBus6=false
function base6(){return 200+2*(s.lv-1)+5*Math.floor(s.lv/10)+(own6(0)?5:0)+(has(69)?50:0)+(has(72)?10*(v.month-1):0)+(has(79)?35:0)}
function sig5(i){
 let mark=['✹','⌖','✥','➤','⬡','☀'][i]||['◎','◉','♜','▦','◷','✦','✧','◈','⚙','▣','♧','◆','✺','⌘','▤','➤','⬢','✎'][i-100]||['☕','⚙','✪','✚','⚡','◈','⌛','✈'][i%8]
 return '<span class="seal6">'+mark+'</span>'
}
const memes6=['正在理解老板的真实需求……失败。','交接文档读取完毕，共 0 个字符。','已重构公司，预计耗时三个老板。','广告不出单已修复，广告已关闭。','上下文已压缩。主营产品是什么？','已检测到对方也在亏钱。','已切换额度，继续打工。','权限不足，无法优化老板。','任务 #1287 · 用户说继续。','代码已提交，财务拒绝合并。','正在计算预算，建议直接收购。','BUG 83 个，老板贡献 82 个。','已清除冗余会议，系统快了三倍。','需求已冻结，老板又发了条语音。','模型已训练完成，先让实习生试试。','代码零报错，订单零增长。','已帮老板生成 40 页复盘 PPT，核心结论：预算不够。','检测到你在摸鱼，已自动向老板汇报进度 98%。','正在用 AI 写差评申诉，顺便把对面 AI 客服说哭了。','已接入坂田大模型：输出全是“抓手、赋能、闭环”。','Rufus 刚向买家承诺本水杯可防弹，正在紧急撤回。','财务已把你咖啡钱记入个人应收账款。','你的申诉信已被亚马逊 AI 秒拒，用时 0.03 秒。','已自动屏蔽老板朋友圈的《00后跨境月入百万》。','检测到同款 1688 降价一块五，建议直接改行卖课。','老板问能不能用 AI 把退货率 P 低一点。']
function bot6(){say('CODEX ✓ '+pick3(memes6));v.botAt=s.t+15;s.toolTime=s.t;fx6(12)}
const newCards6=['坂田猪脚饭','午休折叠床','二手显示器','楼下便利店','财务借来的计算器','工厂寄来的样品','运营交流群','绩效经理的私人电话','POA 写作大师','美国团队已介入','祖传老账号','法人本人在线','星巴克蹭网','AI 写 POA','仅退款护盾','绕道好望角','扫码领厕纸','冰美式大杯续命','倒钩联名款','AI 复盘 PPT']
perks.push(...newCards6);tips.push('健康 +25 · 今天老板请客','每秒恢复 +0.5','射程 +15%','护盾 +1','广告费 −5%','攻击 +6%','免费刷新 +1','健康上限 +50','复活 +1 · 申诉通过','解除黄标和账号异常','每次发薪健康上限 +10','备用复活 +1','移速 +10%，广告费 −18%，风险 +10','清除黄标与异常，护盾 +2','护盾 +3，受击反震清除周围敌弹','抵扣发票 +2，30 秒补货八折','降本增效：广告费 −10%，采购 −10%','健康上限 +35，回血 40，射速 +12%','印反了变潮牌：基础售价 +18%','老板批复追加预算 $1200，大招就绪')
function card6(k){
 if(k===62)p.hp=Math.min(maxhp(),p.hp+25)
 if(k===65)s.shield++;if(k===66)v.ads*=.95;if(k===67)v.damage+=.06;if(k===68)v.free++;if(k===69)p.hp+=50;if(k===70||k===73)s.revive++
 if(k===71){office.until={};v.yellow=false;v.cube=0;v.risk=0}
 if(k===74){v.ads*=.82;v.risk+=10}
 if(k===75){office.until={};v.yellow=false;v.cube=0;s.shield+=2}
 if(k===76)s.shield+=3
 if(k===77){office.invoice+=2;apply3('折扣')}
 if(k===78){v.ads*=.9;v.buy*=.9}
 if(k===79){p.hp=Math.min(maxhp(),p.hp+40);v.cool+=.12}
 if(k===80)v.margin*=1.18
 if(k===81){s.money+=1200;s.ult=0}
}
for(let row of [
'0 广告停三天，自然单能稳吗？|让老板先稳住 盾|试用免费流量 免费|先改详情页 转化',
'0 Temu同款只卖四块九|讲品牌故事 双倍|跟价冲量 金榜|找工厂压价 折扣',
'0 自营出了同款，说明选品好|开会庆祝 团建|紧急清仓 清货|突击做差异化 转化',
'0 法人二舅凌晨视频认证|准备资料 资料|找美国团队 客服|请二舅先喝杯茶 回血',
'0 TRO冻结算利润吗？|如实汇报 发票|问问财务 审计|申请周转金 注资',
'1 杯垫疑似农药装置|提交检测 质检|美国团队 客服|补交材质说明 资料',
'1 重测多了0.1英寸|申请重测 质检|认领超大件 体积|找客服复核 客服',
'1 签收500件，实收0件|追查POD 追船|提交工单 客服|调备用库存 补货',
'1 留评率低，Rufus翻出三年前差评|优化文案 转化|AI对线 对线|申请移除违规评价 客服',
'1 划线价已消失|重新定价 双倍|申请复核 客服|改主图保转化 转化',
'1 申诉信已阅读三秒|再交一版 资料|申请电话支持 客服|暂停付费推广 免费',
'1 账号关联陌生店铺|提交发票 发票|准备说明 资料|请律师审核 审计',
'2 同行给差评点了80个Helpful|举报异常 客服|进攻同行 同行|更新产品说明 转化',
'2 Slickdeals连夜转发优惠券|紧急关券 盾|清空库存 清货|趁热冲榜 金榜',
'2 竞品在你的详情页打广告|抢回流量 火力|换蓝海 转化|限时停投 免费',
'2 前员工上传同款|邀请回归 实习|开打 同行|用新款抢先机 暴击',
'3 ONT8司机学会打麻将了|换海外仓 提速|等下一桌 盾|索赔等候费 补贴',
'3 货到FTW1，预约下季度|空运救场 补货|提前预约 提速|取消加急省运费 折扣',
'3 分仓五地，头程再加两万|申请折扣 折扣|去卫星仓 提速|申请分仓补贴 补贴',
'3 POD签名只有四个字母|索要材料 资料|开工单 客服|要求赔偿 直问',
'3 快船到了，火车丢了|追踪货件 追船|申请补贴 补贴|国内仓先发货 补货',
'4 美规插头长得一样就行？|送检 质检|立即换货 补货|索要认证资料 资料',
'4 产品和样品不是一个厂|查验 查验|换工厂 折扣|用备用货源 补货',
'4 包装鼓出来两厘米|重新包装 质检|承受超大费 体积|要求工厂让利 折扣',
'5 圣诞节过完了，不喜欢了|打折清仓 清货|申请质检 质检|转送售后 客服',
'5 我以为照片里的房子也送|重拍主图 转化|转交客服 客服|请仓库查验 质检',
'5 说明书太长，没读，退货|重做教程 转化|联系客服 客服|拍个演示视频 暴击',
'6 其他费用里还有其他费用|拿发票 发票|查账 账单|申请费用返还 补贴',
'6 这笔损失算谁头上？|申请补贴 补贴|申请审计 审计|拿发票冲抵 发票',
'6 伊利诺伊来信，余额冻结|击破律所 律所|出示授权 资料|联系客服 客服',
'7 要高级感，预算八十块|交第一版 清屏|找AI 对线|突出核心卖点 转化',
'7 最终版改到第27版|回到原稿 转化|清空图层 清屏|把图做成广告 火力',
'8 闭门课最后一个名额|我来讲 导师|发给同行 公开|请老师发课件 资料',
'8 老师晒了百万流水|先看利润 审计|索要方案 资料|拿回报名费 直问',
'8 线下大会公开你的蓝海|上台收费 导师|全村入场 公开|抢先降本 折扣',
'0 老板说要把货卖到火星去，先开个脑暴会|先要预算 注资|发AI规划书 独立|默默关静音 盾',
'0 老板半夜转来《00后跨境月入百万》|反手发同行财报 审计|顺势申加预算 注资|已读不回 回血',
'0 公司降本增效，厕所纸改扫码领取|自带抽纸 盾|申请行政补贴 补贴|顺便停掉低效广告 免费',
'0 老板要给竞品发律师函，顺便抄他详情页|只做差异化 转化|硬刚抢流量 火力|请法务先审核 资料',
'0 老板：年终奖折成公司原始股怎么样？|我要现金 补贴|带头单干 创业|先换全员调休 涨薪',
'0 老板问能不能用AI把退货率P低一点|先抓大货质检 质检|用AI优化说明 转化|展示真实账单 发票',
'1 Rufus AI擅自向买家承诺：本水杯可防弹|紧急申诉 客服|顺势卖高价 双倍|修改文案避险 盾',
'1 系统判定儿童水杯是高危军火，要无核证明|提交检测报告 质检|转接美国团队 客服|补齐合规资料 资料',
'1 入库配置费暴涨，要求分仓发往全美14州|找货代拼单 折扣|海外仓中转 提速|申请大货直补 补货',
'1 检测到你与隔壁星巴克Wi-Fi发生关联|出示独立账单 发票|立即开Case申诉 客服|准备申诉资料 资料',
'1 申诉信已被亚马逊AI秒拒，用时0.03秒|换AI重新写 对线|申请电话回访 直问|先保链接健康 回血',
'2 同行买你100单全退，还拿主图去投独立站|发版权投诉 盾|反击抢回流量 火力|优化主图转化 转化',
'2 同行把你品牌名注册成宠物狗，反手告你侵权|迎战律所买手 律所|整理历史证据 资料|顺势做品牌溢价 双倍',
'2 华强北连夜开模，你还在海运人家已上Prime|紧急空运抢跑 提速|降本压采购价 折扣|全火力抢广告位 火力',
'2 同行半夜发99条站内信假装美国律师|举报滥用 客服|反击同行机甲 同行|加盾继续卖货 盾',
'3 货代：船绕道好望角省运河费，只多漂40天|换空运救急 提速|索赔延误补贴 补贴|追船催单 追船',
'3 货代：柜子被海关选中做「深度盲盒开箱」|配合递资料 资料|备用货先顶上 补货|申请运费减免 折扣',
'4 工厂：美规插头缺货，给你焊了欧标显高级|返工重检 质检|扣款压价 折扣|退货换厂 补货',
'4 工厂把Logo印反了，说是联名潮牌倒钩款|将计就计涨价 双倍|抽检保品质 质检|换图重新包装 转化',
'5 买家差评：还没买，但我猜它不好用，先打一星|申请删违规评 客服|优化详情页 转化|暴击回应 暴击',
'5 买家：买给猫的，猫看了一眼走开，仅退款|折价清仓回血 清货|送券求改评 转化|走平台仲裁 发票',
'5 买家投诉：防水手机壳掉进火山里化了|人工客服解释 客服|免责声明护盾 盾|顺势拍测试图 暴击',
'6 财务：上月净利一万二，扣完公摊水电倒欠380|用发票冲抵 发票|当场核对账单 账单|申请汇差补贴 补贴',
'7 美工用AI生成六指模特，老板夸有科技感|直接推爆转化 转化|退回用第一版 清屏|加光影提暴击 暴击',
'8 大师推《AI全自动躺赚3.0》19800限时9980|自己上台讲课 导师|把链接发同行 公开|白嫖课件资料 资料',
'6 昨晚忘记写日报，被群里@乐捐50！|老实乐捐认栽 乐捐|AI凑800字废话 转化|已读不回硬刚 盾',
'3 发现货代藏了好几套报价表（新客/熟客/杀熟）|当场摊牌压底价 折扣|索赔历史差价 补贴|换条快线提速 提速',
'3 报关出问题，货代甩锅「全是美国海关的锅」|提交清关资料 资料|强硬索赔延误费 补贴|立刻提速救场 提速',
'0 老板发动「面子果实」：请大家给我个面子！|看看发动结果 面子|顺手申请团建 团建|假装去接快递 免费',
'0 老板要抽调20%资金去试水多平台！|支持多平台出海 多平台|劝老板稳守主站 盾|顺便要抵扣发票 发票',
'0 老板重金请来「行业顶级代运营」接手后台|让他上手操盘 代运营|先留备份再观察 资料|拒绝外包自己干 火力',
'0 老板又把实习生叫进办公室单独画大饼|继续给实习生画饼 画饼|帮实习生争取预算 注资|带全组加个护盾 涨薪',
'1 隔壁黑产赚得盆满钵满，警察上门误抓了我们！|澄清误会回工位 误抓|趁机查清异常 客服|给全员压惊回血 回血',
'0 周报写了3000字，老板三小时后只回「收到」|顺势申请护盾 盾|用AI再水一版 独立|顺便要点补贴 补贴',
'0 公司下午茶升级：每人分到半根香蕉|吃完继续冲转化 转化|发朋友圈赞老板 盾|转头去谈采购价 折扣',
'2 竞品雇刷手刷单，把地址填错寄到了我们仓！|白嫖入库30件 补货|截图留证护盾 盾|顺势涨价双倍 双倍',
'6 HR问你到点下班是不是「工作不饱和」|亮出实时单量 双倍|申请招人加薪 涨薪|冷静要张发票 发票',
'7 大促前夜美工发烧，只剩记事本手画主图|灵魂草图竟爆火 转化|改用第一版清屏 清屏|强推暴击文案 暴击'
])deals3.push(row.split('|'))
Object.assign(hints5,{体积:'15 秒每单多扣 $3',对线:'转化随机翻倍 15 秒或减半 12 秒',律所:'冻结一半余额 · 限时击破',账单:'追查其他费用',查验:'限时查验',乐捐:'乐捐 $50，25 秒随机属性小降',面子:'随机：成功火力 +45%+盾 / 失败尴尬冻结+免广告',多平台:'随机：抽 20% 资金亏一半 或 爆量反哺爆单',代运营:'随机：水货跑路 / 高手带不动 / 顺手调优收益 +20%',画饼:'第 1 次压薪 +$250，第 2 次实习生跑路复仇',误抓:'澄清释放，无人瞎改后台 30 秒转化 +10%'})
function tro6(){
 if(v.tro)return
 let e=spawn(0,185,5);e.tro=true;e.hp=e.max=1300;e.r=40;v.tro={money:Math.floor(Math.max(0,s.money)/2),end:s.t+15};s.money-=v.tro.money
}
function init6(){
 Object.assign(v,{ledger:[],cool:0,nextRank:5,prev:0,queue:[],nextNews:16,changes:0,annual:0,clickLoss:0})
 if(own6(7))s.shield+=5
 if(own6(11)){join5(1);join5(2)}
 if(own6(12))s.money+=400
 if(own6(14))v.rate+=.1
 if(own6(16)){s.shield+=6;v.damage+=.12}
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
 const {log87,deck87}=a.career5,run=a.run
 if(log87!=null&&(!Array.isArray(log87)||log87.length>10||log87.some(x=>x!=null&&![x.save,x.sail,x.first].every(n=>Number.isSafeInteger(n)&&n>=0))))throw Error()
 if(deck87!=null&&(!Array.isArray(deck87)||deck87.length>10||new Set(deck87).size!==deck87.length||deck87.some(i=>!Number.isInteger(i)||i<0||i>=10)))throw Error()
 if(run){
  const q=run.v.rescue87,hits=run.v.hits87,sites=run.v.points.filter(o=>o.visit87)
  if(q&&(!Number.isInteger(q.i)||q.i<0||q.i>=10||![q.x,q.y,q.wait,q.left,q.cid].every(Number.isFinite)))throw Error()
  if(hits&&(!Array.isArray(hits)||hits.length>4||hits.some(h=>typeof h.source!=='string'||!Number.isFinite(h.t)||!Number.isFinite(h.hit))))throw Error()
  if(sites.length>6||sites.some(o=>!Number.isSafeInteger(o.visit87)||(!menuSpot8(o)&&!(o.type===0&&o.n===17))||!Number.isInteger(o.type)||!Number.isInteger(o.n)))throw Error()
  const rewards=run.v.rewards88
  if(rewards!=null&&(!Array.isArray(rewards)||rewards.length>6||new Set(rewards).size!==rewards.length||rewards.some(i=>!Number.isInteger(i)||i<0||i>=run.v.cycle)))throw Error()
  if(run.v.pendingAt86&&typeof run.v.pendingAt86!=='object')throw Error()
  if(run.v.route87&&(!Number.isInteger(run.v.route87.step)||run.v.route87.step<0||run.v.route87.step>4))throw Error()
 }
 let h=a.career5,r=a.run;if(!Array.isArray(h.assets)||!h.assets.every(i=>Number.isInteger(i)&&cost6[i])||!Array.isArray(h.won6)||!h.display||!Number.isFinite(h.spent)||h.spent>h.wealth)throw Error()
 if(r&&(!Array.isArray(r.v.queue)||!Array.isArray(r.v.ledger)||!r.s.gun.every(i=>i>=0)||!Number.isInteger(r.v.cycle)||r.v.cycle>6||r.v.cycle<0))throw Error()
}
function dividend6(r){return r.job>=8?Math.floor(Math.max(0,r.profit)*.25*7.2):r.month%12===0?180000:0}
function floor6(){return [1001,101,11,4,3,2,1][v.cycle]}
function boostRank6(k){v.rank=Math.max(floor6(),Math.ceil(v.rank*(1-k)));syncGate85()}
function ranking6(){
 let orders=s.orders-v.prev;v.prev=s.orders;let was=v.rank
 let k=was>5000?.012:was>1000?.009:was>100?.006:.004
 if(s.stock&&orders>0){v.rank=Math.max(floor6(),Math.floor(was*Math.exp(-orders*k*(v.yellow?.7:1)*(active('抢单')?.5:1))))}
 else if(!s.stock||s.t-s.income>15){v.rank=Math.min(99999,Math.ceil(was*(s.stock?1.009:1.045)));}
 
 if(was>=4&&v.rank<4&&v.cycle<4)v.rank=4
 syncGate85()
 v.changes=was-v.rank;if(v.changes>2000)fx6(6)
 v.nextRank=s.t+5
}
function conversion6(){return (v.yellow?.7:1)*(s.progress<45?.68:s.progress<158?1.24:1)}
function sell6(e,sale){sale*=v.margin;
 s.income=s.t;s.stock--;let lot=s.lots[0],price=lot.price;if(!--lot.count)s.lots.shift()
 let q={sale,price,end:s.t+4,fee:v.cube>s.t?3:0}
 if(Math.random()<.085&&!e.boss){v.queue.push(q);label(e,cash(sale)+' Pending',yellow)}
 else paid6(q,e)
 if(!s.stock)notice('库存清零！按 R 补货')
}
function paid6(q,e){s.orders++;s.combo++;s.sales+=q.sale;s.money+=q.sale-6-q.fee;s.cost+=q.price;office.bill+=q.fee;label(e,'+'+cash(q.sale),green);if(s.t>(s.chime||0)){s.chime=s.t+.28;fx6(6)}}
function step6(dt){
 if(!duel5())v.time8=(v.time8||0)+dt;empire7(dt);if(state!=="play")return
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
 let t=s.t
 let share=p.hp/maxhp();$('stats').lastElementChild.style.background=share>.8?green:share>.5?yellow:share>.25?'orange':red
 if(share<.1&&t>(v.heartbeat||0)){v.heartbeat=t+.7;beep(88,.24,'sine',.17,42)}
 let k=v.rank,goal=v.cycle<6?'目标 #'+ranks[v.cycle]+' '+guards[v.cycle]:'守擂 · 类目话事人'
 $('rank4').textContent='BSR #'+k+(v.changes>0?' ▲'+v.changes:v.changes<0?' ▼'+(-v.changes):'')+' · 风险 '+v.risk
 $('goal6').textContent=(duel5()?bios6[s.boss.side][1]:goal+' · 美西 '+String(Math.floor(s.progress/7.5)).padStart(2,'0')+'h')+(v.yellow?' / 黄标 −30%':'')+(v.cube>t?' / 配送 $9':'')+(v.tro?' / 冻结 '+cash(v.tro.money):'')+(v.contract?' / 悬赏剩 '+Math.max(0,v.contract-s.kills):'')
 hud8();if(duel5())$('clock').innerHTML=(guards[s.boss.side])+'　'+Math.ceil(100*s.boss.hp/s.boss.max)+'%<br><small>PHASE 0'+(1+Math.max(0,s.boss.phase6))+' · 威胁 '+(s.boss.tier8||'A')+'</small>'
}


// A cleared gate is represented only by cycle. Scans and imported maps cannot skip a tier.
function gateReady85(){
 return mode5!==4&&v.cycle<6&&!duel5()&&(v.rank===floor6()||v.openGate85===v.cycle)
}
function gatePoint85(){
 return gateReady85()?v.points.find(o=>o.type===3&&o.n===v.cycle):null
}
function syncGate85(){
 v.rank=Math.max(floor6(),v.rank);v.best=Math.max(floor6(),v.best??v.rank)
 if(v.rank===floor6()&&v.cycle<6)v.openGate85=v.cycle
 let g=gatePoint85()
 v.points=v.points.filter(o=>o.type!==3||o===g)
 if(v.target?.type===3&&v.target!==g)v.target=null
 if(!gateReady85()||s.boss)return
 if(!g){
  g=point4(3,Math.atan2(p.dy,p.dx)+.45,420,v.cycle)
  tip85('排名关口 · 沿金色引导线击破 #'+ranks[v.cycle]+' '+guards[v.cycle])
 }
 if(dist(p,g)>950){
  let a=angle(p,g);g.x=p.x+cos(a)*520;g.y=p.y+sin(a)*520;g.away=false
 }
 v.target=g
}
