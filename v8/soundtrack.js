// V7.1 • Cyber-Industrial / Heavy Mech Web Audio Engine
Object.assign(mix6,{voice:.66,night:false})
const rack7={buffers:{},last:{},voices:0,beat:0,time:0,spin:0,lastGun:0}

function makeDrive7(amount=2.2){
 let n=1024,c=new Float32Array(n)
 for(let i=0;i<n;i++){let x=i*2/n-1;c[i]=Math.tanh(x*amount)/Math.tanh(amount)}
 return c
}
function makeNoise7(sec=2){
 let len=Math.floor(ac.sampleRate*sec),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0)
 for(let i=0;i<len;i++)d[i]=Math.random()*2-1
 return b
}
function makeReverb7(sec=.44){
 let sr=ac.sampleRate,len=Math.floor(sr*sec),b=ac.createBuffer(2,len,sr)
 for(let ch=0;ch<2;ch++){
  let d=b.getChannelData(ch),lp=0
  for(let i=0;i<len;i++){
   let env=Math.pow(1-i/len,2.8)*(i<sr*.012?i/(sr*.012):1)
   lp=lp*.72+(Math.random()*2-1)*.28
   d[i]=lp*env*.55
  }
 }
 return b
}

function mix7(){
 if(!ac)return
 let r=rack7
 if(!r.out){
  r.out=ac.createGain()
  const comp=ac.createDynamicsCompressor()
  comp.threshold.value=-14;comp.knee.value=8;comp.ratio.value=5;comp.attack.value=.003;comp.release.value=.16
  // Master tonal shaping: heavy mech low-end weight + tame harsh 4kHz+ ring
  r.lowShelf=ac.createBiquadFilter();r.lowShelf.type='lowshelf';r.lowShelf.frequency.value=95;r.lowShelf.gain.value=3.6
  r.highShelf=ac.createBiquadFilter();r.highShelf.type='highshelf';r.highShelf.frequency.value=4200;r.highShelf.gain.value=-4.8
  r.masterLP=ac.createBiquadFilter();r.masterLP.type='lowpass';r.masterLP.frequency.value=12000;r.masterLP.Q.value=.6

  r.lowShelf.connect(r.highShelf).connect(r.masterLP).connect(comp).connect(r.out).connect(ac.destination)

  // Shared industrial warehouse reverb send
  r.noise=makeNoise7(2)
  r.verb=ac.createConvolver();r.verb.buffer=makeReverb7(.46)
  r.verbGain=ac.createGain();r.verbGain.gain.value=.2
  r.verb.connect(r.verbGain).connect(r.lowShelf)

  // Subtle analog saturation bus for heavy weapons & industrial bass
  r.drive=ac.createWaveShaper();r.drive.curve=makeDrive7(2.1);r.drive.oversample='2x'
  r.driveOut=ac.createGain();r.driveOut.gain.value=.86
  r.drive.connect(r.driveOut).connect(r.lowShelf)

  for(let k of ['music','effects','alerts','voice']){
   r[k]=ac.createGain()
   if(k==='voice'){
    // Tactical mech cockpit comms bandpass filter
    let hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=340;hp.Q.value=.9
    let lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3100;lp.Q.value=1.1
    let sh=ac.createWaveShaper();sh.curve=makeDrive7(2.8)
    r[k].connect(hp).connect(lp).connect(sh).connect(r.lowShelf)
    lp.connect(r.verb)
   }else if(k==='effects'){
    let lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6200;lp.Q.value=.5
    r[k].connect(lp).connect(r.drive)
    lp.connect(r.verb)
   }else if(k==='alerts'){
    let lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4800;lp.Q.value=.6
    r[k].connect(lp).connect(r.lowShelf)
    lp.connect(r.verb)
   }else{
    r[k].connect(r.lowShelf)
   }
  }
  r.bed=ac.createGain();r.bed.connect(r.music)
  r.pump=ac.createGain();r.pump.connect(r.bed)
  r.drumBus=ac.createGain();r.drumBus.connect(r.bed)

  decodeSound86()
  setInterval(score7,40)
 }
 let now=ac.currentTime
 for(let k of ['music','effects','alerts','voice'])r[k].gain.setTargetAtTime(mix6[k],now,.02)
 r.masterLP.frequency.setTargetAtTime(mix6.night?3600:12000,now,.04)
 r.lowShelf.gain.setTargetAtTime(mix6.night?0:3.6,now,.04)
 r.out.gain.setTargetAtTime(enabled?(mix6.night?.42:.96):0,now,.015)
}
document.addEventListener('pointerdown',()=>{if(boot86.code)init()},{once:true})

