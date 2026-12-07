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
const KEY=new Set(['1974','алатау','двоих','куртки','две','три','рассвета','буран','рация','пятую','бледный','мокрой','вошёл','стучали','самата','молчал','одного','имени','журнале','открывай','я','остался']);
function caption(t){if(t>VEND+.2)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?:!]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],ICE=['#ffffff','#bfe2ff','#5aa0e8'];
let SHOTS=null,LVP=null;
const IX=100;
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);
 add(0,'A0');for(const [i,f] of[[5,'A1'],[9,'A2'],[14,'A3'],[20,'A4'],[26,'A5'],[30,'A6'],[37,'A7'],[40,'A8'],[46,'A9'],[52,'A10'],[56,'A11'],[58,'A12'],[66,'A13'],[71,'A14'],[81,'A15'],[84,'A16'],[87,'A17'],[93,'A18'],[101,'A19'],[107,'A20'],[110,'A21'],[116,'A22'],[121,'A23'],[133,'A24']])add(w(i)-.1,f);
 add(VEND+.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],120,600),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function heliAt(p,yaw,t,tilt=0){W.heli.visible=W.rotor.visible=W.trotor.visible=true;const B=M4.chain(M4.T(...p),M4.RY(yaw),M4.RX(tilt));W.heli.M=B;W.rotor.M=M4.chain(B,M4.T(0,2.95,.2),M4.RY(t*14));W.trotor.M=M4.chain(B,M4.T(.2,2.6,-8.7),M4.RX(t*25))}
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const D=(nxt?nxt[0]:DUR)-t0;const U=u/D;ENV.time=t;
  for(const m of MESHES)m.visible=true;let groups=['mt'];
  for(const k of['contract','log','heli','rotor','trotor','coat3','outs','prints','mwinOn','lampsOn','glassNight'])if(W[k])W[k].visible=false;W.glassDay.visible=true;
  W.anem.M=M4.chain(M4.T(MX-5.5,11,-1.5),M4.RY(t*(ENV.preset==='blizz'?9:3)));W.idoor.M=M4.chain(M4.T(IX-3.86,0,1.7),M4.T(0,0,.5));
  let post={};FL=[];
  const intFx=()=>{W.hang.M=M4.chain(M4.T(IX,3.9,0),M4.RZ(Math.sin(t*1.3)*.08),M4.RX(Math.sin(t*1.1)*.05));drawClock(t);updTex(TX.clock,CLOCK);post.int=1};
  const intDay=(o={})=>{intFx();groups=['int'];setEnv('day',Object.assign({ld:norm([.15,.55,-1]),sun:[1.6,1.5,1.4],sky:[.6,.55,.55],gnd:[.4,.32,.28],fogD:0,ptCol:[.45,.32,.18],pt:[IX+.1,1.4,.25],ptR:5},o));ENV.sc=[IX,1.5,0];ENV.sr=6};
  const intNight=(o={})=>{intFx();groups=['int'];const fl=.85+.15*Math.sin(t*23)*Math.sin(t*7);setEnv('night',Object.assign({ld:norm([.15,.55,-1]),sun:[.25,.3,.5],sky:[.13,.13,.2],gnd:[.06,.06,.09],fogD:0,ptCol:[1.3*fl,.8*fl,.38*fl],pt:[IX+.1,1.3,.25],ptR:6},o));ENV.sc=[IX,1.5,0];ENV.sr=6;W.glassDay.visible=false;W.glassNight.visible=true};
  const mt=(p,o={})=>{groups=['mt'];setEnv(p,o);ENV.sc=o.sc||[MX,2,0];ENV.sr=o.sr||14;if(p==='night'||p==='blizz'||p==='dusk'){W.mwinOn.visible=true;W.mwinOff.visible=false}post.mt=1};
  const Y=(x,z)=>mtH(x,z);
  const rack=(n)=>{W.coat3.visible=n>=3};
  if(id==='A0'){mt('snow',{sc:[MX,2,0],sr:30});camMove([MX+30,22,44],[MX+20,11,28],[MX,6,0],[MX,3,0],U,46);post.snow={a:.25,w:1};
    post.c=()=>callout('1974',w(1),t,360,300,150,{dur:2.4,cols:ICE})}
  else if(id==='A1'){mt('snow',{sc:[MX,2,0],sr:16});camMove([MX+9,1.2,24],[MX+5,5.5,16],[MX-1,2.2,0],[MX-.5,2.6,0],U,48);post.snow={a:.3,w:1};
    post.c=()=>callout('АЛАТАУ',w(8),t,360,290,110,{dur:2,cols:ICE})}
  else if(id==='A2'){mt('snow',{sc:[MX-1.8,1,11],sr:9});const zc=lerp(15,11.5,U);camMove([MX+2.6,2.1,zc+6.2],[MX+1.8,2.0,zc+5.2],[MX-1.8,1.3,zc-.5],[MX-1.8,1.3,zc-.5],U,48);
    spr('ol','oleg',{mood:'happy',t,walk:t*1.3},[MX-2.4,Y(MX-2.4,zc),zc],1.85);spr('sa','samat',{mood:'neutral',t,walk:t*1.3+.5,look:[.4,0]},[MX-1.2,Y(MX-1.2,zc+.6),zc+.6],1.85);post.snow={a:.3,w:1};
    post.c=()=>{callout('ДВОЕ',w(10),t,360,280,110,{dur:1.6,cols:ICE});tag('ОЛЕГ',[MX-2.9,Y(MX-2.4,zc)+2.3,zc],w(11),t,40);tag('САМАТ',[MX-1.2,Y(MX-1.2,zc)+2.3,zc+.6],w(13),t,40)}}
  else if(id==='A3'){mt('snow',{sc:[MX-1.8,1,3],sr:6});camMove([MX+.6,2.0,9],[MX-1.4,1.6,4.9],[MX-1.8,1.6,2.5],[MX-1.8,1.45,2.5],U,48);post.snow={a:.25,w:1};
    post.c=()=>callout('ЗАПИСКА',w(19),t,360,290,90,{dur:2})}
  else if(id==='A4'){mt('snow',{sc:[MX-1.8,1,3],sr:5});camMove([MX-1.8,1.22,3.85],[MX-1.8,1.2,3.7],[MX-1.8,1.2,2.5],[MX-1.8,1.2,2.5],U,50);post.snow={a:.2,w:1}}
  else if(id==='A5'){intDay();rack(2);camMove([IX-2.6,1.6,.7],[IX-2.3,1.45,.3],[IX-2.25,1.3,-3.3],[IX-2.25,1.3,-3.3],U,50);
    post.c=()=>{tag('1',[IX-2.9,2.2,-3.2],w(23),t,70,{cols:ICE});tag('2',[IX-2.25,2.2,-3.2],w(25),t,70,{cols:ICE});callout('ДВЕ = НОРМА',w(29),t,360,240,72,{cols:['#e0ffe0','#5ae07a','#1a8a3a']})}}
  else if(id==='A6'){intDay({sun:[1.2,.7,.7]});camMove([IX-.6,1.6,1.0],[IX-1.2,1.5,1.3],[IX-3.8,1.2,2.2],[IX-3.8,1.2,2.2],U,50);
    post.c=()=>{if(t>w(32))callout('ТРИ?',w(32),t,360,250,110,{cols:RED,dur:w(33)-w(32)-.08});if(t>w(33)-.05){const p=eo((t-w(33)+.05)/.2);O.save();O.strokeStyle='#e8202a';O.lineCap='round';O.lineWidth=34;O.shadowColor='#e8202a';O.shadowBlur=20;O.beginPath();O.moveTo(180,420);O.lineTo(180+360*p,420+420*p);O.moveTo(540,420);O.lineTo(540-360*p,420+420*p);O.stroke();O.restore();
      callout('НЕ ВЫХОДИТЬ!',w(33),t,360,250,66,{cols:RED})}}}
  else if(id==='A7'){intDay();camMove([IX+.4,1.6,3.6],[IX+.2,1.5,3.0],[IX-.3,1.15,0],[IX-.3,1.15,0],U,46);
    spr('ol','oleg',{mood:'laugh',pose:'shrug',t,tilt:Math.sin(t*14)*.05},[IX-.9,0,.9],1.85);spr('sa','samat',{mood:'worried',pose:'hold',obj:'paper',t,look:[-.5,0]},[IX+.9,0,.6],1.85);
    post.c=()=>callout('ХА-ХА!',w(39)-.2,t,240,330,80,{burst:'#fff',cols:['#fff','#ffe680','#ffb020'],dur:1.6})}
  else if(id==='A8'){mt('snow',{sc:[MX+4,1,5],sr:9});camMove([MX+1.6,1.9,11.5],[MX+2.8,1.7,9.6],[MX+4.3,1.4,4.8],[MX+4.6,1.5,4.8],U,48);post.snow={a:.35,w:1};
    spr('sa','samat',{mood:'happy',t,pose:'hold',obj:'paper',look:[.5,-.2]},[MX+4.6,Y(MX+4.6,5.6),5.6],1.85);spr('ol','oleg',{mood:'happy',pose:'point',t},[MX+2.9,Y(MX+2.9,6.6),6.6],1.85,{flip:false});
    post.c=()=>callout('−22°',w(45),t,500,300,90,{cols:ICE,dur:2})}
  else if(id==='A9'){intNight({ptCol:[1.6,1.0,.5]});camMove([IX+.3,2.2,4.6],[IX+.15,1.8,3.7],[IX,.95,0],[IX,1.0,0],U,48);
    spr('ol','oleg',{mood:'happy',pose:'hold',obj:'mug',t,look:[.5,0]},[IX-1.05,0,.25],1.8);spr('sa','samat',{mood:'smug',pose:'table',t,look:[-.5,.3]},[IX+1.05,0,.25],1.8);
    post.c=()=>callout('ШАХ!',w(49),t,520,320,80,{burst:'#fff',cols:['#fff','#ffe680','#ffb020'],dur:1.5})}
  else if(id==='A10'){mt('blizz',{sc:[MX,2,0],sr:16});camMove([MX+16,4,22],[MX+10,3.2,15],[MX,2.2,0],[MX,2.4,0],U,50,.25,t);post.snow={a:2.4,w:4,big:1.3};post.blizz=1;
    post.c=()=>callout('БУРАН',w(54),t,360,290,130,{cols:['#ffffff','#d0dae8','#7a8aa0'],dur:2})}
  else if(id==='A11'){intNight();drawRadio(t,1);updTex(TX.radio,RADIO);camMove([IX+.5,1.75,3.6],[IX+.9,1.6,3.3],[IX+2.95,1.2,.9],[IX+2.95,1.2,.9],U,48,.02,t);
    spr('ol','oleg',{mood:'worried',pose:'table',t,look:[.7,0]},[IX+2.75,0,.35],1.85);
    post.c=()=>callout('ТШШШ…',w(57),t,360,280,90,{cols:['#e0ffe8','#8affb0','#2a9a5a'],dur:2})}
  else if(id==='A12'){intNight();drawOuts(t);updTex(TX.outs,OUTS);W.outs.visible=true;const op=eo(clamp((t-w(61)+.4)/.6));W.idoor.M=M4.chain(M4.T(IX-3.86,0,1.7),M4.RY(op*1.25),M4.T(0,0,.5));
    ENV.pt=[IX-3.3,1.6,2.2];ENV.ptCol=[.5*op,.6*op,.8*op];ENV.ptR=4;
    camMove([IX+.6,1.7,2.0],[IX-.2,1.6,2.3],[IX-3.8,1.25,2.2],[IX-3.8,1.25,2.2],U,50);
    const sx=lerp(-3.6,-2.7,eo(clamp((t-w(62))/1.2)));if(op>.3)spr('sa','samat',{mood:t>w(65)?'scared':'sick',pose:'hold',obj:'lantern',t,sweat:1},[IX+sx,0,2.25],1.85);
    post.c=()=>{callout('5-я НОЧЬ',w(59),t,360,250,90,{cols:ICE,dur:1.6});if(op>.2)snowfall(t,.6*op,3)}}
  else if(id==='A13'){intNight({ptCol:[1.0,.6,.3]});ENV.pt=[IX-1.9,1.9,-1.6];ENV.ptR=4.5;rack(3);camMove([IX-2.25,1.5,.9],[IX-2.25,1.4,.2],[IX-2.25,1.3,-3.3],[IX-2.25,1.3,-3.3],U,50,0,t);
    post.c=()=>{tag('1',[IX-2.9,2.2,-3.2],w(66),t,60,{cols:ICE});tag('2',[IX-2.25,2.2,-3.2],w(67),t,60,{cols:ICE});tag('3',[IX-1.6,2.2,-3.2],w(69)-.05,t,90,{cols:RED})}}
  else if(id==='A14'){intNight({ptCol:[.9,.55,.3]});ENV.pt=[IX-1.9,1.9,-1.6];ENV.ptR=4.5;rack(3);camMove([IX-1.1,1.35,-1.0],[IX-1.3,1.3,-1.6],[IX-1.6,1.25,-3.3],[IX-1.6,1.15,-3.3],U,50);
    post.c=()=>{const q=toScr(LVP,[IX-1.6,.8,-3.12]);for(let i=0;i<7;i++){const ph=(t*1.4+i/7)%1;O.fillStyle=`rgba(170,210,255,${.9*(1-ph)})`;O.beginPath();O.ellipse(q[0]+(i-3)*22+rnd(i)*10,q[1]+ph*260,5,9,0,0,7);O.fill()}
      callout('МОКРАЯ',w(73),t,360,240,90,{cols:ICE,dur:1.8});callout('КТО ВОШЁЛ?',w(80)-.3,t,360,240,80,{cols:RED})}}
  else if(id==='A15'){intNight();rack(3);camMove([IX-1.9,1.55,-1.6],[IX-1.7,1.5,-1.9],[IX+.2,1.25,1.2],[IX+.2,1.25,1.2],U,50);
    spr('ol','oleg',{mood:'neutral',pose:'point',t,look:[-.8,0]},[IX-.2,0,1.0],1.85);post.c=()=>callout('ДВЕ',w(83),t,360,260,120,{cols:['#e0ffe0','#5ae07a','#1a8a3a']})}
  else if(id==='A16'){intNight();rack(3);camMove([IX-1.6,1.5,-1.9],[IX-1.75,1.45,-1.7],[IX+1.0,1.25,1.0],[IX+1.0,1.25,1.0],U,50,.03,t);
    spr('sa','samat',{mood:'scared',pose:'point',t,sweat:1,look:[-.8,0]},[IX+.9,0,.7],1.85,{flip:true});spr('ol','oleg',{mood:'worried',t,look:[.8,0]},[IX-.3,0,1.6],1.85);
    post.c=()=>callout('ТРИ!',w(86),t,360,260,130,{cols:RED})}
  else if(id==='A17'){mt('blizz',{sc:[MX-1.8,1,4],sr:8,fogD:.03});W.prints.visible=true;camMove([MX+4.5,1.9,12],[MX+1.4,1.7,8.4],[MX-1.8,1.4,2.6],[MX-1.8,1.4,2.6],U,50,.06,t);
    const kn=t>w(92)-.05&&t<w(92)+.6;spr('fk','fake',{t,pose:kn?'up':'down'},[MX-1.8,.35,3.15],1.85,{noShadow:true});post.snow={a:2,w:4,big:1.1};post.blizz=1;
    post.c=()=>callout('ТУК-ТУК',w(92)-.05,t,470,420,70,{burst:'#fff',cols:['#fff','#ffe0a0','#ff9a40'],dur:1.2})}
  else if(id==='A18'){mt('blizz',{sc:[MX-1.8,1,3],sr:5,fogD:.02});W.prints.visible=true;camMove([MX+.8,1.7,5.0],[MX+.2,1.6,4.3],[MX-1.8,1.45,3.0],[MX-1.8,1.5,3.0],U,48,.03,t);
    spr('fk','fake',{t,grin:t>w(99),pose:'up'},[MX-1.8,.35,3.15],1.85,{noShadow:true});post.snow={a:1.8,w:4};post.blizz=1;
    post.c=()=>{callout('«ОЛЕГ, ОТКРОЙ!»',w(97),t,360,260,72,{cols:['#eaf4ff','#9cc8ff','#4a86d8'],dur:1.5});callout('«Я ЗАМЁРЗ!»',w(99),t,360,260,80,{cols:['#eaf4ff','#9cc8ff','#4a86d8']})}}
  else if(id==='A19'){intNight({ptCol:[.9,.5,.3]});camMove([IX+.1,1.55,3.2],[IX+.55,1.5,2.0],[IX+.3,1.25,.2],[IX+.75,1.4,.2],U,46);
    spr('ol','oleg',{mood:'scared',pose:'table',t,sweat:1,look:[-.9,0]},[IX-.15,0,.45],1.8);spr('sa','samat',{mood:'neutral',t,blink:0,look:[0,.15],pose:'table'},[IX+.75,0,.3],1.8);
    post.c=()=>{tag('САМАТ',[IX+.75,2.15,.3],w(102),t,46,{dur:1.6,cols:RED});tag('…',[IX+.75,2.15,.3],w(106),t,60,{cols:RED})}}
  else if(id==='A20'){mt('dawn',{sc:[MX+4,2,8],sr:20});const hp=V3lerp([MX+45,16,70],[MX+9,4,13],eo(U*1.05));heliAt(hp,Math.PI*1.2,t,.12*(1-U));
    camMove([MX-6,1.8,22],[MX-4,2.2,20],add(hp,[0,1,0]),add(hp,[0,1,0]),0,48);CAM.at=add(hp,[0,1,0]);post.snow={a:.15,w:1};
    }
  else if(id==='A21'){intDay({sun:[1.4,1.3,1.25]});camMove([IX-1.2,1.8,3.6],[IX-.9,1.7,3.2],[IX+2.2,1.0,-.6],[IX+2.3,1.0,-.7],U,48);
    spr('r1','rescuer',{mood:'worried',t,look:[.6,0]},[IX+1.6,0,-1.6],1.85);spr('r2','rescuer2',{mood:'neutral',t,pose:'point',look:[.6,0]},[IX+2.1,0,.8],1.85,{flip:false});
    spr('fd','found',{mood:'tired',t,look:[-.4,.2]},[IX+3.1,.5,-1.4],1.5);
    post.c=()=>callout('ОДНОГО',w(114),t,360,250,100,{cols:RED})}
  else if(id==='A22'){intDay({sun:[1.1,1.05,1.05]});camMove([IX+1.6,1.25,.6],[IX+2.0,1.2,.1],[IX+3.1,1.25,-1.4],[IX+3.1,1.2,-1.4],U,46);
    spr('fd','found',{mood:'neutral',t,look:[-.9,0],blink:0},[IX+3.1,.5,-1.6],1.5);
    post.c=()=>{callout('???',w(118),t,360,240,110,{dur:1.1,cols:['#fff','#ddd','#999']});callout('ОЛЕГ? САМАТ?',w(119)+.1,t,360,240,76,{cols:RED})}}
  else if(id==='A23'){intDay({sun:[.9,.85,.85]});W.contract.visible=false;W.chess.visible=false;drawLog(clamp((t-w(128))/1.6));updTex(TX.log,LOG);W.log.visible=true;
    camMove([IX+.15,2.3,.8],[IX+.25,1.85,.15],[IX,.85,0],[IX+.29,.85,-.04],U,44)}
  else if(id==='A24'){mt('dawn',{sc:[MX+2,2,6],sr:24});heliAt([MX+9,.75+Y(MX+9,12),12],Math.PI*1.2,t*.3);camMove([MX+3,2.2,17],[MX+6,4.5,27],[MX-3,2,6],[MX-3,2.4,6],U,50);
    const fx=MX-5,fz=4.5;spr('fk','fake',{t,grin:t>w(136)},[fx,Y(fx,fz),fz],1.9);post.snow={a:.2,w:1}}
  else{mt('night',{sc:[MX,2,0],sr:16});W.prints.visible=true;camMove([MX+6,3,20],[MX+8,4,24],[MX-1,2,0],[MX-1,2,0],U,48);post.end=1;post.snow={a:.5,w:1.5}}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  if(groups[0]==='mt')sky(VP);else{O.fillStyle='#000';O.fillRect(0,0,720,1280)}
  O.drawImage(glc,0,0,720,1280);
  if(post.mt&&ENV.preset==='snow')birds(VP,t);
  if(post.mt)chimney(VP,t);
  if(post.int)dust(t);
  bloom(ENV.preset==='night'||ENV.preset==='blizz'?.5:.3);grade();
  if(u<.16&&t>.2)punch(u/.16);
  if(post.snow)snowfall(t,post.snow.a,post.snow.w,post.snow.big||1);
  if(post.blizz){O.fillStyle='rgba(200,210,225,.12)';O.fillRect(0,0,720,1280)}
  vignette(groups[0]==='int'&&ENV.preset==='night'?.7:.5);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){O.fillStyle='rgba(0,0,0,.6)';O.fillRect(0,0,GLW,GLH);const p=eo((t-VEND-.1)/.4);O.save();O.shadowColor='#ff1a1a';O.shadowBlur=30;O.fillStyle='#ff2a2a';for(const x of[310,410]){O.beginPath();O.ellipse(x,520,24,12*(Math.floor(t*3)%9===4?.1:1),0,0,7);O.fill()}O.restore();
    O.save();O.translate(360,690);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('КТО ОСТАЛСЯ',0,-40,66,'#fff',{stroke:12});T2('НА СТАНЦИИ?',0,40,78,'#ffd83a',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,820,32,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
function chimney(VP,t){const night=ENV.preset!=='snow';for(let k=0;k<12;k++){const ph=((t*.25+k/12)%1);const p=[MX+2+ph*1.5,ENV.preset==='blizz'?6:6+ph*4,-1+ph*.5];if(ENV.preset==='blizz'){p[0]+=ph*5}const q=toScr(VP,p);if(q[2]<1)continue;const r=focal()*(.2+ph*.9)/q[2];
  O.fillStyle=night?`rgba(90,94,110,${.4*(1-ph)})`:`rgba(240,240,245,${.55*(1-ph)})`;O.beginPath();O.arc(q[0],q[1],r,0,7);O.fill()}}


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
