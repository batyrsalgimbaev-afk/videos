/* timeline, environment presets, 2D compositing */
const OUT=document.getElementById('c');const O=OUT.getContext('2d');
const w=i=>WORDS[Math.min(i,WORDS.length-1)][1];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},eo=x=>{x=clamp(x);return 1-Math.pow(1-x,3)},lerp=(a,b,u)=>a+(b-a)*u;
function waveH(x,z,t,amp){let h=0;for(let i=0;i<5;i++){const d=norm([Math.cos(i*1.7+.3),0,Math.sin(i*2.3+.7)]);const k=.22+i*.21,a=amp*.22/(1+i*.8);h+=a*Math.sin((d[0]*x+d[2]*z)*k+t*(1.1+i*.35))}return h}
const PRE={
 sunset:{ld:norm([-.55,.42,.6]),sun:[1.55,1.15,.82],sky:[.5,.58,.78],gnd:[.5,.38,.32],fog:[.98,.78,.62],fogD:.0045,water:1,sky2:['#3d6fb8','#8fb2df','#ffc78a','#ff9a5a'],tint:[1,1,1]},
 day:{ld:norm([.45,.8,.45]),sun:[1.35,1.25,1.08],sky:[.58,.7,.9],gnd:[.42,.37,.33],fog:[.78,.87,.97],fogD:.004,water:1,sky2:['#2f7fd6','#7fb6ec','#cfe6fb','#e8f3ff'],tint:[1,1,1]},
 storm:{ld:norm([.3,.9,.25]),sun:[.16,.2,.28],sky:[.24,.29,.38],gnd:[.12,.12,.15],fog:[.17,.21,.28],fogD:.016,water:3.4,sky2:['#0d1118','#1d2530','#2a3442','#2d3846'],tint:[1,1,1]},
 dawn:{ld:norm([.75,.35,-.35]),sun:[1.5,1.0,.85],sky:[.55,.52,.72],gnd:[.42,.32,.36],fog:[.98,.74,.72],fogD:.005,water:.7,sky2:['#4a5a9a','#a58bc2','#ffb0a0','#ffd2a0'],tint:[1,1,1]},
 night:{ld:norm([-.35,.8,-.45]),sun:[.22,.27,.45],sky:[.13,.17,.32],gnd:[.05,.05,.09],fog:[.07,.09,.17],fogD:.011,water:1.2,sky2:['#03050d','#0a1024','#16224a','#1c2a55'],tint:[1,1,1]},
};
function setEnv(p,o={}){Object.assign(ENV,{pt:[0,-100,0],ptCol:[0,0,0],ptR:1,emis:1,fogH:0,glowA:0,sprTint:null},PRE[p]||{},o);ENV.preset=p}
function vis(on){for(const m of MESHES)m.visible=true;for(const k of on.off||[])W[k].visible=false}
/* ---------- 2D helpers ---------- */
function T2(s,x,y,size,col,o={}){O.save();O.font=`${o.w||900} ${size}px M`;O.textAlign=o.align||'center';O.textBaseline='middle';
  if(o.stroke){O.lineJoin='round';O.lineWidth=o.stroke;O.strokeStyle=o.sc||'#111';O.strokeText(s,x,y)}O.fillStyle=col;if(o.glow){O.shadowColor=o.glow;O.shadowBlur=o.gb||20}O.fillText(s,x,y);O.restore()}
function sky(VP){const p=PRE[ENV.preset],c=p.sky2;const fwd=norm(sub(CAM.at,CAM.eye));const hz=project(VP,add(CAM.eye,[fwd[0]*500,0,fwd[2]*500]))[1]*720/GLW;
  const g=O.createLinearGradient(0,hz-1300,0,hz+40);g.addColorStop(0,c[0]);g.addColorStop(.45,c[1]);g.addColorStop(.85,c[2]);g.addColorStop(1,c[3]);O.fillStyle=g;O.fillRect(0,0,GLW,GLH);
  const yaw=Math.atan2(fwd[0],-fwd[2]);
  if(ENV.preset==='night'){for(let i=0;i<120;i++){O.fillStyle=`rgba(255,255,255,${.3+.6*rnd(i)})`;O.beginPath();O.arc(((rnd(i*3)*2400-yaw*500)%2400+2400)%2400-800,rnd(i*7)*(hz-60),.8+rnd(i*5)*1.6,0,7);O.fill()}
    O.save();O.shadowColor='#dfe8ff';O.shadowBlur=50;O.fillStyle='#eef2ff';O.beginPath();O.arc(((560-yaw*500)%2400+2400)%2400-500,hz-700,40,0,7);O.fill();O.restore()}
  if(ENV.preset==='sunset'||ENV.preset==='dawn'){const sx=((ENV.preset==='sunset'?120:600)-yaw*600)%2400;const sy=hz-120;O.save();const rg=O.createRadialGradient(sx,sy,10,sx,sy,420);rg.addColorStop(0,'rgba(255,240,200,.95)');rg.addColorStop(.12,'rgba(255,210,140,.6)');rg.addColorStop(1,'rgba(255,160,90,0)');O.fillStyle=rg;O.fillRect(sx-420,sy-420,840,840);O.restore()}
  const cc=ENV.preset==='blizz'?'rgba(120,128,140,.9)':ENV.preset==='storm'?'rgba(20,24,32,.9)':ENV.preset==='night'?'rgba(30,40,70,.5)':ENV.preset==='sunset'?'rgba(255,214,190,.85)':ENV.preset==='dawn'?'rgba(255,200,210,.75)':'rgba(255,255,255,.9)';
  for(let i=0;i<9;i++){const x=((rnd(i)*2600-yaw*700+ENV.time*6)%2600+2600)%2600-600,y=hz-200-rnd(i*3)*700,s=60+rnd(i*5)*70;O.fillStyle=cc;O.beginPath();for(let k=0;k<5;k++)O.ellipse(x+k*s*.55,y-Math.sin(k/4*Math.PI)*s*.5,s*.6,s*.42,0,0,7);O.fill()}}