function controls6(){
 return '<p>'+['音乐','战斗','提示','语音'].map((n,i)=>{
 let k=['music','effects','alerts','voice'][i]
 return n+' <input style="width:85px" type="range" min="0" max="1" step=".05" value="'+mix6[k]+'" oninput="mix6.'+k+'=+this.value;mix7()">'
 }).join(' ')+'　'+['震动','夜间'].map((n,i)=>{let k=i?'night':'shake';return '<label><input type="checkbox" '+(mix6[k]?'checked':'')+' onchange="mix6.'+k+'=this.checked;mix7()">'+n+'</label>'}).join(' ')+'</p>'
}

function ready7(k,sec){
 if(!ac||!enabled||ac.currentTime<(rack7.last[k]||0))return false
 rack7.last[k]=ac.currentTime+sec;return true
}

function duck7(sec){
 let x=rack7.bed?.gain;if(!x||!ac)return
 x.cancelScheduledValues(ac.currentTime)
 x.setTargetAtTime(.16,ac.currentTime,.03)
 x.setTargetAtTime(1,ac.currentTime+sec,.24)
}

function panNode7(pan=0){
 let y=ac.createStereoPanner()
 y.pan.value=clamp(pan,-1,1)
 return y
}

// Sample playback with optional lowpass filter & voice budget
function play7(key,g=.18,rate=1,pan=0,delay=0,channel='effects',duration=2.4,cutoff=0){
 let r=rack7,a=r.buffers[key]
 if(!enabled||!ac||!a||!r[channel])return
 if(channel!=='bed'&&channel!=='drumBus'&&!mix6[channel])return
 if(r.voices>38||(channel==='effects'&&r.voices>22))return
 let b=ac.createBufferSource(),t=ac.currentTime+Math.max(0,delay),x=ac.createGain(),y=panNode7(pan)
 b.buffer=pick3(a);b.playbackRate.value=Math.max(.25,rate*(.97+Math.random()*.06))
 let tail=b
 if(cutoff>0){let f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=cutoff;tail.connect(f);tail=f}
 tail.connect(x).connect(y).connect(r[channel])
 let end=t+Math.max(.04,Math.min(duration,b.buffer.duration/b.playbackRate.value))
 x.gain.setValueAtTime(g,t);x.gain.setValueAtTime(g,Math.max(t,end-.045));x.gain.linearRampToValueAtTime(.0001,end)
 r.voices++;b.onended=()=>{r.voices=Math.max(0,r.voices-1)};b.start(t);b.stop(end+.01)
}

// Procedural Cyber-Industrial primitives
function tone7(type,f0,f1,dur,g,pan=0,delay=0,channel='effects',cutoff=2200,q=1){
 let r=rack7;if(!enabled||!ac||!r[channel])return
 if(channel!=='bed'&&channel!=='pump'&&channel!=='drumBus'&&!mix6[channel])return
 if(r.voices>46)return
 let t=ac.currentTime+Math.max(0,delay),o=ac.createOscillator(),f=ac.createBiquadFilter(),x=ac.createGain(),y=panNode7(pan)
 o.type=type
 o.frequency.setValueAtTime(Math.max(20,f0),t)
 if(f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+Math.max(.015,dur*.88))
 f.type='lowpass';f.frequency.setValueAtTime(cutoff,t);f.Q.value=q
 x.gain.setValueAtTime(.0001,t);x.gain.linearRampToValueAtTime(g,t+.005);x.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o.connect(f).connect(x).connect(y).connect(r[channel])
 r.voices++;o.onended=()=>{r.voices=Math.max(0,r.voices-1)};o.start(t);o.stop(t+dur+.015)
}

function noise7(dur,g,f0,f1,filterType='bandpass',q=1.2,pan=0,delay=0,channel='effects'){
 let r=rack7;if(!enabled||!ac||!r.noise||!r[channel])return
 if(channel!=='bed'&&channel!=='pump'&&channel!=='drumBus'&&!mix6[channel])return
 if(r.voices>46)return
 let t=ac.currentTime+Math.max(0,delay),src=ac.createBufferSource(),f=ac.createBiquadFilter(),x=ac.createGain(),y=panNode7(pan)
 src.buffer=r.noise;src.loop=true
 f.type=filterType;f.Q.value=q
 f.frequency.setValueAtTime(Math.max(40,f0),t)
 if(f1!==f0)f.frequency.exponentialRampToValueAtTime(Math.max(40,f1),t+dur)
 x.gain.setValueAtTime(.0001,t);x.gain.linearRampToValueAtTime(g,t+.004);x.gain.exponentialRampToValueAtTime(.0001,t+dur)
 src.connect(f).connect(x).connect(y).connect(r[channel])
 r.voices++;src.onended=()=>{r.voices=Math.max(0,r.voices-1)}
 src.start(t,Math.random()*1.4);src.stop(t+dur+.015)
}

