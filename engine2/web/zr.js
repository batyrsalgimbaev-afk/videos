/* «Зеркало» — аул под Семипалатинском, 1979. Нужен be.js (cvTexB, sprX, horse) и sea.js (rope).
   Группы: 'au' (x=4200, AUX) — зимний аул ночью: снег, саманные домики с плоскими заснеженными крышами и светящимися окнами, трубы, заборы, стога, столбы ЛЭП, холмы;
   'zr' (x=4400, ZRX) — комната: побелка с синей панелью texWallZ, дощатый пол, ковёр на полу и на стене texCarpetZ, печь, окно с инеем (W.zrWin), кровать, сундук с одеялами,
     кресло, торшер-лампа W.lampOn, часы-ходики W.hod (drawHod(t)), фото бабушки с чёрной лентой (PHOTO), отрывной календарь W.cal (drawCal(n)), трюмо;
   ЗЕРКАЛО — проём в задней стене (x∈[-.6,.6], y∈[.5,2.3], z=-3); за ним построена ОТРАЖЁННАЯ копия комнаты (группа 'zr', та же, z' = -6-z, чуть светится) —
     камера смотрит «в зеркало» и видит отражение; спрайты для отражения ставь через MIR(p). W.sheet — простыня на зеркале (двигай .M), W.sheetF — простыня на полу,
     W.mback — зеркало, повёрнутое к стене (деревянная задняя стенка). PRE.izba (ночь, луна), PRE.morn (утро). */
const AUX=4200,ZRX=4400;
PRE.izba={ld:norm([.6,.7,.3]),sun:[.16,.22,.38],sky:[.12,.15,.26],gnd:[.05,.05,.08],fog:[.02,.03,.06],fogD:.03,water:0,sky2:['#000','#000','#000','#000'],tint:[1,1,1]};
PRE.morn={ld:norm([.7,.6,.3]),sun:[.5,.55,.62],sky:[.3,.33,.4],gnd:[.16,.16,.18],fog:[.5,.55,.62],fogD:.01,water:0,sky2:['#8aa8d0','#b8cce4','#dde8f4','#eef4fa'],tint:[1,1,1]};
const MIR=p=>[p[0],p[1],-6-p[2]];
function texWallZ(){return cvTexB(256,256,g=>{g.fillStyle='#e8e6de';g.fillRect(0,0,256,256);g.fillStyle='#4a7a9a';g.fillRect(0,150,256,106);g.fillStyle='#2a4a6a';g.fillRect(0,146,256,6);
  for(let i=0;i<300;i++){g.fillStyle=`rgba(${rnd(i)>.5?255:120},${rnd(i)>.5?255:120},${rnd(i)>.5?250:130},${rnd(i*3)*.12})`;g.fillRect(rnd(i*5)*256,rnd(i*7)*256,6,4)}
  g.strokeStyle='rgba(90,80,70,.15)';g.lineWidth=1;for(let i=0;i<12;i++){let x=rnd(i*11)*256,y=rnd(i*13)*140;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=(rnd(i+k)-.5)*30;y+=rnd(i*3+k)*20;g.lineTo(x,y)}g.stroke()}})}
function texPlankZ(){return cvTexB(256,256,g=>{for(let i=0;i<8;i++){const l=.8+rnd(i*3)*.3;g.fillStyle=`rgb(${120*l|0},${78*l|0},${46*l|0})`;g.fillRect(i*32,0,32,256);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(i*32,0,2,256);
  for(let k=0;k<6;k++){g.strokeStyle=`rgba(60,35,15,${rnd(i*7+k)*.4})`;g.beginPath();g.moveTo(i*32+4+rnd(i+k)*24,0);g.lineTo(i*32+4+rnd(i*k+3)*24,256);g.stroke()}}})}
