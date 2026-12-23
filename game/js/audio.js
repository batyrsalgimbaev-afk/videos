// Все звуки синтезируются на лету
let A,master,roll,rollF,musicG,on=true,timer;
export function initAudio(){if(A){A.resume();return}const X=window.AudioContext||window.webkitAudioContext;if(!X)return;A=new X();master=A.createGain();master.gain.value=on?.8:0;master.connect(A.destination);
  const b=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.94+(Math.random()*2-1)*.06;d[i]=l*4*(1+.5*Math.sin(i/A.sampleRate*Math.PI*18))}
  noise=b;const s=A.createBufferSource();s.buffer=b;s.loop=true;rollF=A.createBiquadFilter();rollF.type='lowpass';rollF.frequency.value=300;roll=A.createGain();roll.gain.value=0;s.connect(rollF).connect(roll).connect(master);s.start();
  musicG=A.createGain();musicG.gain.value=.16;musicG.connect(master);let next=A.currentTime+.2,step=0;
  const ch=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]],mel=[7,-1,4,7,12,-1,11,7,9,-1,7,4,5,7,9,-1,12,-1,9,12,16,-1,14,12,14,-1,11,7,9,11,14,-1];
  timer=setInterval(()=>{if(document.hidden){next=A.currentTime+.1;return}while(next<A.currentTime+.25){const c=ch[(step>>3)%4],n=step%8;
    if(n===0||n===4)pl(130.8*2**(c[n?2:0]/12)/2,next,.5,'triangle',.55);if(n%2)pl(261.6*2**(c[(step*3)%4]/12),next,.16,'triangle',.22);
    const m=mel[step%32];if(m>=0&&(step>>5)%3!==2)pl(523.2*2**(m/12),next,.24,'sine',.34);next+=.185;step++}},80)}
let noise;
function pl(f,t,d,type,v){const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(musicG);o.start(t);o.stop(t+d+.02)}
function tone(f0,f1,d,v=.2,type='sine',at=0){if(!A)return;const t=A.currentTime+at,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.02)}
function thump(f,d,v){if(!A)return;const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;s.buffer=noise;b.type='lowpass';b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(master);s.start(t,Math.random());s.stop(t+d)}
function sweep(a,b,d,v){if(!A)return;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;s.buffer=noise;f.type='bandpass';f.Q.value=1.4;f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+d*.6);f.frequency.exponentialRampToValueAtTime(a,t+d);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.4);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(master);s.start(t,Math.random());s.stop(t+d+.02)}
export const sfx={
  knock(v,k){if(!A||A.currentTime-(this.kt||0)<.03)return;this.kt=A.currentTime;if(k==='pin'){tone(900+Math.random()*500,500,.07,.22*v,'triangle');thump(2600,.05,.8*v)}else if(k==='ball')tone(220,110,.16,.3*v);else{tone(260+Math.random()*120,130,.09,.25*v,'triangle');thump(900,.12,.9*v)}},
  splash(v=1){if(!A)return;const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;s.buffer=noise;b.type='bandpass';b.frequency.setValueAtTime(3200,t);b.frequency.exponentialRampToValueAtTime(700,t+.3);g.gain.setValueAtTime(1.6*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);s.connect(b).connect(g).connect(master);s.start(t,Math.random());s.stop(t+.35)},
  bell(){[1,2.01,2.8,4.1].forEach((k,i)=>tone(330*k,330*k,1.6/(i+1),.2/(i+1)))},
  roll(v,ground){if(!A)return;const t=A.currentTime;roll.gain.setTargetAtTime(ground?Math.min(.55,Math.abs(v)*.055):0,t,.05);rollF.frequency.setTargetAtTime(180+Math.abs(v)*75,t,.08)},
  hop(p){tone(260+p*80,560+p*420,.17,.16,'triangle');thump(900,.09,.3)},land(v){thump(420,.2,Math.min(1.2,.3+v*.07));tone(130,55,.14,.3)},
  cheese(k){const n=[0,2,4,7,9,12,14,16][k%8];for(const i of[0,1])tone(880*2**((n+i*7)/12),880*2**((n+i*7)/12),.22,.13,'sine',i*.06)},
  whoosh(){sweep(700,2600,.28,1.3)},dash(){sweep(400,3400,.34,1.7);tone(160,520,.25,.2,'sawtooth')},shot(){tone(900,240,.12,.2,'square');thump(1800,.07,.6)},
  bam(){thump(2200,.12,1.5);tone(240,60,.18,.45,'triangle');tone(1250,620,.07,.16,'square')},popp(){tone(300,1200,.08,.25,'triangle');thump(3200,.1,.9)},
  boom(){thump(240,.6,2.2);tone(110,32,.55,.6);thump(1500,.2,.9)},roar(){tone(140,70,.8,.32,'sawtooth');tone(210,95,.8,.2,'square',.05);thump(500,.7,1.2)},wind(){tone(200,620,.55,.16,'sawtooth')},
  squeak(){tone(1500,2300,.08,.09,'triangle');tone(2200,1300,.13,.08,'triangle',.09)},fall(){tone(1600,300,.8,.13,'triangle')},crash(){thump(1400,.25,.9);tone(190,70,.2,.3,'square')},
  up(){tone(420,900,.16,.12,'triangle')},check(){[0,4,7,12].forEach((n,i)=>tone(523*2**(n/12),523*2**(n/12),.3,.14,'triangle',i*.08))},pad(){tone(180,900,.35,.25,'triangle')},
  win(){[0,4,7,12,7,12,16,19].forEach((n,i)=>tone(523*2**(n/12),523*2**(n/12),.45,.16,'triangle',i*.12))}};
export function setSound(v){on=v;if(A){A.resume();master.gain.value=v?.8:0}}
export function pauseAudio(p){if(A)p?A.suspend():A.resume()}