// Iconic Cyberpunk / Armored Core heavy brass BRAAAM
function braam7(root=55,dur=1.15,g=.26,delay=0,channel='alerts'){
 let r=rack7;if(!enabled||!ac||!r[channel])return
 let t=ac.currentTime+delay
 for(let det of [-9,0,9]){
  let o=ac.createOscillator(),f=ac.createBiquadFilter(),x=ac.createGain()
  o.type='sawtooth';o.frequency.setValueAtTime(root,t);o.detune.value=det
  f.type='lowpass';f.Q.value=2.6
  f.frequency.setValueAtTime(160,t)
  f.frequency.exponentialRampToValueAtTime(1150,t+dur*.16)
  f.frequency.exponentialRampToValueAtTime(210,t+dur)
  x.gain.setValueAtTime(.0001,t);x.gain.linearRampToValueAtTime(g*.45,t+.035);x.gain.exponentialRampToValueAtTime(.0001,t+dur)
  o.connect(f).connect(x).connect(r[channel])
  o.start(t);o.stop(t+dur+.02)
 }
 tone7('sine',root*1.5,root*.5,dur*.95,g*.85,0,delay,channel,300)
}

function voice7(k,d=0){if(ready7('voice',2.8))play7(k,.42,1,0,d,'voice',2.2)}

// === BESPOKE CYBER-INDUSTRIAL COMBAT & UI CUES ===

// 1. Mech Primary Weapons (Zero 8-bit beep, zero metallic ding!)
function gunSound7(i,aim){
 let pan=aim?clamp((aim.x-p.x)/520,-.85,.85):0,now=ac.currentTime
 if(i===0){
  // 坂田赌神: Heavy Mech Rotary Autocannon (sub punch + ballistic bark + spool)
  if(!ready7('gun',.118))return
  rack7.spin=now-rack7.lastGun<.35?Math.min(1,rack7.spin+.08):0;rack7.lastGun=now
  let sp=1+rack7.spin*.18
  tone7('sine',148*sp,38,.075,.24,pan,0,'effects',420)
  tone7('triangle',92*sp,46,.055,.16,pan,0,'effects',520)
  noise7(.058,.17,1150*sp,360,'bandpass',1.4,pan,0,'effects')
  // Heavy bolt mechanical recoil click (low-mid, never high ding)
  noise7(.025,.08,520,240,'lowpass',1,-pan*.4,.025,'effects')
  return
 }
 if(i===1){
  // 雷电剑仙: Electromagnetic Railgun / Plasma Katana (crisp resonant snap + sub discharge)
  if(!ready7('gun',.22))return
  tone7('sawtooth',420,95,.14,.15,pan*.6,0,'effects',1900,3.2)
  tone7('sine',190,48,.13,.22,pan*.3,0,'effects',480)
  noise7(.11,.15,2400,480,'bandpass',2.4,-pan*.6,.012,'effects')
  play7('swish',.12,.78,pan,.02,'effects',.18,1800)
  return
 }
 if(i===2){
  // 算法先知: Graviton Singularity Pulse (spatial compression sweep + dark digital hum)
  if(!ready7('gun',.21))return
  tone7('sawtooth',290,72,.16,.13,pan,0,'effects',1350,4.5)
  tone7('sine',125,44,.18,.18,0,0,'effects',320)
  noise7(.09,.1,1500,320,'bandpass',3,-pan*.5,.03,'effects')
 }
}

