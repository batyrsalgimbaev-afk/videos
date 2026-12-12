/* «Антикитерский механизм» — реальная тайна: Антикитера 1901 / Афины 1902 / 2005 / Греция ~100 до н.э. */
const KEY=new Set(['1901','греция','губками','древний','корабль','статуй','зелёный','бронзы','книгу','забывают','трескается','шестерёнка','ровными','зубцами','2000','механизмов','не','верят','2005','рентгеном','30','шестерёнок','тысячи','букв','компьютер','затмения','луну','планеты','олимпийских','греки','исчезли','1500','построил','дне']);
function caption(t){if(t>w(99)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…:]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],GRN=['#e8ffd0','#8ad84a','#3a8a1a'],GLD=['#fff6b0','#ffcf3a','#f29a14'],WHT=['#ffffff','#f0f0f0','#c8c8d0'],BLU=['#e0f0ff','#7ab8ff','#2a5ab0'],TEA=['#e0fff8','#6ae0d0','#1a8a8a'];
let SHOTS=null,LVP=null;
const CUTS=[3,11,20,27,31,33,37,41,50,58,64,66,71,77,81,89,92];
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'P0');CUTS.forEach((i,k)=>add(w(i)-.1,'P'+(k+1)));add(w(99)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],170,550),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function stamp(txt,t0,t,x,y,cols,size=80){const u=t-t0;if(u<0)return;const p=eo(u/.15);O.save();O.translate(x,y);O.rotate(-.18);O.scale(lerp(2.2,1,p),lerp(2.2,1,p));O.globalAlpha=clamp(u/.05)*.92;
  O.strokeStyle=cols[2];O.lineWidth=10;O.font=`900 ${size}px M`;const wd=O.measureText(txt).width+60;O.strokeRect(-wd/2,-size*.78,wd,size*1.55);O.fillStyle=cols[1];O.textAlign='center';O.textBaseline='middle';O.fillText(txt,0,4);O.restore()}
function years(t,t0,a,b,y=300,dur=1.8,suf=''){const u=t-t0;if(u<0)return;const v=Math.round(a+clamp(u/dur)*(b-a));O.save();O.translate(360,y);const p=eo(u/.3);O.scale(lerp(1.6,1,p),lerp(1.6,1,p));
  T2(String(v)+suf,0,0,150,'#ffe8b0',{stroke:16,sc:'#1a1208',glow:'#ffb040',gb:30});O.restore()}
function counter(t,t0,n,dur,x,y,cols,size=120){const u=t-t0;if(u<0)return;const v=Math.min(n,1+Math.floor(u/dur*n));callout(String(v),t0+Math.min(n-1,Math.floor(u/dur*n))*dur/n,t,x,y,size,{cols,rot:0})}
function grain(t){O.save();O.globalAlpha=.06;for(let i=0;i<60;i++){O.fillStyle=rnd(i+Math.floor(t*24)*7)>.5?'#fff':'#000';O.fillRect(rnd(i*3+Math.floor(t*24))*720,rnd(i*5+Math.floor(t*24)*3)*1280,2,2+rnd(i)*30)}O.restore()}
function sepia(a=.35){O.save();O.globalCompositeOperation='color';O.fillStyle=`rgba(160,120,70,${a})`;O.fillRect(0,0,720,1280);O.restore()}
/* underwater overlays */
function godrays(t,a=1){O.save();O.globalCompositeOperation='screen';for(let i=0;i<7;i++){const x=80+i*100+Math.sin(t*.4+i*1.7)*40,wd=40+rnd(i)*70,sk=120+rnd(i*3)*80;
  const g=O.createLinearGradient(0,0,0,1100);g.addColorStop(0,`rgba(170,240,255,${(.16+.1*Math.sin(t*.9+i*2))*a})`);g.addColorStop(1,'rgba(170,240,255,0)');O.fillStyle=g;
  O.beginPath();O.moveTo(x,-10);O.lineTo(x+wd,-10);O.lineTo(x+wd+sk,1100);O.lineTo(x+sk-wd*.5,1100);O.closePath();O.fill()}O.restore()}
