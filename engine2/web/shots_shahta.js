/* «Не свисти» — шахта под Карагандой, 1987 */
const KEY=new Set(['караганда','1987','правило','свистеть','никогда','штрека','три','бегите','денис','смеётся','600','метров','свистит','тишина','тук','клети!»','бегут','рушится','кровля','живы','спасибо»','бледнеет','52-м','12','достали','постучал','закрытого']);
function caption(t){if(t>w(97)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…:]/g,'').toUpperCase();const k=KEY.has(cur[0].replace(/[.,?:]/g,'').toLowerCase())||KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],GRN=['#e8ffd0','#8ad84a','#3a8a1a'],GLD=['#fff6b0','#ffcf3a','#f29a14'],WHT=['#ffffff','#f0f0f0','#c8c8d0'],GRY=['#e0e0e0','#a0a0a8','#606068'];
let SHOTS=null,LVP=null;
const CUTS=[3,9,13,14,22,26,29,34,39,40,48,52,58,63,68,70,80,83,88];
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'M0');CUTS.forEach((i,k)=>add(w(i)-.1,'M'+(k+1)));add(w(97)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*37.3)*shake,Math.sin(t*41.1)*shake*.7,Math.cos(t*36.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*35.1)*shake*.5,Math.cos(t*38.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],170,550),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function snow(t,a=1){O.save();O.fillStyle=`rgba(255,255,255,${.75*a})`;for(let i=0;i<120;i++){const x=(rnd(i)*800+t*(20+rnd(i*3)*30)+Math.sin(t+i)*20)%800-40,y=(rnd(i*5)*1400+t*(60+rnd(i*7)*80))%1400-60;O.beginPath();O.arc(x,y,1.5+rnd(i*9)*3,0,7);O.fill()}O.restore()}
function notes(p,t,t0){if(!LVP)return;const q=toScr(LVP,p);const u=t-t0;if(u<0||u>2)return;O.save();for(let i=0;i<5;i++){const v=u-i*.22;if(v<0)continue;const x=q[0]+v*120+Math.sin(v*6+i)*20,y=q[1]-v*160;O.globalAlpha=clamp(1-v/1.4);
  O.fillStyle='#ffe890';O.strokeStyle='#111';O.lineWidth=4;O.beginPath();O.ellipse(x,y,13,10,-.4,0,7);O.fill();O.stroke();O.beginPath();O.moveTo(x+11,y-4);O.lineTo(x+11,y-46);O.lineTo(x+30,y-38);O.stroke()}O.restore()}
function noNote(t,t0){const u=t-t0;if(u<0)return;const p=eo(u/.25);O.save();O.translate(590,1060);O.scale(p*.8,p*.8);O.fillStyle='#ffe890';O.strokeStyle='#111';O.lineWidth=7;O.beginPath();O.ellipse(-10,30,34,26,-.4,0,7);O.fill();O.stroke();
  O.beginPath();O.moveTo(20,20);O.lineTo(20,-80);O.lineTo(70,-60);O.stroke();O.strokeStyle='#e8302a';O.lineWidth=16;O.beginPath();O.arc(0,0,90,0,7);O.stroke();O.beginPath();O.moveTo(-64,-64);O.lineTo(64,64);O.stroke();O.restore()}
function depth(t,t0){const u=t-t0;if(u<0)return;const d=Math.round(lerp(0,600,eo(u/1.6)));O.save();O.translate(600,320);O.fillStyle='rgba(10,10,12,.75)';O.strokeStyle='#ffcf3a';O.lineWidth=5;O.fillRect(-70,-220,110,440);O.strokeRect(-70,-220,110,440);
  for(let i=0;i<=10;i++){O.fillStyle='#ffcf3a';O.fillRect(-70,-220+i*44,i%5?18:34,4)}const y=-220+440*d/600;O.fillStyle='#ff4a3a';O.beginPath();O.moveTo(-10,y);O.lineTo(30,y-16);O.lineTo(30,y+16);O.closePath();O.fill();O.restore();
  T2('−'+d+' М',470,330+440*d/600-220+20,46,'#ffcf3a',{stroke:9})}