// 2. Secondary Weapons (Low-profile, cohesive cyber texture)
function extraWeapon7(i,aim){
 if(!enabled||!ac||!ready7('extra'+i,[.42,.48,.55,.85,.78,.44][i]))return
 let pan=aim?clamp((aim.x-p.x)/580,-.8,.8):0
 if(i===0){tone7('sine',120,42,.08,.12,pan,0,'effects',350);noise7(.05,.09,850,300,'lowpass',1,pan)}
 else if(i===1){tone7('sawtooth',340,95,.12,.11,pan,0,'effects',1600,2.8);noise7(.08,.09,1800,450,'bandpass',2,pan)}
 else if(i===2){tone7('triangle',240,110,.09,.08,pan,0,'effects',1100,2)}
 else if(i===3){play7('thrusterFire',.1,.78,pan,0,'effects',.24,1400);tone7('sine',110,45,.12,.12,pan)}
 else if(i===4){tone7('sine',160,82,.14,.09,0,0,'effects',600);play7('forceField',.08,.74,0,0,'effects',.2,1200)}
 else{tone7('triangle',210,130,.08,.08,pan,0,'effects',900);noise7(.04,.06,900,420,'bandpass',1.5,pan)}
}

// 3. Hit & Armor Impact (Replaces impactMetal_light — zero ding!)
function hitSound7(e){
 if(!enabled||!ac||!ready7('impact',.14))return
 let d=dist(e,p),att=1/(1+d/340),pan=clamp((e.x-p.x)/460,-.85,.85)
 if(e.unit||e.boss||e.mods7){
  // Heavy mech armor crunch
  tone7('sine',105,36,.08,.16*att,pan,0,'effects',320)
  noise7(.065,.13*att,680,190,'lowpass',1.3,pan,0,'effects')
 }else{
  // Tight dull ballistic thud
  tone7('sine',122,48,.045,.11*att,pan,0,'effects',300)
  noise7(.032,.075*att,720,240,'bandpass',1.1,pan,0,'effects')
 }
}

// 4. Heavy Explosion (Elite / Boss / Core break)
function explodeSound7(e){
 if(!enabled||!ac)return
 let pan=e?clamp((e.x-p.x)/440,-.8,.8):0,big=!!e?.boss
 tone7('sine',big?110:95,24,big?.85:.42,big?.42:.26,pan,0,'effects',260)
 noise7(big?.65:.32,big?.28:.18,big?1100:880,110,'lowpass',1.2,pan,0,'effects')
 play7('explosionCrunch',big?.34:.22,big?.66:.78,pan,0,'effects',big?1.2:.6,2200)
 if(big){play7('lowFrequency_explosion',.38,.74,0,.04,'effects',1.8,1400);voice7('war_target_destroyed');duck7(.65)}
}

// 5. Dash, Shield, Hurt, Elite Spawn
function dashSound7(pan=0){
 if(!enabled||!ac)return
 noise7(.18,.18,1400,260,'bandpass',1.4,pan,0,'effects')
 tone7('sine',190,62,.14,.18,pan,0,'effects',450)
 play7('thrusterFire',.14,.92,pan,0,'effects',.22,1800)
}
function shieldSound7(){
 if(!enabled||!ac)return
 tone7('triangle',280,105,.18,.2,0,0,'effects',1200,3)
 play7('forceField',.22,.82,0,0,'effects',.32,1800)
}
function hurtSound7(){
 if(!enabled||!ac)return
 tone7('sine',118,32,.22,.34,0,0,'effects',280)
 noise7(.18,.24,620,140,'lowpass',1.5,0,0,'effects')
 play7('impactMetal_heavy',.22,.64,0,0,'effects',.3,1100)
}
function eliteSpawn7(){
 if(!enabled||!ac)return
 braam7(49,.75,.2,0,'alerts')
 play7('spaceEngineLow',.26,.72,0,.05,'alerts',.9,1400)
}

// 6. Sleek Tactical UI Cues (Replaces beep -> confirmation ding!)
function uiSound7(f=440){
 if(!enabled||!ac||!ready7('ui',.16))return
 if(f<150){
  // Heavy alert / warning lock
  tone7('sawtooth',96,42,.22,.16,0,0,'alerts',480,2)
  noise7(.09,.09,460,180,'lowpass',1,0,0,'alerts')
 }else if(f>600){
  // Warm futuristic holo-confirm (soft low-mid fifth, zero high ding)
  tone7('triangle',261.6,261.6,.09,.1,0,0,'alerts',1300)
  tone7('triangle',392,392,.13,.1,0,.045,'alerts',1400)
 }else{
  // Crisp tactical switch click
  tone7('triangle',185,115,.065,.11,0,0,'alerts',950)
  noise7(.025,.055,900,380,'bandpass',1.8,0,0,'alerts')
 }
}

