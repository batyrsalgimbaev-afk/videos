/* «Сёстры Фокс» — реальная тайна, Хайдсвилл 1848 / Нью-Йорк 1888 / 1904 */
const KEY=new Set(['1848','нью-йорк','стучит','стены','кэти','мэгги','фокс','щёлкает','ответ','возраст','дух','убили','подвале','знаменитыми','тысячи','спиритизм','40','сцену','обман','суставы','пальцев','ногах','туфлю','стук','раскрыта','1904','скелет','человеческий','стучал','деле']);
function caption(t){if(t>w(114)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…:]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],GRN=['#e8ffd0','#8ad84a','#3a8a1a'],GLD=['#fff6b0','#ffcf3a','#f29a14'],WHT=['#ffffff','#f0f0f0','#c8c8d0'],BLU=['#e0f0ff','#7ab8ff','#2a5ab0'],PUR=['#f4e0ff','#c08aff','#6a2ab0'];
let SHOTS=null,LVP=null;
const CUTS=[4,13,18,25,31,36,41,49,53,56,62,65,74,78,84,94,96,100,107];
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'P0');CUTS.forEach((i,k)=>add(w(i)-.1,'P'+(k+1)));add(w(114)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],160,560),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function stamp(txt,t0,t,x,y,cols){const u=t-t0;if(u<0)return;const p=eo(u/.15);O.save();O.translate(x,y);O.rotate(-.18);O.scale(lerp(2.2,1,p),lerp(2.2,1,p));O.globalAlpha=clamp(u/.05)*.92;
  O.strokeStyle=cols[2];O.lineWidth=10;O.font='900 80px M';const wd=O.measureText(txt).width+60;O.strokeRect(-wd/2,-62,wd,124);O.fillStyle=cols[1];O.textAlign='center';O.textBaseline='middle';O.fillText(txt,0,4);O.restore()}
/* ripples + ТУК at a 3D point */
function knockAt(p,t,list,txt='ТУК',size=56,cols=GLD){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;const x=clamp(q[0],120,600),y=clamp(q[1],140,1100);
  for(const t0 of list){const u=t-t0;if(u<0||u>.9)continue;O.save();O.strokeStyle=`rgba(255,220,140,${.8*(1-u/.9)})`;O.lineWidth=6;for(let i=0;i<3;i++){const r=20+u*260-i*40;if(r>0){O.beginPath();O.ellipse(x,y,r,r*.8,0,0,7);O.stroke()}}O.restore();
    callout(txt,t0,t,x+(rnd(t0*9)-.5)*120,y-60-rnd(t0*7)*60,size,{cols,rot:(rnd(t0*3)-.5)*.4,dur:.8})}}
function years(t,t0,a,b,y=300,dur=1.8){const u=t-t0;if(u<0)return;const v=Math.round(a+clamp(u/dur)*(b-a));O.save();O.translate(360,y);const p=eo(u/.3);O.scale(lerp(1.6,1,p),lerp(1.6,1,p));
  T2(String(v),0,0,150,'#ffe8b0',{stroke:16,sc:'#1a1208',glow:'#ffb040',gb:30});O.restore()}
function counter(t,t0,n,dur,x,y,cols){const u=t-t0;if(u<0)return;const v=Math.min(n,1+Math.floor(u/dur*n));callout(String(v),t0+Math.floor(u/dur*n)*dur/n,t,x,y,110,{cols,rot:0})}
function ghostGlow(p,t,a=1){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;O.save();O.globalCompositeOperation='screen';const r=260+40*Math.sin(t*3);const g=O.createRadialGradient(q[0],q[1],10,q[0],q[1],r);
  g.addColorStop(0,`rgba(170,200,255,${.55*a})`);g.addColorStop(.4,`rgba(110,140,230,${.25*a})`);g.addColorStop(1,'rgba(0,0,0,0)');O.fillStyle=g;O.fillRect(q[0]-r,q[1]-r,r*2,r*2);O.restore()}