function texCarpetZ(){return cvTexB(512,512,g=>{g.fillStyle='#8a1a22';g.fillRect(0,0,512,512);g.strokeStyle='#2a0a10';g.lineWidth=24;g.strokeRect(12,12,488,488);g.strokeStyle='#e0b050';g.lineWidth=6;g.strokeRect(34,34,444,444);
  g.fillStyle='#1a2a5a';g.fillRect(60,60,392,392);const lz=(x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s,y);g.lineTo(x,y+s);g.lineTo(x-s,y);g.closePath();g.fill()};
  lz(256,256,150,'#a82a2a');lz(256,256,110,'#e0b050');lz(256,256,80,'#1a2a5a');lz(256,256,46,'#d8d0c0');for(const [x,y] of[[120,120],[392,120],[120,392],[392,392]]){lz(x,y,40,'#e0b050');lz(x,y,22,'#a82a2a')}
  g.strokeStyle='#e0b050';g.lineWidth=5;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g.beginPath();g.moveTo(256+Math.cos(a)*160,256+Math.sin(a)*160);g.quadraticCurveTo(256+Math.cos(a+.3)*200,256+Math.sin(a+.3)*200,256+Math.cos(a+.6)*170,256+Math.sin(a+.6)*170);g.stroke()}
  for(let i=0;i<2000;i++){g.fillStyle=`rgba(0,0,0,${rnd(i)*.12})`;g.fillRect(rnd(i*3)*512,rnd(i*5)*512,2,2)}})}
function texSheet(){return cvTexB(256,256,g=>{g.fillStyle='#f2f0ea';g.fillRect(0,0,256,256);for(let i=0;i<14;i++){const x=i*19+rnd(i)*10;const gr=g.createLinearGradient(x-10,0,x+10,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(90,90,110,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-10,0,20,256)}
  g.strokeStyle='rgba(120,120,140,.25)';g.lineWidth=2;for(let i=0;i<8;i++){g.beginPath();g.moveTo(rnd(i)*256,0);g.quadraticCurveTo(rnd(i*3)*256,128,rnd(i*5)*256,256);g.stroke()}})}
function texWood(){return cvTexB(128,128,g=>{g.fillStyle='#4a2a16';g.fillRect(0,0,128,128);for(let i=0;i<30;i++){g.strokeStyle=`rgba(${rnd(i)>.5?110:20},${rnd(i)>.5?70:10},30,.35)`;g.lineWidth=2;g.beginPath();g.moveTo(0,rnd(i)*128);g.bezierCurveTo(40,rnd(i*3)*128,80,rnd(i*5)*128,128,rnd(i*7)*128);g.stroke()}})}
const HOD=cvs(256,256);
function drawHod(t,hr=3,mn=0){const g=HOD.getContext('2d');g.fillStyle='#5a3418';g.fillRect(0,0,256,256);g.fillStyle='#f4ecd8';g.beginPath();g.arc(128,128,108,0,7);g.fill();g.strokeStyle='#2a1a10';g.lineWidth=6;g.stroke();
  g.fillStyle='#2a1a10';g.font='bold 28px serif';g.textAlign='center';g.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*Math.PI*2;g.fillText(String(i),128+Math.sin(a)*84,128-Math.cos(a)*84)}
  g.fillStyle='#c83a2a';g.beginPath();g.arc(128,170,14,0,7);g.fill();
  const ha=(hr%12+mn/60)/12*Math.PI*2,ma=mn/60*Math.PI*2;g.strokeStyle='#1a1a1a';g.lineCap='round';g.lineWidth=9;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(ha)*50,128-Math.cos(ha)*50);g.stroke();
  g.lineWidth=6;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(ma)*80,128-Math.cos(ma)*80);g.stroke();g.fillStyle='#1a1a1a';g.beginPath();g.arc(128,128,8,0,7);g.fill()}