function callout(txt,t0,t,x,y,size,o={}){const u=t-t0;if(u<0||(o.dur&&u>o.dur))return;const p=eo(u/.25),sc=u<.25?lerp(1.9,1,p)+Math.sin(u*40)*.05*(1-p):1+.03*Math.sin(u*5);
  O.save();O.translate(x,y);O.rotate(o.rot??-.06);O.scale(sc,sc);O.globalAlpha=clamp(u/.08);O.font=`900 ${size}px M`;O.textAlign='center';O.textBaseline='middle';
  if(o.burst){O.fillStyle=o.burst;O.strokeStyle='#111';O.lineWidth=6;O.beginPath();for(let k=0;k<24;k++){const a=k/24*Math.PI*2,r=(k%2?.55:.8)*size*1.6;O.lineTo(Math.cos(a)*r*1.4,Math.sin(a)*r)}O.closePath();O.fill();O.stroke()}
  O.lineJoin='round';O.lineWidth=size*.22;O.strokeStyle='#1a1208';O.strokeText(txt,0,size*.06);O.lineWidth=size*.16;O.strokeStyle=o.edge||'#1a1208';O.strokeText(txt,0,0);
  const g=O.createLinearGradient(0,-size/2,0,size/2);const c=o.cols||['#fff6b0','#ffcf3a','#f29a14'];g.addColorStop(0,c[0]);g.addColorStop(.5,c[1]);g.addColorStop(1,c[2]);O.fillStyle=g;O.fillText(txt,0,0);O.restore()}
function caption(t){if(t>VEND+.2)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?:]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
function coins(t,t0){const u=t-t0;if(u<0||u>2.6)return;for(let i=0;i<34;i++){const x=rnd(i)*720,y=-60+((u*(600+rnd(i*3)*500)+rnd(i*5)*300))%1400,r=14+rnd(i*7)*10,sq=Math.abs(Math.cos(u*6+i));
  O.fillStyle='#f6c23a';O.strokeStyle='#8a5a0a';O.lineWidth=3;O.beginPath();O.ellipse(x,y,r*sq+2,r,0,0,7);O.fill();O.stroke();O.fillStyle='#ffe68a';O.beginPath();O.ellipse(x-r*.2*sq,y-r*.2,r*.35*sq,r*.35,0,0,7);O.fill()}}
function rain(t,a=1){O.save();O.strokeStyle=`rgba(190,210,235,${.35*a})`;O.lineWidth=2;for(let i=0;i<160;i++){const x=(rnd(i)*900+t*260)%900-90,y=(rnd(i*3)*1400+t*1900)%1400-60;O.beginPath();O.moveTo(x,y);O.lineTo(x-16,y+48);O.stroke()}O.restore()}
function flashA(t,list){let a=0;for(const f of list){const u=t-f;if(u>=0&&u<.5)a=Math.max(a,(u<.06?1:u<.12?.3:u<.18?.8:1-(u-.18)/.32)*.9)}return a}
function vignette(a=.55){const g=O.createRadialGradient(360,640,300,360,640,900);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);O.fillStyle=g;O.fillRect(0,0,GLW,GLH)}
let FL=[];
PRE.snow={ld:norm([.5,.62,.6]),sun:[1.0,.96,.9],sky:[.5,.58,.76],gnd:[.42,.44,.52],fog:[.8,.87,.97],fogD:.0035,water:0,sky2:['#1f5fb8','#5f9ae0','#b8d6f4','#e6f0fb'],tint:[1,1,1]};
PRE.blizz={ld:norm([.3,.9,.25]),sun:[.35,.38,.45],sky:[.5,.55,.65],gnd:[.35,.37,.42],fog:[.55,.6,.68],fogD:.045,water:0,sky2:['#3a414c','#56606e','#76808e','#8a94a2'],tint:[1,1,1]};
PRE.dusk={ld:norm([-.6,.35,.5]),sun:[1.4,.95,.8],sky:[.45,.45,.7],gnd:[.45,.4,.5],fog:[.85,.7,.75],fogD:.004,water:0,sky2:['#2a3a7a','#7a6aa8','#f0a8a0','#ffc8a0'],tint:[1,1,1]};
/* ---------- post effects ---------- */
const BL=cvs(270,480),BLc=BL.getContext('2d'),BL2=cvs(270,480),BL2c=BL2.getContext('2d'),TMP=cvs(1080,1920),TMPc=TMP.getContext('2d');
function bloom(a){BLc.filter='brightness(.85) contrast(2.8) saturate(1.5)';BLc.drawImage(OUT,0,0,270,480);BLc.filter='none';BL2c.clearRect(0,0,270,480);BL2c.filter='blur(9px)';BL2c.drawImage(BL,0,0);BL2c.filter='none';
  O.save();O.setTransform(1,0,0,1,0,0);O.globalCompositeOperation='screen';O.globalAlpha=a;O.drawImage(BL2,0,0,1080,1920);O.restore()}
