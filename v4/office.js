let office,collection=new Set();
try{collection=new Set(JSON.parse(localStorage.cb4badges||'[]'))}catch{}
const face3=i=>'<i class="avatar" style="background-position:'+((i%3)*50)+'% '+Math.floor(i/3)*50+'%"></i>';
const pick3=a=>a[Math.floor(rand(a.length))],active=k=>office.until[k]>s.t;
function badge(i){office.won.add(i);collection.add(i);try{localStorage.cb4badges=JSON.stringify([...collection])}catch{}}
function officeStart(){
 office={until:{},won:new Set(),seen:new Set(),asks:new Set(),log:[],lines:banter.map(a=>a.slice().sort(()=>Math.random()-.5)),next:3,event:11,ask:30,plan:[],stories:[],bill:0,anxiety:30,mood:50,insight:Math.floor(rand(100)),cases:0,ghost:0,delays:0,returns:0,goose:0,reset:0,peak:0,miss:0,invoice:0,edits:0,turn:0,quiet:0,lastUlt:0};
 $('dispatch').hidden=true;$('chat').hidden=true;$('confirm').hidden=true;
}
function record(i,t){office.log.unshift(time(s.t)+' '+names3[i]+' / '+t);office.log.length=Math.min(40,office.log.length)}
function ping(i,t,major=false){
 let o=office;record(i,t);if(endless&&i===0)i=6;if(!major&&active('禁言'))return;
 o.sender=i;o.answered=false;s.hide=s.t+6;if(major){alert4(t);if(!s.boss)v.slow=s.t+.65}else beep(810,.1,"sine",.024,1120);$('chat').hidden=false;
 $('chat').innerHTML=face3(i)+'<em>'+names3[i]+'</em><br>'+t+'<div><button onclick="answer3(0)">F 收到 +盾</button><button onclick="answer3(1)">优化 +大招</button><button onclick="answer3(2)">X 装死</button><button onclick="answer3(3)">禁言</button></div>';
 if(major){o.next=s.t+5.2;speak(t)}
}
function answer3(i){
 let o=office;if(state!=='play'||o.answered)return;o.answered=true;$('chat').hidden=true;
 if(i<2){if(!i&&tool(15))s.shield+=s.tool[15];reply(i);o.mood+=4;o.anxiety-=3}
 else{if(i===3)o.until.禁言=s.t+8;else{o.until.装死=s.t+4;o.event+=3}o.anxiety+=12;if(++o.ghost>=5)badge(5)}
}
const shipping=[['海运慢船',25,150,510],['美森快船',12,100,400],['紧急空运',2,50,350]];
function quote3(i){
 let [name,t,n,cost]=shipping[i];return {i,name,t:t*v.ship*(v.zone===3?.7:1)*(has(38)?.5:1),n:n+has(25)*30,cost:Math.round(cost*v.buy*(v.zone===2?.8:1)*(1-.1*tool(16))*(1-.4*has(7))*(1-.1*tool(3))*(has(39)?.9:1)*(active('折扣')?.8:1))}
}
function cargo(n,price=0){s.stock+=n;s.lots.push({count:n,price})}
function supply(){
 if(state!=='play')return;
 if(office.ship)return notice('在途 '+office.ship.n+' 件 · '+Math.ceil(office.ship.eta-s.t)+' 秒');
 if(active('停产'))return notice('工厂放假中 · '+Math.ceil(office.until.停产-s.t)+' 秒');
 show('shipping','选择物流','<div id="cards" class="row">'+shipping.map((_,i)=>{
 let q=quote3(i);return '<button style="--p:'+cyan+'" onclick="order3('+i+')" '+(q.cost>s.money?'disabled':'')+'><small>0'+(i+1)+' / '+q.t+' 秒</small>'+q.name+'<p>'+q.n+' 件 · '+cash(q.cost)+'</p><em>'+(q.cost>s.money?'余额不足':'立即下单')+'</em></button>'}).join('')+'</div><p>下单扣款，到货后才能销售。查验可能延迟到货。</p><button onclick="resume()">取消　Esc</button>','余额 '+cash(s.money))
}
function order3(i,auto=false){
 if(!auto&&state!=='shipping'||office.ship||active('停产'))return;
 let q=quote3(i);if(q.cost>s.money)return;
 s.money-=q.cost;office.ship={...q,eta:s.t+q.t,delay:!v.safe&&!has(52)&&i!==2&&Math.random()<.24};
 if(!auto)resume();if(i===2)badge(27);ping(3,q.name+'已发，'+q.n+' 件在路上。',true)
}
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
 case '盾':s.shield++;return '护盾 +1';
 case '冻结':buff(k,4);return '敌群冻结 4 秒';
 case '禁言':buff(k,10);return '工作群静音 10 秒';
 case '火力':buff(k);return '伤害 +60%';
 case '独立':badge(21);s.ult=0;return '大招就绪';
 case '客服':if(o.cases===2)badge(10);if(++o.cases>=10)badge(8);if(o.cases%5===0||has(42)||Math.random()<.55){for(let a of ['机械狗','附费','缩圈','抢单','隐账','停火'])u[a]=0;return '美国团队介入，异常解除'}s.shield++;return '已转交团队 · 补偿护盾';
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
 case '质检':badge(25);buff(k,30);return '30 秒压制退货复活';
 case '退货':wave(55,6);o.returns+=55;badge(9);return '节后集体退款，'+fee(35);
 case '暴击':buff(k);return '暴击率 +30%';
 case '反向':buff(k,4);return '好评一星，方向反转 4 秒';
 case '战斗鹅':o.goose++;badge(17);buff(k,14);return '鹅本体已到，自动清怪 14 秒';
 case '审计':if(!o.invoice)badge(18);return fee(120);
 case '补贴':o.bill-=100;s.money+=100;return '汇兑收益 +100';
 case '清屏':badge(12);boom(p,450,2);for(let e of s.foes.slice())if(!e.boss)damage(e,150,purple);return '美工清屏，随后离职';
 case '实习':buff(k,24);return '分身助战 24 秒';
 case '公开':wave(200,0);return '课程限量发售，同行集体入场';
 case '导师':buff(k,15);return '开课 15 秒，每次击破收 $0.5';
 default:throw Error(k)
 }
}
function officeCard(k){
 if(k<38)return;
 let key=['','','','质检','客服','发票','','','','战斗鹅','回血','转化','','补货','','双倍','','清屏','免费','导师','','','补贴',''][k-38];
 if(key)apply3(key);
 if(k===40)cargo(60);if(k===44)s.money+=600;if(k===45)s.inv=6;if(k===50)s.money+=900;if(k===58)s.revive++;if(k===59)s.ult=0;if(k===61)s.shield+=3;
}
function event3(i){
 let [n,title,key]=news3[i],o=office;o.seen.add(i);
 let effect=apply3(key);if(['机械狗','缩圈','审核','抢单'].includes(key)){v.disaster=s.t+1.25;beep(120,.55,'triangle',.11,670)}ping(+n,title.replaceAll('_',' ')+' · '+effect,true);notice(title.replaceAll('_',' '),1.4)
}
function deal3(i){
 let o=office,[t,...answers]=deals3[i],who=+t[0];o.deal=i;o.asks.add(i);
 show('decision',t.slice(2).replaceAll('_',' '),'<div id="cards" class="row">'+answers.map((a,j)=>'<button style="--p:'+cyan+'" onclick="decide3('+j+')"><small>0'+(j+1)+' / 方案</small>'+a.split(' ')[0]+'<p>'+a.split(' ')[1]+(tool(12)?' · '+hint4(a.split(' ')[1]):'')+'</p></button>').join('')+'</div><p>战斗已暂停，按 1 / 2 / 3 选择</p>',face3(who)+names3[who])
}
function decide3(j){
 if(state!=='decision')return;let o=office,a=deals3[o.deal],k=a[j+1].split(' ')[1];resume();
 if(o.plan.length&&o.plan[0][1]===o.deal&&o.plan[0][0]==='ask'){o.plan.shift();if(['盾','质检','独立','提速','涨薪'].includes(k))o.plan.splice(0,2);else if(k==='创业')o.plan[0]=['event',22]}
 o.ask=s.t+42;s.readyAt=Math.max(s.readyAt,s.t+4);ping(+a[0][0],a[j+1].split(' ')[0]+' · '+apply3(k),true)
}
