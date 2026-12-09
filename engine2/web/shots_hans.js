/* «Умный Ганс» — реальная тайна, Берлин 1904 */
const KEY=new Set(['1904','берлин','ганс','задачи','3+2','пять','ревёт','человек','13','обмана','нет','отвечает','оскар','пфунгст','не','знает','сам','ошибается','снова','считать','лица','голову','останавливался','цифры','людей','кот','собака','тебя']);
function caption(t){if(t>w(99)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…:]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],GRN=['#e0ffd0','#6ad84a','#2a8a1a'],GLD=['#fff6b0','#ffcf3a','#f29a14'],WHT=['#ffffff','#f0f0f0','#c8c8d0'];
let SHOTS=null,LVP=null;
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'G0');
 for(const [i,f] of[[3,'G1'],[9,'G2'],[15,'G3'],[18,'G4'],[23,'G5'],[25,'G6'],[31,'G7'],[39,'G8'],[43,'G9'],[45,'G10'],[49,'G11'],[57,'G12'],[65,'G13'],[68,'G14'],[71,'G15'],[75,'G16'],[79,'G17'],[85,'G18'],[89,'G19'],[92,'G20'],[96,'G21']])add(w(i)-.1,f);
 add(w(99)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],150,570),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function grain(a=.06){O.save();for(let i=0;i<300;i++){O.fillStyle=`rgba(255,255,255,${a*rnd(i+Math.floor(ENV.time*24)*7)})`;O.fillRect(rnd(i*3+Math.floor(ENV.time*24))*720,rnd(i*7+Math.floor(ENV.time*24))*1280,2,2)}O.restore()}
function leaves(t){O.save();for(let i=0;i<26;i++){const x=(rnd(i)*800+t*(30+rnd(i*3)*40)+Math.sin(t*1.5+i)*40)%800-40,y=(rnd(i*5)*1400+t*(60+rnd(i*7)*60))%1400-60;O.translate(x,y);O.rotate(t*2+i);
  O.fillStyle=['#e0a030','#d8702a','#c8a83a'][i%3];O.beginPath();O.ellipse(0,0,9,5,0,0,7);O.fill();O.setTransform(1.5,0,0,1.5,0,0)}O.restore()}
function confetti(t,t0){const u=t-t0;if(u<0||u>2.4)return;for(let i=0;i<60;i++){const x=rnd(i)*720+Math.sin(u*3+i)*30,y=-40+u*(380+rnd(i*3)*300)-rnd(i*5)*200;O.save();O.translate(x,y);O.rotate(u*6+i);O.fillStyle=['#d8302a','#f0c030','#2a5ab0','#fff'][i%4];O.fillRect(-7,-4,14,8);O.restore()}}
function bigX(t0,t,x=360,y=560,s=1){const u=t-t0;if(u<0)return;const p=eo(u/.18);O.save();O.translate(x+Math.sin(u*60)*6*(1-clamp(u/.3)),y);O.scale(s*lerp(1.8,1,p),s*lerp(1.8,1,p));O.globalAlpha=clamp(u/.06);O.lineCap='round';
  for(const [lw,c] of[[56,'#1a0808'],[38,'#e8302a']]){O.strokeStyle=c;O.lineWidth=lw;O.beginPath();O.moveTo(-110,-110);O.lineTo(110,110);O.moveTo(110,-110);O.lineTo(-110,110);O.stroke()}O.restore()}
function stamp(txt,t0,t,x,y,cols){const u=t-t0;if(u<0)return;const p=eo(u/.15);O.save();O.translate(x,y);O.rotate(-.18);O.scale(lerp(2.2,1,p),lerp(2.2,1,p));O.globalAlpha=clamp(u/.05)*.92;
  O.strokeStyle=cols[2];O.lineWidth=10;O.font='900 64px M';const wd=O.measureText(txt).width+60;O.strokeRect(-wd/2,-55,wd,110);O.fillStyle=cols[1];O.textAlign='center';O.textBaseline='middle';O.fillText(txt,0,4);O.restore()}