function beams(t,list,a=1){O.save();O.globalCompositeOperation='screen';for(const [p,dir] of list){if(!LVP)continue;const q=toScr(LVP,p);if(q[2]<.1)continue;const ang=dir;const L=900,W2=.22;
  const g=O.createRadialGradient(q[0],q[1],5,q[0],q[1],L);g.addColorStop(0,`rgba(255,240,190,${.45*a})`);g.addColorStop(1,'rgba(255,240,190,0)');O.fillStyle=g;O.beginPath();O.moveTo(q[0],q[1]);
  O.lineTo(q[0]+Math.cos(ang-W2)*L,q[1]+Math.sin(ang-W2)*L);O.lineTo(q[0]+Math.cos(ang+W2)*L,q[1]+Math.sin(ang+W2)*L);O.closePath();O.fill()}O.restore()}
function rocksFall(t,t0,a=1){const u=t-t0;if(u<0||u>2.6)return;O.save();for(let i=0;i<40;i++){const st=rnd(i)*1.2;const v=u-st;if(v<0)continue;const x=rnd(i*3)*720,y=-60+v*v*900;if(y>1340)continue;const r=10+rnd(i*5)*34;
  O.fillStyle=['#2a2a2e','#3a3a3e','#1e1e22'][i%3];O.strokeStyle='#000';O.lineWidth=3;O.beginPath();for(let k=0;k<7;k++){const b=k/7*6.28+v*3;O.lineTo(x+Math.cos(b)*r*(.7+rnd(i+k)*.4),y+Math.sin(b)*r*(.7+rnd(i*2+k)*.4))}O.closePath();O.fill();O.stroke()}O.restore()}
function dustCloud(t,t0,a=1){const u=t-t0;if(u<0)return;O.save();for(let i=0;i<26;i++){const r=80+u*(120+rnd(i)*120);const x=360+(rnd(i*3)-.5)*600*Math.min(1,u*.8+.3),y=700+(rnd(i*5)-.5)*500;
  O.fillStyle=`rgba(90,84,78,${clamp(.28-u*.09)*a})`;O.beginPath();O.arc(x,y,r,0,7);O.fill()}O.restore()}