function footXray(t,t0){const u=t-t0;if(u<0)return;const p=eo(u/.35);O.save();O.translate(360,560);O.scale(lerp(.3,1,p),lerp(.3,1,p));O.globalAlpha=clamp(u/.15);
  O.fillStyle='rgba(10,20,40,.88)';O.strokeStyle='#7ab8ff';O.lineWidth=6;O.beginPath();O.roundRect(-300,-220,600,420,30);O.fill();O.stroke();
  O.strokeStyle='rgba(122,184,255,.15)';O.lineWidth=2;for(let i=-280;i<300;i+=40){O.beginPath();O.moveTo(i,-210);O.lineTo(i,190);O.stroke()}
  O.strokeStyle='rgba(200,230,255,.5)';O.lineWidth=8;O.lineJoin='round';O.beginPath();O.moveTo(-220,-170);O.lineTo(-200,40);O.quadraticCurveTo(-210,120,-140,130);O.lineTo(170,130);O.quadraticCurveTo(250,130,250,80);O.quadraticCurveTo(240,30,150,20);O.quadraticCurveTo(-60,0,-90,-170);O.stroke();
  O.lineCap='round';const bone=(a,b,w)=>{O.strokeStyle='#e8f4ff';O.lineWidth=w;O.beginPath();O.moveTo(...a);O.lineTo(...b);O.stroke()};
  bone([-170,-170],[-160,10],26);bone([-150,40],[-60,60],30);for(let i=0;i<5;i++){const y=48+i*14;bone([-40,y-6],[90,y],12);bone([110,y+2],[160,y+8],10);bone([178,y+10],[210,y+16],8)}
  const k=Math.floor(u*5)%5;for(let i=0;i<5;i++){const y=48+i*14,on=(i===k)&&u>.4;O.fillStyle=on?'#ffd83a':'#7ab8ff';O.shadowColor='#ffd83a';O.shadowBlur=on?30:0;O.beginPath();O.arc(100,y+1,on?11:7,0,7);O.arc(169,y+9,on?9:6,0,7);O.fill()}
  O.shadowBlur=0;O.restore();if(u>.4){const kk=Math.floor((u-.4)*5);callout('ЩЁЛК',t0+.4+kk*.2,t,480+(kk%2)*60,420+(kk%3)*30,54,{cols:GLD,dur:.2,rot:.15})}}
function grain(t){O.save();O.globalAlpha=.06;for(let i=0;i<60;i++){O.fillStyle=rnd(i+Math.floor(t*24)*7)>.5?'#fff':'#000';O.fillRect(rnd(i*3+Math.floor(t*24))*720,rnd(i*5+Math.floor(t*24)*3)*1280,2,2+rnd(i)*30)}O.restore()}
function sepia(a=.35){O.save();O.globalCompositeOperation='color';O.fillStyle=`rgba(160,120,70,${a})`;O.fillRect(0,0,720,1280);O.restore()}
const BED=[FIX-2.4,0,-2.4],WALLK=[FIX-.6,1.7,-3.45],TABLE=[FIX+1.6,0,.9];
function girls(t,o={},k={}){spr('kt','kate',Object.assign({mood:'neutral',t,look:[.3,0]},o,k.k||{}),k.kp||[FIX-2.95,0,-.9],1.3);spr('mg','maggie',Object.assign({mood:'neutral',t:t+1,look:[.3,0]},o,k.m||{}),k.mp||[FIX-1.95,0,-1.0],1.45)}
function seance(t,o={}){const L=[['s1','nb1',0],['s2','nb2',1],['s3','b1',2],['s4','b3',3],['s5','dad',4]];const ang=[1.2,.35,-.5,2.05,2.85];
  L.forEach(([id,ch,i])=>{const a=ang[i];spr(id,ch,Object.assign({mood:'worried',t:t+i,pose:'table',look:[-Math.cos(a)*.6,-.2]},o),[TABLE[0]+Math.cos(a)*1.55,0,TABLE[2]+Math.sin(a)*1.55],1.6)});
  spr('kt','kate',{mood:'smug',t,pose:'table',look:[.2,0]},[TABLE[0]-.5,0,TABLE[2]-1.45],1.3);spr('mg','maggie',{mood:'smug',t:t+1,pose:'table',look:[-.2,0]},[TABLE[0]+.45,0,TABLE[2]-1.5],1.45)}