function news(t,t0){const u=t-t0;const p=eo(u/.5);O.save();O.fillStyle=`rgba(20,12,4,${.45*p})`;O.fillRect(0,0,720,1280);O.translate(360,560);O.rotate(lerp(-2.4,-.06,p));O.scale(lerp(.1,1,p)*(1+u*.03),lerp(.1,1,p)*(1+u*.03));
  O.fillStyle='#efe6cf';O.shadowColor='rgba(0,0,0,.6)';O.shadowBlur=40;O.fillRect(-270,-370,540,740);O.shadowBlur=0;O.fillStyle='#1a1a1a';O.font='900 50px M';O.textAlign='center';O.fillText('DIE ZEITUNG',0,-305);
  O.fillRect(-250,-280,500,6);O.font='22px CR';O.fillText('Berlin, September 1904',0,-255);O.fillRect(-250,-240,500,3);O.font='900 58px M';O.fillStyle='#8a1010';O.fillText('КОНЬ ДУМАЕТ',0,-180);O.fillText('КАК ЧЕЛОВЕК!',0,-115);
  O.save();O.fillStyle='#d8ccb0';O.fillRect(-240,-80,300,260);O.translate(-90,50);O.scale(.36,.36);drawHorse(O,{t,tap:Math.max(0,Math.sin(t*8)),look:[.5,0]});O.restore();
  O.fillStyle='#555';for(let i=0;i<9;i++)O.fillRect(80,-70+i*28,160,9);for(let i=0;i<5;i++)O.fillRect(-240,200+i*28,480,9);O.restore()}
function months(t,t0){const u=t-t0;const M=['ИЮЛЬ','АВГУСТ','СЕНТЯБРЬ','ОКТЯБРЬ'];const k=Math.min(3,Math.floor(u/.45));O.save();O.translate(560,300);O.rotate(.06);
  O.fillStyle='#f4efe0';O.strokeStyle='#1a1a1a';O.lineWidth=6;O.fillRect(-110,-120,220,240);O.strokeRect(-110,-120,220,240);O.fillStyle='#b01818';O.fillRect(-110,-120,220,60);
  O.fillStyle='#fff';O.font='900 34px M';O.textAlign='center';O.textBaseline='middle';O.fillText(M[k],0,-90);O.fillStyle='#1a1a1a';O.font='900 110px M';O.fillText(String(1+((k*7+u*9)|0)%28),0,20);
  const f=(u%.45)/.45;if(k<3&&f>.6){O.save();O.translate(0,-120);O.scale(1,1-(f-.6)/.4);O.fillStyle='#e8e2d0';O.fillRect(-110,0,220,240);O.restore()}O.restore()}
function arrowUp(x,y,s,a){O.save();O.globalAlpha=a;O.translate(x,y);O.fillStyle='#ffd83a';O.strokeStyle='#111';O.lineWidth=6;O.beginPath();O.moveTo(0,-s);O.lineTo(s*.7,-s*.2);O.lineTo(s*.25,-s*.2);O.lineTo(s*.25,s*.6);O.lineTo(-s*.25,s*.6);O.lineTo(-s*.25,-s*.2);O.lineTo(-s*.7,-s*.2);O.closePath();O.fill();O.stroke();O.restore()}
const HP=[BX,0,1];const EYE=[BX+.97,1.79,1.02],HOOF=[BX+.52,.1,1.02];
let TAPS=[];
function tapAmt(t,list){let a=0;for(const x of list){const u=t-(x-.24);if(u>0&&u<.3)a=Math.max(a,u<.18?ease(u/.18):1-(u-.18)/.12)}return a}
function crowd(t,o={}){const L=[['c1','b1',[BX-4.2,0,2.2]],['c2','b3',[BX-5.0,0,3.4]],['c3','b2',[BX-3.4,0,3.6]],['c4','b4',[BX-5.6,0,1.2]],['c5','b5',[BX+4.6,0,2.6]],['c6','b6',[BX+5.4,0,1.4]],['c7','b1',[BX+4.0,0,4.0]],['c8','b2',[BX+6.0,0,3.6]]];
  for(const [id,ch,p] of L){const ph=rnd(id.charCodeAt(1));const st=Object.assign({mood:'neutral',t:t+ph*3,look:[(BX-p[0])>0?.6:-.6,0]},typeof o==='function'?o(id,ph):o);spr(id,ch,st,[p[0],(st.lift||0)+.03+(st.jump?Math.abs(Math.sin(t*7+ph*6))*.15:0),p[2]],1.8)}}