const CAL=cvs(256,320);
function drawCal(n,red){const g=CAL.getContext('2d');g.fillStyle='#f6f2e8';g.fillRect(0,0,256,320);g.fillStyle='#b81414';g.fillRect(0,0,256,60);g.fillStyle='#fff';g.font='900 34px M';g.textAlign='center';g.textBaseline='middle';g.fillText('ДЕНЬ',128,32);
  g.fillStyle=red?'#b81414':'#1a1410';g.font='900 150px M';g.fillText(String(n),128,180);g.fillStyle='#555';g.font='700 26px M';g.fillText('ИЗ 40',128,286)}
const PHOTO=cvs(256,320);
function drawPhoto(){const g=PHOTO.getContext('2d');g.fillStyle='#3a2414';g.fillRect(0,0,256,320);g.fillStyle='#d8c8a0';g.fillRect(18,18,220,284);const cv=charCanvas();drawChar(cv,CH.apa,{mood:'neutral',t:0});
  g.save();g.beginPath();g.rect(18,18,220,284);g.clip();g.drawImage(cv,0,0,512,768,-62,8,380,570);g.globalCompositeOperation='color';g.fillStyle='rgba(150,110,60,.85)';g.fillRect(0,0,256,320);g.restore();
  g.fillStyle='#0a0a0a';g.beginPath();g.moveTo(170,0);g.lineTo(256,0);g.lineTo(256,86);g.closePath();g.fill();g.beginPath();g.moveTo(190,0);g.lineTo(256,66);g.lineTo(256,40);g.lineTo(216,0);g.fillStyle='#2a2a2a';g.fill()}