function queue(t){const L=['nb1','nb2','b1','b2','b3','b4','b5','b6','off','circ','vonosten','pfungst','nb1','b3'];L.forEach((ch,i)=>{const x=FXX+.6+(i%2)*.5-(i%3)*.2,z=3.2+i*1.05;
  spr('q'+i,ch,{mood:i%3?'neutral':'happy',t:t+i*.7,look:[-.2,0],bob:Math.sin(t*2+i)*2},[x,0,z],1.75)})}
function hallCrowd(t,o={}){const L=[['h1','b1',[-2.6,-3.6]],['h2','b3',[-1.4,-3.3]],['h3','nb2',[-.2,-3.7]],['h4','b5',[1.1,-3.4]],['h5','b4',[2.4,-3.6]],['h6','b6',[-3.4,-2.5]],['h7','nb1',[3.4,-2.6]],['h8','b2',[-1.9,-2.2]],['h9','vonosten',[.9,-2.1]],['h10','off',[2.2,-1.6]]];
  for(const [id,ch,p] of L){const ph=rnd(id.charCodeAt(1)+id.length);const st=Object.assign({mood:'neutral',t:t+ph*3,look:[(-p[0])*.12,-.3]},typeof o==='function'?o(id,ph):o);spr(id,ch,st,[HAX+p[0],.03,p[1]],1.78)}}