// 7. Mythic Evolution Pulse SFX (empire.js pulse7)
function mythSound7(idx){
 if(!enabled||!ac||!ready7('myth',.35))return
 if(idx===0){tone7('sine',95,24,.65,.32,0,0,'effects',240);play7('lowFrequency_explosion',.3,.72,0,0,'effects',1.1,1600)}
 else if(idx===1){for(let j=0;j<3;j++)noise7(.14,.13,2200,420,'bandpass',2.2,(j-1)*.6,j*.06,'effects');tone7('sawtooth',220,75,.28,.14,0,0,'effects',1400,2.5)}
 else if(idx===2){tone7('sawtooth',310,48,.42,.18,0,0,'effects',1200,4);play7('glitch',.16,.78,0,.05,'effects',.35,1800)}
 else if(idx===3){play7('thrusterFire',.2,.75,0,0,'effects',.45,1600);tone7('sine',120,42,.3,.2,0,.08,'effects',320)}
 else if(idx===4){braam7(65.4,.55,.16,0,'effects')}
 else if(idx===5){tone7('sine',110,40,.22,.22,0,0,'effects',340);noise7(.12,.14,640,220,'lowpass',1.2,0,0,'effects')}
 else if(idx===6){tone7('triangle',220,330,.16,.14,0,0,'alerts',1200);tone7('triangle',330,440,.22,.14,0,.07,'alerts',1400)}
 else{play7('forceField',.22,.72,0,0,'effects',.45,1600);tone7('sine',165,55,.32,.18,0,0,'effects',450)}
}

// 8. Master fx6 Router (Weapons, Ultimates, Orders, Cards, Facilities, Payday)
function fx6(i,aim){
 if(!enabled||!ac)return
 if(i<3)return gunSound7(i,aim)
 // Ultimate Abilities (i===8)
 if(i===8){
  duck7(1.85)
  if(id===0){
   // 坂田赌神: 全站竞价核打击 — Missile bay lock -> orbital salvos -> sub nuclear drop
   braam7(49,.5,.22,0,'alerts')
   play7('engineCircular',.28,.62,0,0,'alerts',.75,1600)
   for(let j=0;j<5;j++){
    let d=.12+j*.11,pan=j%2?.65:-.65
    play7('thrusterFire',.18,.78+j*.07,pan,d,'alerts',.35,1900)
    tone7('sine',130,46,.14,.16,pan,d,'alerts',380)
   }
   tone7('sine',115,22,1.15,.45,0,.74,'alerts',240)
   noise7(.9,.32,1200,95,'lowpass',1.3,0,.74,'alerts')
   play7('explosionCrunch',.36,.64,0,.76,'alerts',1.3,2000)
   play7('lowFrequency_explosion',.42,.72,0,.8,'alerts',1.8,1400)
  }else if(id===1){
   // 雷电剑仙: 万词归宗 — Vacuum inhale -> stereo plasma blade storm -> thunderclap
   noise7(.24,.16,280,2600,'bandpass',2.2,0,0,'alerts')
   for(let j=0;j<6;j++){
    let d=.22+j*.09,pan=(j%2?-1:1)*(.8-j*.08)
    tone7('sawtooth',520+j*55,110,.15,.14,pan,d,'alerts',2200,3)
    noise7(.11,.15,2600,480,'bandpass',2.4,pan,d,'alerts')
   }
   tone7('sine',140,28,.85,.42,0,.8,'alerts',300)
   noise7(.75,.3,1800,140,'lowpass',1.4,0,.8,'alerts')
   braam7(65.4,.9,.24,.82,'alerts')
  }else{
   // 算法先知: CTRL+A -> DELETE — Gravity suction -> vacuum beat -> reality bass drop
   tone7('sawtooth',380,44,.62,.2,0,0,'alerts',1400,5)
   play7('spaceEngineLow',.34,.58,0,0,'alerts',.66,1200)
   // Brief silence at 0.65..0.76s for maximum bass-drop impact!
   tone7('sine',98,20,1.1,.48,0,.76,'alerts',220)
   braam7(41.2,1.1,.3,.76,'alerts')
   play7('glitch',.24,.68,0,.78,'alerts',.6,2200)
   play7('lowFrequency_explosion',.38,.7,0,.78,'alerts',1.6,1400)
  }
  return
 }
 // Boss Telegraph / Heavy Alert (i===9)
 if(i===9){
  duck7(.75)
  braam7(46.2,.72,.24,0,'alerts')
  tone7('sine',120,38,.36,.24,0,.04,'alerts',320)
  return
 }
 // NPC Emergency Decisions (i>=16) — encrypted cyber comm chirp (non-piercing)
 if(i>=16){
  let f=[196,220,247,262,294,330,175,208][(i-16)%8]
  tone7('triangle',f,f*1.25,.08,.11,0,0,'alerts',1200)
  tone7('triangle',f*1.5,f*1.5,.11,.1,0,.065,'alerts',1350)
  noise7(.04,.05,900,450,'bandpass',2,0,0,'alerts')
  return
 }
 // Upgrade Cards by Rarity (i=10..15)
 if(i>=10){
  let tier=i-10,root=[130.8,146.8,164.8,196,220,261.6][clamp(tier,0,5)]
  tone7('sawtooth',root,root*1.5,.28,.11,0,0,'alerts',1100+tier*180,2.2)
  tone7('sine',root*.5,root*.5,.34,.15,0,0,'alerts',360)
  if(tier>=3){
   braam7(root*.5,.65,.18+tier*.02,.04,'alerts')
   if(tier>=5)voice7('level_up',.12)
  }
  return
 }
 // Order Paid (i===6): Sleek Cyber Black-Card / POS Terminal Pulse (ZERO coin jingle!)
 if(i===6){
  if(!ready7('cash',.72))return
  tone7('sine',293.7,293.7,.055,.085,.15,0,'alerts',1100)
  tone7('triangle',440,440,.085,.075,.15,.045,'alerts',1300)
  return
 }
 // Payday / Shenzhen Bay One / Milestone Victory (i===7)
 if(i===7){
  duck7(1.4)
  let chord=[130.8,196,246.9,293.7,392]
  chord.forEach((f,idx)=>{
   tone7('sawtooth',f,f,.95,.075,(idx-2)*.25,idx*.055,'alerts',1450,1.5)
   tone7('triangle',f,f,.85,.08,(idx-2)*.25,idx*.055,'alerts',1600)
  })
  tone7('sine',65.4,65.4,1.1,.26,0,0,'alerts',260)
  voice7('congratulations',.32)
  return
 }
 // Facility / Cargo / Upgrade Receipts (i=3,4,5)
 if(i===3){
  // Hydraulic mech mod complete
  noise7(.14,.14,900,260,'bandpass',1.6,0,0,'alerts')
  tone7('sine',135,52,.18,.2,0,.04,'alerts',380)
  tone7('triangle',220,330,.16,.11,0,.1,'alerts',1200)
 }else if(i===4){
  // Cargo / Logistics heavy airlock thump
  play7('thrusterFire',.16,.76,0,0,'alerts',.32,1400)
  tone7('sine',110,48,.22,.2,0,.03,'alerts',320)
 }else{
  // Sleek cyber data / chest unlock
  tone7('triangle',220,220,.09,.11,-.2,0,'alerts',1200)
  tone7('triangle',330,330,.14,.12,.2,.06,'alerts',1400)
  tone7('sine',110,110,.18,.14,0,0,'alerts',320)
 }
}