function roomG(xf,e,copy){const C=(h,k=0)=>hex(h,e+k);const add=(b,o)=>{const m=b.mesh(Object.assign({group:'zr'},o));return m};
  let b=new G();b.xf=xf;b.box(0,-.1,0,6,.1,6,C('#ffffff'),{uv:.5});add(b,{tex:TX.plankZ});
  b=new G();b.xf=xf;const H=2.8,Wc=C('#ffffff');
  if(!copy){b.box(-1.8,0,-3.05,2.4,H,.1,Wc,{uv:.4});b.box(1.8,0,-3.05,2.4,H,.1,Wc,{uv:.4});b.box(0,0,-3.05,1.2,.5,.1,Wc,{uv:.4});b.box(0,2.3,-3.05,1.2,.5,.1,Wc,{uv:.4})}
  b.box(-3.05,0,0,.1,H,6.2,Wc,{uv:.4});b.box(3.05,0,-2.2,.1,H,1.8,Wc,{uv:.4});b.box(3.05,0,2.2,.1,H,1.8,Wc,{uv:.4});b.box(3.05,0,0,.1,.9,2.6,Wc,{uv:.4});b.box(3.05,2.2,0,.1,.6,2.6,Wc,{uv:.4});
  b.box(-1.9,0,3.05,2.2,H,.1,Wc,{uv:.4});b.box(1.9,0,3.05,2.2,H,.1,Wc,{uv:.4});b.box(0,2.1,3.05,1.6,.7,.1,Wc,{uv:.4});add(b,{tex:TX.wallZ});
  b=new G();b.xf=xf;b.box(0,2.8,0,6.3,.1,6.3,C('#d8d4cc'));for(let i=-2;i<=2;i++)b.box(i*1.3,2.68,0,.16,.12,6.1,C('#6a4a2a'));
  b.box(0,0,3.0,1.6,2.1,.06,C('#6a4022'));b.box(.6,1.0,2.96,.08,.08,.06,C('#c8a040'));
  // window frame + pane (frost)
  b.box(3.0,.9,0,.08,1.3,2.6,C('#c8c4bc'),{skip:['l','r']});b.box(2.98,.9,0,.12,.08,2.7,C('#e8e4dc'));b.box(2.98,2.16,0,.12,.08,2.7,C('#e8e4dc'));b.box(2.98,.9,0,.12,1.3,.08,C('#e8e4dc'));b.box(2.98,1.55,0,.12,.06,2.6,C('#e8e4dc'));
  b.box(2.85,.86,0,.3,.06,2.8,C('#e8e4dc'));b.cyl(2.8,.92,-.8,.08,.1,.18,8,C('#b85a2a'));b.rock(2.8,1.14,-.8,.12,C('#3a7a3a'),3,.8);
  // stove
  b.box(2.3,0,-2.3,1.2,2.1,1.2,C('#f0ece4'));b.box(2.3,2.1,-2.3,1.3,.12,1.3,C('#d8d4cc'));b.box(2.3,2.22,-2.6,.4,.6,.4,C('#e8e4dc'));b.box(1.69,.35,-2.3,.04,.45,.5,C('#2a2a2a'));b.box(1.68,.5,-2.3,.04,.06,.2,C('#8a8a8a'));
  b.box(1.69,1.1,-2.3,.04,.25,.35,C('#3a3a3a'));
  // bed
  b.box(-2.2,0,1.4,1.2,.45,2.2,C('#6a4022'));b.box(-2.2,.45,1.4,1.1,.18,2.1,C('#e8e4f0'));b.box(-2.2,.6,1.9,1.12,.1,1.2,C('#c84a3a'));b.box(-2.2,.63,.55,.8,.18,.4,C('#f4f0ea'));b.box(-2.2,0,.28,1.2,1.0,.08,C('#5a3418'));
  // chest + blankets
  b.box(-2.2,0,-2.3,1.3,.6,.8,C('#7a2a1a'));for(const dx of[-.4,0,.4])b.box(-2.2+dx,.1,-1.89,.06,.45,.02,C('#d8b048'));
  const BL=['#d84a3a','#2a6ab8','#e8c040','#3a8a4a','#c83a8a','#f0ece0'];BL.forEach((c,i)=>b.box(-2.2,.6+i*.13,-2.3,1.2-i*.03,.12,.75,C(c)));
  // armchair
  const AC=[.75,0,1.0];b.box(AC[0],0,AC[2],.9,.42,.8,C('#5a3a6a'));b.box(AC[0],.42,AC[2]+.32,.9,.8,.16,C('#5a3a6a'));for(const s of[-1,1])b.box(AC[0]+s*.4,.42,AC[2],.12,.3,.8,C('#4a2a5a'));b.box(AC[0],.42,AC[2]-.05,.7,.1,.6,C('#6a4a7a'));
  // floor lamp
  const LA=[1.6,0,1.9];b.cyl(LA[0],0,LA[2],.2,.2,.04,10,C('#3a2a1a'),{cap:1});b.cyl(LA[0],.04,LA[2],.025,.025,1.5,6,C('#3a2a1a'));
  // dresser under mirror + frame
  b.box(0,0,-2.78,1.7,.48,.45,C('#5a3418'));for(const s of[-1,1])b.box(s*.42,.12,-2.55,.6,.25,.02,C('#6a4022'));b.box(0,.48,-2.78,1.8,.04,.5,C('#4a2a12'));
  b.box(0,.42,-2.96,1.5,.12,.1,C('#3a2010'));b.box(0,2.3,-2.96,1.5,.14,.1,C('#3a2010'));for(const s of[-1,1])b.box(s*.68,.45,-2.96,.14,1.92,.1,C('#3a2010'));b.box(0,2.44,-2.96,.6,.18,.08,C('#3a2010'));
  // grandma photo frame placement (texture quad separately), clock box
  b.box(-1.5,1.35,-2.96,.55,.68,.05,C('#2a1a10'));b.box(-2.96,1.5,-1.4,.08,.7,.45,C('#5a3418'));b.box(-2.94,.75,-1.4,.03,.75,.03,C('#c8a040'));b.box(-2.93,.7,-1.4,.04,.12,.12,C('#c8a040'));
  add(b,{});
  b=new G();b.xf=xf;b.quad([-2.98,.9,1.5],[-2.98,.9,-1.0],[-2.98,2.4,-1.0],[-2.98,2.4,1.5],C('#ffffff'),[[0,1],[1,1],[1,0],[0,0]]);b.quad([-1.4,.01,1.2],[1.6,.01,1.2],[1.6,.01,-1.6],[-1.4,.01,-1.6],C('#ffffff'));add(b,{tex:TX.carpZ,cast:false});
  b=new G();b.xf=xf;b.cyl(LA[0],1.5,LA[2],.32,.18,.32,12,C('#e8c070',copy?2.2:1.4),{inside:0});b.cyl(LA[0],1.5,LA[2],.06,.06,.1,6,C('#fff4c0',3));add(b,{cast:false});
  b=new G();b.xf=xf;b.box(2.96,.92,0,.04,1.25,2.55,C('#5a7ab8',.9));add(b,{cast:false});
  b=new G();b.xf=xf;b.quad([-1.72,1.38,-2.93],[-1.28,1.38,-2.93],[-1.28,1.99,-2.93],[-1.72,1.99,-2.93],C('#ffffff',.25),[[0,1],[1,1],[1,0],[0,0]]);add(b,{tex:TX.photo,cast:false});
  b=new G();b.xf=xf;b.quad([-2.91,1.55,-1.22],[-2.91,1.55,-1.58],[-2.91,1.91,-1.58],[-2.91,1.91,-1.22],C('#ffffff',.3),[[0,1],[1,1],[1,0],[0,0]]);const hod=add(b,{tex:TX.hod,cast:false});
  b=new G();b.xf=xf;b.quad([1.3,1.3,-2.99],[1.7,1.3,-2.99],[1.7,1.8,-2.99],[1.3,1.8,-2.99],C('#ffffff',.2),[[0,1],[1,1],[1,0],[0,0]]);const cal=add(b,{tex:TX.cal,cast:false});
  return{hod,cal}}
