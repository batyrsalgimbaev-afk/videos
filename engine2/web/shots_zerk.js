/* «Зеркало» — жуткая история с правилом: аул под Семипалатинском, 1979 */
const KEY=new Set(['1979','аул','семипалатинском','умерла','бабушка','зеркала','простынями','40','дней','снимать','останется','зеркале','ерик','смеялся','тридцать','девятую','три','постучало','изнутри','сорвал','комната','лампа','ковёр','кресле','бабушка…','прямо','ерика','не','было','палец','губам','утром','простыню','стене','повернул']);
function caption(t){if(t>w(99)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…:]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],GLD=['#fff6b0','#ffcf3a','#f29a14'],WHT=['#ffffff','#f0f0f0','#c8c8d0'],BLU=['#e0f0ff','#7ab8ff','#2a5ab0'],ICE=['#ffffff','#cfe4ff','#7aa0d8'];
let SHOTS=null,LVP=null;
const CUTS=[5,8,14,20,25,30,37,40,46,47,50,55,61,66,71,78,84,90,96];
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'P0');CUTS.forEach((i,k)=>add(w(i)-.1,'P'+(k+1)));add(w(99)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],170,550),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function stamp(txt,t0,t,x,y,cols,size=80){const u=t-t0;if(u<0)return;const p=eo(u/.15);O.save();O.translate(x,y);O.rotate(-.18);O.scale(lerp(2.2,1,p),lerp(2.2,1,p));O.globalAlpha=clamp(u/.05)*.92;
  O.strokeStyle=cols[2];O.lineWidth=10;O.font=`900 ${size}px M`;const wd=O.measureText(txt).width+60;O.strokeRect(-wd/2,-size*.78,wd,size*1.55);O.fillStyle=cols[1];O.textAlign='center';O.textBaseline='middle';O.fillText(txt,0,4);O.restore()}
function grain(t){O.save();O.globalAlpha=.07;for(let i=0;i<60;i++){O.fillStyle=rnd(i+Math.floor(t*24)*7)>.5?'#fff':'#000';O.fillRect(rnd(i*3+Math.floor(t*24))*720,rnd(i*5+Math.floor(t*24)*3)*1280,2,2+rnd(i)*30)}O.restore()}
function ruleCard(t,t0){const u=t-t0;if(u<0)return;const p=eo(u/.3);O.save();O.translate(360,1060);O.rotate(-.04);O.scale(lerp(.3,1,p),lerp(.3,1,p));O.globalAlpha=clamp(u/.12);
  O.fillStyle='#f2ead2';O.strokeStyle='#2a1a10';O.lineWidth=8;O.beginPath();O.roundRect(-300,-100,600,200,18);O.fill();O.stroke();O.fillStyle='#b81414';O.font='900 30px M';O.textAlign='center';O.textBaseline='middle';O.fillText('ПРАВИЛО',0,-62);
  O.fillStyle='#1a1410';O.font='900 46px M';O.fillText('40 ДНЕЙ',0,-8);O.font='900 38px M';O.fillStyle='#b81414';O.fillText('НЕ СНИМАЙ ПРОСТЫНЮ',0,50);O.restore()}
function glowAt(p,t,a=1,col='255,190,110',R=180){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;O.save();O.globalCompositeOperation='screen';const r=R+20*Math.sin(t*4);const g=O.createRadialGradient(q[0],q[1],4,q[0],q[1],r);
  g.addColorStop(0,`rgba(${col},${.6*a})`);g.addColorStop(.35,`rgba(${col},${.22*a})`);g.addColorStop(1,'rgba(0,0,0,0)');O.fillStyle=g;O.fillRect(q[0]-r,q[1]-r,r*2,r*2);O.restore()}
