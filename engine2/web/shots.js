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
  const cc=ENV.preset==='storm'?'rgba(20,24,32,.9)':ENV.preset==='night'?'rgba(30,40,70,.5)':ENV.preset==='sunset'?'rgba(255,214,190,.85)':ENV.preset==='dawn'?'rgba(255,200,210,.75)':'rgba(255,255,255,.9)';
  for(let i=0;i<9;i++){const x=((rnd(i)*2600-yaw*700+ENV.time*6)%2600+2600)%2600-600,y=hz-200-rnd(i*3)*700,s=60+rnd(i*5)*70;O.fillStyle=cc;O.beginPath();for(let k=0;k<5;k++)O.ellipse(x+k*s*.55,y-Math.sin(k/4*Math.PI)*s*.5,s*.6,s*.42,0,0,7);O.fill()}}
function callout(txt,t0,t,x,y,size,o={}){const u=t-t0;if(u<0||(o.dur&&u>o.dur))return;const p=eo(u/.25),sc=u<.25?lerp(1.9,1,p)+Math.sin(u*40)*.05*(1-p):1+.03*Math.sin(u*5);
  O.save();O.translate(x,y);O.rotate(o.rot??-.06);O.scale(sc,sc);O.globalAlpha=clamp(u/.08);O.font=`900 ${size}px M`;O.textAlign='center';O.textBaseline='middle';
  if(o.burst){O.fillStyle=o.burst;O.strokeStyle='#111';O.lineWidth=6;O.beginPath();for(let k=0;k<24;k++){const a=k/24*Math.PI*2,r=(k%2?.55:.8)*size*1.6;O.lineTo(Math.cos(a)*r*1.4,Math.sin(a)*r)}O.closePath();O.fill();O.stroke()}
  O.lineJoin='round';O.lineWidth=size*.22;O.strokeStyle='#1a1208';O.strokeText(txt,0,size*.06);O.lineWidth=size*.16;O.strokeStyle=o.edge||'#1a1208';O.strokeText(txt,0,0);
  const g=O.createLinearGradient(0,-size/2,0,size/2);const c=o.cols||['#fff6b0','#ffcf3a','#f29a14'];g.addColorStop(0,c[0]);g.addColorStop(.5,c[1]);g.addColorStop(1,c[2]);O.fillStyle=g;O.fillText(txt,0,0);O.restore()}
const KEY=new Set(['1901','трёх','втрое','правило','двое','один','томас','ребёнок','шторм','9','дней','артур','джон','уснул','корабль','никого','журнал','лестнице','зажигает']);
function caption(t){if(t>VEND+.2)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?:]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
function coins(t,t0){const u=t-t0;if(u<0||u>2.6)return;for(let i=0;i<34;i++){const x=rnd(i)*720,y=-60+((u*(600+rnd(i*3)*500)+rnd(i*5)*300))%1400,r=14+rnd(i*7)*10,sq=Math.abs(Math.cos(u*6+i));
  O.fillStyle='#f6c23a';O.strokeStyle='#8a5a0a';O.lineWidth=3;O.beginPath();O.ellipse(x,y,r*sq+2,r,0,0,7);O.fill();O.stroke();O.fillStyle='#ffe68a';O.beginPath();O.ellipse(x-r*.2*sq,y-r*.2,r*.35*sq,r*.35,0,0,7);O.fill()}}