function buildZr(){
  TX.wallZ=texWallZ();TX.plankZ=texPlankZ();TX.carpZ=texCarpetZ();TX.sheet=texSheet();TX.woodZ=texWood();drawHod(0);TX.hod=texFromCanvas(HOD,false);drawCal(40);TX.cal=texFromCanvas(CAL,false);drawPhoto();TX.photo=texFromCanvas(PHOTO,false);
  const orig=roomG(M4.T(ZRX,0,0),0,false);W.hod=orig.hod;W.cal=orig.cal;
  const cp=roomG(M4.chain(M4.T(ZRX,0,-6),M4.S(1,1,-1)),.22,true);W.hodC=cp.hod;W.calC=cp.cal;
  let b=new G();b.box(0,0,0,1.42,1.95,.06,hex('#ffffff'),{uv:1.2});b.box(-.2,.3,.04,.5,1.5,.05,hex('#ffffff'),{uv:1.2});b.box(.25,.1,.05,.4,1.7,.05,hex('#ffffff'),{uv:1.2});W.sheet=b.mesh({tex:TX.sheet,group:'zr'});
  W.SHEET0=M4.T(ZRX,.42,-2.88);W.sheet.M=W.SHEET0;
  b=new G();b.rock(0,.04,0,.55,hex('#f0eee8'),11,.12);b.rock(.35,.06,.25,.35,hex('#e8e6e0'),12,.18);W.sheetF=b.mesh({tex:TX.sheet,group:'zr'});W.sheetF.M=M4.T(ZRX+.4,0,-1.9);
  b=new G();b.box(ZRX,.5,-2.93,1.22,1.8,.06,hex('#ffffff'),{uv:1.5});for(let i=0;i<3;i++)b.box(ZRX,.8+i*.6,-2.89,1.22,.08,.04,hex('#3a2010'));W.mback=b.mesh({tex:TX.woodZ,group:'zr'});
  /* ---- aul ---- */
  b=new G();b.box(AUX,-.3,-30,400,.3,300,hex('#e8eef6'));for(let k=0;k<16;k++)b.rock(AUX-150+k*20+rnd(k)*10,-6,-110-rnd(k*3)*40,22+rnd(k*5)*14,hex('#dfe6f0'),k+700,.25);
  for(let i=0;i<300;i++)b.rock(AUX-30+rnd(i*3)*60,-.02,-40+rnd(i*7)*50,.2+rnd(i)*.5,hex('#f4f8fc'),i+760,.25);
  const HS=[[0,-6,0],[-9,-10,.3],[8,-12,-.2],[-16,-20,.1],[15,-24,.4],[-4,-26,-.3],[24,-14,.2],[-24,-8,-.4]];W.HS=HS;
  HS.forEach(([x,z,a],i)=>{b.xf=M4.chain(M4.T(AUX+x,0,z),M4.RY(a));const s=i?0.9:1.1;b.box(0,0,0,4.4*s,2.4*s,3.2*s,hex('#d8c8a8'));b.box(0,2.4*s,0,4.8*s,.2,3.6*s,hex('#6a5a4a'));b.box(0,2.6*s,0,4.9*s,.32,3.7*s,hex('#f6f9fc'));
    b.box(1.3*s,2.6*s,-.6*s,.45,.9,.45,hex('#c8b898'));b.box(1.3*s,3.5*s,-.6*s,.55,.12,.55,hex('#f6f9fc'));b.box(-1.4*s,0,1.61*s,.8,1.8,.06,hex('#5a3a22'));b.box(-1.4*s,1.8,1.7*s,1.1,.08,.4,hex('#f6f9fc'));
    for(let k=0;k<8;k++)b.box(-2.2*s+k*.62*s,0,2.9*s,.1,1.0,.1,hex('#5a4a3a'));rope(b,[-2.2*s,.8,2.9*s],[2.2*s,.8,2.9*s],.03,hex('#5a4a3a'));b.xf=null});
  for(let i=0;i<5;i++){const x=AUX-6+i*7,z=-34+rnd(i)*4;b.rock(x,.8,z,1.6,hex('#c8a860'),i+800,.9);b.rock(x,1.9,z,1.2,hex('#f6f9fc'),i+810,.5)}
  for(let i=0;i<6;i++){const x=AUX+30-i*14,z=-18-i*5;b.cyl(x,0,z,.12,.1,7,6,hex('#4a3a2a'));b.box(x,6.4,z,1.6,.1,.1,hex('#4a3a2a'));if(i<5){const x2=AUX+30-(i+1)*14,z2=-18-(i+1)*5;rope(b,[x-.7,6.45,z],[x2-.7,6.2,z2],.015,hex('#1a1a1a'));rope(b,[x+.7,6.45,z],[x2+.7,6.2,z2],.015,hex('#1a1a1a'))}}
  W.au=b.mesh({group:'au'});
  b=new G();HS.forEach(([x,z,a],i)=>{b.xf=M4.chain(M4.T(AUX+x,0,z),M4.RY(a));const s=i?0.9:1.1;for(const dx of[.2,1.3])b.box(dx*s,.9*s,1.61*s,.6*s,.7*s,.05,hex(i===0?'#ffd890':'#ffc860',i===0?2.6:1.6+rnd(i)));b.xf=null});
  W.auWin=b.mesh({group:'au',cast:false});
}
function snowfall(t,a=1,wind=.3){O.save();for(let i=0;i<120;i++){const sp=40+rnd(i*3)*70,x=((rnd(i)*800+t*sp*wind+Math.sin(t+i)*14)%800+800)%800-40,y=(rnd(i*5)*1300+t*sp)%1300-10,r=1.2+rnd(i*7)*2.6;
  O.fillStyle=`rgba(240,246,255,${(.4+.5*rnd(i*9))*a})`;O.beginPath();O.arc(x,y,r,0,7);O.fill()}O.restore()}
