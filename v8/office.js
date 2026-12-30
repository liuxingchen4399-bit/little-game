let office,collection=new Set();
try{collection=new Set(JSON.parse(localStorage.cb8badges||'[]'))}catch{}
const face3=i=>'<i class="avatar" style="background-position:'+((i%3)*50)+'% '+Math.floor(i/3)*50+'%"></i>';
const pick3=a=>a[Math.floor(rand(a.length))],active=k=>office.until[k]>s.t;
function badge(i){office.won.add(i);collection.add(i);try{localStorage.cb8badges=JSON.stringify([...collection])}catch{}}
function officeStart(){
 office={until:{},won:new Set(),seen:new Set(),asks:new Set(),log:[],lines:banter.map(a=>a.slice().sort(()=>Math.random()-.5)),next:3,event:11,ask:30,plan:[],stories:[],bill:0,anxiety:30,mood:50,insight:Math.floor(rand(100)),cases:0,ghost:0,delays:0,returns:0,reset:0,peak:0,miss:0,invoice:0,edits:0,turn:0,quiet:0,lastUlt:0};
 $('dispatch').hidden=true;$('chat').hidden=true;
}
function record(i,t){office.log.unshift(time(s.t)+' '+names3[i]+' / '+t);office.log.length=Math.min(40,office.log.length)}
function ping(i,t,major=false){record(i,t);if(major)alert4(t)}
const shipping=[['海运慢船',25,150,510],['美森快船',12,100,400],['紧急空运',2,50,350]];
function quote3(i){
 let [name,t,n,cost]=shipping[i];let m=scale8();return {i,name,t:t*v.ship*(v.zone===3?.7:1)*(has(38)?.5:1),n:Math.round((n+has(25)*30)*m),cost:Math.round(m*cost*v.buy*(v.zone===2?.8:1)*(1-.1*tool(16))*(1-.4*has(7))*(1-.1*tool(3))*(has(39)?.9:1)*(active('折扣')?.8:1))}
}
function cargo(n,price=0){s.stock+=n;s.lots.push({count:n,price})}
function fee(n){
 let o=office;if(o.invoice){o.invoice--;return '发票已抵扣'}
 n=Math.min(n,Math.max(0,Math.floor(s.money)));s.money-=n;o.bill+=n;return '额外费用 −'+cash(n)
}
function task3(k){
 let o=office;if(o.task)return '已有现场任务，改送一层护盾'+(s.shield++?'':'');
 let a=rand(tau);o.task={x:p.x+cos(a)*178,y:p.y+sin(a)*178,k,end:s.t+8};
 return '8 秒内靠近黄色标记'
}
function apply3(k){
 const o=office,u=o.until,buff=(v,t=10)=>u[v]=s.t+t;
 switch(k){
 case '体积':v.cube=s.t+15;return '超大件 15 秒';
 case '对线':return apply3(rand(1)<.5?'转化':'抢单');
 case '律所':tro6();return '15 秒击破律所买手';
 case '盾':s.shield++;return '护盾 +1';
 case '冻结':buff(k,4);return '敌群冻结 4 秒';
 case '禁言':buff(k,10);return '工作群静音 10 秒';
 case '火力':buff(k);return '伤害 +60%';
 case '独立':badge(21);s.ult=0;return '大招就绪';
 case '客服':v.yellow=false;v.cube=0;if(o.cases===2)badge(10);if(++o.cases>=10)badge(8);if(o.cases%5===0||has(42)||Math.random()<.55){for(let a of ['机械狗','附费','缩圈','抢单','隐账','停火'])u[a]=0;return '美国团队介入，异常解除'}s.shield++;return '已转交团队 · 补偿护盾';
 case '直问':badge(20);s.money+=80;return '返还 $80';
 case '折扣':buff(k,30);return '30 秒内补货八折';
 case '补货':cargo(40);return '赠送 40 件';
 case '发票':o.invoice++;return '抵扣下一笔费用';
 case '转化':buff(k,15);return '15 秒转化概率翻倍';
 case '创业':o.founder=true;s.money+=600;return '单干启动金 +600';
 case '涨薪':badge(15);o.salary=true;s.shield+=3;return '全员护盾 +3';
 case '清货':{let n=Math.min(s.stock,45);for(let j=0;j<n;j++){let lot=s.lots[0];s.cost+=lot.price;if(!--lot.count)s.lots.shift()}s.stock-=n;s.orders+=n;s.sales+=n*11;s.money+=n*5;return '折价售出 '+n+' 件'}
 case '狂热8':buff(k,8);return '8 秒火力三倍，广告费五倍';
 case '幻影':badge(23);wave(1,5);s.shield++;return '数据来源：老板口述。护盾 +1';
 case '团建':p.hp=maxhp();return '满血，'+fee(60);
 case '追饼':case '资料':case '账单':case '追船':if(k==='追船'&&!o.ship)return apply3('提速');return task3(k);
 case '扫描':if(has(46)){badge(26);return '反查雷达已拦截'}return task3(k);
 case '停火':buff(k,5);return '主武器停机 5 秒';
 case '注资':s.money+=500;wave(24,1);return '预算 +500，同行闻讯赶来';
 case '附费':buff(k,20);return '20 秒内每单另扣 $2';
 case '缩圈':o.center={x:p.x,y:p.y};buff(k,9);return '9 秒内离开红圈会受伤';
 case '机械狗':buff(k,8);return '汪！8 秒内攻速减半，可开 Case';
 case '抢单':buff(k,12);return '12 秒内转化减半';
 case '虫潮':wave(80,0);return '类目漂来 80 只点击虫';
 case '隐账':buff(k);return '广告费继续扣，净利隐藏';
 case '免费':buff(k);return '10 秒免广告费';
 case '金榜':buff(k);s.boost=10;wave(50,4);return '售价翻倍，全村都来了';
 case '围攻':wave(120);s.boost=8;return '同行围攻，售价翻倍';
 case '双倍':s.boost=10;return '10 秒售价翻倍';
 case '回血':p.hp=maxhp();return '健康回满';
 case '降价':buff(k);return '10 秒售价七折';
 case '同行':case '轰炸':case '护甲':case '直营':case '复制':{
 let i=['复制','同行','轰炸','直营','护甲'].indexOf(k),e=spawn(rand(tau),235,[2,7,5,4,3][i]);e.r=37;e.hp=e.max=[640,400,760,580,1250][i];e.rival=i+1;e.next3=s.t+1;return '击破红色标记的竞对机甲'}
 case '提速':if(o.ship){o.ship.eta=s.t+1;o.ship.delay=false;return '一秒到货'}buff(k,32);return '下单后极速送达，有效 32 秒';
 case '查验':if(!o.ship)return '下批货需预检 · '+task3('资料');if(o.ship&&!has(52)){o.ship.eta+=8;if(++o.delays>=3)badge(7)}return task3(k);
 case '样品':buff(k,7);u.塑料=s.t+14;return '7 秒伤害翻倍，随后 7 秒减半';
 case '停产':buff(k,12);return '工厂停接新单 12 秒';
 case '质检':v.yellow=false;v.cube=0;badge(25);buff(k,30);return '30 秒压制退货复活';
 case '退货':wave(55,6);o.returns+=55;badge(9);return '节后集体退款，'+fee(35);
 case '暴击':buff(k);return '暴击率 +30%';
 case '反向':buff(k,4);return '好评一星，方向反转 4 秒';
 case '审计':if(!o.invoice)badge(18);return fee(120);
 case '补贴':o.bill-=100;s.money+=100;return '汇兑收益 +100';
 case '清屏':badge(12);boom(p,450,2);for(let e of s.foes.slice())if(!e.boss)damage(e,150,purple);return '美工清屏，随后离职';
 case '实习':badge(17);return join5(0);
 case '公开':wave(200,0);return '课程限量发售，同行集体入场';
 case '导师':buff(k,15);return '开课 15 秒，每次击破收 $0.5';
 case '乐捐':{
  let paid=fee(50),deb=pick3([['乐捐转化','转化 −15%'],['乐捐攻速','攻速 −12%'],['乐捐移速','移速 −12%']]);
  buff(deb[0],25);ticket6('忘记写日报 · 乐捐 $50','群里被 @ 乐捐并产生怨气 · 25 秒内'+deb[1],-2,'OFFICE  /  职场乐捐');
  return paid+'，25 秒'+deb[1]
 }
 case '面子':{
  if(rand(1)<.5){
   buff('面子成功',12);s.shield+=2;for(let a of v.team)a.mood=clamp((a.mood??75)-4,0,100);
   ticket6('面子果实发动成功！','全员齐声鼓掌恭维 · 12 秒火力 +45% · 护盾 +2',9,'BOSS  /  面子果实');
   return '大家疯狂恭维 · 12 秒火力 +45% / 护盾 +2'
  }
  buff('冻结',4);buff('免费',10);
  ticket6('面子果实发动失败…','空气凝固，大家尴尬地假装低头看屏幕 · 冻结 4 秒 / 免广告 10 秒',6,'BOSS  /  社死现场');
  return '全员假装没看见 · 尴尬冻结 4 秒 / 免广告 10 秒'
 }
 case '多平台':{
  let stake=Math.round(Math.max(0,s.money)*.2);
  if(rand(1)<.5){
   let loss=Math.round(stake*.5);s.money-=loss;office.bill+=loss;
   ticket6('老板多平台试水亏了一半','抽调 20% 资金（'+cash(stake)+'）亏回一半 · 实损 '+cash(loss)+'，「就当交学费」',-1,'OFFICE  /  多平台学费');
   return '抽调 '+cash(stake)+' 亏损一半，实损 '+cash(loss)
  }
  let gain=Math.round(Math.max(220,stake*.5));s.money+=gain;s.surge=15;buff('转化',20);
  ticket6('多平台爆量反哺 Amazon！','抽调资金意外带火站外流量 · 盈利 +'+cash(gain)+' · 20 秒转化翻倍 & 爆单',9,'OFFICE  /  多平台爆量');
  return '爆量引流 Amazon · 净赚 +'+cash(gain)+' / 爆单 15 秒'
 }
 case '代运营':{
  let r=rand(1);
  if(r<.34){
   let loss=fee(90);
   ticket6('高薪代运营竟是纯水货','后台只会开自动广告，被发现后连夜跑路 · '+loss,-1,'AGENCY  /  水货跑路');
   return '水货被发现跑路 · '+loss
  }else if(r<.67){
   ticket6('顶尖代运营看呆了','真高手看一眼后台产品和预算，留下一句「带不动，告辞」体面跑路',-2,'AGENCY  /  带不动告辞');
   return '高手看了一眼后台：带不动，告辞'
  }
  buff('高手收益',35);
  ticket6('高手带不动跑路 · 但顺手调了一手','虽然留书告辞，临走随手优化了链接 · 35 秒内订单收益 +20%',9,'AGENCY  /  高人指点');
  return '高手跑路前顺手优化 · 35 秒订单收益 +20%'
 }
 case '画饼':{
  v.pieCount8=(v.pieCount8||0)+1;
  let ax=v.team.find(q=>!q.i);
  if(v.pieCount8===1||!ax){
   s.money+=250;s.shield++;if(ax)ax.mood=clamp((ax.mood??75)-10,0,100);
   ticket6('老板画饼初见成效','成功说服实习生降低薪水要求 · 节省 $250 · 护盾 +1（再画一次恐跑路）',6,'HR  /  画饼第 1 次');
   return '成功压低实习生薪资 · +$250 / 护盾 +1'
  }
  v.team=v.team.filter(q=>q!==ax);v.staff=v.staff.filter(i=>i!==0);v.depart7=s.t+20;
  ticket6('第二次画饼 · 实习生提桶跑路！','阿星彻底清醒当场离职！20 秒后将以竞对顶尖操盘手身份杀回',-1,'HR  /  画饼翻车');
  return '二次画饼失败！实习生跑路，20 秒后复仇'
 }
 case '误抓':{
  buff('误抓转化',30);s.shield++;
  ticket6('警察抓黑产误抓了我们！','澄清误会释放后发现：今天没人瞎改广告，自然转化反而 +10%（30 秒）',9,'NEWS  /  少动后台定律');
  return '误会澄清 · 无人瞎改后台，30 秒转化 +10%'
 }
 default:throw Error(k)
 }
}
function officeCard(k){
 if(k<38)return;
 let key=['','','','质检','客服','发票','','','','实习','回血','转化','','补货','','双倍','','清屏','免费','导师','','','补贴',''][k-38];
 if(key)apply3(key);
 if(k===40)cargo(60);if(k===44)s.money+=600;if(k===45)s.inv=6;if(k===50)s.money+=900;if(k===58)s.revive++;if(k===59)s.ult=0;if(k===61)s.shield+=3;
}
function event3(i){
 let [n,title,key]=news3[i],o=office;o.seen.add(i);
 let effect=apply3(key);if(['机械狗','缩圈','审核','抢单'].includes(key)){v.disaster=s.t+1.25;beep(120,.55,'triangle',.11,670)}ping(+n,title.replaceAll('_',' ')+' · '+effect,true);notice(title.replaceAll('_',' '),1.4)
}