function comm(t,o={}){const L=[['k1','b4'],['k2','off'],['k3','pfungst'],['k4','circ'],['k5','b1'],['k6','b5'],['k7','b2']];L.forEach(([id,ch],i)=>{const st=Object.assign({mood:'neutral',t:t+i*.7,look:[0,0]},o);spr(id,ch==='pfungst'?'b5':ch,st,[BX-3.3+i*1.1,(st.lift||0)+.3,-7.0],1.75)})}
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;let groups=['be'];let post={};
  if(!TAPS.length)TAPS=[0,1,2,3,4].map(i=>w(19)+i*.34);
  const be=(o={})=>{setEnv('autumn',Object.assign({fogD:.004,emis:1},o));ENV.sc=o.sc||[BX,1,0];ENV.sr=o.sr||16};
  const board=(lines,o)=>{drawBrd(lines,o);updTex(TX.brd,BRD)};
  const H=(s,pos=HP,h=2.5)=>horse(Object.assign({t},s),pos,h);
  const VO=(s,pos=[BX+2.0,.03,1.9])=>spr('vo','vonosten',Object.assign({mood:'happy',t,look:[-.6,0]},s),pos,1.8);
  board([{t:'3 + 2 = ?'}]);
  if(id==='G0'){be({sr:30});camMove([BX+26,30,34],[BX+11,9,17],[BX,0,-4],[BX,1.5,0],U,48);H({look:[.6,-.3]});VO({});crowd(t);comm(t);post.leaves=1;
    post.c=()=>{callout('БЕРЛИН',w(0),t,360,250,96,{cols:WHT});callout('1904',w(1),t,360,370,150,{cols:GLD})}}
  else if(id==='G1'){be({sc:[BX,1,1],sr:6});camMove([BX+3.4,1.8,6.2],[BX+2.4,1.7,4.6],[BX+.4,1.4,1],[BX+.5,1.5,1],U,46);H({look:[.8,.3],ears:Math.sin(t*3)*.5});post.leaves=1;
    post.c=()=>{tag('ГАНС',[BX+.9,2.8,1],w(6),t,64,{cols:GLD});callout('РЕШАЕТ ЗАДАЧИ',w(7),t,360,1100,44,{cols:WHT})}}
  else if(id==='G2'){be({sc:[BX+1.5,1,1],sr:6});camMove([BX+5.6,1.7,5.5],[BX+4.6,1.6,4.4],[BX+1.6,1.3,.6],[BX+1.9,1.3,.6],U,48);H({look:[.6,0]});VO({mood:'smug',pose:'point'});
    post.c=()=>{tag('ФОН ОСТЕН',[BX+2.0,2.3,1.9],w(12),t,52,{cols:GLD});callout('УЧИТЕЛЬ МАТЕМАТИКИ',w(10),t,360,1090,44,{cols:WHT})}}
  else if(id==='G3'){be({sc:[BX+2.8,1.5,-.4],sr:4});camMove([BX+2.4,1.75,3.4],[BX+2.75,1.72,2.7],[BX+2.8,1.72,-.4],[BX+2.8,1.72,-.4],U,48);VO({mood:'happy',pose:'point',look:[.5,0]},[BX+1.7,.03,.5]);
    post.c=()=>callout('СКОЛЬКО?',w(15),t,360,280,90,{cols:GLD})}
  else if(id==='G4'){be({sc:[BX+.5,.5,1],sr:5});const tp=tapAmt(t,TAPS);H({tap:tp,look:[.7,.4],head:-.3});
    camMove([BX+1.9,.35,3.4],[BX+1.6,.4,3.0],[BX+.5,.5,1],[BX+.5,.6,1],U,46,tp*.015,t);board([{t:'3 + 2 = ?'}],{tally:TAPS.filter(x=>t>=x).length});
    post.c=()=>{TAPS.forEach((x,i)=>{if(t>=x&&t<x+.6)callout(String(i+1),x,t,360+(i-2)*90,300,130,{cols:GLD,dur:.6})});if(t>TAPS[4]+.1)callout('5!',TAPS[4]+.1,t,360,300,170,{cols:GRN,burst:'#fff'})}}
  else if(id==='G5'){be({sr:20});camMove([BX-1,2.6,10],[BX+1,3.2,8.5],[BX,1.4,1],[BX,1.6,1],U,50);H({look:[.2,-.2],head:.4});VO({mood:'laugh',pose:'wave'});crowd(t,{mood:'laugh',pose:'up',jump:1});comm(t,{mood:'happy'});
    post.conf=w(23);post.leaves=1;post.c=()=>callout('БРАВО!',w(23),t,360,300,110,{burst:'#fff',cols:GLD})}
  else if(id==='G6'){be({sr:20});camMove([BX+4,2.5,8],[BX+3,2.4,7],[BX,1.5,0],[BX,1.5,0],U,50);H({});crowd(t,{mood:'happy'});post.news=1}
  else if(id==='G7'){be({sc:[BX,1,-6],sr:8});camMove([BX-.5,2.2,-1.2],[BX+.4,2.0,-2.4],[BX,1.2,-6.5],[BX,1.2,-6.6],U,50);comm(t,{mood:'worried',pose:'table',look:[0,.3]});
    post.c=()=>{callout('КОМИССИЯ',w(31),t,360,250,80,{cols:WHT,dur:w(33)-w(31)});callout('13',w(33),t,360,270,170,{cols:GLD});
      tag('УЧЁНЫЕ',[BX-3.3,2.5,-7],w(35),t,34,{cols:WHT});tag('ОФИЦЕР',[BX-2.2,2.5,-7],w(36),t,34,{cols:WHT});tag('ЦИРК',[BX,2.5,-7],w(37),t,34,{cols:RED})}}
  else if(id==='G8'){be({sc:[BX,1,0],sr:6});camMove([BX-3.6,1.5,4.6],[BX-2.6,1.4,3.6],[BX+.2,1.2,1],[BX+.4,1.2,1],U,48);H({look:[-.6,.2]});
    spr('i1','off',{mood:'worried',t,pose:'face',look:[.8,0]},[BX-1.6,.03,1.9],1.8);spr('i2','b4',{mood:'smug',t,pose:'point',look:[.8,0]},[BX+1.9,.03,2.0],1.8);
    post.c=()=>{months(t,w(39));if(t>=w(41))stamp('ОБМАНА НЕТ',w(41),t,330,560,GRN)}}
  else if(id==='G9'){be({sc:[BX-5,1,-6],sr:12});const vp=V3lerp([BX+1.0,.03,0],[BX-7.6,.03,-13.2],ease(clamp(U*1.1)));VO({mood:'neutral',walk:t*1.3,look:[-.6,-.2]},vp);
    spr('g1','off',{mood:'neutral',walk:t*1.3,t},add(vp,[.9,0,.4]),1.8);camMove([BX+3,2.2,5],[BX+2,2.4,4.2],[BX-3,1.5,-5],[BX-5,1.6,-9],U,50);H({look:[-.8,0],head:.2});
    post.c=()=>callout('ХОЗЯИНА УВОДЯТ',w(43),t,360,270,68,{cols:WHT})}
  else if(id==='G10'){be({sc:[BX+.8,1,1],sr:6});const L2=[0,1,2].map(k=>w(45)+.3+k*.34);const tp=tapAmt(t,L2);H({tap:tp,look:[.7,0]});board([{t:'7 − 4 = ?'}],{tally:L2.filter(x=>t>=x).length});
    spr('o1','off',{mood:'scared',t,pose:'face',look:[-.7,0]},[BX+3.6,.03,1.6],1.8);camMove([BX+4.0,1.6,7.4],[BX+3.6,1.6,6.6],[BX+1.6,1.2,.8],[BX+1.8,1.2,.8],U,48,tp*.01,t);
    post.c=()=>{callout('ВСЁ РАВНО',w(46),t,360,260,90,{cols:GLD,dur:w(48)-w(46)});callout('ОТВЕЧАЕТ!',w(48),t,360,260,96,{cols:GRN})}}
  else if(id==='G11'){be({sc:[BX+3,1,2],sr:5});camMove([BX+3.4,1.75,5.2],[BX+3.3,1.7,4.3],[BX+3.2,1.6,2.3],[BX+3.2,1.62,2.3],U,44);spr('pf','pfungst',{mood:'smug',t,look:[-.4,0],pose:'hold',obj:'paper'},[BX+3.2,.03,2.3],1.8);
    post.c=()=>{callout('СТУДЕНТ',w(51),t,360,250,70,{cols:WHT,dur:w(52)-w(51)});tag('ОСКАР ПФУНГСТ',[BX+3.2,2.35,2.3],w(52),t,50,{cols:GLD})}}
  else if(id==='G12'){be({sc:[BX+2,1,1.5],sr:5,sun:[1.3,1.0,.75]});camMove([BX+3.0,1.7,6.2],[BX+2.8,1.7,5.4],[BX+1.9,1.4,1.4],[BX+1.8,1.4,1.4],U,46);H({look:[.8,0],ears:.6});
    spr('pf','pfungst',{mood:'neutral',t,look:[-.8,0],pose:'hold',obj:'paper'},[BX+3.3,.03,2.5],1.8);
    post.c=()=>{callout('?',w(58),t,520,330,150,{cols:GLD,burst:'#fff'});callout('ОТВЕТ НЕ ЗНАЕТ',w(62),t,360,1090,58,{cols:RED,dur:w(64)-w(62)});callout('САМ',w(64),t,360,1090,80,{cols:RED})}}
  else if(id==='G13'){be({sc:[BX+.5,1,1],sr:6,sun:[.9,.6,.5],sky:[.35,.32,.4],tint:[.85,.8,.85]});const L2=[0,1,2,3,4,5,6].map(k=>w(66)+.1+k*.3+.24);const tp=tapAmt(t,L2);
    H({tap:tp,look:[.6,-.2],sweat:t>w(67)?1:0,brow:1});board([{t:'?'}],{tally:L2.filter(x=>t>=x).length});spr('pf','pfungst',{mood:'smug',t,look:[-.8,0],pose:'hold',obj:'paper'},[BX+3.5,.03,1.2],1.8);
    camMove([BX+2.6,1.3,6.4],[BX+2.2,1.4,5.4],[BX+.8,1.3,.8],[BX+1.0,1.4,.8],U,46,.01+tp*.02,t);post.dark=1;post.c=()=>{if(t>=w(67))bigX(w(67),t,360,500,.9);if(t>=w(67)+.1)stamp('ОШИБКА',w(67)+.1,t,360,780,RED)}}
  else if(id==='G14'){be({sc:[BX+2.8,1.5,-.4],sr:4,sun:[.9,.6,.5],sky:[.35,.32,.4],tint:[.85,.8,.85]});const k=t<w(69)?0:1;board([{t:k?'4 + 4':'2 + 5',y:120,s:96},{t:k?'= 6':'= 9',y:270,s:96,c:'#ff6a5a'}]);
    camMove([BX+2.2,1.8,2.0],[BX+2.9,1.65,1.3],[BX+2.8,1.72,-.4],[BX+2.8,1.7,-.4],U,48,.01,t);post.dark=1;post.c=()=>{bigX(w(68),t,220,420,.5);if(t>=w(70))bigX(w(70),t,500,640,.6)}}
  else if(id==='G15'){be({sc:[BX+1,1.6,1],sr:4});camMove([BX+2.4,1.85,3.8],[BX+1.5,1.82,2.2],EYE,EYE,U,40);H({look:[1,0]});post.c=()=>{callout('НЕ УМЕЛ',w(72),t,360,250,96,{cols:RED,dur:w(74)-w(72)});callout('СЧИТАТЬ',w(74),t,360,250,110,{cols:RED})}}
  else if(id==='G16'){be({sc:[BX+5,1.5,2.6],sr:6});const e=add(EYE,[.4,0,.4]);camMove(e,add(e,[.4,0,.2]),[BX+5.4,1.7,2.6],[BX+5.4,1.7,2.2],U,52);
    for(const [i,c,p] of[[0,'b5',[BX+4.6,0,2.6]],[1,'b6',[BX+5.3,0,1.6]],[2,'b1',[BX+4.4,0,3.8]],[3,'pfungst',[BX+3.4,0,2.2]]])spr('f'+i,c,{mood:'neutral',t:t+i,look:[-.8,0]},[p[0],.03,p[2]],1.8);
    post.c=()=>callout('ЛИЦА',w(78),t,360,250,120,{cols:GLD})}
  else if(id==='G17'){be({sc:[BX+.5,.5,1],sr:6});const L2=[0,1,2,3].map(k=>w(80)+k*.34);const tp=tapAmt(t,L2);H({tap:tp,look:[.8,0]});crowd(t,{mood:'worried',look:[-.5,.4]});
    camMove([BX+1.1,.3,3.6],[BX+.9,.32,3.3],[BX+.6,.4,1],[BX+.6,.5,1],U,50,tp*.015,t);
    post.c=()=>L2.forEach((x,i)=>{if(t>=x)callout(String(i+1),x,t,200+i*110,300,110,{cols:i===3?GRN:GLD})})}
  else if(id==='G18'){be({sc:[BX-4.5,1.6,2.6],sr:5});const lf=ease(clamp((t-w(87))/.35))*.06;camMove([BX-1.6,1.75,5.6],[BX-2.0,1.72,5.0],[BX-4.6,1.55,2.6],[BX-4.6,1.6,2.6],U,46);
    crowd(t,(id2,ph)=>({mood:'neutral',look:[.6,.4-lf*14],lift:lf}));post.c=()=>{if(t>=w(87)){const a=clamp((t-w(87))/.2);for(const x of[230,380,520])arrowUp(x,330-lf*600,46,a)}callout('ЧУТЬ-ЧУТЬ',w(86),t,360,1090,62,{cols:GLD})}}
  else if(id==='G19'){be({sc:[BX+.5,.8,1],sr:5});H({tap:t<w(91)?tapAmt(t,[w(90)+.15]):0,look:[1,-.3]});camMove([BX+3.0,.8,4.0],[BX+2.6,.9,3.5],[BX+.6,.8,1],[BX+.6,.9,1],U,48);
    post.c=()=>callout('СТОП',w(91),t,360,280,140,{cols:RED,burst:'#fff'})}
  else if(id==='G20'){be({sc:[BX+2.8,1.5,-.4],sr:4});const f=clamp((t-w(93))/1.2);board([{t:'3 + 2 = 5',a:1-f}]);camMove([BX+2.8,1.72,2.9],[BX+2.8,1.72,2.5],[BX+2.8,1.72,-.4],[BX+2.8,1.72,-.4],U,50);
    post.c=()=>callout('НЕ ЦИФРЫ',w(94),t,360,280,100,{cols:WHT})}
  else if(id==='G21'){be({sc:[BX+1,1.6,1],sr:4});camMove(add(EYE,[.55,.05,1.2]),add(EYE,[.3,.02,.65]),EYE,EYE,U,38);H({look:[1,0]});
    post.c=()=>callout('ЛЮДЕЙ',w(98),t,360,280,130,{cols:GLD})}
  else{be({sr:16});const a=lerp(.4,.2,U);camMove([BX+2+Math.sin(a)*5,1.9,1+Math.cos(a)*5],[BX+1.6+Math.sin(a)*4.4,1.85,1+Math.cos(a)*4.4],[BX+.6,1.5,1],[BX+.6,1.5,1],U,48);H({look:[.6,.2],ears:Math.sin(t*4)*.6});post.end=1;post.leaves=1}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  sky(VP);O.drawImage(glc,0,0,720,1280);
  if(post.leaves)leaves(t);
  bloom(.28);grade();
  if(post.dark){O.save();O.globalCompositeOperation='multiply';O.fillStyle='rgba(150,130,170,.45)';O.fillRect(0,0,720,1280);O.restore()}
  if(u<.16&&t>.2)punch(u/.16);
  vignette(post.dark?.75:.4);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.conf)confetti(t,post.conf);
  if(post.news)news(t,w(25)-.05);
  if(post.c)post.c();
  if(post.end){const p=eo((t-w(99)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.55*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,600);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('А ТВОЙ КОТ',0,-110,74,'#fff',{stroke:12});T2('ИЛИ СОБАКА',0,-20,74,'#fff',{stroke:12});T2('ЧИТАЕТ ТЕБЯ?',0,80,84,'#ffd83a',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