// 9. Boss Intro (Unique Cyber-Industrial BRAAAM + Signature Mech Texture)
function bossSound7(i){
 if(!enabled||!ac)return
 duck7(1.5)
 let roots=[49,43.65,55,46.25,41.2,36.71,48,51.91]
 braam7(roots[i%8],1.35,.32,0,'alerts')
 tone7('sine',110,28,.95,.36,0,.04,'alerts',260)
 let sig=['spaceEngineLow','engineCircular','forceField','thrusterFire','computerNoise','lowFrequency_explosion','glitch','laserLarge'][i%8]
 play7(sig,.26,.68,0,.16,'alerts',1.1,1600)
 voice7(i===5?'final_round':'fight',.42)
}

// 10. Kill Streak (Replaces ascending "叮叮叮" with Industrial Power-Chord Drop!)
function streak7(i){
 if(!enabled||!ac||!ready7('chain',1.3))return
 let scale=[110,123.5,130.8,146.8,164.8,174.6,196,220]
 let root=scale[clamp(i,0,scale.length-1)]
 tone7('sine',root*.5,root*.25,.42,.26,0,0,'alerts',280)
 tone7('sawtooth',root,root,.46,.12,-.35,0,'alerts',1300+i*120,2.2)
 tone7('sawtooth',root*1.5,root*1.5,.46,.11,.35,.03,'alerts',1450+i*120,2.2)
 if(i>=3)braam7(root*.5,.7,.2,.05,'alerts')
 if(i>0)voice7(i>2?'multi_kill':'combo',.14)
}

// === REBUILT CYBER-INDUSTRIAL SYNTHWAVE SEQUENCER ===