function grade(){O.save();O.globalCompositeOperation='soft-light';const g=O.createLinearGradient(0,0,0,1280);g.addColorStop(0,'rgba(255,190,120,.35)');g.addColorStop(1,'rgba(40,90,160,.35)');O.fillStyle=g;O.fillRect(0,0,720,1280);O.restore()}
function punch(k){O.save();O.setTransform(1,0,0,1,0,0);TMPc.drawImage(OUT,0,0);const s=.1*(1-k);for(let i=1;i<=3;i++){const z=1+s*i/3;O.globalAlpha=.28*(1-k);O.drawImage(TMP,540-540*z,960-960*z,1080*z,1920*z)}O.restore()}
function toScr(VP,p){const q=project(VP,p);return[q[0]*720/GLW,q[1]*1280/GLH,q[2]]}
function focal(){return 640/Math.tan(CAM.fov*Math.PI/360)}
function birds(VP,t){O.save();O.strokeStyle='#1a1a22';O.lineCap='round';O.lineJoin='round';
  for(let i=0;i<7;i++){const r=14+i*3,a=t*(.25+i*.03)+i*1.7;const p=[Math.cos(a)*r+(i%3)*4,21+Math.sin(t*.7+i)*2+i*.6,Math.sin(a)*r];const q=toScr(VP,p);if(q[2]<1)continue;
   const sz=focal()*.55/q[2];if(sz<2||sz>80)continue;const f=Math.sin(t*9+i*2)*.6;O.lineWidth=Math.max(1.5,sz*.18);O.beginPath();O.moveTo(q[0]-sz,q[1]-sz*f*.6);O.quadraticCurveTo(q[0]-sz*.45,q[1]-sz*.5,q[0],q[1]);O.quadraticCurveTo(q[0]+sz*.45,q[1]-sz*.5,q[0]+sz,q[1]-sz*f*.6);O.stroke()}O.restore()}
function smoke(VP,t){const night=ENV.preset==='night'||ENV.preset==='storm';for(let k=0;k<14;k++){const ph=((t*.22+k/14)%1);const p=[8.8+ph*2.5,8.9+ph*4.5,2+ph*.6];const q=toScr(VP,p);if(q[2]<1)continue;const r=focal()*(.25+ph*1.1)/q[2];
  O.fillStyle=night?`rgba(60,64,80,${.45*(1-ph)})`:`rgba(235,230,225,${.55*(1-ph)})`;O.beginPath();O.arc(q[0],q[1],r,0,7);O.fill()}}
function dust(t){O.save();O.globalCompositeOperation='screen';for(let i=0;i<45;i++){const x=(rnd(i)*720+Math.sin(t*.3+i)*30+t*8)%720,y=(rnd(i*3)*1280-t*(6+rnd(i*5)*10)+1280*4)%1280;O.fillStyle=`rgba(255,230,180,${.12+.2*rnd(i*7)})`;O.beginPath();O.arc(x,y,1.5+rnd(i*9)*2.5,0,7);O.fill()}O.restore()}
function bolt(t,list){for(const f of list){const u=t-f;if(u<0||u>.35)continue;O.save();O.globalAlpha=u<.08?1:u<.14?.2:1-(u-.14)/.21;O.strokeStyle='#eef4ff';O.shadowColor='#bcd4ff';O.shadowBlur=30;O.lineWidth=6;O.lineJoin='miter';
  let x=200+rnd(f*7)*320,y=-10;O.beginPath();O.moveTo(x,y);for(let i=0;i<9;i++){x+=(rnd(f+i)-.5)*90;y+=55+rnd(f*3+i)*25;O.lineTo(x,y);if(i===4){O.moveTo(x,y);O.lineTo(x+60,y+80);O.moveTo(x,y)}}O.stroke();O.restore()}}
