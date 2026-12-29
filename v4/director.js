function field3(dt){
 let o=office,t=s.t;
 if(active('缩圈')&&dist(p,o.center)>185)hurt(5);
 if(o.ship){
 let q=o.ship;if(active('提速')){q.eta=Math.min(q.eta,t+1);o.until.提速=0;q.delay=false}
 if(q.delay&&q.eta-t<5&&!s.boss&&!o.task){q.delay=false;event3(23)}
 if(q.eta<=t){if(!s.stock)badge(24);cargo(q.n,q.cost/q.n);o.ship=null;notice(q.name+' 到仓 +'+q.n+' 件',1.6)}
 }
 if(o.task){
 let a=o.task,d=dist(p,a);
 if(a.k==='追饼'||a.k==='追船'){let b=angle(p,a);a.x+=cos(b)*dt*66;a.y+=sin(b)*dt*66}
 if(d<56||a.end<t){
 o.task=null;let ok=d<56,res=ok?'任务完成':'超时';
 if(a.k==='扫描'){if(ok){o.plan=o.plan.filter(a=>a[1]!==29);badge(26);s.shield+=2;res='反查拦截 · 护盾 +2'}else res=apply3('复制')}
 if(a.k==='查验'&&ok)res=apply3('提速');
 if(a.k==='资料'&&ok)res=apply3('发票');
 if(a.k==='账单')res=ok?'已消灭其他费用':fee(90);
 if(a.k==='追船'){if(ok)res=apply3('提速');else if(o.ship){o.ship.eta+=8;res='货代绕路，延误 8 秒'}}
 if(a.k==='追饼'){badge(22);res='股份已转为口头承诺';s.shield++}
 notice(res,1.6);record(0,res)
 }
 }
 if(s.stock>=1000)badge(6);if(s.orders>=6&&s.t<10)badge(4);
 if(s.t>45&&!o.lastUlt)badge(3);
 o.peak=Math.max(o.peak,profit());
 for(let e of s.foes)if(e.rival&&e.hp>0&&e.next3<t){
 e.next3=t+1.6;if(e.rival===2)o.until.降价=t+2;
 if(e.rival===4)wave(8,7);
 let count=[0,3+s.gun[id],3,9,2,5][e.rival];
 for(let j=0;j<count;j++)shot(e,angle(e,p)+(j-count/2)*.18,7,red,true)
 }
 if((active('战斗鹅')||active('实习'))&&t>(o.fire||0)){
 o.fire=t+.32;let a={x:p.x+77,y:p.y-62};for(let e of s.foes.slice(0,6)){beam(a,e,yellow,3);damage(e,50,yellow)}
 }
 if(state!=='play'||s.boss||s.progress>s.period-3)return;
 if(t>=o.ask&&!active('装死')){
 let left=deals3.map((_,i)=>i).filter(i=>!o.asks.has(i)&&!plots3.some(a=>a[2]===i&&!o.stories.includes(a[0])));
 let d=o.plan[0]?.[0]==='ask'?o.plan[0][1]:pick3(left);
 if(endless&&[0,9,11].includes(d)){if(o.plan[0]?.[0]==="ask")o.plan.shift();d=15}if(d!=null){deal3(d);return}o.ask=t+35
 }
 if(t>=o.event&&!active('装死')){
 if(!o.plan.length&&o.stories.length<2){
 let a=pick3(plots3.filter(x=>!o.stories.includes(x[0])&&!o.asks.has(x[2])));
 if(a){o.stories.push(a[0]);o.plan=a.slice(1).map((n,i)=>[i===1?'ask':'event',n]);record(0,'剧情 · '+a[0])}
 }
 let n=o.plan[0]?.[0]==='event'?o.plan.shift()[1]:null;
 if(n==null){
 let left=news3.map((_,i)=>i).filter(i=>!o.seen.has(i)&&![23,25].includes(i));
 if(!left.length){o.seen.clear();left=[0,4,12,17,36]}
 n=pick3(left);
 if(!endless&&o.anxiety>65){n=o.insight<50?0:4;o.anxiety=15}
 else if(o.mood>78){n=5;o.mood=30}
 }
 if(n===7)o.center={x:p.x,y:p.y};
 if(endless&&n<6)n=22;event3(n);o.event=t+13+rand(5);return
 }
 if(t>=o.next){
 let i=o.turn++%9;if(!o.lines[i].length)o.lines[i]=banter[i].slice();
 let msg=o.lines[i].pop();
 if(i===0){if(t-s.income>10){msg='这么久没出单，你今天改什么了？';o.anxiety+=18}else if(profit()>0){msg='这个品当初还是我选得好。';o.mood+=12}else if(s.ads>s.sales*.4){msg='这个钱是谁让你花的？';o.anxiety+=14}}
 ping(i,msg);o.next=t+4+rand(2)
 }
}
function world3(){
 let o=office;
 if(active('缩圈'))ring(o.center.x,o.center.y,185,red,4);
 if(o.task){let a=o.task,b=angle(p,a),r=Math.min(dist(p,a),W*.37,H*.34),x=p.x+r*cos(b),y=p.y+r*sin(b);
 ring(x,y,35+5*sin(s.t*6),yellow,3);txt(a.k+' '+Math.ceil(a.end-s.t)+'s',x,y-42,yellow,17);txt('◆',x,y+6,yellow,21)}
 if(o.ship){let x=p.x+Math.min(W*.4,280)*clamp((o.ship.eta-s.t)/o.ship.t,0,1),y=p.y-126;poly(cyan,x-24,y,x+12,y-13,x+6,y,x+12,y+12);rect(x-9,y-3,14,8,'#223645');txt('FBA',x,y-19,cyan,13)}
 for(let e of s.foes)if(e.rival){ring(e.x,e.y,56,red,3);txt(['','隔壁老王','义乌卷王','资金大卖','工厂直营','神秘品牌'][e.rival]+' '+Math.ceil(100*e.hp/e.max)+'%',e.x,e.y-62,yellow,15)}
 if(active('战斗鹅')||active('实习')){let x=p.x+77,y=p.y-62;flare(x,y,30,3);if(active('战斗鹅')){line(x,y,x-7,y-24,'white',9);ring(x-7,y-24,6,'white',6);poly('#ff9c20',x-13,y-27,x-27,y-22,x-13,y-21);poly('white',x-14,y-8,x+23,y-12,x+10,y+10,x-10,y+10);rect(x-13,y-26,9,3,red);rect(x-10,y-3,28,7,'#41516b');rect(x-9,y-2,22,2,cyan)}else txt('实习生',x,y+8,'white',18)}
 if(active('导师')||s.course){poly(yellow,p.x-36,p.y-47,p.x-49,p.y-85,p.x-18,p.y-67,p.x,p.y-92,p.x+18,p.y-67,p.x+49,p.y-85,p.x+36,p.y-47);rect(p.x-24,p.y-20,48,9,'#15141b');ring(p.x,p.y,76,yellow,3);txt('金牌导师 ¥998',p.x,p.y-102,yellow,16)}
}
function dashboard3(){
 let o=office,q=o.ship;
 $('restock').textContent=q?'在途 '+q.n+'件 '+Math.ceil(q.eta-s.t)+'s':'R 物流';
 $('dispatch').hidden=false;
 $('case3').textContent=(active('机械狗')?'机械狗 · ':s.stock<15?'⚠ ':'')+(active('工单')?'工单 '+Math.ceil(o.until.工单-s.t)+'s':'开 Case '+o.cases);$('book3').textContent='档案 '+o.won.size
 if(active('隐账'))$('gear').firstChild.textContent='广告报告延迟 · 仍在计费'
}
function archive3(){
 let back=state;if(state==='end')office.endHTML=$('overlay').innerHTML;if(!['home','play','end','pause'].includes(back))return;
 let live=back!=='home',o=office;
 show('archive','运营档案','<button id="return3">返回</button><div class="archive">'+(live?'<p>满意 '+Math.min(100,o.mood)+'　焦虑 '+Math.max(0,o.anxiety)+'　认知 '+o.insight+'　事件费用 '+cash(o.bill)+'</p><p>'+o.stories.join(' / ')+'</p>'+o.log.map(v=>'<div>'+v+'</div>').join(''):'')+'<p>本机成就 '+collection.size+' / 45</p>'+awards3.map((v,i)=>'<span style="color:'+(collection.has(i)?yellow:'#75879d')+'">'+(collection.has(i)?'◆ ':'◇ ')+v+'　</span>').join('')+'</div>');
 $('return3').onclick=()=>{if(back==='home')home();else if(back==='end'){state='end';$('overlay').innerHTML=o.endHTML}else resume()}
}
function ending3(win){
 let o=office;
 if(profit()<0&&s.sales>=10000)badge(0);if(s.ads>s.sales-s.cost-6*s.orders)badge(1);
 if(profit()<0&&s.tool.filter(Boolean).length===3)badge(11);
 if(o.peak>=500&&profit()<0)badge(13);
 if(o.founder&&profit()>0)badge(14);
 if(win&&s.ads<900)badge(16);if(win&&!s.tool.some(Boolean))badge(19);
 if(profit()>=1000)badge(28);if(win)badge(29);
 let end=win?(o.founder?'终究活成了老板':o.salary?'不忘初心':s.course||has(57)?'卖课比卖货赚':profit()<0?'百万流水，义务劳动':''):''; 
 if(end)s.title=end;
 s.report[3]+=' · 事件 '+cash(o.bill);s.report[5]=end||s.report[5];
}
function openCase3(){
 if(state!=='play'||active('工单'))return;
 office.until.工单=s.t+8;ping(1,apply3('客服'),true)
}
function flight3(){
 let o=office;
 if(o.ship)return;
 if((has(24)||combo4(13,3,5))&&s.stock<=15)for(let i of [1,2,0])if(quote3(i).cost<=s.money){order3(i,true);break}
}
