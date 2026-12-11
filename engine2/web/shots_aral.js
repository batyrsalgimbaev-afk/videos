/* «Тринадцатый корабль» — жуткая история с правилом, Аральск 1991 */
const KEY=new Set(['1991','аральск','море','ушло','ржаветь','песке','нурлан','кладбище','кораблей','правило','никогда','считай','ночью','12','13','тринадцатый','свет','фонарём','ракушки','плеск','воды','20','пустой','обрываются','новое','имя','нурлан»','«нурлан»','уплывает','корабль']);
function caption(t){if(t>w(112)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…:]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],GLD=['#fff6b0','#ffcf3a','#f29a14'],WHT=['#ffffff','#f0f0f0','#c8c8d0'],TEAL=['#e0fff8','#6ae0d0','#1a8a80'],ORG=['#fff0d0','#ffa040','#c85010'];
let SHOTS=null,LVP=null;
const CUTS=[3,12,17,23,28,31,39,42,43,47,53,58,65,69,75,81,86,92,96,102,108];
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'P0');CUTS.forEach((i,k)=>add(w(i)-.1,'P'+(k+1)));add(w(112)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],160,560),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function bigX(t0,t,x=360,y=560,s=1){const u=t-t0;if(u<0)return;const p=eo(u/.18);O.save();O.translate(x,y);O.scale(s*lerp(1.8,1,p),s*lerp(1.8,1,p));O.globalAlpha=clamp(u/.06);O.lineCap='round';
  for(const [lw,c] of[[56,'#1a0808'],[38,'#e8302a']]){O.strokeStyle=c;O.lineWidth=lw;O.beginPath();O.moveTo(-110,-110);O.lineTo(110,110);O.moveTo(110,-110);O.lineTo(-110,110);O.stroke()}O.restore()}
function ruleCard(t,t0){const u=t-t0;if(u<0)return;const p=eo(u/.3);O.save();O.translate(360,1060);O.rotate(-.04);O.scale(lerp(.3,1,p),lerp(.3,1,p));O.globalAlpha=clamp(u/.12);
  O.fillStyle='#f2ead2';O.strokeStyle='#2a1a10';O.lineWidth=8;O.beginPath();O.roundRect(-300,-100,600,200,18);O.fill();O.stroke();O.fillStyle='#b81414';O.font='900 30px M';O.textAlign='center';O.textBaseline='middle';O.fillText('ПРАВИЛО',0,-62);
  O.fillStyle='#1a1410';O.font='900 44px M';O.fillText('НЕ СЧИТАЙ КОРАБЛИ',0,-8);O.font='900 52px M';O.fillStyle='#b81414';O.fillText('НОЧЬЮ',0,52);O.restore()}
function moonGlow(p,t,a=1,col='255,190,110'){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;O.save();O.globalCompositeOperation='screen';const r=150+20*Math.sin(t*4);const g=O.createRadialGradient(q[0],q[1],4,q[0],q[1],r);
  g.addColorStop(0,`rgba(${col},${.7*a})`);g.addColorStop(.3,`rgba(${col},${.25*a})`);g.addColorStop(1,'rgba(0,0,0,0)');O.fillStyle=g;O.fillRect(q[0]-r,q[1]-r,r*2,r*2);O.restore()}
