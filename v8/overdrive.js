const limits=[10,20,50,100,200,500,1000,3000,10000],calls=['开单了','新人运营','广告优化师','爆单机器','坂田卷王','深圳大卖','类目屠夫','同行集体转行','反垄断调查中'];
const events=['1688 同款上线 · $29.99 → $3.99','培训老师公开了你的蓝海产品','美国人起床了 · 转化翻倍','黑五零点 · 购物车告急'];
const jokes=['老板｜这个品还是我选得好。','老板｜为什么不早点这么做？','老板｜广告关了能保持销量吗？','老板｜离职是没有提成的。','老板｜下个月按今天乘以三。'];
const extra=['老板的朋友','工厂说没问题','客服已理解','祖传加密表格','老板娘查账','ChatGPT Plus','Codex 自动运营','跨境培训师'];
perks.push(...extra);
tips.push('群里说他月销百万。敌人翻倍 10 秒，暴击加强','入库 500 件，30 秒后补发退货怪','24 秒后获得 4 层护盾','密码是前同事生日。暴击时回收资金','核销 $120，回满健康并获得护盾','射速 +30%，偶尔虚构功能召来退货','自动部署 AI 弹幕，每 5 秒扫射 8 个目标','复活一次，开课收学费');
function card(k){
 if(k===30){s.boom=s.t+10;notice('朋友没来，KPI 翻倍了')}
 if(k===31){s.stock+=500;s.lots.push({price:4,count:500});s.returns=s.t+30}
 if(k===32){s.service=s.t+24;notice('请等待 24～48 个工作日（加急版）')}
 if(k===33)notice('前同事已退群 · 财务正在猜密码');
 if(k===34){s.ads+=120;s.money-=120;p.hp=maxhp();s.shield+=2}
 if(k===36){s.ai=true;bot6()}
 if(k===37)s.revive++;
}
function say(str){s.speech={str,until:s.t+2.4}}
function boom(o,size,color=0,life=.44,pillar=false){
 if(s.nova.length<(lite?50:150)||size>85)s.nova.push({x:o.x,y:o.y,start:s.t,size,color,life,pillar})
}
function deploy(){
 Object.assign(s,{after:[],nova:[],last:0,chain:0,call:'',swarm:18,event:0,land:false,signature:1.04,arc:0,wave:0,income:0,beatIndex:0,toolTime:7,readyAt:4,phase:0,scars:[],killTime:0,inv:3.5});
 s.gun=[[1,0,0,1,0,1],[0,1,0,0,1,1],[0,0,1,0,0,1]][id];
 for(let i=0;i<72;i++){let a=i*2.4,r=i<14?105+rand(80):210+rand(230);spawn(a,r,i%5)}
 notice('⚠ 检测到 72 家同行正在进入类目',1.5);beep(900,.74,'sawtooth',.06,38)
}
function cap(){return lite?175:445}
function wave(n,k,swarm=false){
 for(let i=0;i<n&&s.foes.length<cap();i++){
 let a=i*2.4+rand(.18),r=330+rand(220),e=spawn(a,r,k??[0,0,1,1,2,3,4,5,6,7,0,7][Math.floor(rand(12))]);
 if(swarm&&i===0)e.carrier8=true
 e.x=p.x+cos(a)*r*Math.min(1.5,W/780);e.y=p.y+sin(a)*r*Math.min(1,H/790)
 }
}
function direct(dt){
 s.after=s.after.filter(o=>s.t-o.t<.24);s.nova=s.nova.filter(e=>s.t-e.start<e.life);s.scars=s.scars.filter(e=>s.t-e.t<4);
 if(s.t<.78||duel5())return;
 if(!s.land){s.land=true;s.shake=19;boom(p,350,id,.8);boom(p,190,3,.5);play7('engineCircular',.35,.79);play7('lowFrequency_explosion',.27);
 for(let e of s.foes)if(dist(e,p)<191)damage(e,500,yellow)}
 if(s.t>=s.swarm&&!s.boss){
 let n=s.event++%4;notice(events[n],2.6);wave([65,200,95,146][n],[7,0,1,4][n],true);s.calm85=s.t+8;s.swarm=s.t+(fast?19:29);if(n===2)s.surge=15;if(n===3)s.boost=10
 }
 for(let [key,fn] of [['returns',()=>{wave(50,6);notice('工厂：上次也是这样做的')}],['service',()=>{s.shield+=4;notice('客服：您的问题已成功转交')}],['reboot',()=>{wave(100,7);notice('工厂直营 · 不赚钱，交个朋友')}]]){
 if(s[key]&&s[key]<s.t){s[key]=0;fn()}}
 if(has(35)&&Math.floor(s.t/18)>Math.floor((s.t-dt)/18)){wave(18,6);say('AI：水杯自带蓝牙？我编的。')}
 let intensity=s.stage+Math.min(1,s.progress/s.period);
 if(s.calm85&&s.t>=s.calm85&&s.t<s.calm85+4)s.spawn=Math.max(s.spawn,.15);
 if((s.spawn-=dt)<=0){
 let target=Math.min(cap(),Math.round((78+intensity*85)*(lite?.68:1)));
 let n=2+Math.floor(intensity*1.3)+Math.ceil(Math.max(0,target-s.foes.length)/6);
 wave(Math.ceil(n*(s.boom>s.t?2:1)*(1+.25*has(2))));s.spawn=.29
 }
 if(s.boss&&s.boss.side==null){
 const b=s.boss,phase=Math.floor((1-b.hp/b.max)*4);
 if(phase>s.phase){
 s.phase=phase;
 if(b.k===0&&!b.cpc85){wave(12,0);say('您的竞价缺乏竞争力，建议降低竞价。')}
 if(b.k===1){wave(22,7);say('义乌卷王：差评也包邮。')}
 if(b.k===2){
 say(['','降本增效 · 高级武器停机 2 秒','明年给你股份 · 注意躲饼','开完这个会就下班'][phase]);
 if(phase===1)s.lock=s.t+2;
 if(phase>=2){s.warning={x:p.x,y:p.y,end:s.t+1};wave(24,5)}
 }
 }
 }else s.phase=0;
}
function kill(e,crit){
 s.chain=s.last+3<s.t?1:s.chain+1;s.last=s.t;
 if(has(33)&&crit)s.money+=1;
 if(s.course)s.money+=2;
 if(!e.boss&&!e.copy&&e.k===6&&!active("质检")&&Math.random()<.32&&s.foes.length<cap()){
 let m=spawn(angle(p,e),dist(p,e)+35,6);m.copy=true;label(e,pick3(['退款重来','仅退款成功','已穿一周不合适','猫不喜欢']),green)
 }
 if(!e.boss&&e.k===7&&!e.copy&&s.foes.length<cap()-2){if(Math.random()<.22)label(e,pick3(['1688 同款 3.9','义乌包邮']),yellow);for(let j of [-1,1]){let m=spawn(angle(p,e)+j*.09,dist(p,e)+55,7);m.copy=true;m.r=9;m.hp=5}}
 if(e.boss&&e.side==null&&e.k===1)s.reboot=s.t+.5;
 let tier=limits.findLastIndex(v=>s.chain>=v);s.call=calls[tier]||'订单加载中';
 if(limits.includes(s.chain)){if(s.chain>=20){v.combo87=s.t+1.4;label(p,s.chain+' · '+s.call,yellow)}streak7(tier);boom(p,145,id);if(s.chain>=200)s.barrage=true}
 if(e.boss||Math.random()<.42){boom(e,e.boss?240:25+rand(34),e.k===6?1:0);if(s.scars.length<65)s.scars.push({x:e.x,y:e.y,t:s.t})}
}
function strike(targets){
 if(!targets.length)return;
 let amount=1+s.lv*.105,primary=targetsfocus(targets);
 if(s.barrage||s.signature<s.t){
 s.signature=s.t+(id===0?1.7:1.2);let mass=s.barrage;s.barrage=false;
 if(id===0||mass){
 for(let i=0;i<(mass?22:12);i++){
 let e=targets[(i*5)%targets.length];shot(p,i*tau/12,16*amount,'#ff8422',false,e);let b=s.shots.at(-1);b.curve=.23+rand(.15)
 }
 beep(380,.27,'triangle',.056,38)
 }
 if(id===1||id===2){
 let from=p;
 for(let j=0;j<(id===1?12:8);j++){
 let e=targets[j%targets.length];let mid={x:(e.x+from.x)/2+rand(28)-14,y:(e.y+from.y)/2+rand(28)-14};
 beam(from,mid,id===1?cyan:purple,4);beam(mid,e,id===1?cyan:purple,4);damage(e,21*amount,cyan);from=e
 }
 }
 if(id===2){boom(p,254,2,.65);for(let e of targets)if(e.d<230)damage(e,29*amount,purple)}
 if(id===0){for(let j of [-1,1]){let e=targets[(j+1)%targets.length];beam({x:p.x+j*54,y:p.y},e,cyan,4);damage(e,35*amount,cyan)}}
 }
 if(s.toolTime<s.t){
 s.toolTime=s.t+5;
 if(tool(0))boom(p,233,1);
 if(tool(1)){for(let e of targets.slice(0,4)){beam({x:e.x,y:e.y-H},e,red,6);damage(e,75,red)}}
 if(tool(3)){boom(primary,147,3);for(let e of targets)if(dist(e,primary)<155){e.x+=(primary.x-e.x)*.45;e.y+=(primary.y-e.y)*.45;damage(e,35,yellow)}}
 if(tool(4))for(let e of targets.slice(0,9)){boom(e,36,1);damage(e,24,cyan)}
 if(tool(2))for(let j=0;j<8;j++)shot(p,j*tau/8,24,green,false,targets[j%targets.length]);
 if(tool(5)||s.ai)for(let e of targets.slice(0,8)){beam({x:p.x-86,y:p.y-45},e,purple,4);damage(e,55,purple)}
 if(tool(0)&&tool(1)&&tool(2)){say('同行祖坟探测器 · 成本已曝光');for(let e of targets.slice(0,35)){boom(e,55,0,.42,true);damage(e,120,red)}}
 if(tool(3)&&tool(5)&&id===2){say('老板：那你平时主要负责什么？');s.inv=Math.max(s.inv,2);s.barrage=true}
 if(tool(4)&&tool(1)&&tool(0)){say('回到 2019 · 广告费打两折');s.boost=4;s.old=s.t+4}
 }
}
function targetsfocus(list){return s.boss||list[0]}
function supernova(){
 if(state!=='play'||s.ult>0||s.t<.8)return;
 office.lastUlt=s.t;fx6(8);s.ult=own6(2)?23:24;s.power=[10,7,5][id];s.inv=1.6;s.shake=13;boom(p,420,id,.9);
 let n=s.kills;
 if(id===2)s.gridUntil=s.t+2.6;
 for(let e of s.foes.slice()){
 if(id===0&&Math.random()<.24)boom(e,95,0,.75,true);
 if(id===1&&Math.random()<.48)beam({x:e.x-180,y:e.y+120},{x:e.x+180,y:e.y-120},cyan,6);
 damage(e,330,pilots[id][2])
 }
 notice(['全站竞价核打击','万词归宗','CTRL+A · DELETE · 删除 '+(s.kills-n)+' 行'][id],2);
 say(['账单已生成，发票寄给老板。','隔壁已经睡了。','Excel 正在等待其他应用程序完成 OLE 操作。'][id]);
}
const cells=new Map(),spare=[];
function grid(){
 for(let a of cells.values()){a.length=0;spare.push(a)}cells.clear();
 for(let e of s.foes){let k=Math.floor(e.x/84)*100000+Math.floor(e.y/84);if(!cells.has(k))cells.set(k,spare.pop()||[]);cells.get(k).push(e)}
}
function collision(b){
 let k=Math.floor(b.x/84)*100000+Math.floor(b.y/84);
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){let a=cells.get(k+100000*i+j);if(a)for(let e of a)if(e.hp>0&&(e.x-b.x)**2+(e.y-b.y)**2<(e.r+8)**2)return e}
}
function speak(str){let ss=window.speechSynthesis;if(!enabled||!ss||ss.speaking)return;let v=ss.getVoices().find(v=>v.localService&&/^zh/i.test(v.lang));if(!v)return;let u=new SpeechSynthesisUtterance(str.split('｜').pop());u.voice=v;u.rate=1.12;u.volume=.48*mix6.voice*(mix6.night?.4:1);ss.speak(u)} function bossText(n){
 if(p.hp<28)return jokes[3];if(s.t-s.income>10)return '老板｜你今天又改什么东西了？';
 if(n%4===1&&s.ads>s.sales*.32)return '老板｜这个钱是谁让你花的？';
 if(n%4===2&&profit()>0)return jokes[0];if(n%4===3&&s.orders>80)return jokes[4];
 return chats[n]
}
