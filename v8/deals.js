const jobs4=[
 ['广告代运营',500,'我保证销量和 ACOS 一起降。','智能分身，广告费 −40%','广告费 −20%','火力 +10%','收到空白广告周报','广告费提高 30%'],
 ['Listing',300,'纯母语团队，连电脑都是美版。','转化 +60%','转化 +30%','转化 +10%','Premium 改成 High Quality','7 英寸写成 7 英尺，召唤退货潮'],
 ['货代',200,'包税，不包这个税。','运输时间减半，免延误','运输提速 25%','运输提速 10%','赠送一张船的照片','偏远附加费 $300'],
 ['财税',240,'其他费用里还有其他。','三张抵扣发票','两张发票','一张发票','新建工作簿.xlsx','账目隐藏 20 秒'],
 ['供应链',260,'我跟厂长很熟，我们一个群。','采购成本 −30%','采购成本 −18%','赠送 50 件','转发你的报价单','采购成本增加 15%'],
 ['培训导师',998,'原价 9980，群里最后一个名额。','导师光环 · 伤害 +55%','转职金牌导师','火力 +15%','年度目标模板','推荐全村开同款'],
 ['AI 自动化',400,'一个 AI 替代十个运营。','两台机械分身','一台分身','攻击 +8%','你是一名十年运营专家……','上下文用完，武器停机 5 秒']
];
const quality4=['神级','优质','普通','水货','坑爹','诈骗'],clue4=['有老客户带着锦旗来续约','愿意展示后台','有案例，有合同','截图年份被裁了','合同写着最终解释权','付款码比头像还大'];
function shop4(o){
 let [j,price,pitch]=jobs4[o.job];
 if(o.review)return modal4('售后评价',o.result,[['给差评',()=>{badge(42);remove4(o)}],['算了',()=>remove4(o)]]);
 modal4(j+' · '+cash(price),pitch+'<br>线索 · '+clue4[o.grade]+(tool(11)||v.intel?'<br>利润透镜 · '+quality4[o.grade]:'')+'<br>余额 '+cash(s.money),[['支付 '+cash(price),()=>buy4(o)]])
}
function buy4(o){
 let j=o.job,g=o.grade,a=jobs4[j],price=a[1];
 if(s.money<price)return notice('游戏资金不足');
 let prev={rate:v.rate,ads:v.ads,ship:v.ship,buy:v.buy,damage:v.damage,clones:v.clones,money:s.money,invoice:office.invoice};if(g<3)v.services7=(v.services7||0)+1;fee(price);let r=quality4[g]+' · '+(a[g+3]||'快追！8 秒内击破逃跑机甲可退款');
 if(!g)badge(35);v.bad=g>=3?v.bad+1:0;if(v.bad>=3)badge(34);
 if(g===5){let e=spawn(0,143,1);e.fraud=prev.invoice?0:price;e.scam8=true;e.hp=e.max=650;e.r=31;e.speed=-42;e.rival=1;e.next3=Infinity;v.thief=e;remove4(o)}
 else{
 if(g<3){
 if(j===0){v.ads*=[.6,.8,1][g];if(!g)v.clones++;if(g===2)v.damage+=.1}
 if(j===1)v.rate+=[.6,.3,.1][g];
 if(j===2){v.ship*=[.5,.75,.9][g];if(!g)v.safe=true}
 if(j===3)office.invoice+=3-g;
 if(j===4){v.buy*=[.7,.82,1][g];if(g===2)cargo(50)}
 if(j===5){if(!g){v.damage+=.55;v.crown=true}else if(g===1){s.course=true;v.crown=true}else v.damage+=.15}
 if(j===6){v.clones+=2-g;if(g===2)v.damage+=.08}
 }
 if(g===4)[()=>v.ads*=1.3,()=>wave(55,6),()=>fee(300),()=>u4('隐账',20),()=>v.buy*=1.15,()=>wave(110),()=>u4('停火',5)][j]();
 if(g>=3){o.review=true;o.result=r}else remove4(o)
 }
 service8(o,r,prev)
}
const shadowGear=['黑色流量核心 · 伤害 +50% / 健康上限 −10','暗影复制器 · 分身 +2 / 风险 +20','禁忌排名引擎 · BSR 提升 / 风险 +25','血色广告 · 广告费 −80% / 每秒 −1 健康','黑洞订单 · 旺季 20 秒 / 风险 +35','深渊协议 · 火力翻倍并回血 / 风险至少 80'];
function shadow4(o){
 if(v.black86)return
 o.black86=true;v.black86=true;draftState85();checkpoint5()
}
function shadowChoices86(o){return shadowGear.map((n,i)=>[n,()=>{
 if(i===0){v.damage+=.5;v.reduce+=10;p.hp=Math.min(p.hp,maxhp())}
 if(i===1){v.clones+=2;v.risk+=20}
 if(i===2){boostRank6(.1);v.risk+=25}
 if(i===3){v.ads*=.2;v.bleed++}
 if(i===4){s.surge=20;v.risk+=35}
 if(i===5){v.damage*=2;p.hp=maxhp();v.risk=Math.max(v.risk,80)}
 remove4(o);alert4('交易完成 · '+n)
 }])
}
function after4(e){
 if((e.fraud||e.scam8)&&s.t<e.born+8){office.bill-=e.fraud;s.money+=e.fraud;badge(36);ticket6('追击成功','已追回 '+cash(e.fraud)+' · 火力 +5%',9);v.damage+=.05}
 if(e.rival)boostRank6(.035)
}
function holiday4(){
 let i=v.holiday=(v.holiday+1)%8;
 alert4(festival4[i]);v.festival=s.t+42;
 switch(i){case 0:u4('会员日',12);wave(120);break;case 1:s.boost=12;break;case 2:wave(90,2);break;case 3:wave(120,4);break;case 4:cargo(60);break;case 5:wave(80,6);break;case 6:u4('停产',10);break;case 7:s.barrage=true;wave(60,7)}
}
function tick4(dt){
 v.zone=zoneAt8(p.x,p.y);
 let t=s.t;
 if(v.alarm<t)$('flash4').textContent='';
 if(v.thief&&t-v.thief.born>=8){if(v.thief.hp>0)ticket6("追击超时","对方已注销公司",-1);v.thief.hp=0;v.thief=null}
 if(s.orders>v.last){v.last=s.orders;if(s.orders%10===0)s.barrage=true}
 if(v.contract&&s.kills>=v.contract){v.contract=0;s.money+=300;ticket6('产业园悬赏完成','到账 +$300',4)}
 if(v.risk>=20&&v.risk<40&&!v.warned){v.warned=true;alert4("平台关注 · 继续交易将引来审核无人机")}if(v.risk>=80&&t>v.heat){v.heat=t+16;apply3('轰炸')}else if(v.risk>=40&&t>v.heat){v.heat=t+15;wave(10,2);alert4(v.risk>=60?'绩效警告 · 审核无人机':'平台调查中')}
 if(v.bleed&&!paying5())p.hp=Math.max(1,p.hp-dt*v.bleed);
 boost4();if(state!=='play'||s.boss)return;
 if(v.risk>=100&&!paying5()){v.risk=100;begin4(6);return}
 if(!paying5()&&t>v.festival)holiday4();
 v.points=v.points.filter(o=>o.visit87||(o.type===0&&o.n===6?dist(o,p)<1100:o.type===3||o.black86||dist(o,p)<2200||o===v.target));
 for(let i=0;i<7;i++)if(i!==3&&!v.points.some(o=>o.type===i&&!o.review)){
 if(i===2&&v.dark>t)continue;point4(i,rand(tau),540+rand(320),i===3?v.cycle:0)
 }
 if(v.points.filter(o=>o.type===1&&!o.review).length<1&&t>v.due){point4(1,rand(tau),560);v.due=t+46}if(v.points.filter(o=>o.type===0&&o.n!==6&&o.n!==12).length<5)point4(0,rand(tau),700+rand(320),pick3([0,1,2,3,4,5,7,8,9,10,10,11,13,14,16]));
 if(v.points.length>24){let i=v.points.findIndex(o=>!o.visit87&&o!==v.target&&!o.black86&&o.type!==3&&!(o.type===0&&o.n===6));if(i>=0)v.points.splice(i,1)}
 const gate=gatePoint85();v.near=null;let best=115;
 for(let o of v.points){
 let d=dist(p,o);
 if(o.type===2&&!o.touched&&d>89&&d<170&&!o.warn){o.warn=true;alert4("黑帽红圈 · 接触扣健康，攻击 +15%")}if(o.type===2&&!o.touched&&d<89&&!paying5()){
 o.touched=true;v.risk+=10;v.damage+=.15;let loss=tool(6)>=2?5:10;p.hp=Math.max(1,p.hp-loss);v.dark=t+7;alert4('黑帽接触 · 健康 −'+loss+'　攻击 +15%　风险 +10')
 }
 if(o.visit87)continue;if(d>115)o.away=false;if(!o.away&&d<best&&!(o.ignore>t)){best=d;v.near=o}
 }
 if(gate&&!gate.visit87&&dist(p,gate)<65&&!gate.away&&!(gate.ignore>t))v.near=gate
 contact5(dt)
}