function knockAt(p,t,list,txt='ТУК',size=56,cols=WHT){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;const x=clamp(q[0],120,600),y=clamp(q[1],140,1100);
  for(const t0 of list){const u=t-t0;if(u<0||u>.9)continue;O.save();O.strokeStyle=`rgba(220,230,255,${.8*(1-u/.9)})`;O.lineWidth=6;for(let i=0;i<3;i++){const r=20+u*240-i*40;if(r>0){O.beginPath();O.ellipse(x,y,r,r*.8,0,0,7);O.stroke()}}O.restore();
    callout(txt,t0,t,x+(rnd(t0*9)-.5)*140,y-80-rnd(t0*7)*60,size,{cols,rot:(rnd(t0*3)-.5)*.4,dur:.8})}}
function moonBeam(a=1){O.save();O.globalCompositeOperation='screen';const g=O.createLinearGradient(720,200,200,1100);g.addColorStop(0,`rgba(140,170,255,${.22*a})`);g.addColorStop(1,'rgba(140,170,255,0)');O.fillStyle=g;
  O.beginPath();O.moveTo(720,150);O.lineTo(720,520);O.lineTo(120,1280);O.lineTo(-100,1280);O.closePath();O.fill();O.restore()}
function mirrorSheen(t,a=1){if(!LVP)return;const P=[[ZRX-.6,.5,-3],[ZRX+.6,.5,-3],[ZRX+.6,2.3,-3],[ZRX-.6,2.3,-3]].map(p=>toScr(LVP,p));if(P.some(q=>q[2]<.1))return;O.save();O.beginPath();P.forEach((q,i)=>i?O.lineTo(q[0],q[1]):O.moveTo(q[0],q[1]));O.closePath();O.clip();
  O.globalCompositeOperation='screen';const x=lerp(-300,1000,(t*.15)%1);const g=O.createLinearGradient(x-120,0,x+120,300);g.addColorStop(0,'rgba(200,220,255,0)');g.addColorStop(.5,`rgba(200,220,255,${.12*a})`);g.addColorStop(1,'rgba(200,220,255,0)');O.fillStyle=g;O.fillRect(0,0,720,1280);
  O.globalCompositeOperation='multiply';O.fillStyle=`rgba(190,215,205,${.5*a})`;O.fillRect(0,0,720,1280);O.restore()}
function setSheet(k,bulge=0){if(k<=0){W.sheet.M=M4.chain(W.SHEET0,M4.T(0,0,bulge*.12),M4.S(1,1,1+bulge*3));return}
  W.sheet.M=M4.chain(M4.T(ZRX+k*1.6,.42+k*.4-k*k*1.0,-2.88+k*1.2),M4.RY(k*1.2),M4.RZ(-k*.9),M4.S(1-k*.2,1-k*.3,1))}
