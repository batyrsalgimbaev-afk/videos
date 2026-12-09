/* «Горн» — пионерлагерь у озера Боровое (1986) */
const KEY=new Set(['1986-го','боровое','правило','горн','не','играет','вставай','марат','3:00','подъём','спит','ближе','30','молча','воде','фонарь','пирс','туман','лодку','горнист','без','лица','кричит','обратно','31','лишний','мокрыми','встал','вернулся','озера']);
function caption(t){if(t>w(97)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…]/g,'').replace(/:$/,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],TEAL=['#e8fffa','#8ae8d8','#2a9a8a'],GLD=['#fff6b0','#ffcf3a','#f29a14'],WHT=['#ffffff','#eef4f4','#b8c8c8'];
PRE.night.sky2=['#010407','#041016','#0a2228','#143238'];PRE.night.fog=[.08,.16,.18];PRE.night.water=.25;
PRE.dawn.water=.15;PRE.dawn.sky2=['#5a6a8a','#9aa8c0','#e8c8b8','#f8dcc0'];PRE.dawn.fog=[.82,.8,.82];
let SHOTS=null,LVP=null;
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'L0');
 for(const [i,f] of[[2,'L1'],[6,'L2'],[14,'L2b'],[18,'L3'],[25,'L4'],[31,'L5'],[33,'L6'],[38,'L7'],[40,'L8'],[48,'L9'],[54,'L10'],[56,'L11'],[65,'L12'],[68,'L12b'],[70,'L13'],[72,'L14'],[78,'L14b'],[82,'L15'],[86,'L15b'],[87,'L16'],[92,'L17']])add(w(i)-.1,f);
 add(w(97)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],150,570),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function grain(a=.06){O.save();for(let i=0;i<300;i++){O.fillStyle=`rgba(255,255,255,${a*rnd(i+Math.floor(ENV.time*24)*7)})`;O.fillRect(rnd(i*3+Math.floor(ENV.time*24))*720,rnd(i*7+Math.floor(ENV.time*24))*1280,2,2)}O.restore()}