function heatHaze(t){O.save();O.globalCompositeOperation='screen';for(let i=0;i<30;i++){const x=(rnd(i)*720+t*20*(rnd(i*3)-.5))%720,y=(rnd(i*5)*1280-t*12+1280*3)%1280;O.fillStyle=`rgba(255,230,190,${.08+.08*rnd(i*7)})`;O.beginPath();O.arc(x,y,2+rnd(i*9)*3,0,7);O.fill()}O.restore()}
function sandBlow(t,a=1){O.save();O.strokeStyle=`rgba(230,210,170,${.18*a})`;O.lineWidth=2;for(let i=0;i<70;i++){const x=(rnd(i)*900+t*420)%900-90,y=600+rnd(i*3)*680;O.beginPath();O.moveTo(x,y);O.lineTo(x-40-rnd(i*5)*60,y+4);O.stroke()}O.restore()}
const BZ=8,NU=[ARX+1.2,0,BZ+2.1];
function sh13(on){W.s13.visible=on;W.p13.visible=on}
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;W.arWater.visible=false;W.prints.visible=false;W.name.visible=false;sh13(false);let groups=['ar'];let post={};
  const night=(o={})=>{setEnv('night',Object.assign({emis:1.4,pt:[ARX+1.75,3.3,BZ+1.4],ptCol:[1.6,1.1,.55],ptR:8,fogD:.012},o));ENV.sc=o.sc||[ARX,1,-10];ENV.sr=o.sr||40};
  const day=(o={})=>{setEnv('desert',Object.assign({emis:.2},o));ENV.sc=o.sc||[ARX,1,-15];ENV.sr=o.sr||45};
  const D3=P13DECK();
  const ghost=(o={})=>spr('gh','shadow',Object.assign({mood:'neutral',t,pose:'wave',obj:'lantern'},o),[D3[0],D3[1]-.05,D3[2]],1.8,{noShadow:1});
  if(id==='P0'){night({sr:60});camMove([ARX+30,26,40],[ARX+12,9,22],[ARX,0,-20],[ARX-2,2,-14],U,50);post.c=()=>{callout('1991',w(0),t,360,250,160,{cols:TEAL});callout('АРАЛЬСК',w(2),t,360,400,96,{cols:WHT})}}
  else if(id==='P1'){night({sc:[ARX-14,1,-6],sr:16});camMove([ARX-6,.8,1],[ARX-9,1.2,-1.5],[ARX-14,1.6,-6],[ARX-14.5,2.4,-7],U,46);post.c=()=>{sandBlow(t,.7);callout('МОРЕ УШЛО',w(3),t,360,240,84,{cols:TEAL,dur:w(6)-w(3)});callout('РЖАВЕЮТ В ПЕСКЕ',w(8),t,360,250,66,{cols:ORG})}}
  else if(id==='P2'){night({sc:[ARX,1,BZ],sr:10});camMove([ARX+7,2.2,BZ+9],[ARX+4.5,1.8,BZ+6.5],[ARX+.6,1.4,BZ],[ARX+1,1.3,BZ+1],U,48);spr('nu','nurlan',{mood:'neutral',t,look:[-.3,0],pose:'hold',obj:'mug'},NU,1.78);
    post.c=()=>{tag('НУРЛАН',[NU[0],2.2,NU[2]],w(13),t,56,{cols:GLD});callout('СТОРОЖ',w(12),t,360,240,80,{cols:WHT,dur:w(15)-w(12)});callout('КЛАДБИЩЕ КОРАБЛЕЙ',w(15),t,360,250,58,{cols:TEAL})}}
  else if(id==='P3'){day({p:'dusk'});setEnv('dusk',{emis:1});ENV.sc=[ARX,1,BZ];ENV.sr=10;camMove([ARX-3.6,1.7,BZ+6.4],[ARX-2.6,1.6,BZ+5.2],[ARX,1.3,BZ+2],[ARX+.4,1.3,BZ+2],U,46);
    spr('ak','aksakal',{mood:'worried',t,pose:t>w(21)?'point':'down',look:[.6,0]},[ARX-.4,0,BZ+2.4],1.72);spr('nu','nurlan',{mood:'neutral',t,look:[-.6,0]},NU,1.78);
    post.c=()=>{tag('СТАРЫЙ РЫБАК',[ARX-.4,2.1,BZ+2.4],w(17),t,46,{cols:WHT});callout('ОДНО ПРАВИЛО',w(21),t,360,240,80,{cols:GLD})}}
  else if(id==='P4'){setEnv('dusk',{emis:1});ENV.sc=[ARX,1,BZ];ENV.sr=8;camMove([ARX+1.0,1.6,BZ+6.0],[ARX+.7,1.55,BZ+5.2],[ARX-.4,1.35,BZ+2.4],[ARX-.4,1.4,BZ+2.4],U,40,t>w(27)?.01:0,t);
    spr('ak','aksakal',{mood:'scared',t,pose:'point',look:[.2,0],sweat:t>w(27)?1:0},[ARX-.4,0,BZ+2.4],1.72);post.c=()=>{ruleCard(t,w(23)+.05);callout('НИКОГДА',w(23),t,360,240,90,{cols:RED,dur:w(25)-w(23)})}}
  else if(id==='P5'){day({});camMove([ARX-26,14,20],[ARX-14,10,24],[ARX,1,-24],[ARX+4,1,-26],U,52);post.haze=1;
    post.c=()=>{callout('ДНЁМ',w(28),t,360,200,80,{cols:WHT});callout('12',w(30),t,360,360,170,{cols:GLD});SHIPS.forEach((s,i)=>tag(String(i+1),shipTop(i),w(28)+.1+i*.06,t,36,{cols:WHT,dur:2}))}}
  else if(id==='P6'){night({sc:[ARX,1,BZ],sr:10});camMove([ARX+3.4,1.6,BZ+5.6],[ARX+2.6,1.55,BZ+4.6],NU.map((v,i)=>i===1?1.4:v),NU.map((v,i)=>i===1?1.5:v),U,42);
    spr('nu','nurlan',{mood:t<w(35)?'tired':'smug',t,pose:t>w(37)?'point':'down',look:[-.4,-.2],zzz:t<w(35)?1:0},NU,1.78);post.c=()=>{callout('СКУЧНО…',w(34),t,360,250,86,{cols:WHT,dur:w(37)-w(34)});callout('СЧИТАЕТ',w(38),t,360,250,86,{cols:GLD})}}
  else if(id==='P7'){night({sr:50});const a=lerp(-.15,.35,U);camMove([ARX+3,2.4,BZ+3],[ARX+3.4,2.6,BZ+2],[ARX-3,2.5,-41],[ARX+23,2.5,-46],U,40);
    post.c=()=>{[9,10,11].forEach((i,k)=>{if(t>w(39+k))tag(String(i+1),shipTop(i),w(39+k),t,110,{cols:k===2?GLD:WHT})})}}
  else if(id==='P8'){night({sr:50,fogD:.009});sh13(true);camMove([ARX+3,2.2,BZ+3],[ARX+3.1,2.25,BZ+2.4],[ARX+S13[0]-2,2,S13[1]],[ARX+S13[0],2.6,S13[1]],U,30,.015*clamp(1-u/.6),t);
    post.c=()=>{moonGlow(add(D3,[0,-1,0]),t,1);tag('13',shipTop(13),w(42),t,150,{cols:RED,burst:'#fff'})}}
  else if(id==='P9'){night({sr:20,sc:[ARX+S13[0],1,S13[1]],fogD:.008});sh13(true);camMove([ARX-6,1.0,S13[1]+22],[ARX-3,1.4,S13[1]+17],[ARX+S13[0],2.2,S13[1]],[ARX+S13[0],2.6,S13[1]],U,40);
    post.c=()=>{moonGlow(add(D3,[0,-1,0]),t,.9);callout('ДАЛЬШЕ ВСЕХ',w(45),t,360,240,76,{cols:WHT})}}
  else if(id==='P10'){night({sr:14,sc:[ARX+S13[0],1,S13[1]],fogD:.006});sh13(true);const M=shipM(S13);const e0=M4.xp(M,[10,2.6,-4]),e1=M4.xp(M,[8,2.2,-2.5]);ENV.pt=M4.xp(M,[3,1.5,-1.5]);ENV.ptCol=[1.1,.65,.3];ENV.ptR=4.5;camMove(e0,e1,M4.xp(M,[1.5,1.6,-1.5]),M4.xp(M,[1.5,1.5,-1]),U,44);
    post.c=()=>{for(let z=-4.5;z<2;z+=1.3)moonGlow(M4.xp(M,[1.53,1.0,z]),t,.5);callout('ГОРИТ СВЕТ',w(51),t,360,240,90,{cols:ORG})}}
  else if(id==='P11'){night({sr:14,sc:D3,fogD:.006});sh13(true);camMove([D3[0]-5,2.6,D3[2]+9],[D3[0]-3.6,2.8,D3[2]+6.5],add(D3,[0,1,0]),add(D3,[0,1.1,0]),U,40);ghost();
    post.c=()=>{moonGlow(add(D3,[.3,1.2,0]),t,1);callout('КТО-ТО',w(55),t,360,240,90,{cols:WHT,dur:w(56)-w(55)});callout('МАШЕТ',w(56),t,360,250,100,{cols:ORG})}}
  else if(id==='P12'){night({sr:30});sh13(true);camMove([ARX+1.8,1.9,BZ],[ARX+1.8,2.1,BZ-3],[ARX+2,1.5,S13[1]],[ARX+2,2.0,S13[1]],U,46);spr('nu','nurlan',{mood:'worried',t,walk:t*1.4,look:[0,-.1],noface:1},[ARX+1.4,0,BZ-6-U*3.5],1.78);
    post.c=()=>{moonGlow(add(D3,[0,-1,0]),t,.7);callout('ИДЁТ',w(59),t,360,240,90,{cols:WHT,dur:w(62)-w(59)});callout('ПО СУХОМУ ДНУ',w(62),t,360,250,70,{cols:TEAL})}}
  else if(id==='P13'){night({sr:10,sc:[ARX+1.5,0,-6]});const z=-6-U*1.2;camMove([ARX+2.6,.35,z+1.8],[ARX+2.2,.3,z+1.2],[ARX+1.4,.25,z-.4],[ARX+1.3,.25,z-1],U,50);
    spr('nu','nurlan',{mood:'worried',t,walk:t*1.4,look:[0,0]},[ARX+1.3,0,z-1.2],1.78);post.c=()=>{for(let k=0;k<5;k++)callout('ХРУСТ',w(67)+k*.35,t,200+(k%3)*150,520+(k%2)*120,46,{cols:WHT,dur:.4,rot:(k%2?.2:-.2)})}}
  else if(id==='P14'){night({sr:20,sc:[ARX+2,0,-20],fogD:.01});sh13(true);W.arWater.visible=t>w(73)-.1;ENV.water=.25*clamp((t-w(73))/.8);camMove([ARX-1,.6,-12],[ARX-.3,.7,-14],[ARX+2,.6,-24],[ARX+2,1.0,-26],U,44);
    spr('nu','nurlan',{mood:t>w(73)?'scared':'worried',t,look:[.2,.1],sweat:t>w(73)?1:0},[ARX+.9,0,-17],1.78);post.c=()=>{moonGlow(add(D3,[0,-1,0]),t,.7);callout('ПЛЕСК',w(73),t,360,250,110,{cols:TEAL,burst:'#fff'});callout('ВОДЫ?!',w(74),t,360,370,90,{cols:WHT})}}
  else if(id==='P15'){night({sr:40,fogD:.01});sh13(true);W.arWater.visible=true;ENV.water=.35;camMove([ARX+12,7,-28],[ARX+9,4,-34],[ARX+2,1,-60],[ARX+2,2,-70],U,46);
    spr('nu','nurlan',{mood:'scared',t,look:[0,0],noface:1},[ARX+1.6,0,-36],1.78,{noShadow:1});
    post.c=()=>{moonGlow(add(D3,[0,-1,0]),t,1);callout('20 ЛЕТ',w(79),t,360,250,130,{cols:RED});callout('БЕЗ ВОДЫ',w(75),t,360,1080,70,{cols:WHT})}}
  else if(id==='P16'){setEnv('dawn',{emis:.2});ENV.sc=[ARX,1,BZ];ENV.sr=10;W.prints.visible=true;camMove([ARX+5,2.4,BZ+8],[ARX+3.6,2.0,BZ+6],[ARX,1.2,BZ],[ARX+.3,1.2,BZ+.5],U,46);
    spr('f1','fs1',{mood:'worried',t,pose:'face',look:[-.4,0]},[ARX+2.6,0,BZ+3],1.76);spr('f2','fs2',{mood:'scared',t:t+1,look:[-.6,0]},[ARX+3.4,0,BZ+2.2],1.74);
    post.c=()=>{callout('УТРОМ',w(81),t,360,240,90,{cols:ORG,dur:w(84)-w(81)});callout('БУДКА ПУСТА',w(84),t,360,250,80,{cols:WHT})}}
  else if(id==='P17'){setEnv('dawn',{emis:.2});ENV.sc=[ARX+1,0,BZ-12];ENV.sr=16;W.prints.visible=true;camMove([ARX+4,5,BZ+2],[ARX+3,4,BZ-8],[ARX+1,0,BZ-8],[ARX+1.6,0,BZ-18],U,48);
    post.c=()=>{callout('СЛЕДЫ',w(86),t,360,240,90,{cols:WHT,dur:w(91)-w(86)});tag('ОБРЫВАЮТСЯ',[ARX+1.6,.3,BZ-25.4],w(91),t,60,{cols:RED})}}
  else if(id==='P18'){day({});camMove([ARX+40,12,10],[ARX+34,9,4],[ARX+5,1,-28],[ARX+8,1,-30],U,48);post.haze=1;
    post.c=()=>{callout('СНОВА',w(94),t,360,240,80,{cols:WHT});callout('12',w(95),t,360,350,170,{cols:GLD})}}
  else if(id==='P19'){day({sc:[ARX+23,1,-46],sr:12});W.name.visible=true;drawName(0);updTex(TX.name,NAMEC);const M=shipM(SHIPS[11]);camMove(M4.xp(M,[14,3,-6]),M4.xp(M,[10,2.4,-4]),M4.xp(M,[1,1.5,-1]),M4.xp(M,[1.4,1.4,-1]),U,44);post.haze=1;
    post.c=()=>{callout('САМЫЙ ДАЛЬНИЙ',w(100),t,360,240,72,{cols:WHT})}}
  else if(id==='P20'){day({sc:[ARX+23,1,-46],sr:12,sun:[1.2,.9,.8]});W.name.visible=true;const p=clamp((t-w(103))/1.4);drawName(p);updTex(TX.name,NAMEC);const M=shipM(SHIPS[11]);
    camMove(M4.xp(M,[13,1.9,-.9]),M4.xp(M,[11,1.7,-.9]),M4.xp(M,[1.5,1.2,-.9]),M4.xp(M,[1.5,1.2,-.9]),U,44,t>w(107)?.012:0,t);
    post.c=()=>{callout('СВЕЖЕЙ КРАСКОЙ',w(102),t,360,240,68,{cols:WHT,dur:w(106)-w(102)});if(t>w(107))callout('НУРЛАН',w(107),t,360,250,92,{cols:RED,burst:'#fff'})}}
  else{night({sr:60,fogD:.009});sh13(true);W.arWater.visible=true;ENV.water=.4;W.name.visible=false;const a=lerp(.2,-.1,U);camMove([ARX+2+Math.sin(a)*40,6,S13[1]+Math.cos(a)*40],[ARX+2+Math.sin(a)*34,5,S13[1]+Math.cos(a)*34],[ARX+2,2,S13[1]],[ARX+2,2.4,S13[1]],U,40);ghost({pose:'down'});
    post.c=()=>moonGlow(add(D3,[0,-1,0]),t,1);if(t>w(112)-.1)post.end=1}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  sky(VP);O.drawImage(glc,0,0,720,1280);
  if(post.haze)heatHaze(t);
  bloom(ENV.preset==='night'?.4:.28);grade();
  if(u<.16&&t>.2)punch(u/.16);
  vignette(ENV.preset==='night'?.6:.4);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(id==='P8'||id==='P9'){/* subtle red flash on 13 */const q=t-w(42);if(q>0&&q<.25){O.fillStyle=`rgba(200,20,20,${.25*(1-q/.25)})`;O.fillRect(0,0,720,1280)}}
  if(post.end){const p=eo((t-w(112)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.55*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,600);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('КУДА УПЛЫВАЕТ',0,-110,70,'#fff',{stroke:12});T2('13-Й',0,-10,110,'#ff5a4a',{stroke:14});T2('КОРАБЛЬ?',0,90,84,'#ffd83a',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