const AC=[ZRX+.75,0,1.0],GMA=[ZRX+.75,.12,-6.95],ERK=[ZRX+.15,0,-1.5];
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;W.sheetF.visible=false;W.mback.visible=false;setSheet(0);
  let hr=2,mn=40+Math.floor(t*.3)%15;let cal=40;
  let groups=['zr'];let post={};
  const zr=(o={})=>{groups=['zr'];setEnv(o.p||'izba',Object.assign({emis:1.2,pt:[ZRX+1.6,1.55,1.9],ptCol:[1.9,1.3,.7],ptR:6},o));ENV.sc=o.sc||[ZRX,1,-1];ENV.sr=o.sr||6};
  const au=(o={})=>{groups=['au'];setEnv('night',Object.assign({emis:1.3},o));ENV.sc=o.sc||[AUX,1,-6];ENV.sr=o.sr||18;post.snow=1};
  const shk=(list,a=.018)=>{let s=0;for(const k of list){const q=t-k;if(q>=0&&q<.3)s=Math.max(s,a*(1-q/.3))}return s};
  const MC=[ZRX,1.4,-3];
  if(id==='P0'){au();camMove([AUX+14,8,22],[AUX+4,2.6,6],[AUX-4,3,-20],[AUX-1,1.4,-4.2],U,50);horse({t,tap:0,head:.2,look:[-.3,0]},[AUX-6,0,-2],2.0);
    post.c=()=>{callout('1979',w(0),t,360,250,170,{cols:ICE});callout('АУЛ',w(2),t,360,400,90,{cols:WHT,dur:w(4)-w(2)});if(t>w(4))callout('СЕМИПАЛАТИНСК',w(4),t,360,400,66,{cols:WHT})}}
  else if(id==='P1'){zr({sc:[ZRX-1.5,1.6,-2.9],sr:3,ptCol:[1.3,.9,.5]});camMove([ZRX-1.2,1.75,-1.2],[ZRX-1.45,1.7,-2.0],[ZRX-1.5,1.68,-2.93],[ZRX-1.5,1.68,-2.93],U,46);post.dark=.6;
    post.c=()=>{glowAt([ZRX-1.5,1.68,-2.9],t,.5,'255,200,140',160);tag('УМЕРЛА',[ZRX-1.5,2.25,-2.9],w(6),t,56,{cols:WHT})}}
  else if(id==='P2'){zr({sc:MC,sr:4});const k=1-eo(clamp((t-w(9))/.9));W.sheet.M=M4.chain(M4.T(ZRX,.42+k*1.6,-2.88+k*.4),M4.RX(-k*.4));camMove([ZRX+1.8,1.7,1.8],[ZRX+1.1,1.6,.8],[ZRX,1.3,-2.8],[ZRX-.1,1.3,-2.9],U,48);
    spr('an','ana',{mood:'worried',t,pose:t<w(11)?'up':'down',look:[-.4,-.2]},[ZRX+.95,0,-2.2],1.72);
    post.c=()=>{callout('ВСЕ ЗЕРКАЛА',w(9),t,360,250,80,{cols:WHT});callout('ПРОСТЫНЯМИ',w(13),t,360,350,74,{cols:ICE})}}
  else if(id==='P3'){zr({sc:MC,sr:4});cal=40;camMove([ZRX+1.0,1.6,.4],[ZRX+1.4,1.6,-1.4],[ZRX+1.0,1.5,-3],[ZRX+1.5,1.55,-3],U,46);
    post.c=()=>{ruleCard(t,w(14));callout('40',w(16),t,360,260,170,{cols:RED,burst:'#fff'})}}
  else if(id==='P4'){zr({sc:MC,sr:4,pt:[ZRX+.6,2.0,-1.0],ptCol:[.7,.8,1.2],ptR:4.5,emis:1});camMove([ZRX+.6,1.6,1.2],[ZRX+.3,1.5,-.4],MC,MC,U,44);post.dark=.3;
    post.c=()=>{glowAt([ZRX+.1,1.5,-2.85],t,.35,'170,200,255',260);callout('ИНАЧЕ ОНА',w(20),t,360,240,76,{cols:WHT,dur:w(22)-w(20)});callout('ОСТАНЕТСЯ',w(22),t,360,240,84,{cols:RED});callout('В ЗЕРКАЛЕ',w(24),t,360,345,80,{cols:ICE})}}
  else if(id==='P5'){zr({sc:[ZRX,1,-2],sr:5});camMove([ZRX-1.6,1.5,2.2],[ZRX-.9,1.5,1.2],[ZRX+.2,1.2,-2.2],[ZRX+.2,1.2,-2.2],U,48);
    spr('er','erik',{mood:'laugh',t,pose:'point',look:[.4,0]},[ZRX-.5,0,-1.3],1.55);spr('an','ana',{mood:'worried',t:t+1,pose:'face',look:[-.5,0]},[ZRX+1.2,0,-1.6],1.72);
    post.c=()=>{tag('ЕРИК',[ZRX-.5,1.95,-1.3],w(25),t,56,{cols:GLD});callout('ХА-ХА',w(27),t,520,330,60,{cols:WHT,rot:.2})}}
  else if(id==='P6'){zr({sc:[ZRX-2,1,1.4],sr:4,ptCol:[0,0,0],emis:.9});cal=39;camMove([ZRX+.4,1.6,2.6],[ZRX-.4,1.5,2.4],[ZRX-2.1,.9,1.2],[ZRX-2.2,.9,1.0],U,46);
    spr('er','erik',{mood:'worried',t,pose:'down',look:[.6,-.1],sweat:1},[ZRX-1.45,0,1.1],1.55);post.dark=.7;post.moon=1;
    post.c=()=>{callout('39-Я НОЧЬ',w(31),t,360,250,96,{cols:ICE});callout('НЕ СПАЛ',w(35),t,360,1070,70,{cols:WHT})}}
  else if(id==='P7'){zr({sc:[ZRX-2.9,1.7,-1.4],sr:3,ptCol:[0,0,0],emis:1.1});hr=3;mn=0;const hd=[ZRX-2.9,1.73,-1.4];camMove(add(hd,[1.4,-.1,.5]),add(hd,[.9,0,.2]),hd,hd,U,44,shk([w(38),w(38)+.55,w(38)+1.1],.02),t);post.dark=.6;
    post.c=()=>{for(let i=0;i<3;i++)callout('ДОН',w(38)+i*.55,t,[220,500,360][i],[300,380,250][i],80,{cols:GLD,dur:.5,rot:[-.2,.2,0][i]});callout('3:00',w(39),t,360,1080,100,{cols:RED})}}
  else if(id==='P8'){zr({sc:MC,sr:4,pt:[ZRX+.6,2.0,-1.0],ptCol:[.55,.65,1.0],ptR:4.5,emis:.9});const ks=[w(45)-.1,w(45)+.18,w(45)+.42];camMove([ZRX-.6,1.5,.8],[ZRX-.3,1.45,-.4],MC,MC,U,44,shk(ks,.01),t);post.dark=.4;post.moon=1;
    setSheet(0,shk(ks,1)*.5);post.c=()=>{knockAt([ZRX,1.45,-2.85],t,ks);callout('ТИХО…',w(44),t,360,250,70,{cols:WHT,dur:.8})}}
  else if(id==='P9'){zr({sc:MC,sr:4,pt:[ZRX+.3,1.9,-1.6],ptCol:[.7,.6,.9],ptR:4,emis:.9});const ks=[w(46)+.55];camMove([ZRX+.1,1.45,-.9],[ZRX,1.45,-1.5],MC,MC,U,42,shk(ks,.03),t);post.dark=.45;
    setSheet(0,clamp(1-Math.abs(t-w(46)-.6)/.4)*1.2);post.c=()=>{knockAt([ZRX,1.45,-2.85],t,ks,'ТУК',70,RED);callout('ИЗНУТРИ',w(46),t,360,260,110,{cols:RED,burst:'#fff'})}}
  else if(id==='P10'){zr({sc:MC,sr:5,ptCol:[1.4,1,.6]});const k=eo(clamp((t-w(48)+.05)/.5));setSheet(k);camMove([ZRX-1.4,1.6,1.4],[ZRX-1.0,1.5,.8],[ZRX,1.3,-2.6],[ZRX,1.35,-2.8],U,48,shk([w(48)],.03),t);
    spr('er','erik',{mood:'scared',t,pose:k>0?'up':'hold',look:[.2,0]},[ZRX-.35,0,-1.7],1.55);post.dark=.4;
    post.c=()=>{if(k>0)mirrorSheen(t);callout('СОРВАЛ!',w(48),t,360,260,100,{cols:WHT,burst:'#ff5a4a'})}}
  else if(id==='P11'){W.sheet.visible=false;zr({pt:[ZRX+1.2,1.9,-7.2],ptCol:[2.0,1.4,.8],ptR:6.5,sc:[ZRX,1,-4],sr:7});camMove([ZRX+.9,1.8,1.4],[ZRX+.6,1.7,.5],[ZRX,1.35,-3],[ZRX,1.35,-3.2],U,46);
    spr('er','erik',{mood:'neutral',t,noface:1,look:[0,0]},[ZRX-.45,0,-1.5],1.55);post.dark=.35;
    post.c=()=>{mirrorSheen(t);callout('ЕГО КОМНАТА',w(54),t,360,240,80,{cols:WHT})}}
  else if(id==='P12'){W.sheet.visible=false;zr({pt:[ZRX+1.2,1.9,-7.2],ptCol:[2.0,1.4,.8],ptR:6.5,sc:[ZRX,1,-6],sr:7});camMove([ZRX-.2,1.5,-1.9],[ZRX+.15,1.45,-2.4],[ZRX+.6,1.2,-6],[ZRX+.9,1.3,-7.4],U,48);post.dark=.35;
    post.c=()=>{mirrorSheen(t,.8);tag('ТА ЖЕ ЛАМПА',[ZRX+1.6,2.2,-7.9],w(55),t,50,{cols:GLD,dur:w(58)-w(55)});if(t>w(58))tag('ТОТ ЖЕ КОВЁР',[ZRX,.5,-6.2],w(58),t,50,{cols:GLD})}}
  else if(id==='P13'){W.sheet.visible=false;zr({pt:[ZRX+1.2,1.9,-7.2],ptCol:[2.0,1.4,.8],ptR:6.5,sc:[ZRX,1,-6],sr:7,emis:1.3});camMove([ZRX-.1,1.5,-1.4],[ZRX+.05,1.35,-2.2],[ZRX+.5,1.0,-6.5],GMA.map((v,i)=>i===1?.95:v),U,44,shk([w(61)],.012),t);
    spr('gm','apa',{mood:'neutral',t,look:[-.1,.2]},GMA,1.4);post.dark=.45;
    post.c=()=>{mirrorSheen(t,.8);if(t>w(65))tag('БАБУШКА',[GMA[0],1.8,GMA[2]],w(65),t,62,{cols:RED})}}
  else if(id==='P14'){W.sheet.visible=false;zr({pt:[ZRX+1.2,1.9,-7.2],ptCol:[2.0,1.4,.8],ptR:6.5,sc:[ZRX,1,-6],sr:7,emis:1.3});const g=[GMA[0],1.05,GMA[2]];camMove([ZRX+.3,1.25,-2.3],[ZRX+.45,1.15,-2.9],g,g,U,30);
    spr('gm','apa',{mood:'neutral',t,look:[-.05,.15],hollow:t>w(68)},GMA,1.4);post.dark=.55;
    post.c=()=>{mirrorSheen(t,.6);callout('СМОТРЕЛА',w(67),t,360,240,86,{cols:WHT,dur:w(68)-w(67)+.1});if(t>w(68))callout('ПРЯМО НА НЕГО',w(68),t,360,240,74,{cols:RED})}}
  else if(id==='P15'){W.sheet.visible=false;zr({pt:[ZRX+1.2,1.9,-7.2],ptCol:[2.0,1.4,.8],ptR:6.5,sc:[ZRX,1,-3],sr:8});camMove([ZRX+1.2,1.55,1.6],[ZRX+.9,1.5,1.0],[ZRX-.1,1.2,-3],[ZRX-.1,1.25,-3.1],U,46,shk([w(72)],.02),t);
    spr('er','erik',{mood:'scared',t,look:[-.3,0],sweat:1},[ZRX-.45,0,-1.9],1.55);spr('gm','apa',{mood:'neutral',t,look:[-.2,.1],hollow:1},GMA,1.4);post.dark=.5;
    post.c=()=>{mirrorSheen(t,.8);tag('ЕРИК',[ZRX-.45,1.95,-1.9],w(71),t,52,{cols:GLD,dur:w(74)-w(71)});if(t>w(73))tag('ЕГО НЕТ',[ZRX+.1,1.9,-4.6],w(73),t,60,{cols:RED});stamp('НЕ БЫЛО',w(76),t,360,1060,RED)}}
  else if(id==='P16'){W.sheet.visible=false;zr({pt:[ZRX+1.2,1.9,-7.2],ptCol:[2.0,1.4,.8],ptR:6.5,sc:[ZRX,1,-6],sr:7,emis:1.2,tint:[1,.85,.85]});const g=[GMA[0],1.05,GMA[2]];camMove([ZRX+.4,1.2,-2.6],[ZRX+.5,1.12,-3.1],g,g,U,26);
    spr('gm','apa',{mood:'neutral',t,look:[0,.15],hollow:1,shh:t>w(80)},GMA,1.4);post.dark=.7;
    post.c=()=>{mirrorSheen(t,.5);glowAt([GMA[0],1.1,GMA[2]],t,.4,'255,80,80',220);if(t>w(81))callout('ТССС…',w(81),t,360,240,96,{cols:RED})}}
  else if(id==='P17'){W.sheet.visible=false;W.sheetF.visible=true;zr({p:'morn',sc:[ZRX,1,-1],sr:6,pt:[ZRX+2.4,1.6,0],ptCol:[1.0,1.0,1.1],ptR:7,emis:.6});cal=40;camMove([ZRX-.6,1.8,2.5],[ZRX-.2,1.6,1.5],[ZRX,.6,-2],[ZRX+.2,.5,-2],U,48);W.mback.visible=t>w(90)-.2;
    spr('an','ana',{mood:'scared',t,pose:'face',look:[-.5,-.2]},[ZRX+1.4,0,.2],1.72);
    post.c=()=>{callout('УТРОМ',w(84),t,360,240,90,{cols:GLD});tag('ПРОСТЫНЯ',[ZRX+.4,.6,-1.9],w(87),t,52,{cols:WHT})}}
  else if(id==='P18'){W.sheet.visible=false;W.sheetF.visible=true;W.mback.visible=true;zr({p:'morn',sc:MC,sr:5,pt:[ZRX+.8,2.0,-.8],ptCol:[.9,.9,1.0],ptR:5,emis:.6});cal=40;camMove([ZRX-.8,1.6,1.4],[ZRX-.3,1.5,-.6],MC,MC,U,46,shk([w(95)],.015),t);
    post.c=()=>{callout('ЗЕРКАЛО',w(91),t,360,240,90,{cols:WHT,dur:w(93)-w(91)});if(t>w(93))callout('ПОВЁРНУТО',w(93),t,360,240,90,{cols:RED});stamp('К СТЕНЕ',w(95),t,360,1060,RED)}}
  else if(id==='P19'){W.sheet.visible=false;W.sheetF.visible=true;W.mback.visible=true;zr({p:'morn',sc:MC,sr:5,ptCol:[0,0,0],emis:.5,tint:[.75,.8,.9]});camMove([ZRX+1.2,1.4,-.4],[ZRX+.6,1.45,-1.6],MC,MC,U,44);post.dark=.5;
    post.c=()=>{callout('КТО ЕГО',w(96),t,360,240,96,{cols:WHT});callout('ПОВЕРНУЛ?',w(98),t,360,350,96,{cols:RED})}}
  else{W.sheet.visible=false;W.sheetF.visible=true;W.mback.visible=true;zr({p:'morn',sc:MC,sr:5,ptCol:[0,0,0],emis:.5,tint:[.7,.75,.85]});const a=lerp(.35,-.25,U);camMove([ZRX+Math.sin(a)*2.4,1.5,-3+Math.cos(a)*2.4],[ZRX+Math.sin(a)*2.0,1.45,-3+Math.cos(a)*2.0],MC,MC,U,46);post.end=1;post.dark=.6}
  drawHod(t,hr,mn);updTex(TX.hod,HOD);drawCal(cal,cal===39);updTex(TX.cal,CAL);
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  sky(VP);O.drawImage(glc,0,0,720,1280);
  if(post.moon)moonBeam(1);
  bloom(groups[0]==='au'?.45:.34);grade();
  if(post.dark){O.save();O.globalCompositeOperation='multiply';O.fillStyle=`rgba(140,150,175,${.55*post.dark})`;O.fillRect(0,0,720,1280);O.restore()}
  if(post.snow)snowfall(t,1,.4);
  grain(t);
  if(u<.16&&t>.2)punch(u/.16);
  vignette(post.dark?.75:.5);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){const p=eo((t-w(99)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.6*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,600);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('КТО ПОВЕРНУЛ',0,-110,78,'#fff',{stroke:12});T2('ЗЕРКАЛО',0,-15,104,'#ff5a4a',{stroke:14});T2('К СТЕНЕ?',0,85,74,'#cfe4ff',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