function mist(t,a=.35,y0=560,col='170,205,205'){O.save();for(let i=0;i<14;i++){const x=((rnd(i)*1100+t*(10+rnd(i*3)*14))%1100)-200,y=y0+rnd(i*5)*520,r=160+rnd(i*7)*160;const g=O.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a*.5})`);g.addColorStop(1,`rgba(${col},0)`);O.fillStyle=g;O.fillRect(x-r,y-r,2*r,2*r)}O.restore()}
function fireflies(t){O.save();O.globalCompositeOperation='screen';for(let i=0;i<22;i++){const x=(rnd(i)*720+Math.sin(t*.7+i)*40),y=500+rnd(i*3)*600+Math.cos(t*.9+i*2)*30,a=.5+.5*Math.sin(t*3+i);O.fillStyle=`rgba(220,255,160,${.6*a})`;O.shadowColor='#d8ff90';O.shadowBlur=12;O.beginPath();O.arc(x,y,2.5,0,7);O.fill()}O.restore()}
function hornWaves(t,t0,x,y,col='255,230,150'){const u=t-t0;if(u<0||u>2.5)return;O.save();O.lineWidth=6;for(let k=0;k<4;k++){const p=((u*1.4+k/4)%1);O.strokeStyle=`rgba(${col},${(1-p)*.8})`;O.beginPath();O.arc(x,y,20+p*220,-.9,.9);O.stroke()}O.restore()}
const KIDS=['kid1','kid2','kid3','kid4','kid1','kid3','kid2','kid4'];
function bedPos(s,i){return[DX+s*2.6,-5.6+i*2.6]}
function sleepers(t,o={}){let n=0;for(const s of[-1,1])for(let i=0;i<5;i++){const [x,z]=bedPos(s,i);const up=o.up?ease(clamp((t-o.up-n*.08)/.5))*.42:0;
  spr('s'+n,KIDS[n%8],Object.assign({mood:up>0?'neutral':'sleep',t:t+n,zzz:up>0?0:(n%3===0?1:0),blink:0,look:[0,0]},o.st||{}),[x+s*.25,.06+up,z],1.35);n++}}
function line(t,o={}){const N=o.n||8;for(let i=0;i<N;i++){const p=o.path(i);spr('w'+i,KIDS[i%8],Object.assign({mood:'neutral',t:t+i*.4,blink:0,look:[0,0]},o.walk!==false?{walk:t*1.3+i*.37}:{},o.st||{}),p,1.35)}}
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;let groups=['lg'];let post={};
  const boatZ=t<w(33)?-60:t<w(54)?-42:-31.5;placeBoat(LX+1.6,boatZ,0,t);
  const lg=(p='night',o={})=>{groups=['lg'];setEnv(p,Object.assign({fogD:p==='night'?.03:.02,emis:1.3},o));if(p==='night'&&!o.noLamp){ENV.pt=o.pt||[LX-2,3.4,7];ENV.ptCol=o.ptCol||[1.0,.9,.7];ENV.ptR=o.ptR||14}ENV.sc=o.sc||[LX,1,0];ENV.sr=o.sr||16;post.lg=1;post.night=p==='night'};
  const dm=(o={})=>{groups=['dm'];setEnv('night',Object.assign({ld:norm([-.9,.5,.2]),sun:[.45,.6,.85],sky:[.3,.36,.48],gnd:[.06,.07,.09],fogD:0,pt:[DX,2.6,0],ptCol:[0,0,0],ptR:8},o));ENV.sc=[DX,1,0];ENV.sr=8;post.dm=1};
  const bug=(o={})=>spr('bg','bugler',Object.assign({mood:'neutral',pose:'face',obj:'horn',t},o),[LX+1.6,.28,boatZ-.2],1.75,{noShadow:false});
  const MP=(s,p,h=1.85)=>spr('m','marat',Object.assign({mood:'neutral',t},s),p,h);
  if(id==='L0'){lg('night',{sr:40,fogD:.012});camMove([LX+30,26,-70],[LX+14,10,-34],[LX-4,1,10],[LX-3,1.5,8],U,48);post.mist=.4;
    post.c=()=>{callout('ЛЕТО',w(0),t,360,250,90,{cols:TEAL,dur:1.2});callout('1986',w(1),t,360,300,150,{cols:GLD})}}
  else if(id==='L1'){lg('night',{sc:[LX+12,2,16],sr:14,pt:[LX+8,3.4,10]});camMove([LX+12.6,1.7,31],[LX+12.3,1.9,27],[LX+12,3.4,12],[LX+11.6,3.0,8],U,50);post.ff=1;
    post.c=()=>tag('ОЗЕРО БОРОВОЕ',[LX+12,5.6,18],w(4),t,48,{cols:TEAL})}
  else if(id==='L2'||id==='L2b'){lg('night',{sc:[LX-6,1.5,10],sr:5,pt:[LX-6,3.2,9.6],ptCol:[1.3,1.05,.7],ptR:6});
    const p=id==='L2'?clamp((t-w(9))/(w(13)-w(9)+.3))*25/48:25/48+23/48*clamp((t-w(14))/(w(17)-w(14)+.4));drawLNote(p);updTex(TX.lnote,LNOTE);
    if(id==='L2')camMove([LX-5.6,1.7,7.6],[LX-5.9,1.65,9.4],[LX-6,1.6,11],[LX-6,1.65,11],U,48);else camMove([LX-6.0,1.66,9.7],[LX-6.0,1.65,9.9],[LX-6,1.65,11],[LX-6,1.65,11],U,46);
    post.moth=1;post.c=()=>{if(id==='L2b')callout('НЕ ВСТАВАЙ',w(16),t,360,1080,78,{cols:RED})}}
  else if(id==='L3'){lg('night',{sc:[LX-6,1,9.6],sr:6,pt:[LX-6,3.2,9.4],ptCol:[1.3,1.05,.7],ptR:7});MP({mood:t<w(21)?'laugh':'smug',pose:t<w(21)?'shrug':'hold',obj:t<w(21)?null:'mug',tilt:Math.sin(t*12)*.04},[LX-5.2,.55,9.8]);
    camMove([LX-3.4,1.6,5.8],[LX-4.0,1.55,6.6],[LX-5.2,1.4,9.8],[LX-5.2,1.45,9.8],U,48);post.c=()=>{tag('МАРАТ',[LX-5.2,2.6,9.8],w(19),t,52,{cols:GLD});callout('ХА-ХА',w(20),t,520,330,70,{burst:'#fff',cols:GLD,dur:1.3})}}
  else if(id==='L4'){lg('night',{fogD:.03,noLamp:1});camMove([LX-1,1.2,-6.5],[LX-.6,1.3,-8],[LX+2,1.6,-40],[LX+1.6,1.8,-40],U,50);post.mist=.6;
    post.c=()=>{callout('3:00',w(26),t,360,260,130,{cols:RED});hornWaves(t,w(29)-.1,420,560);if(t>w(29))callout('ТУ-ТУ-ТУУУ',w(29),t,400,420,54,{cols:GLD,dur:1.6})}}
  else if(id==='L5'){dm();sleepers(t);camMove([DX-.4,1.4,3.0],[DX-.6,1.3,2.2],[DX-2.4,.7,-2.5],[DX-2.4,.7,-3],U,50);post.c=()=>callout('НОЧЬ 1',w(31),t,360,260,90,{cols:TEAL})}
  else if(id==='L6'){lg('night',{fogD:.04,noLamp:1});bug({});camMove([LX,1.5,-11],[LX+.3,1.4,-15],[LX+1.6,1.2,-42],[LX+1.6,1.3,-42],U,48);post.mist=.55;
    post.c=()=>{callout('НОЧЬ 2',w(33),t,360,250,90,{cols:RED,dur:w(36)-w(33)});hornWaves(t,w(36)-.2,470,600,'255,200,150');if(t>w(36))callout('БЛИЖЕ',w(37),t,360,330,80,{cols:RED})}}
  else if(id==='L7'){dm({sun:[.2,.3,.45]});sleepers(t,{up:w(38)});camMove([DX-.6,1.1,3.2],[DX-.4,1.05,2.4],[DX-2.6,.9,-1.6],[DX-2.6,.95,-2],U,48,.008,t);
    post.c=()=>callout('СКРИП',w(38),t,360,280,90,{cols:WHT,rot:.08})}
  else if(id==='L8'){lg('night',{sc:[LX-2,1,2],sr:12});line(t,{path:i=>{const s=clamp((t-w(40))*.55-i*.42+1.2,0,6);return[LX-5+i%2*.6+s*.9,.31,9.4-s*2.4]}});camMove([LX+2.5,1.6,-1],[LX+2,1.8,-2],[LX-3,.8,6],[LX-2,.8,3.5],U,50);post.ff=1;
    post.c=()=>{callout('30',w(40),t,360,260,150,{cols:GLD,dur:1.4});callout('МОЛЧА',w(44),t,360,1090,72,{cols:WHT})}}
  else if(id==='L9'){const mp=[lerp(LX-3,LX+.2,U),.31,lerp(6,-4.5,U)];lg('night',{sc:mp,sr:8,pt:add(mp,[.3,1.3,.2]),ptCol:[1.5,1.2,.6],ptR:9});MP({mood:'scared',pose:'hold',obj:'lantern',walk:t*2.4,sweat:1,look:[0,-.3]},mp);
    camMove(add(mp,[2.2,1.3,-3.2]),add(mp,[1.6,1.2,-2.6]),add(mp,[0,1.1,0]),add(mp,[0,1.1,0]),U,52,.03,t);post.c=()=>callout('ФОНАРЬ',w(50),t,360,260,70,{cols:GLD})}
  else if(id==='L10'){lg('night',{fogD:.05,noLamp:1,sc:[LX,1,-18],sr:12});camMove([LX-7,3.5,-2],[LX-5,2.8,-5],[LX,.6,-20],[LX+.5,.6,-22],U,50);post.mist=.8;
    line(t,{walk:false,n:6,path:i=>[LX-.75+i*.3,.69,-25.3-(i%2)*.4],st:{noface:1}});post.c=()=>{callout('ПИРС',w(54),t,360,260,100,{cols:TEAL,dur:w(55)-w(54)});callout('ТУМАН',w(55),t,360,260,100,{cols:WHT})}}
  else if(id==='L11'){lg('night',{fogD:.04,noLamp:1,sc:[LX,1,-26],sr:8,pt:[LX,2,-20],ptCol:[.9,.75,.5],ptR:7});line(t,{walk:false,n:6,path:i=>[LX-.75+i*.3,.69,-25.3-(i%2)*.4],st:{noface:1}});bug({});
    camMove([LX-.2,1.4,-19.5],[LX-.1,1.3,-21],[LX+.5,1.1,-30],[LX+1,1.1,-31],U,48);post.mist=.6;post.c=()=>callout('СМОТРЯТ НА ЛОДКУ',w(62),t,360,260,58,{cols:WHT})}
  else if(id==='L12'||id==='L12b'){lg('night',{fogD:.03,noLamp:1,sc:[LX+1.6,1,boatZ],sr:5,pt:[LX+1.6,2.2,boatZ+2.5],ptCol:[.9,1.0,1.0],ptR:6});bug({look:[0,0]});
    if(id==='L12')camMove([LX+2.6,1.3,boatZ+6],[LX+2.2,1.4,boatZ+4.4],[LX+1.6,1.0,boatZ],[LX+1.6,1.1,boatZ],U,46);else camMove([LX+1.75,1.55,boatZ+1.9],[LX+1.7,1.55,boatZ+1.4],[LX+1.6,1.48,boatZ-.2],[LX+1.6,1.48,boatZ-.2],U,42,.006,t);
    post.mist=.4;post.red=id==='L12b';post.c=()=>{if(id==='L12')callout('ГОРНИСТ',w(67),t,360,260,90,{cols:GLD});else callout('БЕЗ ЛИЦА',w(68),t,360,250,110,{cols:RED})}}
  else if(id==='L13'){lg('night',{fogD:.03,sc:[LX,1,-20],sr:6,pt:[LX+.3,1.8,-19.3],ptCol:[1.5,1.2,.6],ptR:7});MP({mood:'scared',pose:'up',obj:'lantern',sweat:1},[LX,.69,-19.5]);
    camMove([LX+.5,1.7,-22.3],[LX+.35,1.65,-21.6],[LX,1.55,-19.5],[LX,1.6,-19.5],U,46,.05,t);post.c=()=>callout('А-А-А!',w(70),t,360,290,110,{burst:'#fff',cols:RED})}
  else if(id==='L14'){lg('night',{fogD:.035,noLamp:1,sc:[LX,1,-23],sr:7,pt:[LX,2,-20],ptCol:[1.2,1.0,.6],ptR:8});const turn=t>w(73)+.2;
    line(t,{walk:t>w(75),n:6,path:i=>[LX-.75+i*.3,.69,-25.3-(i%2)*.4+(t>w(75)?(t-w(75))*.9:0)],st:{noface:turn?0:1,mood:'happy'}});camMove([LX+.3,1.3,-19.6],[LX+.2,1.2,-20.4],[LX,1.0,-25],[LX,1.0,-25],U,48);
    post.mist=.4;post.c=()=>callout('СПОКОЙНО',w(75),t,360,260,80,{cols:WHT})}
  else if(id==='L14b'){lg('night',{fogD:.03,sc:[LX,1,-10],sr:14});line(t,{n:8,path:i=>[LX-.5+(i%2)*.7,.69,lerp(-22,-8,clamp(U*.9))-Math.floor(i/2)*1.1]});MP({mood:'scared',pose:'hold',obj:'lantern'},[LX+.4,.69,-24]);
    camMove([LX-6,5,-3],[LX-5,5.5,-5],[LX,.5,-14],[LX,.5,-16],U,50);post.mist=.5;post.c=()=>callout('БУДТО НИЧЕГО',w(78),t,360,1090,60,{cols:WHT})}
  else if(id==='L15'||id==='L15b'){lg('dawn',{fogD:.02,sc:[LX+4,1,4],sr:10});const n=id==='L15'?8:9;
    for(let i=0;i<n;i++){const wt2=i===8;spr('r'+i,wt2?'wet':KIDS[i],{mood:wt2?'happy':'neutral',t:t+i,drip:wt2,look:[0,0]},[LX-1.2+i*.75,.31,4.2],1.35)}
    MP({mood:id==='L15'?'neutral':'scared',pose:'point',t,look:[-.5,0]},[LX+3.0,.31,7.2]);
    if(id==='L15')camMove([LX+5.8,1.7,10.5],[LX+5.2,1.6,9.6],[LX+1.8,.9,4.2],[LX+2.2,.9,4.2],U,50);else camMove([LX+6.2,1.3,7.4],[LX+6.0,1.25,6.6],[LX+5.2,.85,4.2],[LX+5.2,.85,4.2],U,48,.01,t);
    post.c=()=>{if(id==='L15'){const k=Math.floor(clamp((t-w(84))/1.6)*3);callout(['28','29','30'][Math.min(2,k)],w(84)+k*.55,t,360,270,120,{cols:GLD,dur:.55})}else callout('31',w(86),t,360,270,170,{cols:RED,burst:'#fff'})}}
  else if(id==='L16'||id==='L17'){lg('dawn',{fogD:.02,sc:[LX+4.8,1,4.2],sr:5});spr('r8','wet',{mood:'happy',t,drip:1,look:[id==='L17'?0:-.4,0]},[LX+4.8,.31,4.2],1.35);
    if(id==='L16')camMove([LX+5.6,1.2,6.4],[LX+5.3,1.15,5.6],[LX+4.8,.95,4.2],[LX+4.8,1.0,4.2],U,46);else camMove([LX+4.85,1.05,5.0],[LX+4.82,1.04,4.8],[LX+4.8,1.03,4.2],[LX+4.8,1.03,4.2],U,40,.004,t);
    post.c=()=>{if(id==='L16')callout('ЛИШНИЙ',w(87),t,360,250,100,{cols:RED});else callout('«А ЗАЧЕМ ТЫ ВСТАЛ?»',w(93),t,360,250,52,{cols:WHT})}}
  else{lg('dawn',{fogD:.025,sc:[LX+1.6,1,-31],sr:8});camMove([LX+4,3.2,-20],[LX+3.6,2.8,-22.5],[LX+1.6,.6,-31.5],[LX+1.6,.6,-31.5],U,48);post.mist=.5;post.end=1}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  if(groups[0]==='lg')sky(VP);else{O.fillStyle='#000';O.fillRect(0,0,720,1280)}
  O.drawImage(glc,0,0,720,1280);
  if(post.mist)mist(t,post.mist,post.night?520:420,post.night?'150,195,195':'235,230,235');
  if(post.ff)fireflies(t);
  bloom(post.night||post.dm?.55:.3);grade();
  if(post.red){O.save();O.globalCompositeOperation='multiply';O.fillStyle='rgba(255,140,140,.4)';O.fillRect(0,0,720,1280);O.restore()}
  if(u<.16&&t>.2)punch(u/.16);
  grain(.05);vignette(post.night||post.dm?.65:.45);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){const p=eo((t-w(97)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.55*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,620);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('КТО ВЕРНУЛСЯ',0,-50,72,'#fff',{stroke:12});T2('С ОЗЕРА?',0,45,100,'#ffd83a',{stroke:16});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