function bubbles(t,a=1,x0=null){O.save();for(let i=0;i<40;i++){const sp=80+rnd(i*3)*140,x=(x0===null?rnd(i)*720:x0+(rnd(i)-.5)*90)+Math.sin(t*3+i)*8,y=1300-((t*sp+rnd(i*5)*1400)%1400),r=3+rnd(i*7)*8;
  O.strokeStyle=`rgba(220,250,255,${.6*a})`;O.lineWidth=2;O.beginPath();O.arc(x,y,r,0,7);O.stroke();O.fillStyle=`rgba(255,255,255,${.5*a})`;O.beginPath();O.arc(x-r*.3,y-r*.3,r*.25,0,7);O.fill()}O.restore()}
function snow(t,a=1){O.save();for(let i=0;i<70;i++){const x=(rnd(i)*720+Math.sin(t*.5+i)*20)%720,y=(rnd(i*3)*1280+t*(10+rnd(i*5)*16))%1280;O.fillStyle=`rgba(210,240,230,${(.25+.35*rnd(i*7))*a})`;O.beginPath();O.arc(x,y,1+rnd(i*9)*2,0,7);O.fill()}O.restore()}
function glowAt(p,t,a=1,col='120,255,190',R=220){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;O.save();O.globalCompositeOperation='screen';const r=R+30*Math.sin(t*3);const g=O.createRadialGradient(q[0],q[1],5,q[0],q[1],r);
  g.addColorStop(0,`rgba(${col},${.6*a})`);g.addColorStop(.35,`rgba(${col},${.22*a})`);g.addColorStop(1,'rgba(0,0,0,0)');O.fillStyle=g;O.fillRect(q[0]-r,q[1]-r,r*2,r*2);O.restore()}
function sparkle(p,t,t0,col='#fff4c0'){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;const u=t-t0;if(u<0)return;O.save();O.translate(q[0],q[1]);O.globalCompositeOperation='screen';
  for(let i=0;i<4;i++){const s=(40+30*Math.sin(t*6+i))*clamp(u/.2);O.rotate(Math.PI/4);O.fillStyle=col;O.beginPath();O.moveTo(0,-s);O.lineTo(5,0);O.lineTo(0,s);O.lineTo(-5,0);O.closePath();O.fill()}O.restore()}
function crackLines(p,t,t0){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;const u=t-t0;if(u<0)return;O.save();O.strokeStyle='#fff2b0';O.shadowColor='#ffd060';O.shadowBlur=25;O.lineWidth=5;
  for(let k=0;k<5;k++){let x=q[0],y=q[1];O.beginPath();O.moveTo(x,y);const a=k/5*6.28+.4;for(let i=0;i<5*clamp(u/.25);i++){x+=Math.cos(a+(rnd(k*9+i)-.5))*26;y+=Math.sin(a+(rnd(k*7+i)-.5))*26;O.lineTo(x,y)}O.stroke()}O.restore()}
/* X-ray panel with gears */
function gear2D(x,y,r,n,a,col,lw=3){O.save();O.translate(x,y);O.rotate(a);O.strokeStyle=col;O.lineWidth=lw;O.beginPath();for(let i=0;i<n;i++){const a0=i/n*Math.PI*2,a1=(i+.5)/n*Math.PI*2;
  O.lineTo(Math.cos(a0)*r,Math.sin(a0)*r);O.lineTo(Math.cos(a0)*(r+r*.12+3),Math.sin(a0)*(r+r*.12+3));O.lineTo(Math.cos(a1)*(r+r*.12+3),Math.sin(a1)*(r+r*.12+3));O.lineTo(Math.cos(a1)*r,Math.sin(a1)*r)}O.closePath();O.stroke();
  if(r>30){O.beginPath();O.arc(0,0,r*.7,0,7);O.stroke();for(let k=0;k<4;k++){O.beginPath();O.moveTo(0,0);O.lineTo(Math.cos(k*Math.PI/2)*r*.7,Math.sin(k*Math.PI/2)*r*.7);O.stroke()}}
  O.beginPath();O.arc(0,0,Math.max(4,r*.12),0,7);O.stroke();O.restore()}
