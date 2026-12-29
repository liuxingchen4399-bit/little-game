// V7 • Web Audio mix and sequencer
Object.assign(mix6,{voice:.66,night:false})
const rack7={buffers:{},last:{},voices:0,beat:0,time:0}
function mix7(){
 if(!ac)return
 let r=rack7
 if(!r.out){
  r.out=ac.createGain()
  const comp=ac.createDynamicsCompressor()
  comp.threshold.value=-16;comp.ratio.value=6;comp.attack.value=.003;comp.release.value=.19
  comp.connect(r.out).connect(ac.destination)
  for(let k of ['music','effects','alerts','voice']){
   r[k]=ac.createGain();r[k].connect(comp)
  }
  r.bed=ac.createGain();r.bed.connect(r.music)
  r.loaded=Promise.all(Object.entries(samples7).map(async ([k,list])=>{
   r.buffers[k]=await Promise.all(list.map(x=>ac.decodeAudioData(Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer)))
  }))
  setInterval(score7,45)
 }
 for(let k of ['music','effects','alerts','voice'])r[k].gain.setTargetAtTime(mix6[k],ac.currentTime,.02)
 r.out.gain.setTargetAtTime(enabled?(mix6.night?.4:.96):0,ac.currentTime,.015)
}
document.addEventListener('pointerdown',()=>init(),{once:true})
function controls6(){
 return '<p>'+['音乐','战斗','提示','语音'].map((n,i)=>{
 let k=['music','effects','alerts','voice'][i]
 return n+' <input style="width:85px" type="range" min="0" max="1" step=".05" value="'+mix6[k]+'" oninput="mix6.'+k+'=+this.value;mix7()">'
 }).join(' ')+'　'+['震动','夜间'].map((n,i)=>{let k=i?'night':'shake';return '<label><input type="checkbox" '+(mix6[k]?'checked':'')+' onchange="mix6.'+k+'=this.checked;mix7()">'+n+'</label>'}).join(' ')+'</p>'
}
function play7(key,g=.18,rate=1,pan=0,delay=0,channel='effects',duration=2.6){
 let r=rack7,a=r.buffers[key]
 if(!enabled||!a||channel!=='bed'&&!mix6[channel]||r.voices>38||channel==='effects'&&r.voices>22)return
 let b=ac.createBufferSource(),t=ac.currentTime+delay,x=ac.createGain(),y=ac.createStereoPanner()
 b.buffer=pick3(a);b.playbackRate.value=rate*(.97+Math.random()*.06)
 y.pan.value=clamp(pan,-1,1)
 b.connect(x).connect(y).connect(r[channel])
 let end=t+Math.min(duration,b.buffer.duration/b.playbackRate.value)
 x.gain.setValueAtTime(g,t);x.gain.setValueAtTime(g,Math.max(t,end-.045));x.gain.linearRampToValueAtTime(0,end)
 r.voices++;b.onended=()=>r.voices--;b.start(t);b.stop(end)
}
function ready7(k,sec){
 if(!ac||!enabled||ac.currentTime<(rack7.last[k]||0))return false
 rack7.last[k]=ac.currentTime+sec;return true
}
function duck7(sec){
 let x=rack7.bed?.gain;if(!x)return
 x.cancelScheduledValues(ac.currentTime);x.setTargetAtTime(.18,ac.currentTime,.04);x.setTargetAtTime(1,ac.currentTime+sec,.2)
}
function voice7(k,d=0){if(ready7('voice',3))play7(k,.45,1,0,d,'voice')}
function fx6(i,aim){
 if(!enabled||!ac)return
 let pan=aim?(aim.x-p.x)/500:0
 if(i<3){
  if(!ready7('gun',[.129,.24,.22][i]))return
  if(i===0){play7('sfx_wpn_machinegun_loop',.089,.81,pan,0,'effects',.15);play7('impactMetal_light',.09,1.3,-pan,.05)}
  if(i===1){play7('knifeSlice',.26,.95,-.48);play7('laserLarge',.16,1.28,.5,.06)}
  if(i===2){play7('laserSmall',.13,.81,pan);play7('glitch',.08,1.1,-pan,.055)}
  return
 }
 let cue=(k,g=.24,r=1,d=0,h=0)=>play7(k,g,r,h,d,'alerts')
 if(i===8){
  duck7(1.55)
  cue(['engineCircular','swish','spaceEngineLow'][id],.46,.69)
  for(let j=0;j<5;j++)cue(['sfx_wpn_cannon','knifeSlice','glitch'][id],.23,.74+j*.14,.1+j*.103,j%2?.69:-.69)
  cue(['explosionCrunch','laserLarge','forceField'][id],.49,.64,.77)
  cue('lowFrequency_explosion',.55,.78,1);return
 }
 if(i===9){duck7(.8);cue('forceField',.34,.65);cue('impactMetal_heavy',.3,.68,.3);return}
 if(i>=16){cue(['metalLatch','computerNoise','glitch','confirmation','thrusterFire','engineCircular','handleCoins','swish'][(i-16)%8],.27);return}
 if(i>=10){cue('powerUp',.22,.75+.09*(i-10));if(i>=14){cue('impactGlass_heavy',.19,1.1,.12);if(i===15)voice7('level_up')}return}
 if(i===6&&!ready7('cash',.69))return
 cue(['metalLatch','thrusterFire','confirmation','handleCoins','handleCoins'][i-3],i===6?.105:.28,i===7?.82:1.1)
 if(i===7){cue('powerUp',.29,1.2,.2);voice7('congratulations',.38)}
}
function bossSound7(i){
 fx6(9);play7(['spaceEngineLow','engineCircular','impactGlass_heavy','metalLatch','computerNoise','lowFrequency_explosion','glitch','laserLarge'][i],.43,.72,0,.18,'alerts')
 voice7(i===5?'final_round':'fight',.44)
}
function streak7(i){
 if(!ready7('chain',1.2))return
 for(let j=0;j<2+Math.floor(i/2);j++)play7('confirmation',.19,.75+i*.09+j*.16,0,j*.08,'alerts')
 if(i>0)voice7(i>2?'multi_kill':'combo')
}
function note7(t,f,d,g,w='triangle',end=f){
 let o=ac.createOscillator(),x=ac.createGain()
 o.type=w;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d*.78)
 x.gain.setValueAtTime(0,t);x.gain.linearRampToValueAtTime(g,t+.008);x.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(x).connect(rack7.bed);o.start(t);o.stop(t+d)
}
function score7(){
 let r=rack7,home=state==='home'
 if(!enabled||!mix6.music||ac.state!=='running'||!home&&state!=='play')return
 let boss=!home&&s.boss,pay=!home&&paying5()
 let bpm=home?88:pay?128:boss?boss.hp<boss.max*.35?170:155:s.chain>150?150:v.elite7?145:s.foes.length>55?140:124
 r.time=Math.max(r.time,ac.currentTime+.005)
 while(r.time<ac.currentTime+.13){
  let t=r.time,i=r.beat++%64,j=i%16,k=i>>4,f=(pay?[65.41,73.42,82.41,98]:boss?[41.2,43.65,49,38.89]:[55,43.65,65.41,49])[k],d=15/bpm
  r.time+=d
  if(j%4===0||boss&&j===11)note7(t,165,.23,.28,'sine',31)
  if([0,3,6,8,10,14].includes(j))note7(t,f*(j===10?2:1),d*2,.16)
  if(!j)for(let q of [2,3,pay?5:4.756])note7(t,f*q,d*16,.033,'triangle')
  if(!home&&j%8===4)play7('impactMetal_light',.086,1.65,.1,t-ac.currentTime,'bed',.12)
  if(!home&&j%2===0)note7(t,6800,.041,.011,'triangle',3410)
  if(j%4===2||bpm>=140&&j%2||pay)note7(t,f*[4,6,8,9,12,8,6,4][(i>>1)%8],d*2,.046)
  if(boss&&j%4===3)note7(t,f*2,d,.03,'sawtooth',f*1.97)
 }
}