function kick7(t,accent=1){
 let r=rack7
 // Punchy sub kick
 let o=ac.createOscillator(),x=ac.createGain()
 o.type='sine'
 o.frequency.setValueAtTime(145,t)
 o.frequency.exponentialRampToValueAtTime(38,t+.11)
 x.gain.setValueAtTime(.0001,t);x.gain.linearRampToValueAtTime(.34*accent,t+.004);x.gain.exponentialRampToValueAtTime(.0001,t+.24)
 o.connect(x).connect(r.drumBus);o.start(t);o.stop(t+.25)
 // Subtle beater transient
 let n=ac.createBufferSource(),f=ac.createBiquadFilter(),nx=ac.createGain()
 n.buffer=r.noise;f.type='bandpass';f.frequency.value=1250;f.Q.value=1.2
 nx.gain.setValueAtTime(.07*accent,t);nx.gain.exponentialRampToValueAtTime(.0001,t+.016)
 n.connect(f).connect(nx).connect(r.drumBus);n.start(t,Math.random());n.stop(t+.02)
 // Real sidechain pump on bass & synth bus!
 r.pump.gain.cancelScheduledValues(t)
 r.pump.gain.setValueAtTime(.42,t)
 r.pump.gain.exponentialRampToValueAtTime(1,t+.15)
}

function snare7(t,accent=1){
 let r=rack7
 // Filtered gated industrial snare (ZERO metallic clang!)
 let n=ac.createBufferSource(),f=ac.createBiquadFilter(),x=ac.createGain()
 n.buffer=r.noise;f.type='bandpass';f.frequency.setValueAtTime(1350,t);f.frequency.exponentialRampToValueAtTime(720,t+.14);f.Q.value=.9
 x.gain.setValueAtTime(.14*accent,t);x.gain.exponentialRampToValueAtTime(.0001,t+.16)
 n.connect(f).connect(x).connect(r.drumBus)
 x.connect(r.verb)
 n.start(t,Math.random());n.stop(t+.17)
 // Snare body thump
 let o=ac.createOscillator(),ox=ac.createGain()
 o.type='triangle';o.frequency.setValueAtTime(185,t);o.frequency.exponentialRampToValueAtTime(102,t+.08)
 ox.gain.setValueAtTime(.13*accent,t);ox.gain.exponentialRampToValueAtTime(.0001,t+.11)
 o.connect(ox).connect(r.drumBus);o.start(t);o.stop(t+.12)
}

function hat7(t,open=false){
 let r=rack7,n=ac.createBufferSource(),f=ac.createBiquadFilter(),x=ac.createGain()
 n.buffer=r.noise;f.type='highpass';f.frequency.value=7800;f.Q.value=.7
 let dur=open?.065:.022
 x.gain.setValueAtTime(open?.028:.018,t);x.gain.exponentialRampToValueAtTime(.0001,t+dur)
 n.connect(f).connect(x).connect(r.drumBus);n.start(t,Math.random());n.stop(t+dur+.01)
}

function bass7(t,freq,dur,cutoff=900,g=.14){
 let r=rack7
 // Dual detuned darksynth sawtooth through resonant LP envelope
 let f=ac.createBiquadFilter(),x=ac.createGain()
 f.type='lowpass';f.Q.value=3.2
 f.frequency.setValueAtTime(cutoff,t)
 f.frequency.exponentialRampToValueAtTime(Math.max(110,cutoff*.22),t+Math.min(.18,dur*.85))
 x.gain.setValueAtTime(.0001,t);x.gain.linearRampToValueAtTime(g,t+.006);x.gain.exponentialRampToValueAtTime(.0001,t+dur)
 f.connect(x).connect(r.pump)
 for(let det of [-7,7]){
  let o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(freq,t);o.detune.value=det
  o.connect(f);o.start(t);o.stop(t+dur+.015)
 }
}

function pad7(t,freqs,dur,cutoff=680,g=.032){
 let r=rack7,f=ac.createBiquadFilter(),x=ac.createGain()
 f.type='lowpass';f.frequency.value=cutoff;f.Q.value=.8
 x.gain.setValueAtTime(.0001,t);x.gain.linearRampToValueAtTime(g,t+dur*.18);x.gain.setValueAtTime(g*.8,t+dur*.72);x.gain.exponentialRampToValueAtTime(.0001,t+dur)
 f.connect(x).connect(r.pump)
 x.connect(r.verb)
 for(let fr of freqs){
  let o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(fr,t);o.detune.value=(Math.random()-.5)*10
  o.connect(f);o.start(t);o.stop(t+dur+.02)
 }
}

