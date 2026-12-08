/* «Мария Селеста» (1872) — shots */
const KEY=new Set(['1872','атлантики','сам','души','мария','селеста','замерли','подняты','игрушки','полгода','1700','спирта','крови','драки','шлюпка','10','бриггс','дочь','семь','журнале','9','обычная','трюм','девять','пустыми','нашли','людей','почему','океана']);
function caption(t){if(t>VEND+.2||t>w(100)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?:!«»…]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],SEA=['#ffffff','#bff0ff','#3ab0e8'],GRN=['#e0ffe0','#5ae07a','#1a8a3a'];
PRE.fog={ld:norm([.3,.9,.25]),sun:[.45,.48,.52],sky:[.5,.54,.6],gnd:[.3,.32,.36],fog:[.62,.66,.7],fogD:.03,water:.8,sky2:['#5a626e','#7a828e','#9aa2ac','#a8b0ba'],tint:[1,1,1]};
PRE.night.water=.9;
let SHOTS=null,LVP=null,SHM=null;
const IX=100;const DY=z=>1.2+.006*z*z;
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'C0');
 for(const [i,f] of[[2,'C1'],[6,'C2'],[9,'C3'],[13,'C4'],[17,'C5'],[26,'C6'],[28,'C7'],[31,'C7b'],[34,'C8'],[39,'C9'],[45,'C10'],[50,'C11'],[53,'C12'],[56,'C13'],[62,'C14'],[65,'C15'],[69,'C15b'],[74,'C16'],[76,'C17'],[79,'C18'],[83,'C19'],[92,'C20'],[97,'C21']])add(w(i)-.1,f);
 add(w(100)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],130,590),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
const L=p=>M4.xp(SHM,p);const D=(x,z)=>L([x,DY(z),z]);
function gulls(VP,t){O.save();O.strokeStyle='#1a1a22';O.lineCap='round';O.lineJoin='round';
  for(let i=0;i<6;i++){const r=16+i*4,a=t*(.22+i*.03)+i*1.9;const p=[OX+Math.cos(a)*r,18+Math.sin(t*.7+i)*2+i,Math.sin(a)*r];const q=toScr(VP,p);if(q[2]<1)continue;
   const sz=focal()*.6/q[2];if(sz<2||sz>80)continue;const f=Math.sin(t*8+i*2)*.6;O.lineWidth=Math.max(1.5,sz*.18);O.beginPath();O.moveTo(q[0]-sz,q[1]-sz*f*.6);O.quadraticCurveTo(q[0]-sz*.45,q[1]-sz*.5,q[0],q[1]);O.quadraticCurveTo(q[0]+sz*.45,q[1]-sz*.5,q[0]+sz,q[1]-sz*f*.6);O.stroke()}O.restore()}