const XG=[[0,0,120,56],[150,-70,55,24],[160,90,70,30],[-150,110,60,26],[-140,-110,48,20],[40,170,38,16],[-30,-180,40,18],[220,10,30,14],[-220,0,34,15],[90,-170,28,12],[-90,190,30,13],[230,-150,22,10]];
function xray(t,t0,n=12){const u=t-t0;if(u<0)return;const p=eo(u/.35);O.save();O.translate(360,520);O.scale(lerp(.4,1,p),lerp(.4,1,p));O.globalAlpha=clamp(u/.15);
  O.fillStyle='rgba(4,12,28,.92)';O.strokeStyle='#7ab8ff';O.lineWidth=6;O.beginPath();O.roundRect(-320,-300,640,600,34);O.fill();O.stroke();
  O.strokeStyle='rgba(122,184,255,.12)';O.lineWidth=2;for(let i=-300;i<=300;i+=40){O.beginPath();O.moveTo(i,-290);O.lineTo(i,290);O.moveTo(-310,i);O.lineTo(310,i);O.stroke()}
  O.fillStyle='rgba(120,170,200,.18)';O.beginPath();O.ellipse(0,0,280,250,.2,0,7);O.fill();
  XG.forEach((g,i)=>{const show=clamp((u-.25-i*.12)/.2);if(show<=0||i>=n)return;O.globalAlpha=show;const spd=(i%2?-1:1)*(1.2/(g[2]/60));gear2D(g[0],g[1],g[2],g[3],t*spd*.4,i===0?'#ffe080':'#cfe8ff',i===0?4:3);
    O.shadowBlur=0});O.globalAlpha=1;
  const sy=-290+((u*300)%580);O.fillStyle='rgba(120,200,255,.35)';O.fillRect(-316,sy,632,6);
  O.restore()}
function letters(t,t0){const u=t-t0;if(u<0)return;const L='ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ';O.save();O.font='bold 34px serif';O.textAlign='center';for(let i=0;i<46;i++){const a=clamp((u-i*.02)/.2);if(a<=0)continue;
  O.fillStyle=`rgba(255,240,180,${.85*a})`;O.fillText(L[i%24],360+(rnd(i*3)-.5)*580,520+(rnd(i*7)-.5)*540)}O.restore()}
function eclipse(t,t0,x,y){const u=t-t0;if(u<0)return;const k=clamp(u/1.2);O.save();O.translate(x,y);O.globalAlpha=clamp(u/.2);O.shadowColor='#ffd060';O.shadowBlur=40;O.fillStyle='#ffd860';O.beginPath();O.arc(0,0,58,0,7);O.fill();
  O.shadowBlur=0;O.fillStyle='#1a1410';O.beginPath();O.arc(lerp(-120,0,eo(k)),0,56,0,7);O.fill();O.strokeStyle='#111';O.lineWidth=5;O.beginPath();O.arc(0,0,58,0,7);O.stroke();O.restore()}
function planets(t,t0,x,y){const u=t-t0;if(u<0)return;O.save();O.translate(x,y);O.globalAlpha=clamp(u/.2);O.strokeStyle='rgba(255,240,200,.4)';O.lineWidth=2;
  const P=[[40,'#c8c0b0',8,2.2],[62,'#f0d090',11,1.5],[86,'#e06a3a',9,1.0],[112,'#e8b070',15,.6],[138,'#d8c890',13,.4]];O.fillStyle='#ffd860';O.beginPath();O.arc(0,0,18,0,7);O.fill();
  for(const [r,c,s,sp] of P){O.beginPath();O.ellipse(0,0,r,r*.45,0,0,7);O.stroke();const a=t*sp+r;O.fillStyle=c;O.beginPath();O.arc(Math.cos(a)*r,Math.sin(a)*r*.45,s,0,7);O.fill();O.strokeStyle='#111';O.lineWidth=3;O.stroke();O.strokeStyle='rgba(255,240,200,.4)';O.lineWidth=2}O.restore()}