function arp7(t,freq,dur,cutoff=1550,g=.052){
 let r=rack7,o=ac.createOscillator(),f=ac.createBiquadFilter(),x=ac.createGain(),y=panNode7(Math.sin(r.beat*.6)*.35)
 o.type='sawtooth';o.frequency.setValueAtTime(freq,t)
 f.type='lowpass';f.Q.value=2.4;f.frequency.setValueAtTime(cutoff,t);f.frequency.exponentialRampToValueAtTime(320,t+dur*.9)
 x.gain.setValueAtTime(.0001,t);x.gain.linearRampToValueAtTime(g,t+.005);x.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o.connect(f).connect(x).connect(y).connect(r.pump)
 y.connect(r.verb)
 o.start(t);o.stop(t+dur+.015)
}

function score7(){
 let r=rack7,home=state==='home'
 if(!enabled||!ac||!mix6.music||ac.state!=='running'||(!home&&state!=='play'))return
 let boss=!home&&s.boss,pay=!home&&paying5(),enraged=boss&&boss.hp<boss.max*.35
 let bpm=home?88:pay?128:enraged?166:boss?152:s.chain>150?146:v.elite7?142:s.foes.length>55?136:124
 let now=ac.currentTime
 if(r.time<now-.25)r.time=now+.02
 r.time=Math.max(r.time,now+.008)
 while(r.time<now+.14){
  let t=r.time,i=r.beat++%64,j=i%16,k=i>>4,step=15/bpm
  r.time+=step
  // Chord progressions: Dark Cyberpunk Minor / Boss Phrygian / Payday Synthwave Uplift
  let root=(pay?[65.41,73.42,82.41,98]:boss?[41.2,43.65,49,43.65]:[55,43.65,49,41.2])[k]
  let heat=home?0:boss?1:clamp((s?.foes?.length||0)/90,0,1)
  if(home){
   // Moody Blade Runner / 2077 Hangar Atmosphere
   if(j===0)pad7(t,[root*2,root*3,root*3.56],step*16,540,.034)
   if(j===0||j===10)kick7(t,.68)
   if(j===0||j===6||j===12)bass7(t,root,step*3.2,440,.11)
   if(j===8)snare7(t,.45)
   continue
  }
  // Combat / Boss / Payday Industrial Groove
  if(j%4===0||(boss&&(j===10||j===14))||(enraged&&j===6))kick7(t,boss?1.08:.96)
  if(j===4||j===12)snare7(t,boss?1.05:.85)
  if(j%2===1)hat7(t,j===7||j===15)
  // Rolling 16th-note cyberpunk darksynth bass
  let bassCut=(boss?1250:720+heat*460)*(j%4===2?1.25:1)
  let oct=(j===2||j===6||j===10||j===14)?2:1
  if(boss||j%2===0||j===11||j===15)bass7(t,root*oct,step*(j%2?1.15:1.65),bassCut,boss?.145:.125)
  // Lush dark atmospheric pad on bar downbeat
  if(j===0)pad7(t,pay?[root*2,root*2.5,root*3,root*4]:[root*2,root*2.378,root*3],step*16,pay?920:660,.028)
  // Driving filtered synth arp when intensity rises or during Boss / Payday
  if(pay||boss||bpm>=136){
   let pattern=pay?[4,5,6,8,6,5,4,3]:boss?[4,4.24,6,4.24,8,6,4.24,4]:[4,4.76,6,8,6,4.76,4,3]
   if(j%2===0||enraged)arp7(t,root*pattern[(i>>1)%8],step*1.8,boss?1800:1350,boss?.054:.042)
  }
 }
}


// Synthesis remains available even if the optional recordings are offline.
function loadSound86(){
 if(window.audio86)return decodeSound86()
 const el=document.createElement('script');el.src='samples86.js'
 el.onload=decodeSound86
 el.onerror=()=>{if(!loadSound86.retried){loadSound86.retried=true;setTimeout(loadSound86,4000)}}
 document.head.append(el)
}
async function decodeSound86(){
 if(!ac||!window.audio86||rack7.loaded)return
 rack7.loaded=true
 const bank=window.audio86;window.audio86=null
 for(const [key,list] of Object.entries(bank)){
  for(const clip of list){
   try{
    const binary=atob(clip),bytes=new Uint8Array(binary.length)
    for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i)
    const decoded=await ac.decodeAudioData(bytes.buffer)
    ;(rack7.buffers[key]??=[]).push(decoded)
   }catch{}
   await new Promise(resolve=>setTimeout(resolve,16))
  }
 }
}