function rain(t,a=1){O.save();O.strokeStyle=`rgba(190,210,235,${.35*a})`;O.lineWidth=2;for(let i=0;i<160;i++){const x=(rnd(i)*900+t*260)%900-90,y=(rnd(i*3)*1400+t*1900)%1400-60;O.beginPath();O.moveTo(x,y);O.lineTo(x-16,y+48);O.stroke()}O.restore()}
function flashA(t,list){let a=0;for(const f of list){const u=t-f;if(u>=0&&u<.5)a=Math.max(a,(u<.06?1:u<.12?.3:u<.18?.8:1-(u-.18)/.32)*.9)}return a}
function vignette(a=.55){const g=O.createRadialGradient(360,640,300,360,640,900);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);O.fillStyle=g;O.fillRect(0,0,GLW,GLH)}
/* ---------- shots ---------- */
const IX=100,SX=200,TOP=3.2+1.2+12.5+.35;
let SHOTS=null;
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);
 add(0,'A0');add(w(7)-.1,'A1');add(w(11)-.1,'A2');add(w(15)-.1,'A3');add(w(22)-.1,'A4');add(w(29)-.1,'A5');add(w(32)-.1,'A6');add(w(37)-.1,'A7');add(w(42)-.1,'A8');add(w(50)-.1,'A8b');add(w(54)-.1,'A9');
 add(w(57)-.1,'A10');add(w(61)-.1,'A11');add(w(71)-.1,'A12');add(w(76)-.1,'A13');add(w(86)-.1,'A14');add(w(91)-.1,'A15');add(w(100)-.1,'A16');add(w(103)-.1,'A17');add(w(107)-.1,'A18');
 add(w(111)-.1,'A19');add(w(119)-.1,'A19b');add(w(123)-.1,'A20');add(w(127)-.1,'A21');add(w(131)-.1,'A22');add(w(144)-.1,'A23');add(VEND+.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function boatAt(x,z,t,amp,yaw=0){const h=waveH(x,z,t,amp);const hx=waveH(x+1,z,t,amp)-h,hz=waveH(x,z+1,t,amp)-h;return M4.chain(M4.T(x,h-.15,z),M4.RY(yaw),M4.RX(-hz*.8),M4.RZ(hx*.8))}
let FL=[];
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const D=(nxt?nxt[0]:DUR)-t0;const U=u/D;ENV.time=t;
  for(const m of MESHES)m.visible=true;let groups=['isl'];W.lampOff.visible=true;W.lampOn.visible=false;W.winOn.visible=false;W.beam.visible=false;W.ship.visible=false;W.boat.visible=false;
  W.contract.visible=false;W.log.visible=false;W.lampsOn.visible=false;W.glassNight.visible=false;W.glassDay.visible=true;
  let post={};FL=[];
  const lampOn=()=>{W.lampOn.visible=true;W.lampOff.visible=false};
  const beam=(a)=>{W.beam.visible=true;W.beam.M=M4.chain(M4.T(0,TOP+.9,0),M4.RY(a));ENV.glowA=1};
  const intFx=()=>{W.hang.M=M4.chain(M4.T(IX,3.9,0),M4.RZ(Math.sin(t*1.3)*.08),M4.RX(Math.sin(t*1.1)*.05));drawClock(t);updTex(TX.clock,CLOCK);post.int=1};
  const intDay=(o={})=>{intFx();groups=['int'];setEnv('day',Object.assign({ld:norm([.15,.55,-1]),sun:[1.7,1.45,1.1],sky:[.62,.5,.42],gnd:[.4,.3,.24],fogD:0,ptCol:[.45,.32,.18],pt:[IX+.1,1.4,.25],ptR:5},o));ENV.sc=[IX,1.5,0];ENV.sr=6};
  const intNight=(o={})=>{intFx();groups=['int'];const fl=.85+.15*Math.sin(t*23)*Math.sin(t*7);setEnv('night',Object.assign({ld:norm([.15,.55,-1]),sun:[.25,.3,.5],sky:[.13,.13,.2],gnd:[.06,.06,.09],fogD:0,ptCol:[1.3*fl,.8*fl,.38*fl],pt:[IX+.1,1.3,.25],ptR:6},o));ENV.sc=[IX,1.5,0];ENV.sr=6;W.glassDay.visible=false;W.glassNight.visible=true};
  const isl=(p,o={})=>{groups=['isl'];setEnv(p,o);ENV.sc=o.sc||[0,8,0];ENV.sr=o.sr||28;if(p==='night'||p==='storm')W.lampsOn.visible=true;post.isl=1};
  const gal=(a)=>[Math.cos(a)*1.95,TOP,Math.sin(a)*1.95];
  if(id==='A0'){isl('sunset');camMove([46,26,78],[20,11,40],[0,10,0],[0,8,0],U,48);
    W.boat.visible=true;const bz=lerp(46,32,U);W.boat.M=boatAt(-3,bz,t,1,0);
    post.c=()=>callout('1901',w(1),t,360,330,150,{dur:2.4})}
  else if(id==='A1'){isl('sunset',{sc:[-3,1,28],sr:10});const bz=lerp(31,27,U);W.boat.visible=true;W.boat.M=boatAt(-3,bz,t,1,0);const by=waveH(-3,bz,t,1);
    camMove([1.8,2.0,bz+5],[1.4,1.9,bz+4.2],[-3.2,1.2,bz-1],[-3.2,1.4,bz-1],U,45);
    spr('th','thomas',{mood:'smug',pose:'down',look:[-.5,-.2],t},[-3,by+.2,bz-1.1],1.5);spr('jo','john',{mood:'neutral',look:[-.6,-.3],t},[-3.1,by+.2,bz+.2],1.5);spr('ar','arthur',{mood:'happy',pose:'wave',t},[-2.9,by+.2,bz+1.3],1.5)}
  else if(id==='A2'){isl('sunset',{sc:[-3,2,19],sr:8});camMove([-0.6,3.3,25.6],[-1.2,3.2,24.2],[-3,2.9,19.5],[-3,2.9,19.5],U,44);
    spr('th','thomas',{mood:'laugh',pose:'shrug',t},[-3,1.92,20.2],1.85);spr('jo','john',{mood:'happy',t,walk:t*1.4},[-3.6,1.92,17.4],1.85);spr('ar','arthur',{mood:'happy',t,walk:t*1.4+.5},[-2.4,1.92,16.6],1.85);
    post.c=()=>{coins(t,w(11));callout('×3',w(12),t,360,320,190,{dur:3})}}
  else if(id==='A3'){intDay();drawContract(clamp((t-w(20))/.4));updTex(TX.paper,PAPER);W.contract.visible=true;
    camMove([IX+.0,2.3,1.0],[IX+.0,1.86,.66],[IX,.85,-.02],[IX,.85,.16],U,46)}
  else if(id==='A4'){isl('night',{sc:[0,TOP,0],sr:8});lampOn();beam(t*.9);ENV.emis=1.2;W.winOn.visible=true;
    const a=lerp(.6,1.3,U);camMove([Math.cos(a)*9,TOP+2.2,Math.sin(a)*9],[Math.cos(a)*8,TOP+1.8,Math.sin(a)*8],[0,TOP+.9,0],[0,TOP+1,0],U,50);
    spr('th','thomas',{mood:'neutral',look:[.4,0],t,obj:'mug',pose:'hold'},gal(a-.35),1.6);spr('jo','john',{mood:'tired',look:[-.4,0],t},gal(a+.35),1.6);
    post.c=()=>callout('ДВОЕ 👀',w(28)-.05,t,360,300,110,{dur:2})}
  else if(id==='A5'){isl('night',{sc:[0,TOP,0],sr:8});lampOn();beam(t*.9);ENV.emis=1.2;const a=1.6;camMove([Math.cos(a)*6,TOP+1.4,Math.sin(a)*6],[Math.cos(a)*5,TOP+1.3,Math.sin(a)*5],[0,TOP+.9,0],[0,TOP+.9,0],U,50);
    spr('ar','arthur',{mood:'worried',t},gal(a),1.6);
    post.c=()=>{if(t>w(31)-.1){const p=eo((t-w(31)+.1)/.2);O.save();O.strokeStyle='#e8202a';O.lineCap='round';O.lineWidth=36;O.shadowColor='#e8202a';O.shadowBlur=20;O.beginPath();O.moveTo(160,420);O.lineTo(160+400*p,420+460*p);O.moveTo(560,420);O.lineTo(560-400*p,420+460*p);O.stroke();O.restore()}
      callout('НЕ ОДИН!',w(29)-.05,t,360,300,110,{cols:['#ffd0d0','#ff4a4a','#b81414'],dur:3})}}
  else if(id==='A6'){intDay();camMove([IX+.3,1.55,3.0],[IX+.1,1.5,2.6],[IX-.2,1.25,.6],[IX-.2,1.25,.6],U,46);
    spr('jo','john',{mood:'happy',t,pose:'table'},[IX+.9,0,-1.0],1.75);spr('ar','arthur',{mood:'happy',t},[IX-1.3,0,-1.1],1.75);
    spr('th','thomas',{mood:'laugh',pose:'shrug',t,tilt:Math.sin(t*14)*.05},[IX-.3,0,1.3],1.85)}
  else if(id==='A7'){isl('day',{sc:[0,TOP,0],sr:7});const on=t>w(38);if(on)lampOn();ENV.emis=1.4;const a=.9;
    camMove([Math.cos(a)*5.5,TOP+1.5,Math.sin(a)*5.5],[Math.cos(a)*4.6,TOP+1.3,Math.sin(a)*4.6],[0,TOP+1,0],[0,TOP+1,0],U,50);
    spr('th','thomas',{mood:'smug',pose:'wave',t},gal(a+.45),1.6);post.c=()=>callout('ПФФ!',w(39),t,520,330,90,{burst:'#fff',cols:['#fff','#ffe680','#ffb020'],dur:2})}
  else if(id==='A8'){intDay();camMove([IX+.2,2.3,5.0],[IX+.1,1.85,3.9],[IX,.95,0],[IX,1.0,0],U,48);
    spr('th','thomas',{mood:'happy',pose:'hold',obj:'mug',t},[IX-1.05,0,.25],1.8);spr('jo','john',{mood:'neutral',pose:'hold',obj:'cards',t,look:[-.5,0]},[IX+1.05,0,.25],1.8);spr('ar','arthur',{mood:'happy',pose:'hold',obj:'mug',t},[IX,0,-1.0],1.8)}
  else if(id==='A8b'){intDay();camMove([IX+1.6,1.45,1.9],[IX+1.3,1.4,1.6],[IX+.6,1.15,-.3],[IX+.6,1.15,-.3],U,44);
    spr('th','thomas',{mood:'laugh',pose:'hold',obj:'cards',t},[IX-1.5,0,0],1.8);spr('jo','john',{mood:'smug',pose:'hold',obj:'cards',t,look:[-.5,0]},[IX+1.5,0,0],1.8);spr('ar','arthur',{mood:'laugh',pose:'hold',obj:'cards',t},[IX,0,-1.0],1.8)}
  else if(id==='A9'){intDay({sun:[1.2,1.0,.8]});camMove([IX+1.8,1.3,1.4],[IX+2.0,1.2,.9],[IX+3.1,.8,-1.6],[IX+3.1,.8,-1.6],U,46);
    spr('ar','arthur',{mood:'sleep',zzz:1,t,tilt:.25},[IX+3.1,.55,-1.9],1.2);spr('jo','john',{mood:'neutral',pose:'hold',obj:'mug',t,look:[.6,0]},[IX+.9,0,.2],1.8)}
  else if(id==='A10'){isl('storm',{sc:[0,8,0],sr:28});lampOn();beam(t*.9);ENV.emis=1.3;ENV.glowA=.7;FL=[w(58),w(60)+.3];const f=flashA(t,FL);ENV.sun=add(ENV.sun,scl([1.2,1.3,1.6],f));ENV.sky=add(ENV.sky,scl([.6,.7,.9],f));
    camMove([34,8,36],[26,7,28],[0,9,0],[0,9,0],U,50,.35,t);post.rain=1;post.bolt=1}
  else if(id==='A11'){isl('storm',{sc:[-6,0,32],sr:12});lampOn();beam(t*.9);ENV.glowA=.7;FL=[w(65)];const f=flashA(t,FL);ENV.sun=add(ENV.sun,scl([1.2,1.3,1.6],f));ENV.sky=add(ENV.sky,scl([.6,.7,.9],f));
    W.boat.visible=true;const yaw=lerp(0,Math.PI,ease((t-w(66))/1.6));W.boat.M=boatAt(-6,32,t,3.4,yaw);const by=waveH(-6,32,t,3.4);
    camMove([-1,2.6,44],[-2,3.2,41],[-6,1.5,32],[-6,2,32],U,46,.2,t);post.bolt=1;spr('sa','sailor',{mood:'scared',t,pose:'up'},[-6,by+.1,32],1.5);
    post.rain=1;post.c=()=>callout('9 ДНЕЙ',w(61)-.05,t,360,300,130,{cols:['#e8f2ff','#9cc8ff','#4a86d8'],dur:3.2})}
  else if(id==='A12'){intNight();FL=[w(73)+.2];const f=flashA(t,FL);ENV.sun=add(ENV.sun,scl([1.5,1.6,2],f));
    camMove([IX+1.6,1.35,1.2],[IX+1.9,1.25,.7],[IX+3.1,.85,-1.6],[IX+3.1,.85,-1.6],U,46,0,t);
    spr('ar','arthur',{mood:'sick',sweat:1,t,tilt:.2+Math.sin(t*3)*.04},[IX+3.1,.55,-1.9],1.2)}
  else if(id==='A13'){intNight();FL=[w(81)];const f=flashA(t,FL);ENV.sun=add(ENV.sun,scl([1.5,1.6,2],f));const sl=t>w(82);
    camMove([IX-.4,1.5,2.0],[IX-.3,1.35,1.6],[IX+.7,1.0,0],[IX+.7,.95,0],U,46);
    spr('jo','john',{mood:sl?'sleep':'tired',zzz:sl,t,tilt:sl?.5:Math.sin(t*2.2)*.12,pose:'table'},[IX+.9,sl?-.12:0,.05],1.8)}
  else if(id==='A14'){isl('storm',{sc:[0,TOP,0],sr:7});lampOn();ENV.emis=1.3;FL=[w(87)+.5];const f=flashA(t,FL);ENV.sun=add(ENV.sun,scl([1.2,1.3,1.6],f));ENV.sky=add(ENV.sky,scl([.6,.7,.9],f));
    const a=1.2;camMove([Math.cos(a)*7,TOP+1.6,Math.sin(a)*7],[Math.cos(a)*4.5,TOP+1.3,Math.sin(a)*4.5],[0,TOP+.9,0],[Math.cos(a)*1.9,TOP+.9,Math.sin(a)*1.9],U,50,.08,t);
    spr('th','thomas',{mood:'scared',pose:'hold',obj:'lantern',t,look:[-.6,0],sweat:1},gal(a),1.6);post.rain=1}
  else if(id==='A15'){isl('dawn',{sc:[0,4,34],sr:30});lampOn();ENV.emis=1.1;W.ship.visible=true;const sz=lerp(70,48,U);W.ship.M=M4.chain(M4.T(2,-.2+waveH(2,sz,t,.7)*.5,sz),M4.RY(Math.PI));
    camMove([-15,4.5,sz+13],[-14,4.2,sz+11],[2,3.5,sz-1],[1,4,sz-6],U,48);spr('cap','captain',{mood:'neutral',t,look:[0,-.2]},[2,2.2+waveH(2,sz,t,.7)*.5,sz-5.5],1.7)}
  else if(id==='A16'){isl('dawn',{sc:[0,10,0],sr:16});lampOn();ENV.emis=1.6;camMove([5,4.5,9],[4.6,4.4,8],[0,TOP+1,0],[0,TOP+1,0],U,50);
    post.c=()=>callout('ГОРИТ?!',w(100)+.2,t,360,300,100,{dur:2})}
  else if(id==='A17'){isl('dawn',{sc:[5.4,4,5],sr:6,ld:norm([.35,.55,.8])});lampOn();const kn=[w(103)-.05,w(103)+.23,w(103)+.45];let sh=0;for(const k of kn)if(t>k&&t<k+.12)sh=.05;
    camMove([2.2,5.0,14.5],[2.6,4.9,13.4],[5.0,4.4,5.4],[5.0,4.4,5.4],U,46,sh,t*20);
    spr('cap','captain',{mood:t>w(105)?'worried':'neutral',pose:'point',t,look:[.8,0]},[4.7,3.2,6.6],1.85,{flip:true});spr('sa','sailor',{mood:'worried',t,look:[.8,0]},[3.6,3.2,7.3],1.85);
    post.c=()=>{callout('ТУК-ТУК',w(103)-.05,t,470,430,70,{burst:'#fff',cols:['#fff','#ffe0a0','#ff9a40'],dur:.8});callout('ЗАПЕРТО',w(105),t,360,300,96,{cols:['#ffd0d0','#ff4a4a','#b81414'],dur:2})}}
  else if(id==='A18'){intDay({sun:[1.0,.95,.95],sky:[.45,.45,.52],ptCol:[0,0,0]});camMove([IX-2.2,1.7,3.0],[IX-1.7,1.6,2.4],[IX+.6,.9,-.6],[IX+.6,.9,-.6],U,50);
    post.c=()=>callout('НИКОГО',w(110)-.05,t,360,320,92,{cols:['#ffffff','#e0e0e0','#9a9a9a'],dur:2})}
  else if(id==='A19b'){intDay({sun:[.9,.85,.8]});drawLog(clamp((t-w(121)+.1)/.5)*7/52);updTex(TX.log,LOG);W.log.visible=true;camMove([IX+.32,1.5,.25],[IX+.3,1.3,.1],[IX+.28,.85,-.06],[IX+.28,.85,-.06],U,44)}
  else if(id==='A19'){intDay({sun:[1.1,1.0,.9]});drawLog(0);updTex(TX.log,LOG);W.log.visible=true;
    camMove([IX+.1,2.1,.9],[IX+.03,1.4,.15],[IX,.85,0],[IX,.85,-.02],U,44)}
  else if(id==='A20'){groups=['st'];setEnv('night',{sun:[0,0,0],sky:[.22,.22,.32],gnd:[.08,.08,.12],fogD:.012,fog:[.03,.03,.06],ptCol:[2.2,1.4,.7],ptR:9});
    const k=clamp((t-w(123)+.3)/(w(127)-w(123)))*7;const i=18+k;const a=i*.42,y=i*.3;const p=[SX+Math.cos(a)*1.7,y+.12,Math.sin(a)*1.7];ENV.pt=[SX+Math.cos(a+.8)*2,y+2.4,Math.sin(a+.8)*2];ENV.sc=[SX,y,0];ENV.sr=6;
    const ca=a+1.5;CAM.eye=[SX+Math.cos(ca)*2.3,y+2.9,Math.sin(ca)*2.3];CAM.at=[p[0],p[1]+1.0,p[2]];CAM.fov=62;spr('sh','shadow',{t,walk:t*1.6,look:[0,0]},p,1.9,{noShadow:false});
    post.c=()=>{const lp=clamp((t-w(121))/1.2);}}
  else if(id==='A21'){isl('night',{sc:[0,TOP,0],sr:7});lampOn();ENV.emis=1.4;const a=1.3;camMove([Math.cos(a+.15)*5.6,TOP+1.35,Math.sin(a+.15)*5.6],[Math.cos(a+.15)*5.0,TOP+1.3,Math.sin(a+.15)*5.0],[Math.cos(a)*1.9,TOP+.95,Math.sin(a)*1.9],[Math.cos(a)*1.9,TOP+.95,Math.sin(a)*1.9],U,50);
    spr('th','thomas',{mood:'scared',pose:'hold',obj:'lantern',t,look:[.2,0],sweat:1},gal(a),1.6);const sp=clamp((t-w(128))/.5);if(sp>0)spr('sh','shadow',{t,grin:t>w(129)},gal(a+.4),1.75);
    post.c=()=>callout('ДВОЕ',w(130)-.05,t,360,300,130,{cols:['#ffd0d0','#ff4a4a','#b81414'],dur:2})}
  else if(id==='A22'){isl('night',{sc:[0,8,0],sr:28});lampOn();beam(t*.7);ENV.emis=1.3;const a=lerp(2.2,2.9,U);
    camMove([Math.cos(a)*40,14,Math.sin(a)*40],[Math.cos(a)*28,16,Math.sin(a)*28],[0,9,0],[0,14,0],U,50)}
  else if(id==='A23'){isl('night',{sc:[0,TOP,0],sr:7});lampOn();ENV.emis=1.5;const a=.4;camMove([Math.cos(a)*5.5,TOP+1.4,Math.sin(a)*5.5],[Math.cos(a)*3.4,TOP+1.25,Math.sin(a)*3.4],[0,TOP+1,0],[Math.cos(a)*1.9,TOP+.95,Math.sin(a)*1.9],U,50);
    spr('sh','shadow',{t,grin:t>w(146)},gal(a+.2),1.75)}
  else{isl('night',{sc:[0,8,0],sr:28});lampOn();beam(t*.7);ENV.emis=1.3;camMove([0,9,34],[0,9,33],[0,12,0],[0,12,0],U,50);post.end=1}
  const VP=drawScene(groups);
  // composite
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  if(groups[0]==='isl')sky(VP);else{O.fillStyle='#000';O.fillRect(0,0,720,1280)}
  if(post.bolt)bolt(t,FL);
  O.drawImage(glc,0,0,720,1280);
  if(post.isl&&ENV.preset!=='storm'&&ENV.preset!=='night')birds(VP,t);
  if(post.isl)smoke(VP,t);
  if(post.int)dust(t);
  bloom(ENV.preset==='night'||ENV.preset==='storm'||groups[0]==='st'?.55:.32);grade();
  if(u<.16&&t>.2)punch(u/.16);
  if(post.rain)rain(t);
  const fa=flashA(t,FL);if(fa>0){O.fillStyle=`rgba(220,230,255,${fa*.35})`;O.fillRect(0,0,GLW,GLH)}
  vignette(groups[0]==='st'?.8:.5);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){O.fillStyle='rgba(0,0,0,.6)';O.fillRect(0,0,GLW,GLH);const p=eo((t-VEND-.1)/.4);O.save();O.shadowColor='#ff1a1a';O.shadowBlur=30;O.fillStyle='#ff2a2a';for(const x of[310,410]){O.beginPath();O.ellipse(x,520,24,12*(Math.floor(t*3)%9===4?.1:1),0,0,7);O.fill()}O.restore();
    O.save();O.translate(360,690);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('КТО ЗАЖИГАЕТ',0,-40,64,'#fff',{stroke:12});T2('ОГОНЬ?',0,40,80,'#ffd83a',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,820,32,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}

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