const MG=[HAX+2.4,.5,-7.3];
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;W.ped.visible=false;let groups=['fi'];let post={};
  const fx=(o={})=>{groups=['fx'];setEnv(o.p||'night',Object.assign({emis:1.3,pt:[FXX,1.6,.6],ptCol:[1.4,.95,.5],ptR:7},o));ENV.sc=o.sc||[FXX,1,-3];ENV.sr=o.sr||16};
  const fi=(o={})=>{groups=['fi'];setEnv('room',Object.assign({emis:1.2,pt:[FIX-.8,1.3,-2.7],ptCol:[2.3,1.5,.75],ptR:7.5},o));ENV.sc=o.sc||[FIX-1,1,-1];ENV.sr=o.sr||6};
  const cl=(o={})=>{groups=['cl'];setEnv('cellar',Object.assign({emis:1,pt:[CLX+.6,1.6,-1.2],ptCol:[2.0,1.3,.6],ptR:5.5},o));ENV.sc=o.sc||[CLX,1,-2];ENV.sr=o.sr||5};
  const ha=(o={})=>{groups=['ha'];setEnv('hall',Object.assign({emis:1.2,pt:[HAX-1.5,3.4,-6.5],ptCol:[2.0,1.45,.8],ptR:9},o));ENV.sc=o.sc||[HAX,1,-6];ENV.sr=o.sr||10};
  const shk=(list,a=.018)=>{let s=0;for(const k of list){const q=t-k;if(q>=0&&q<.25)s=Math.max(s,a*(1-q/.25))}return s};
  const wallShake=(list,a=.03)=>{const s=shk(list,a);W.fiBack.M=M4.T(Math.sin(t*90)*s,0,Math.cos(t*70)*s)};W.fiBack.M=M4.I();
  if(id==='P0'){fx({sr:26});camMove([FXX+14,12,22],[FXX+5,3.2,9],[FXX,4,-6],[FXX,2.2,-2],U,50);post.c=()=>{callout('1848',w(0),t,360,250,160,{cols:GLD});callout('НЬЮ-ЙОРК',w(2),t,360,400,90,{cols:WHT})}}
  else if(id==='P1'){fx({sc:[FXX,1.5,-2],sr:10});const ks=[w(10),w(10)+.28,w(10)+.5,w(13)-.28,w(13)-.12];camMove([FXX-3.6,1.8,5.2],[FXX-1.8,1.7,3.6],[FXX-2.1,1.5,-1.5],[FXX-1.6,1.6,-1.5],U,48,shk(ks,.03),t);
    post.c=()=>{callout('КАЖДУЮ НОЧЬ',w(5),t,360,240,72,{cols:WHT,dur:w(9)-w(5)});knockAt([FXX-2.3,1.6,-1.4],t,ks)}}
  else if(id==='P2'){fi();camMove([FIX-1.2,1.6,3.2],[FIX-1.9,1.45,2.4],[FIX-2.3,1.0,-1.6],[FIX-2.45,.95,-1.6],U,50);girls(t,{mood:'smug'});spr('mm0','mom',{mood:'sleep',t,pose:'down'},[FIX-3.9,0,1.6],1.75);
    post.c=()=>{tag('КЭТИ',[FIX-2.95,1.6,-.9],w(14),t,54,{cols:GLD});tag('МЭГГИ',[FIX-1.95,1.75,-1.0],w(16),t,54,{cols:BLU})}}
  else if(id==='P3'){fi({sc:WALLK,sr:5});const sn=[w(18)+.1,w(19)+.1],ks=[w(22),w(22)+.25];wallShake(ks);const fz=t>w(20);camMove(fz?[FIX-1.1,1.4,.6]:[FIX-2.2,1.35,2.1],fz?[FIX-1.0,1.45,.2]:[FIX-2.5,1.3,1.6],fz?[FIX-.6,1.6,-3.4]:[FIX-2.4,1.0,-1],fz?[FIX-.6,1.65,-3.4]:[FIX-2.45,1.0,-1],fz?(t-w(20))/(Dd-(w(20)-t0)):U,44,shk(ks,.02),t);
    girls(t,{mood:'happy',pose:t<w(20)?'up':'down'},{k:{look:[.6,-.2]},m:{look:[.4,-.2]}});
    post.c=()=>{if(!fz)for(const s of sn)callout('ЩЁЛК',s,t,s===sn[0]?240:470,300,70,{cols:WHT,dur:.6,rot:s===sn[0]?-.15:.15});knockAt(WALLK,t,ks,'ЩЁЛК',64)}}
  else if(id==='P4'){fi({pt:[FIX-.4,1.4,-.3],sc:[FIX-1,1,-.6],sr:5});camMove([FIX+1.4,1.7,1.8],[FIX+.8,1.6,1.3],[FIX-.6,1.4,-.8],[FIX-.8,1.4,-.8],U,46);
    spr('mm','mom',{mood:'worried',t,pose:'hold',obj:'lantern',look:[-.6,0]},[FIX-.4,0,-.5],1.78);girls(t,{mood:'neutral'},{k:{look:[.6,0]},m:{look:[.6,0]}});
    post.c=()=>{tag('МАТЬ',[FIX-.4,2.0,-.5],w(25),t,50,{cols:WHT,dur:w(27)-w(25)});callout('СКОЛЬКО ЛЕТ',w(27),t,360,240,72,{cols:GLD});callout('МОИМ ДЕТЯМ?',w(29),t,360,330,72,{cols:GLD})}}
  else if(id==='P5'){fi({sc:WALLK,sr:5,ptCol:[1.5,.95,.5]});const ks=[];for(let i=0;i<14;i++)ks.push(w(32)+i*.075);for(let i=0;i<11;i++)ks.push(w(34)+.05+i*.075);wallShake(ks,.02);
    camMove([FIX-.9,1.6,.4],[FIX-.7,1.65,-.6],[FIX-.6,1.7,-3.4],[FIX-.6,1.7,-3.4],U,48,shk(ks,.008),t);
    post.c=()=>{knockAt(WALLK,t,ks.filter((_,i)=>i%3===0),'ТУК',48);if(t<w(34))counter(t,w(32),14,1.0,360,380,BLU);else counter(t,w(34)+.05,11,.8,360,380,GLD);
      callout(t<w(34)?'МЭГГИ':'КЭТИ',t<w(34)?w(32):w(34),t,360,250,70,{cols:WHT})}}
  else if(id==='P6'){fi({emis:.8,sc:WALLK,sr:5,ptCol:[1.3,.9,.5]});const ks=[w(37)];wallShake(ks);camMove([FIX+.8,1.3,2.4],[FIX+.2,1.5,1.6],[FIX-.8,1.6,-3],[FIX-.7,1.7,-3],U,50);
    girls(t,{mood:'smug'},{k:{look:[.3,-.1]},m:{look:[.3,-.1]}});spr('mm','mom',{mood:'scared',t,pose:'face',sweat:1},[FIX+.3,0,-.4],1.78);
    post.c=()=>{ghostGlow(WALLK,t,.8);knockAt(WALLK,t,ks);callout('ДУХ',w(36),t,360,240,120,{cols:PUR,burst:'#fff'});callout('1 СТУК = ДА',w(38),t,360,1080,56,{cols:WHT})}}
  else if(id==='P7'){fi({emis:.6,sc:[FIX,1,-2],sr:5,ptCol:[1.2,.6,.4],ptR:6});camMove([FIX+.4,2.8,.8],[FIX-.2,1.4,-.6],[FIX-.6,1.4,-3.4],[FIX-.4,.2,-2],U,48);
    post.dark=1;post.c=()=>{ghostGlow(WALLK,t,.5);callout('МЕНЯ',w(42),t,360,240,80,{cols:WHT,dur:w(45)-w(42)});callout('УБИЛИ',w(45),t,360,250,96,{cols:RED,burst:'#fff'});callout('В ЭТОМ ДОМЕ',w(47),t,360,1080,64,{cols:WHT})}}
  else if(id==='P8'){cl({pt:[CLX+1.4,1.8,-.6],ptCol:[2.8,1.8,.9],ptR:8});camMove([CLX+2.8,2.4,1.6],[CLX+1.0,1.5,.2],[CLX+1.4,.6,-2.5],[CLX,.8,-3.2],U,50);
    post.c=()=>{callout('В ПОДВАЛЕ',w(51),t,360,250,96,{cols:RED})}}
  else if(id==='P9'){fx({p:'dusk',emis:.8,sc:[FXX,1,2],sr:18,ptCol:[0,0,0]});camMove([FXX+7,3.4,14],[FXX+4.8,2.6,11],[FXX,1.5,2],[FXX-.2,1.6,0],U,50);queue(t);
    post.c=()=>{newsFly(t,w(53)+.2);callout('ЗНАМЕНИТЫ',w(55),t,360,240,74,{cols:GLD})}}
  else if(id==='P10'){fi({pt:[TABLE[0],1.4,TABLE[2]],ptCol:[2.4,1.5,.7],sc:TABLE,sr:5});const a=lerp(.4,-.3,U);camMove([TABLE[0]+Math.sin(a)*2.5,2.95,TABLE[2]+Math.cos(a)*2.5],[TABLE[0]+Math.sin(a)*2.3,2.85,TABLE[2]+Math.cos(a)*2.3],[TABLE[0],.7,TABLE[2]-.6],[TABLE[0],.7,TABLE[2]-.6],U,50);seance(t);
    post.c=()=>{callout('СЕАНСЫ',w(58),t,360,240,70,{cols:PUR});callout('ТЫСЯЧИ ЛЮДЕЙ',w(60),t,360,1080,70,{cols:GLD})}}
  else if(id==='P11'){fi({pt:[TABLE[0],1.4,TABLE[2]],ptCol:[2.6,1.6,.8],sc:TABLE,sr:5,emis:1.6});camMove([TABLE[0]-2.2,2.9,TABLE[2]+1.9],[TABLE[0]-1.6,2.6,TABLE[2]+1.4],[TABLE[0],.6,TABLE[2]-.3],[TABLE[0],.7,TABLE[2]-.3],U,52);seance(t,{mood:'happy'});
    post.c=()=>{ghostGlow(add(TABLE,[0,.9,0]),t,.7);callout('СПИРИТИЗМ',w(64),t,360,250,76,{cols:PUR,burst:'#fff'})}}
  else if(id==='P12'){ha({sr:12});camMove([HAX-2,3.4,2],[HAX+.2,2.4,-2.2],[HAX+1,2.2,-8],[HAX+2.2,1.6,-7.3],U,46);hallCrowd(t);spr('mo','mold',{mood:'tired',t,look:[.6,0]},MG,1.75);
    post.c=()=>{years(t,w(65),1848,1888,280,1.4);tag('МЭГГИ',[MG[0],MG[1]+2.1,MG[2]],w(69),t,54,{cols:BLU})}}
  else if(id==='P13'){ha({sc:MG,sr:5});camMove([HAX+1.9,1.9,-4.4],[HAX+2.1,1.95,-5.2],[MG[0],1.6,MG[2]],[MG[0],1.65,MG[2]],U,44);spr('mo','mold',{mood:t>w(75)?'smug':'worried',t,pose:t>w(75)?'shrug':'down',look:[.5,.2]},MG,1.75);
    post.c=()=>{callout('ПРИЗНАЁТСЯ',w(74),t,360,240,80,{cols:WHT,dur:w(77)-w(74)});stamp('ОБМАН',w(77),t,360,1080,RED)}}
  else if(id==='P14'){ha({sc:MG,sr:5,emis:.7});camMove([HAX+2.0,1.1,-5.4],[HAX+2.2,1.0,-6.0],[MG[0],.8,MG[2]],[MG[0],.7,MG[2]],U,44);spr('mo','mold',{mood:'smug',t,look:[.4,.4]},MG,1.75);post.dark=1;
    post.c=()=>{footXray(t,w(78)+.1);callout('СУСТАВЫ',w(79),t,360,220,80,{cols:GLD,dur:w(81)-w(79)});callout('ПАЛЬЦЕВ НОГ',w(81),t,360,220,72,{cols:GLD})}}
  else if(id==='P15'){ha({sr:10});const ks=[w(86),w(93),w(93)+.2,w(93)+.4];const late=t>w(88)-.05;
    camMove(late?[HAX-1.0,2.4,-1.6]:[HAX+2.1,1.2,-5.0],late?[HAX-.4,2.1,-2.6]:[HAX+2.3,1.1,-5.6],late?[HAX+2.0,1.4,-7.2]:[MG[0]-.3,.6,MG[2]],late?[HAX+2.2,1.3,-7.3]:[MG[0],.6,MG[2]],late?(t-w(88))/(Dd-(w(88)-t0)):U,46,shk(ks,.02),t);
    spr('mo','mold',{mood:'smug',t,pose:'point',look:[.6,.3]},MG,1.75);sprX('shoe',128,96,g=>{g.fillStyle='#1a1a1a';g.strokeStyle='#000';g.lineWidth=4;g.beginPath();g.moveTo(10,70);g.quadraticCurveTo(20,30,60,40);g.lineTo(110,60);g.quadraticCurveTo(122,80,100,86);g.lineTo(14,86);g.closePath();g.fill();g.stroke();g.fillRect(14,82,20,10)},[MG[0]-.35,.5,MG[2]+.4],.3);
    hallCrowd(t,(i,ph)=>({mood:t>w(93)?(ph>.5?'scared':'worried'):'neutral',pose:t>w(93)&&ph>.6?'face':'down',look:[0,-.3]}));
    post.c=()=>{callout('ТУФЛЮ',w(86),t,360,240,90,{cols:WHT,dur:w(88)-w(86)});knockAt([MG[0]+.3,.7,MG[2]],t,ks.slice(1),'ТУК',70);if(t>w(91))callout('ТОТ САМЫЙ СТУК',w(91),t,360,250,66,{cols:GLD})}}
  else if(id==='P16'){fx({p:'dawn',emis:.3,sr:20,ptCol:[0,0,0]});camMove([FXX+6,3.0,10],[FXX+5,3.6,12],[FXX,2.2,-3],[FXX,2.6,-3],U,48);
    post.c=()=>{callout('ТАЙНА',w(94),t,360,240,96,{cols:WHT});callout('РАСКРЫТА?',w(95),t,360,350,96,{cols:GLD})}}
  else if(id==='P17'){fx({p:'dusk',emis:.2,sr:18,ptCol:[0,0,0],tint:[.85,.8,.85]});camMove([FXX-6,2.2,8],[FXX-4,1.7,5.6],[FXX,1.4,-1.5],[FXX+.3,1.2,-1.5],U,46);
    ['kd1','kd2','kd3'].forEach((c,i)=>spr('k'+i,c,{mood:i===1?'worried':'neutral',t:t+i,walk:t*1.6+i*.3,look:[-.4,0]},[FXX-1.6+i*.9-U*.8,0,1.6+i*.4],1.25));post.dark=1;post.grain=1;post.sepia=1;
    post.c=()=>{years(t,w(96),1888,1904,280,1.2);tag('ДЕТИ ИГРАЮТ В ДОМЕ',[FXX,3.2,-1.5],w(99),t,40,{cols:WHT})}}
  else if(id==='P18'){W.clPatch.visible=false;cl({pt:[CLX+.4,1.4,-1.6],ptCol:[2.4,1.5,.7],ptR:4.5});const hit=t>w(105);camMove([CLX+.9,1.3,-.2],[CLX+.4,1.2,-1.4],[CLX,1.0,-3.4],[CLX,1.0,-3.5],U,46,shk([w(106)],.03),t);
    skeleton([CLX,.02,-3.55],1.75,{tilt:.05,glow:hit?.6+.4*Math.sin(t*8):0});post.dark=1;post.grain=1;
    post.c=()=>{callout('В ПОДВАЛЕ',w(101),t,360,240,80,{cols:WHT,dur:w(105)-w(101)});callout('СКЕЛЕТ',w(106),t,360,250,130,{cols:RED,burst:'#fff'})}}
  else if(id==='P19'){fi({emis:.5,sc:WALLK,sr:5,ptCol:[.8,.6,.45],ptR:5,tint:[.8,.85,1]});const ks=[w(110),w(110)+.25,w(110)+.5];wallShake(ks);camMove([FIX-.2,1.6,2.8],[FIX-.5,1.65,.4],[FIX-.6,1.6,-3.4],[FIX-.6,1.7,-3.4],U,44);post.dark=1;
    post.c=()=>{ghostGlow(WALLK,t,.6);knockAt(WALLK,t,ks,'ТУК',50,WHT);callout('КТО ЖЕ',w(108),t,360,240,100,{cols:WHT});callout('СТУЧАЛ?',w(110),t,360,350,110,{cols:RED})}}
  else{W.clPatch.visible=false;cl({pt:[CLX+.4,1.4,-1.6],ptCol:[1.6,1.0,.5],ptR:4.5});const a=lerp(.35,-.1,U);camMove([CLX+Math.sin(a)*2.6,1.2,-3.4+Math.cos(a)*2.6],[CLX+Math.sin(a)*2.0,1.15,-3.4+Math.cos(a)*2.0],[CLX,1.0,-3.5],[CLX,1.0,-3.5],U,48);
    skeleton([CLX,.02,-3.55],1.75,{tilt:.05,glow:.5+.4*Math.sin(t*6)});post.end=1;post.dark=1}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  sky(VP);O.drawImage(glc,0,0,720,1280);
  if(groups[0]==='fi'||groups[0]==='ha')dust(t);
  bloom(groups[0]==='fx'?.4:.32);grade();
  if(post.sepia)sepia(.4);
  if(post.dark){O.save();O.globalCompositeOperation='multiply';O.fillStyle='rgba(150,140,160,.5)';O.fillRect(0,0,720,1280);O.restore()}
  if(post.grain)grain(t);
  if(u<.16&&t>.2)punch(u/.16);
  vignette(post.dark?.75:.5);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){const p=eo((t-w(114)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.55*p})`;O.fillRect(0,0,GLW,GLH);knockAt([CLX,1.5,-3.5],t,[w(114)+.6,w(114)+.9,w(114)+1.2],'ТУК',50,WHT);
    O.save();O.translate(360,600);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('ТАК КТО ЖЕ',0,-110,78,'#fff',{stroke:12});T2('СТУЧАЛ',0,-20,96,'#ff5a4a',{stroke:14});T2('НА САМОМ ДЕЛЕ?',0,80,68,'#ffd83a',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