function wreath(t,t0,x,y){const u=t-t0;if(u<0)return;O.save();O.translate(x,y);O.scale(eo(u/.3),eo(u/.3));O.strokeStyle='#3a1a08';O.lineWidth=4;
  for(const s of[-1,1])for(let i=0;i<9;i++){const a=Math.PI/2+s*(.3+i*.3),r=70;O.save();O.translate(Math.cos(a)*r,Math.sin(a)*r);O.rotate(a+s*.9);O.fillStyle=i%2?'#e8c040':'#d0a020';O.beginPath();O.ellipse(0,0,18,8,0,0,7);O.fill();O.stroke();O.restore()}O.restore()}
function mechGears(t,mul=1){for(const m of W.gears)m.M=M4.chain(M4.T(...m.base),M4.RZ(t*m.spd*mul))}
function lumpHalves(k,t){const L=W.LP;W.lA.M=M4.chain(M4.T(L[0]-.16*k,L[1],L[2]),M4.RZ(.35*k));W.lB.M=M4.chain(M4.T(L[0]+.2*k,L[1],L[2]+.02),M4.RZ(-.4*k));
  W.g0.visible=k>.05;W.g0.M=M4.chain(M4.T(L[0]+.02,L[1]+.12,L[2]+.2),M4.RY(-.3),M4.RZ(t*.5))}
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;W.scan.visible=false;W.mon.visible=false;W.lumpC.visible=false;lumpHalves(0,t);W.g0.visible=false;mechGears(t);drawDial(t);updTex(TX.dial,DIAL);
  let groups=['uw'];let post={};
  const uw=(o={})=>{groups=['uw'];setEnv('uw',Object.assign({emis:1.2},o));ENV.sc=o.sc||[UWX,0,-2];ENV.sr=o.sr||10;post.uw=1};
  const gr=(o={})=>{groups=['gr'];setEnv('aegean',o);ENV.sc=o.sc||[GRX,0,0];ENV.sr=o.sr||14};
  const ws=(o={})=>{groups=['ws'];setEnv(o.p||'shop',Object.assign({emis:1.3,pt:[WSX-1.2,1.9,-2.6],ptCol:[2.4,1.6,.8],ptR:6.5},o));ENV.sc=o.sc||[WSX,1,-3];ENV.sr=o.sr||6};
  const gk=(o={})=>{groups=['gk'];setEnv(o.p||'sunset',Object.assign({emis:1},o));ENV.sc=o.sc||MECH;ENV.sr=o.sr||7};
  const shk=(list,a=.018)=>{let s=0;for(const k of list){const q=t-k;if(q>=0&&q<.3)s=Math.max(s,a*(1-q/.3))}return s};
  const boatP=p=>M4.xp(W.caique.M,p);
  const LP=W.LP;
  if(id==='P0'){gr();placeCaique(GRX,0,.5,t);camMove([GRX+9,4.5,12],[GRX+4.2,2.2,6.2],[GRX-4,2.5,-20],[GRX,1.2,.5],U,50);
    spr('s1','sp1',{mood:'happy',t,pose:'wave',look:[.4,0]},boatP([-.4,.46,1.6]),1.5);spr('s2','sp2',{mood:'neutral',t:t+1,pose:'hold',look:[.4,0]},boatP([.5,.46,-.4]),1.55);
    diver('dv',{t},boatP([.2,.46,2.4]),1.6);
    post.c=()=>{callout('1901',w(0),t,360,250,170,{cols:GLD});callout('ГРЕЦИЯ',w(2),t,360,410,100,{cols:BLU})}}
  else if(id==='P1'){uw({sc:[UWX-1,0,0]});const y=lerp(5.2,.4,eo(U*1.1));camMove([UWX+2.5,4.2,6],[UWX+2.2,1.8,4.8],[UWX-1,4,0],[UWX-1.6,.8,-3],U,52);diver('dv',{t,look:[-.3,0]},[UWX-.6,y,1.2],1.8);
    post.c=()=>{bubbles(t,.9);tag('НЫРЯЛЬЩИК',[UWX-.6,y+2.1,1.2],w(3),t,46,{cols:TEA,dur:w(9)-w(3)});callout('ДРЕВНИЙ КОРАБЛЬ',w(9),t,360,250,66,{cols:GLD})}}
  else if(id==='P2'){uw({sc:[UWX,0,-2]});camMove([UWX-3.4,2.4,2.4],[UWX+.2,1.0,1.4],[UWX-1.2,.8,-3],[UWX+.8,.1,-1],U,48);bronzeStatue('bs',[UWX-1.3,-.1,-2.6],1.9);diver('dv',{t,look:[.4,0]},[UWX+2.0,0,-.6],1.7);
    post.c=()=>{glowAt([UWX+.8,.15,-1],t,clamp((t-w(14))/.3)*.9);tag('СТАТУИ',[UWX-1.3,2.1,-2.6],w(11),t,46,{cols:WHT,dur:w(14)-w(11)});
      if(t>w(14))tag('КОМ БРОНЗЫ',[UWX+.8,.9,-1],w(14),t,54,{cols:GRN});callout('РАЗМЕРОМ С КНИГУ',w(17),t,360,1080,52,{cols:WHT})}}
  else if(id==='P3'){ws({sc:[WSX-3.6,.5,-1.2],sr:4,pt:[WSX-3.0,2.2,-.4],ptCol:[1.8,1.3,.8],ptR:5});W.lumpC.visible=true;W.lA.visible=W.lB.visible=false;
    camMove([WSX-2.2,2.6,1.4],[WSX-3.0,2.1,.2],[WSX-3.6,.6,-1.2],[WSX-3.6,.7,-1.2],U,46);post.dust=1;
    post.c=()=>{tag('ЯЩИК МУЗЕЯ',[WSX-3.6,1.5,-1.2],w(21),t,50,{cols:GLD,dur:w(26)-w(21)});stamp('ЗАБЫЛИ',w(26),t,360,1060,RED)}}
  else if(id==='P4'){ws({sc:LP,sr:3});const ck=w(30);const k=eo((t-ck)/.35);lumpHalves(k,t);W.lumpC.visible=false;
    camMove([LP[0]+1.4,1.9,LP[2]+2.0],[LP[0]+.5,1.5,LP[2]+1.0],[LP[0],1.15,LP[2]],[LP[0],1.18,LP[2]],U,46,shk([ck],.03),t);post.dust=1;
    post.c=()=>{if(t<ck)years(t,w(27)-.05,1901,1902,260,.6);crackLines([LP[0],LP[1]+.15,LP[2]],t,ck-.25);callout('ТРЕСК!',ck,t,360,260,110,{cols:WHT,burst:'#ffcf3a',dur:.9})}}
  else if(id==='P5'){ws({sc:LP,sr:3,emis:1.6});lumpHalves(1,t);camMove([LP[0]+.45,1.6,LP[2]+1.4],[LP[0]+.2,1.4,LP[2]+1.0],[LP[0],1.18,LP[2]+.1],[LP[0]+.02,1.18,LP[2]+.15],U,42);
    post.c=()=>{glowAt([LP[0]+.02,LP[1]+.12,LP[2]+.2],t,.6,'255,210,120',200);sparkle([LP[0]+.06,LP[1]+.16,LP[2]+.22],t,w(32));callout('ШЕСТЕРЁНКА',w(32),t,360,250,88,{cols:GLD,burst:'#fff'})}}
  else if(id==='P6'){ws({sc:LP,sr:3,emis:1.8});lumpHalves(1,t);const g=[LP[0]+.02,LP[1]+.12,LP[2]+.2];camMove(add(g,[.14,.08,.5]),add(g,[-.06,.03,.36]),g,g,U,40);
    post.c=()=>{glowAt(g,t,.5,'255,210,120',220);callout('КРОШЕЧНАЯ',w(33),t,360,240,80,{cols:WHT,dur:w(34)-w(33)+.2});callout('РОВНЫЕ ЗУБЦЫ',w(35),t,360,1070,64,{cols:GLD})}}
  else if(id==='P7'){ws({sc:[WSX,1,-2.5],sr:5});lumpHalves(1,t);camMove([WSX+2.6,1.9,2.6],[WSX+1.6,1.7,1.4],[WSX+.2,1.2,-2.4],[WSX+.3,1.2,-2.6],U,48);
    spr('p1','prof1',{mood:'worried',t,pose:'point',look:[.5,0]},[WSX-.9,0,-1.7],1.8);spr('p2','prof2',{mood:'neutral',t:t+1,look:[-.4,0]},[WSX+1.5,0,-1.8],1.78);spr('p3','stais',{mood:'happy',t:t+2,pose:'hold',obj:'paper',look:[-.2,0]},[WSX+.4,0,-1.5],1.75);
    post.c=()=>{callout('2000 ЛЕТ',w(39),t,360,250,120,{cols:GLD,burst:'#fff'});tag('СТАИС',[WSX+.4,2.0,-1.5],w(37),t,42,{cols:WHT,dur:w(39)-w(37)})}}
  else if(id==='P8'){ws({sc:[WSX,1,-2.5],sr:5});lumpHalves(1,t);const late=t>w(47)-.05;camMove([WSX-2.4,1.6,1.8],[WSX-1.4,1.7,1.2],[WSX+.6,1.3,-2.2],[WSX+.4,1.3,-2.2],U,46);
    spr('p1','prof1',{mood:late?'laugh':'smug',t,pose:late?'shrug':'down',look:[.5,0]},[WSX-.9,0,-1.7],1.8);spr('p2','prof2',{mood:late?'laugh':'worried',t:t+1,pose:late?'shrug':'face',look:[-.4,0]},[WSX+1.5,0,-1.8],1.78);spr('p3','stais',{mood:late?'worried':'neutral',t:t+2,pose:'hold',obj:'paper',look:[-.2,0]},[WSX+.4,0,-1.5],1.75);
    post.c=()=>{stamp('НЕВОЗМОЖНО',w(41),t,360,260,RED,70);if(late)callout('НЕ ВЕРЯТ',w(47),t,360,1070,80,{cols:WHT})}}
  else if(id==='P9'){ws({p:'lab',sc:LP,sr:4,pt:[LP[0],1.9,LP[2]+.6],ptCol:[.6,1.2,2.2],ptR:5,emis:1.8});W.scan.visible=W.mon.visible=true;lumpHalves(1,t);
    camMove([LP[0]-1.8,1.8,LP[2]+3.2],[LP[0]-.7,1.5,LP[2]+2.0],[LP[0],1.3,LP[2]],[LP[0],1.3,LP[2]],U,48);
    spr('l1','lab1',{mood:'neutral',t,pose:'point',look:[.5,0]},[LP[0]-1.5,0,LP[2]+1.2],1.75);spr('l2','lab2',{mood:'worried',t:t+1,look:[-.5,0]},[LP[0]+1.6,0,LP[2]+1.3],1.65);
    post.c=()=>{years(t,w(50),1902,2005,260,1.0);glowAt([LP[0],LP[1]+.3,LP[2]],t,.5,'120,190,255',300);callout('РЕНТГЕН',w(56),t,360,1070,80,{cols:BLU})}}
  else if(id==='P10'){ws({p:'lab',sc:LP,sr:4,pt:[LP[0],1.9,LP[2]+.6],ptCol:[.6,1.2,2.2],ptR:5,emis:1.8});W.scan.visible=W.mon.visible=true;lumpHalves(1,t);
    camMove([LP[0]+.6,1.5,LP[2]+1.6],[LP[0]+.3,1.4,LP[2]+1.1],[LP[0],1.25,LP[2]],[LP[0],1.25,LP[2]],U,46);post.dark=1;
    post.c=()=>{xray(t,t0+.05);if(t>w(62)-.1)letters(t,w(62)-.1);counter(t,w(59),30,.9,360,170,GLD,110);if(t>w(60))callout('ШЕСТЕРЁНОК',w(60),t,360,1085,60,{cols:WHT,dur:w(62)-w(60)});callout('ТЫСЯЧИ БУКВ',w(62),t,360,1085,62,{cols:GLD})}}
  else if(id==='P11'){gk({sr:6});const a=lerp(-.9,.35,U);camMove([MECH[0]+Math.sin(a)*3.2,2.1,MECH[2]+Math.cos(a)*3.2],[MECH[0]+Math.sin(a)*2.1,1.6,MECH[2]+Math.cos(a)*2.1],[MECH[0],1.2,MECH[2]],[MECH[0],1.25,MECH[2]],U,46);mechGears(t,2.2);
    post.c=()=>{glowAt([MECH[0],1.3,MECH[2]+.3],t,.6,'255,200,110',320);callout('ЭТО',w(64),t,360,250,96,{cols:WHT,dur:w(65)-w(64)});callout('КОМПЬЮТЕР',w(65),t,360,270,86,{cols:GLD,burst:'#fff'})}}
  else if(id==='P12'){gk({sr:5,sc:[MECH[0],1.2,MECH[2]-.3]});const d=[MECH[0],1.29,MECH[2]-.26];camMove(add(d,[.55,.25,-1.2]),add(d,[.1,.05,-.8]),d,d,U,44);
    post.c=()=>{glowAt(d,t,.35,'255,220,150',260);eclipse(t,w(68),360,300);callout('ЗАТМЕНИЯ',w(68),t,360,420,80,{cols:GLD,dur:w(70)-w(68)});if(t>w(70))callout('ЛУНА',w(70),t,360,420,96,{cols:WHT})}}
  else if(id==='P13'){gk({sr:6});const a=lerp(.5,-.4,U);camMove([MECH[0]+Math.sin(a)*2.2,1.7,MECH[2]+Math.cos(a)*2.2],[MECH[0]+Math.sin(a)*1.7,1.5,MECH[2]+Math.cos(a)*1.7],[MECH[0],1.25,MECH[2]+.2],[MECH[0],1.25,MECH[2]+.2],U,44);mechGears(t,1.6);
    post.c=()=>{if(t<w(74))planets(t,w(71),360,300);callout('ПЛАНЕТЫ',w(71),t,360,460,80,{cols:WHT,dur:w(74)-w(71)});if(t>w(74)){wreath(t,w(74),360,300);callout('ОЛИМПИЙСКИЕ ИГРЫ',w(75),t,360,460,50,{cols:GLD})}}}
  else if(id==='P14'){gk({sr:9,sc:[MECH[0],1,MECH[2]]});camMove([MECH[0]+3.6,2.2,MECH[2]+5.2],[MECH[0]+2.2,1.9,MECH[2]+3.4],[MECH[0],1.3,MECH[2]-1],[MECH[0],1.3,MECH[2]],U,50);mechGears(t,1.2);
    spr('h1','hip',{mood:'smug',t,pose:'hold',look:[-.5,0]},[MECH[0]+.95,0,MECH[2]+.6],1.8);spr('h2','gk2',{mood:'happy',t:t+1,look:[.5,0]},[MECH[0]-1.1,0,MECH[2]+.7],1.6);
    post.c=()=>{callout('ДРЕВНИЕ ГРЕКИ',w(78),t,360,250,70,{cols:GLD});callout('~2100 ЛЕТ НАЗАД',w(77),t,360,1080,54,{cols:WHT})}}
  else if(id==='P15'){gk({p:'dusk',sr:9,emis:.6,tint:[.75,.7,.85]});const k=clamp((t-w(84))/1.6);mechGears(t,1-k*.98);camMove([MECH[0]+.6,1.7,MECH[2]+2.4],[MECH[0]+1.8,3.6,MECH[2]+6.5],[MECH[0],1.2,MECH[2]],[MECH[0],1.0,MECH[2]-1],U,48);post.dark=k;
    post.c=()=>{callout('1500 ЛЕТ',w(87),t,360,250,130,{cols:GLD,burst:'#fff'});stamp('ИСЧЕЗЛИ',w(85),t,360,1060,RED,74)}}
  else if(id==='P16'){uw({emis:1.6,tint:[.7,.85,.95]});camMove([UWX+2.2,1.2,1.6],[UWX+1.6,.7,.4],[UWX+.8,.2,-1],[UWX+.8,.15,-1],U,46);post.dark=1;
    post.c=()=>{glowAt([UWX+.8,.15,-1],t,1);callout('КТО ЕГО',w(89),t,360,230,96,{cols:WHT});callout('ПОСТРОИЛ?',w(91),t,360,340,88,{cols:GLD})}}
  else if(id==='P17'){uw({emis:1.2,tint:[.6,.75,.85],fogD:.09});camMove([UWX-1.6,1.6,0],[UWX-2.6,1.2,-6],[UWX-2.6,.8,-8],[UWX-3.4,.4,-18],U,50);post.dark=1;
    post.c=()=>{glowAt([UWX-6,.4,-22],t,.5+.3*Math.sin(t*4),'120,255,200',180);callout('ЧТО ЕЩЁ',w(93),t,360,230,96,{cols:WHT});callout('НА ДНЕ?',w(97),t,360,340,96,{cols:TEA})}}
  else{uw({emis:1.6,tint:[.7,.85,.95]});const a=lerp(.4,-.2,U);camMove([UWX+.8+Math.sin(a)*2.6,1.4,-1+Math.cos(a)*2.6],[UWX+.8+Math.sin(a)*2.0,1.1,-1+Math.cos(a)*2.0],[UWX+.8,.2,-1],[UWX+.8,.2,-1],U,48);post.end=1;post.dark=1}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  sky(VP);O.drawImage(glc,0,0,720,1280);
  if(post.uw){godrays(t,post.dark?.5:1);snow(t)}
  if(post.dust)dust(t);
  bloom(groups[0]==='gk'?.42:groups[0]==='uw'?.35:.32);grade();
  if(post.dark){O.save();O.globalCompositeOperation='multiply';O.fillStyle=`rgba(150,150,170,${.5*post.dark})`;O.fillRect(0,0,720,1280);O.restore()}
  if(u<.16&&t>.2)punch(u/.16);
  vignette(post.dark?.75:.5);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){glowAt([UWX+.8,.15,-1],t,1);bubbles(t,.6);const p=eo((t-w(99)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.55*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,600);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('КТО СОБРАЛ',0,-110,82,'#fff',{stroke:12});T2('КОМПЬЮТЕР',0,-15,96,'#ffd83a',{stroke:14});T2('2000 ЛЕТ НАЗАД?',0,85,66,'#6ae0d0',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
const _sky=sky;sky=function(VP){if(ENV.preset==='uw'){const c=PRE.uw.sky2;const g=O.createLinearGradient(0,0,0,1280);g.addColorStop(0,c[3]);g.addColorStop(.5,c[2]);g.addColorStop(1,c[0]);O.fillStyle=g;O.fillRect(0,0,GLW,GLH)}else _sky(VP)};