function dustFall(t,a=1){O.save();O.fillStyle=`rgba(200,190,170,${.5*a})`;for(let i=0;i<70;i++){const x=rnd(i)*720,y=(rnd(i*3)*1280+t*(100+rnd(i*5)*200))%1280;O.fillRect(x,y,2,2+rnd(i*7)*5)}O.restore()}
function bigNum(txt,t,t0,y,cols){const u=t-t0;if(u<0)return;callout(txt,t0,t,360,y,190,{cols,rot:0})}
const BR=[MX-.4,0,-16],DN=[MX+.6,0,-18.6],M1=[MX+1.0,0,-15.2],M2=[MX-.9,0,-19.4];
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;let groups=['mn'];let post={};
  W.eyes.visible=false;W.rubble.visible=t>w(61)+.2;W.pick.visible=t>w(61)+.2;W.boards.M=M4.I();W.shaftW.M=M4.I();
  const mn=(o={})=>{groups=['mn'];setEnv('mine',Object.assign({emis:1.3,pt:[MX,2.6,-16],ptCol:[1.6,1.4,1.0],ptR:9,sprTint:[.86,.82,.78]},o));ENV.sc=o.sc||[MX,1,-16];ENV.sr=o.sr||8};
  const cg=(o={})=>{groups=['cg'];setEnv('mine',Object.assign({emis:1.3,pt:[CGX,2.7,0],ptCol:[1.5,1.3,.95],ptR:6,sprTint:[.9,.86,.8]},o));ENV.sc=[CGX,1,0];ENV.sr=4};
  const sf=(o={})=>{groups=['sf'];setEnv('surf',Object.assign({emis:1.2,pt:[SFX,5,2],ptCol:[1.4,.8,.3],ptR:16},o));ENV.sc=o.sc||[SFX,1,-6];ENV.sr=o.sr||30};
  const lr=(o={})=>{groups=['lr'];setEnv('lamp',Object.assign({emis:1.2,pt:[LRX,3.5,0],ptCol:[.6,.75,.7],ptR:10},o));ENV.sc=[LRX,1,-2];ENV.sr=7};
  const P=(id2,ch,s,pos,h=1.8)=>spr(id2,ch,Object.assign({mood:'neutral',t:t+id2.length},s),pos,h);
  const brigade=(o={})=>{const f=typeof o==='function'?o:()=>o;P('br','brig',Object.assign({look:[.2,0]},f('br')),BR);P('dn','den',Object.assign({look:[-.3,0]},f('dn')),DN);P('m1','mn1',Object.assign({look:[-.5,0]},f('m1')),M1);P('m2','mn2',Object.assign({look:[.5,0]},f('m2')),M2)};
  if(id==='M0'){sf();camMove([SFX+20,6,30],[SFX+9,3,20],[SFX,14,-14],[SFX,12,-14],U,50);post.snow=1;post.c=()=>{callout('КАРАГАНДА',w(0),t,360,240,90,{cols:WHT});callout('1987',w(1),t,360,360,150,{cols:GLD})}}
  else if(id==='M1'){cg();W.shaftW.M=M4.T(0,u*4,0);camMove([CGX+.95,2.05,1.0],[CGX+.85,1.95,.85],[CGX-.4,1.35,-.6],[CGX-.4,1.4,-.6],U,52);
    P('br','brig',{look:[.4,-.1]},[CGX-.5,.08,-.5]);P('dn','den',{look:[-.3,0],mood:'happy'},[CGX+.4,.08,-.75]);P('m1','mn1',{look:[.3,0]},[CGX-.6,.08,.45]);
    post.c=()=>{callout('В ШАХТЕ',w(4),t,360,240,80,{cols:WHT,dur:w(8)-w(4)});callout('ОДНО ПРАВИЛО',w(7),t,360,240,76,{cols:GLD})}}
  else if(id==='M2'){cg();W.shaftW.M=M4.T(0,(t-w(3))*4,0);camMove([CGX+.6,1.8,1.0],[CGX+.45,1.75,.8],[CGX-.5,1.55,-.5],[CGX-.5,1.55,-.5],U,46);P('br','brig',{look:[.6,0],pose:'point',mood:'worried'},[CGX-.5,.08,-.5]);
    post.c=()=>{callout('НЕ СВИСТЕТЬ',w(11),t,360,240,90,{cols:RED});noNote(t,w(11))}}
  else if(id==='M3'){mn({pt:[MX,2.2,1],ptR:12});camMove([MX+.3,1.75,7],[MX+.1,1.6,3.5],[MX,1.4,-30],[MX,1.35,-30],U,50);
    for(const [k,ch,p] of[['a1','brig',[MX-.5,0,-1]],['a2','den',[MX+.6,0,-2.4]],['a3','mn1',[MX-.3,0,-4.2]],['a4','mn2',[MX+.5,0,-5.3]]])P(k,ch,{noface:1,walk:t*1.2},add(p,[0,0,-u*1.2]));
    post.c=()=>callout('НИКОГДА',w(13),t,360,280,120,{cols:RED,burst:'#fff'})}
  else if(id==='M4'){mn({pt:[MX-.6,2.4,-13],ptR:6});camMove([MX+1.7,1.7,-10.8],[MX+1.2,1.6,-12.0],[MX-2,1.5,-14],[MX-2,1.45,-14],U,48);post.dustF=.4;
    post.c=()=>{callout('СТАРЫЙ ШТРЕК',w(17),t,360,230,72,{cols:WHT,dur:w(19)-w(17)});callout('ПОСТУЧАТ',w(19),t,360,230,80,{cols:WHT,dur:w(20)-w(19)});callout('3 РАЗА',w(20),t,360,240,110,{cols:RED,burst:'#fff'})}}
  else if(id==='M5'){mn({sc:BR});camMove([MX+.1,1.75,-13.6],[MX-.1,1.72,-14.2],[MX-.4,1.55,-16],[MX-.4,1.55,-16],U,46);P('br','brig',{mood:'worried',look:[.3,0],pose:'shrug'},BR);
    post.c=()=>{callout('БРОСАЙТЕ ВСЁ',w(22),t,360,230,72,{cols:WHT,dur:w(25)-w(22)});callout('И БЕГИТЕ!',w(25),t,360,240,100,{cols:RED})}}
  else if(id==='M6'){mn({sc:DN,pt:[MX+.6,2.6,-17],ptR:7});camMove([MX+1.5,1.75,-15.2],[MX+1.2,1.7,-16.0],[MX+.6,1.5,-18.6],[MX+.6,1.5,-18.6],U,46);P('dn','den',{mood:'laugh',look:[-.4,0],pose:'face'},DN);
    P('br','brig',{mood:'worried',look:[.6,0]},[MX-.7,0,-19.6]);post.c=()=>{tag('НОВЕНЬКИЙ',[MX+.6,2.4,-18.6],w(26),t,46,{cols:WHT,dur:w(27)-w(26)});tag('ДЕНИС',[MX+.6,2.4,-18.6],w(27),t,62,{cols:GLD});if(t>w(28))callout('ХА-ХА',w(28),t,540,420,54,{cols:WHT,rot:.15})}}
  else if(id==='M7'){mn({sr:8,sc:[MX,1,-27],pt:[MX,2.6,-25.5],ptR:10});camMove([MX+1.4,2.0,-19],[MX+1.1,1.9,-21],[MX-.3,1.2,-27],[MX-.2,1.2,-28],U,50);
    for(const [k,ch,p] of[['w1','mn1',[MX-.9,0,-25]],['w2','mn2',[MX+.8,0,-27]],['w3','mn3',[MX-.2,0,-30]],['w4','brig',[MX+1.0,0,-25.0]]])P(k,ch,{obj:'pick',pose:'hold',swing:-.5+Math.sin(t*5+k.length)*.6,look:[0,0]},p);
    post.c=()=>{callout('НОЧНАЯ СМЕНА',w(29),t,330,220,70,{cols:WHT,dur:w(31)-w(29)});depth(t,w(31))}}
  else if(id==='M8'){mn({sc:DN,pt:[MX+.6,2.6,-17],ptR:7});const wh=t>w(38);camMove([MX+1.0,1.8,-15.6],[MX+.8,1.78,-16.4],[MX+.55,1.6,-18.6],[MX+.55,1.62,-18.6],U,44);
    P('dn','den',{mood:wh?'smug':'happy',obj:'pick',pose:'hold',swing:wh?-.2:-.6,look:[-.4,-.1]},DN);post.c=()=>{callout('КИРКА',w(36),t,240,240,70,{cols:WHT,dur:w(38)-w(36)});notes([MX+.45,1.55,-18.6],t,w(38));if(wh)callout('ФЬЮ-ФЬЮ',w(38),t,420,250,80,{cols:GLD,rot:.08})}}
  else if(id==='M9'){mn({sc:[MX,1,-17],sr:6,emis:1.0});camMove([MX+2.0,1.9,-12.6],[MX+1.8,1.85,-13.2],[MX,1.5,-17.4],[MX,1.5,-17.4],U,46);brigade(()=>({mood:'scared',look:[-.8,0]}));
    post.dark=1;post.c=()=>callout('ТИШИНА',w(39),t,360,250,70,{cols:GRY})}
  else if(id==='M10'){mn({pt:[MX-.6,2.3,-13.2],ptR:5,sc:[MX-2,1.4,-14],sr:4});let k=0;for(const i of[45,46,47]){const v=t-w(i);if(v>0&&v<.35)k=Math.max(k,1-v/.35)}
    W.boards.M=M4.T(k*.06,0,Math.sin(t*90)*k*.03);camMove([MX+.9,1.55,-12.4],[MX+.4,1.5,-13.2],[MX-2,1.45,-14],[MX-2,1.45,-14],U,44,.012+k*.05,t);post.dustF=.5+k;post.dark=1;
    post.c=()=>{callout('ЗАВАЛЕННЫЙ ШТРЕК',w(43),t,360,230,60,{cols:WHT,dur:w(45)-w(43)});[45,46,47].forEach((i,j)=>{if(t>w(i))callout('ТУК',w(i),t,[200,380,540][j],[330,470,330][j],110,{cols:RED,rot:[-.15,.05,.15][j],burst:j===2?'#fff':undefined})})}}
  else if(id==='M11'){mn({sc:BR});camMove([MX-.1,1.75,-13.4],[MX-.2,1.72,-13.8],[MX-.4,1.55,-16],[MX-.4,1.55,-16],U,44,.03,t);P('br','brig',{mood:'scared',pose:'up',look:[.2,0]},BR);
    post.c=()=>callout('К КЛЕТИ!',w(50),t,360,250,120,{cols:RED,burst:'#fff'})}
  else if(id==='M12'){mn({pt:[MX,2.6,-10+u*4],ptR:10,sc:[MX,1,-10+u*4],sr:8});const z0=-14+u*5;camMove([MX+.2,1.5,z0+3.6],[MX+.1,1.45,z0+3.9],[MX,1.4,z0-4],[MX,1.4,z0-4],U,54,.05,t);
    const R=[['r1','brig',[-.5,0,0]],['r2','mn1',[.6,0,-1.1]],['r3','den',[-.2,0,-2.2]],['r4','mn2',[.5,0,-3.2]]];
    for(const [k,ch,o] of R)P(k,ch,{mood:'scared',walk:t*2.6+k.length,look:[0,0],bob:Math.abs(Math.sin(t*10+k.length))*-6},add([MX,0,z0],o));
    post.beams=R.map(([k,ch,o],i)=>[add([MX,1.72,z0],o),Math.PI*(.5+.6*Math.sin(t*5+i*1.7))]);post.c=()=>callout('БЕГУТ!',w(53),t,360,240,90,{cols:GLD,dur:w(55)-w(53)})}
  else if(id==='M13'){mn({sc:[MX,1,-19],sr:8});const sh=t>w(60)?.09*clamp(1-(t-w(62))/1.5):.02;camMove([MX+.4,1.2,-10.4],[MX+.3,1.25,-9.6],[MX,1.3,-20],[MX,1.2,-20],U,52,sh,t);
    if(t<w(61)){for(const [k,ch,p] of[['r3','den',[MX-.2,0,-12.4]],['r4','mn2',[MX+.5,0,-13.4]]])P(k,ch,{mood:'scared',noface:1,walk:t*2.6+k.length},add(p,[0,0,u*3]))}
    post.fall=w(60);post.flash=w(61);post.c=()=>{if(t>w(61))callout('ОБВАЛ!',w(61),t,360,260,130,{cols:RED,burst:'#fff'})}}
  else if(id==='M14'){mn({sc:[MX,1,-20],sr:6,emis:1.1});camMove([MX+1.4,1.5,-15.2],[MX+1.1,1.4,-16.4],[MX+.2,.6,-19.6],[MX+.3,.5,-19.6],U,46);post.dustF=.8;
    post.c=()=>{callout('ТАМ, ГДЕ СТОЯЛ',w(64),t,360,230,72,{cols:WHT});callout('ДЕНИС',w(67),t,360,340,110,{cols:RED})}}
  else if(id==='M15'){cg();W.shaftW.M=M4.T(0,-u*4,0);camMove([CGX+.95,2.0,1.0],[CGX+.85,1.9,.8],[CGX-.3,1.4,-.5],[CGX-.3,1.45,-.5],U,52);
    P('br','brig',{look:[.4,0],mood:'tired'},[CGX-.6,.08,-.5]);P('dn','den',{mood:'scared',look:[-.2,0],sweat:1},[CGX+.4,.08,-.7]);P('m1','mn1',{mood:'tired',look:[.3,0]},[CGX-.4,.08,.5]);
    post.c=()=>callout('ВСЕ ЖИВЫ',w(68),t,360,250,100,{cols:GRN})}
  else if(id==='M16'){lr();camMove([LRX+2.0,1.75,3.4],[LRX+1.6,1.65,2.6],[LRX+.2,1.4,-.5],[LRX+.1,1.45,-.5],U,48);P('du','denup',{mood:'happy',look:[-.5,0],pose:'wave'},[LRX+.9,.03,.3]);P('od','old',{look:[.6,0]},[LRX-.9,.03,-.6]);
    post.c=()=>{callout('НАВЕРХУ',w(70),t,360,230,70,{cols:WHT,dur:w(73)-w(70)});callout('«КТО ТАМ РАБОТАЕТ?»',w(73),t,360,230,58,{cols:WHT,dur:w(76)-w(73)});callout('«СКАЖУ ИМ СПАСИБО»',w(76),t,360,240,56,{cols:GLD})}}
  else if(id==='M17'){lr();camMove([LRX-.4,1.8,1.2],[LRX-.55,1.75,.7],[LRX-.9,1.6,-.6],[LRX-.9,1.6,-.6],U,44);P('od','old',{mood:'scared',sick:1,sweat:1,look:[.6,0]},[LRX-.9,.03,-.6]);
    post.c=()=>callout('БЛЕДНЕЕТ',w(82),t,360,250,86,{cols:GRY})}
  else if(id==='M18'){mn({sc:[MX,1,-19],sr:6,tint:[.75,.7,.62],emis:.8});W.rubble.visible=true;camMove([MX+1.2,1.4,-14.6],[MX+.9,1.35,-15.4],[MX-.2,.7,-19.8],[MX-.1,.7,-19.8],U,48);post.sepia=1;post.dustF=.6;
    post.c=()=>{bigNum('1952',t,w(87),300,GRY);callout('ЗАВАЛ',w(85),t,360,1080,70,{cols:RED,dur:2})}}
  else if(id==='M19'){mn({pt:[MX-.2,2.0,-12.6],ptR:4,sc:[MX-2,1.4,-14],sr:4,emis:1.4});W.eyes.visible=true;post.eyes=1;camMove([MX+1.6,1.6,-11.4],[MX+.7,1.55,-12.8],[MX-2,1.55,-14],[MX-2,1.55,-14],U,44);post.dark=1;post.dustF=.3;
    post.c=()=>{bigNum('12',t,w(90),300,RED);callout('НЕ ДОСТАЛИ',w(96),t,360,1080,70,{cols:RED})}}
  else{mn({pt:[MX-.2,2.0,-12.6],ptR:4,sc:[MX-2,1.4,-14],sr:4,emis:1.4});W.eyes.visible=true;post.eyes=1;let k=0;for(const d of[-.6,-.15,.3]){const v=t-(w(97)+d);if(v>0&&v<.35)k=Math.max(k,1-v/.35)}W.boards.M=M4.T(k*.05,0,0);
    camMove([MX+.6,1.55,-12.6],[MX+.3,1.5,-13.2],[MX-2,1.55,-14],[MX-2,1.55,-14],U,44,k*.04,t);post.dark=1;post.end=1}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  sky(VP);O.drawImage(glc,0,0,720,1280);
  if(post.beams)beams(t,post.beams);
  if(post.snow)snow(t);
  if(post.dustF)dustFall(t,post.dustF);
  if(post.fall)rocksFall(t,post.fall);
  if(post.cloud)dustCloud(t,post.cloud,.7);
  bloom(.36);
  if(post.sepia){O.save();O.globalCompositeOperation='saturation';O.fillStyle='#808080';O.globalAlpha=.85;O.fillRect(0,0,720,1280);O.restore();O.save();O.globalCompositeOperation='soft-light';O.fillStyle='rgba(200,150,90,.6)';O.fillRect(0,0,720,1280);O.restore();grain(.1)}
  if(post.dark){O.save();O.globalCompositeOperation='multiply';O.fillStyle='rgba(150,150,170,.6)';O.fillRect(0,0,720,1280);O.restore()}
  if(post.flash!==undefined){const f=t-post.flash;if(f>0&&f<.4){O.fillStyle=`rgba(255,240,220,${.7*(1-f/.4)})`;O.fillRect(0,0,720,1280)}}
  if(u<.16&&t>.2)punch(u/.16);
  vignette(post.dark?.8:.6);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.eyes)eyeGlow(t);
  if(post.c)post.c();
  if(post.end){const p=eo((t-w(97)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.5*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,600);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('КТО ПОСТУЧАЛ',0,-110,74,'#fff',{stroke:12});T2('ИЗ ЗАКРЫТОГО',0,-20,74,'#fff',{stroke:12});T2('ШТРЕКА?',0,80,96,'#ff4a3a',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
function grain(a=.06){O.save();for(let i=0;i<300;i++){O.fillStyle=`rgba(255,255,255,${a*rnd(i+Math.floor(ENV.time*24)*7)})`;O.fillRect(rnd(i*3+Math.floor(ENV.time*24))*720,rnd(i*7+Math.floor(ENV.time*24))*1280,2,2)}O.restore()}
function eyeGlow(t){if(!LVP)return;O.save();O.globalCompositeOperation='screen';for(let i=0;i<12;i++){const z=-14+(rnd(i*3)-.5)*1.8,y=1.0+rnd(i*7)*1.4,x=MX-2.25-rnd(i*5)*.08;const q=toScr(LVP,[x,y,z]);if(q[2]<.1)continue;
  const fl=.7+.3*Math.sin(t*3+i*1.7);const r=focal()*.18/q[2];const g=O.createRadialGradient(q[0],q[1],0,q[0],q[1],r);g.addColorStop(0,`rgba(255,240,180,${.9*fl})`);g.addColorStop(.25,`rgba(255,200,120,${.35*fl})`);g.addColorStop(1,'rgba(255,180,90,0)');
  O.fillStyle=g;O.beginPath();O.arc(q[0],q[1],r,0,7);O.fill()}O.restore()}