function spray(t,a){O.save();for(let i=0;i<40;i++){const ph=(t*.5+rnd(i))%1;O.fillStyle=`rgba(255,255,255,${.25*a*(1-ph)})`;O.beginPath();O.arc(rnd(i*3)*720+Math.sin(t+i)*20,1280-ph*500-rnd(i*5)*200,2+rnd(i*7)*3,0,7);O.fill()}O.restore()}
function sepia(a=.55){O.save();O.globalCompositeOperation='color';O.globalAlpha=a;O.fillStyle='#9a7040';O.fillRect(0,0,720,1280);O.restore();O.save();O.globalCompositeOperation='multiply';O.fillStyle='rgba(255,236,200,.5)';O.fillRect(0,0,720,1280);O.restore();
  O.save();O.strokeStyle='rgba(40,25,10,.25)';O.lineWidth=1;for(let i=0;i<14;i++){const x=rnd(i*3+Math.floor(ENV.time*8))*720;O.beginPath();O.moveTo(x,0);O.lineTo(x+rnd(i)*8,1280);O.stroke()}O.restore()}
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;let groups=['oc'];
  for(const k of['contract','log','slate','shaft','glassNight'])W[k].visible=false;W.glassDay.visible=true;
  let post={};const wa=Math.sin(t*1.5)*.7+Math.sin(t*.43)*.5;
  SHM=placeBrig(OX,0,0,t,1,wa);placeDG(OX-26,-38,.55,t);W.yawl.M=M4.chain(M4.T(OX+9,Math.sin(t*1.3)*.2,-26),M4.RY(.7+Math.sin(t*.3)*.2),M4.RZ(Math.sin(t*1.1)*.08));
  const oc=(p,o={})=>{groups=['oc'];setEnv(p,Object.assign({fogD:.0065},o));ENV.sc=o.sc||[OX,4,0];ENV.sr=o.sr||16;post.oc=1};
  const intFx=()=>{W.hang.M=M4.chain(M4.T(IX,3.9,0),M4.RZ(Math.sin(t*1.3)*.12),M4.RX(Math.sin(t*1.1)*.06));drawClock(t);updTex(TX.clock,CLOCK);post.int=1};
  const intDay=(o={})=>{intFx();groups=['int'];setEnv('day',Object.assign({ld:norm([.15,.55,-1]),sun:[1.5,1.45,1.35],sky:[.6,.56,.52],gnd:[.4,.32,.28],fogD:0,ptCol:[.45,.32,.18],pt:[IX+.1,1.4,.25],ptR:5},o));ENV.sc=[IX,1.5,0];ENV.sr=6};
  const hold=(o={})=>{groups=['hold'];const fl=.9+.1*Math.sin(t*17)*Math.sin(t*5);setEnv('night',Object.assign({ld:norm([.1,.9,.3]),sun:[.55,.55,.5],sky:[.3,.26,.22],gnd:[.16,.13,.1],fog:[.03,.02,.015],fogD:.035,ptCol:[1.5*fl,.95*fl,.45*fl],pt:[HX-.4,2.4,4.6],ptR:13},o));ENV.sc=[HX,1,0];ENV.sr=9;post.hold=1};
  const DS=(x,z)=>{const p=D(x,z);return[p[0],p[1],p[2]]};
  if(id==='C0'){oc('day',{sr:30});camMove([OX+70,40,85],[OX+34,16,42],[OX,6,0],[OX,5,0],U,46);post.gull=1;
    post.c=()=>{callout('1872',w(0),t,360,290,160,{dur:2.4,cols:SEA})}}
  else if(id==='C1'){oc('day');camMove([OX+20,1.6,14],[OX+17,2.6,2],[OX,5,2],[OX,6,-1],U,48);post.gull=1;post.spray=1;
    post.c=()=>callout('АТЛАНТИКА',w(3),t,360,280,80,{dur:2,cols:SEA})}
  else if(id==='C2'){oc('day',{sc:[OX,2,-8],sr:6});camMove(L([1.9,3.8,-5.2]),L([1.4,3.5,-5.9]),L([0,2.5,-8]),L([0,2.5,-8]),U,48);
    post.c=()=>callout('САМ?',w(8),t,360,290,130,{cols:RED})}
  else if(id==='C3'){oc('day',{sc:[OX,2,0],sr:12});camMove(L([.6,18,-7]),L([.4,15.5,-4]),L([0,1.5,4]),L([0,1.5,3]),U,52);
    post.c=()=>{callout('НИ ДУШИ',w(11),t,360,280,100,{cols:RED})}}
  else if(id==='C4'){oc('day',{sc:[OX,2,-8],sr:8});camMove(L([4.5,3.4,-16]),L([1.6,2.5,-13.2]),L([0,2.1,-9]),L([0,2.05,-9]),U,48);
    post.c=()=>callout('«МАРИЯ СЕЛЕСТА»',w(15),t,360,270,52,{cols:['#fff6b0','#ffcf3a','#f29a14']})}
  else if(id==='C5'){oc('day',{sc:[OX,2,0],sr:9});camMove(L([2.2,3.5,8.5]),L([1.7,3.1,6.6]),L([-.4,2.4,-1.5]),L([-.4,2.3,-1.5]),U,50);
    const fr=t>w(25)-.05;spr('d1','dg1',{mood:fr?'scared':'worried',t,look:[-.3,0],pose:fr?'down':'hold',obj:fr?null:'lantern'},DS(-1.0,.6),1.85);spr('d2','dg2',{mood:fr?'scared':'neutral',t,look:[.3,0]},DS(.7,-.5),1.85);spr('d3','dg3',{mood:fr?'scared':'worried',t,look:[0,0]},DS(-.2,-2.0),1.85);
    post.c=()=>{callout('С «ДЕИ ГРАЦИИ»',w(19),t,360,250,50,{dur:2.4,cols:SEA});callout('ЗАМЕРЛИ',w(25),t,360,260,78,{cols:RED})}}
  else if(id==='C6'){oc('day',{sc:[OX,8,3],sr:12});camMove(L([2.4,2.3,1.0]),L([2.6,2.1,2.4]),L([0,10.5,5]),L([-.4,11,5]),U,60);
    post.c=()=>callout('ПАРУСА ПОДНЯТЫ',w(26),t,360,1000,62,{cols:GRN,rot:.04})}
  else if(id==='C7'){intDay();camMove([IX+.6,1.75,3.4],[IX-.3,1.6,2.6],[IX-3.4,1.6,-2.0],[IX-3.6,1.5,-2.0],U,50);
    spr('d1','dg1',{mood:'worried',pose:'hold',obj:'lantern',t,look:[-.8,0]},[IX-1.6,0,-.6],1.85);
    post.c=()=>callout('ОДЕЖДА',w(30),t,360,260,90,{cols:SEA})}
  else if(id==='C7b'){intDay();camMove([IX-.7,.9,4.2],[IX-1.1,.7,3.7],[IX-2.3,.25,2.6],[IX-2.4,.2,2.6],U,48);
    post.c=()=>{callout('ИГРУШКИ',w(31),t,360,260,90,{cols:['#ffe0f0','#ff8ab8','#c83a7a']});tag('ДОЧКИ',[IX-2.6,.9,2.4],w(32),t,40)}}
  else if(id==='C8'){hold({pt:[HX,2.2,5.6]});camMove([HX+1.6,1.7,5.3],[HX+1.3,1.5,5.6],[HX-1.6,.5,6.8],[HX-1.5,.5,6.8],U,52);
    post.c=()=>{callout('НА 6 МЕСЯЦЕВ',w(37),t,360,270,76,{cols:GRN})}}
  else if(id==='C9'){hold();camMove([HX-1.3,2.4,7.5],[HX-1.5,2.0,5.4],[HX-.4,.7,-6],[HX-.5,.6,-6],U,52);
    post.c=()=>{callout('1700',w(40),t,360,260,140);tag('СПИРТ',[HX-1.1,1.6,1],w(42),t,44,{dur:1.6})}}
  else if(id==='C10'){intDay({sun:[1.1,1.0,.95]});camMove([IX+1.3,1.65,1.9],[IX+.8,1.5,1.3],[IX,.85,0],[IX,.85,0],U,48);
    spr('d2','dg2',{mood:'worried',t,look:[0,.5],pose:'table'},[IX+.2,0,-1.25],1.85);
    post.c=()=>{if(t<w(47)-.05)callout('НИ КРОВИ',w(45),t,360,250,90,{cols:RED});else callout('НИ ДРАКИ',w(47),t,360,250,90,{cols:RED})}}
  else if(id==='C11'){oc('day',{sc:[OX,2,-9],sr:7});camMove(L([5.5,3.8,-14.5]),L([3.2,3.3,-12.6]),L([0,2.6,-9.6]),L([0,2.5,-9.7]),U,48);
    post.c=()=>{callout('ШЛЮПКИ НЕТ',w(52),t,360,270,68,{cols:RED})}}
  else if(id==='C12'){oc('day',{sun:[1.0,1.0,1.05],sc:[OX,2,1],sr:10});camMove(L([5.2,7.5,4.5]),L([4.4,6.6,2.5]),L([0,1.9,.5]),L([0,1.9,0]),U,50);
    const vis=t<w(55)+.35;const n=clamp(Math.floor((t-w(53)+.2)*12),0,10);if(vis)for(let k=0;k<n;k++){const x=[-1.3,-.4,.5,1.3][k%4]*.9,z=-3+Math.floor(k/4)*2.4+(k%2)*.6;spr('g'+k,'shadow',{t:t+k},DS(x,z),k===2?1.1:1.85,{noShadow:true})}
    post.c=()=>{callout('10',w(54),t,360,270,160,{cols:RED})}}
  else if(id==='C13'){intDay({sun:[1.3,1.15,1.0]});camMove([IX+.1,1.6,6.6],[IX+.1,1.5,5.9],[IX,1.15,.8],[IX,1.1,.8],U,48);
    spr('br','briggs',{mood:'neutral',t},[IX-1.05,0,.8],1.9);spr('sr','sarah',{mood:'happy',t},[IX+.05,0,.9],1.75);spr('so','sophia',{mood:'happy',t,pose:'wave'},[IX+.95,0,1.2],1.05);post.sep=1;
    post.c=()=>{tag('КАПИТАН БРИГГС',[IX-1.05,2.2,.8],w(56),t,34);tag('ЖЕНА САРА',[IX+.05,2.1,.9],w(58),t,34);tag('СОФИ, 2 ГОДА',[IX+.95,1.4,1.2],w(60),t,34)}}
  else if(id==='C14'){oc('day',{sc:[OX,2,0],sr:10});camMove(L([3.2,3.0,5.5]),L([3.0,2.9,-1.5]),L([0,2.3,2.5]),L([0,2.3,-3.5]),U,48);post.sep=1;
    ['mate','dg1','dg2','dg3','sailor','john','arthur'].forEach((c,k)=>spr('m'+k,c,{mood:'neutral',t:t+k},DS(k%2?.7:-.5,5-k*1.5),1.8));
    post.c=()=>callout('+7 МАТРОСОВ',w(63),t,360,270,76)}
  else if(id==='C15'||id==='C15b'||id==='C16'){intDay({sun:[1.0,.95,.9]});W.slate.visible=true;drawSlate(clamp((t-w(65))/2.4));updTex(TX.slate,SLATE);
    if(id==='C15')camMove([IX+.15,2.3,.8],[IX+.2,1.9,.25],[IX,.85,0],[IX+.2,.85,-.04],U,44);
    else if(id==='C15b')camMove([IX+.28,1.8,.32],[IX+.28,1.65,.18],[IX+.28,.85,-.05],[IX+.28,.85,-.08],U,42);
    else{camMove([IX+.3,1.5,.4],[IX+.6,2.2,1.9],[IX+.2,.85,-.05],[IX,.9,0],U,44)}
    post.c=()=>{if(id==='C15b')callout('ЗА 9 ДНЕЙ',w(70),t,360,250,84,{cols:SEA});if(id==='C16')callout('ВСЁ СПОКОЙНО',w(74),t,360,250,70,{cols:GRN})}}
  else if(id==='C17'){oc('sunset',{sc:[OX,2,1],sr:8});const op=eo(clamp((t-w(77)+.2)/.8));W.hatch.M=M4.chain(SHM,M4.T(0,1.6,2.3),M4.RX(-op*1.9));
    camMove(L([2.7,4.3,5.4]),L([1.9,3.9,4.3]),L([0,1.5,1.3]),L([0,1.4,1.3]),U,50);
    spr('d1','dg1',{mood:'worried',pose:'hold',obj:'lantern',t,look:[0,.6]},DS(-1.1,1.2),1.85);spr('d2','dg2',{mood:'scared',t,look:[0,.6]},DS(1.15,.6),1.85);
    post.c=()=>callout('ТРЮМ',w(78),t,360,260,110,{cols:['#fff6b0','#ffcf3a','#f29a14']})}
  else if(id==='C18'){hold({ptCol:[1.2,.7,.35],pt:[HX+.8,2.2,0]});W.shaft.visible=true;ENV.glowA=.5;camMove([HX-.6,2.4,4.6],[HX-.2,2.0,2.4],[HX+2.2,.8,-2.5],[HX+2.2,.8,-2.8],U,52,.015,t);
    post.c=()=>{W.EMPTY.forEach((p,k)=>{const tk=w(79)+k*.13;if(t>tk)tag(String(k+1),p,tk,t,36,{cols:RED})});callout('ПУСТЫЕ',w(82),t,360,250,110,{cols:RED})}}
  else if(id==='C19'){oc('fog',{sc:[OX,2,-20],sr:20});W.brig.visible=W.brigDeck.visible=W.name.visible=W.wheel.visible=W.hatch.visible=W.hole.visible=false;W.dg.visible=false;
    camMove([OX+4,1.8,-6],[OX+6.5,1.4,-19],[OX+9,.4,-26],[OX+9,.3,-26],U,46);
    post.c=()=>{callout('НЕ НАШЛИ',w(87),t,360,270,100,{cols:['#ffffff','#c8d0da','#7a8696']})}}
  else if(id==='C20'){oc('night',{sc:[OX,2,0],sr:16,fogD:.012});W.dg.visible=false;const a=lerp(.4,1.1,U);camMove([OX+Math.sin(a)*24,5,Math.cos(a)*24],[OX+Math.sin(a+.3)*21,4.5,Math.cos(a+.3)*21],[OX,5,0],[OX,5,0],0,48);CAM.eye=[OX+Math.sin(a)*23,4.8,Math.cos(a)*23];
    post.c=()=>{callout('10 ЧЕЛОВЕК',w(93),t,360,260,86,{cols:RED,dur:w(95)-w(93)});callout('ПОЧЕМУ?',w(95),t,360,260,110,{cols:RED})}}
  else{oc('night',{sc:[OX,2,0],sr:16,fogD:.01});W.dg.visible=false;const k=id==='END'?1:U;camMove([OX+18,9,26],[OX+60,55,90],[OX,4,0],[OX,2,0],id==='END'?1:U*.8,50);post.end=id==='END'}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  if(groups[0]==='oc')sky(VP);else{O.fillStyle='#000';O.fillRect(0,0,720,1280)}
  O.drawImage(glc,0,0,720,1280);
  if(post.gull)gulls(VP,t);
  if(post.int||post.hold)dust(t);
  bloom(ENV.preset==='night'||post.hold?.5:.3);grade();
  if(post.sep)sepia();
  if(u<.16&&t>.2)punch(u/.16);
  if(post.spray)spray(t,1);
  vignette(post.hold?.75:ENV.preset==='night'?.65:.45);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){const p=eo((t-w(100)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.6*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,640);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('ПОЧЕМУ ОНИ',0,-50,70,'#fff',{stroke:12});T2('УШЛИ?',0,40,104,'#ffd83a',{stroke:16});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
