/* Night gas station in the steppe (group 'gs', x=900), kiosk interior (group 'ki', x=1000), white Volga car.
   Load after world.js (and sea.js for rope()), call buildGs() after buildWorld(). */
const GX=900,KX=1000;
function cvTex(w,h,f){const c=cvs(w,h);f(c.getContext('2d'));return texFromCanvas(c)}
function texAsphalt(){return cvTex(256,256,g=>{g.fillStyle='#4a4a4e';g.fillRect(0,0,256,256);for(let i=0;i<2500;i++){g.fillStyle=`rgba(${rnd(i)>.5?255:0},${rnd(i)>.5?255:0},${rnd(i)>.5?255:0},${rnd(i*3)*.12})`;g.fillRect(rnd(i*5)*256,rnd(i*7)*256,2,2)}
  g.strokeStyle='rgba(20,20,20,.5)';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();let x=rnd(i*9)*256,y=rnd(i*11)*256;g.moveTo(x,y);for(let k=0;k<5;k++){x+=(rnd(i+k)-.5)*50;y+=(rnd(i*k+3)-.5)*50;g.lineTo(x,y)}g.stroke()}})}
function texRoad(){return cvTex(256,512,g=>{const a=g.createPattern?null:null;g.fillStyle='#3a3a3e';g.fillRect(0,0,256,512);for(let i=0;i<3000;i++){g.fillStyle=`rgba(255,255,255,${rnd(i*3)*.08})`;g.fillRect(rnd(i*5)*256,rnd(i*7)*512,2,2)}
  g.fillStyle='#e8e0c8';g.fillRect(122,0,12,250);g.fillRect(8,0,8,512);g.fillRect(240,0,8,512)})}
function texSteppe(){return cvTex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<1800;i++){g.strokeStyle=`rgba(${rnd(i)>.5?60:255},${rnd(i)>.5?50:240},0,${.1+rnd(i*2)*.15})`;g.lineWidth=2;const x=rnd(i*3)*256,y=rnd(i*7)*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd(i)-.5)*8,y-5-rnd(i*9)*9);g.stroke()}})}
function texTiles(base='#c8c4b8'){return cvTex(256,256,g=>{g.fillStyle='#777';g.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let k=0;k<4;k++){const l=.9+rnd(i*7+k)*.15;g.fillStyle=base;g.fillRect(i*64+2,k*64+2,60,60);g.fillStyle=`rgba(0,0,0,${(1-l)*1.5+.02})`;g.fillRect(i*64+2,k*64+2,60,60)}})}
function texFascia(){const c=cvs(1024,128),g=c.getContext('2d');g.fillStyle='#f4f4f0';g.fillRect(0,0,1024,128);g.fillStyle='#d8302a';g.fillRect(0,86,1024,42);g.fillStyle='#1a3a8a';g.fillRect(0,0,1024,14);
  g.fillStyle='#d8302a';g.font='900 72px M';g.textAlign='center';g.fillText('АЗС  •  24 ЧАСА',512,74);return texFromCanvas(c,false)}
function texPrice(){const c=cvs(256,512),g=c.getContext('2d');g.fillStyle='#14204a';g.fillRect(0,0,256,512);g.fillStyle='#d8302a';g.fillRect(0,0,256,130);g.fillStyle='#fff';g.font='900 86px M';g.textAlign='center';g.fillText('АЗС',128,100);
  g.font='800 30px M';['АИ-92','АИ-95','ДТ'].forEach((l,i)=>{g.fillStyle='#fff';g.textAlign='left';g.fillText(l,20,200+i*100);g.fillStyle='#ffcf3a';g.textAlign='right';g.fillText(['42.50','48.00','39.80'][i],236,240+i*100)});return texFromCanvas(c,false)}
const NOTE=cvs(512,640);
function drawNote(p){const g=NOTE.getContext('2d');g.fillStyle='#f4efe0';g.fillRect(0,0,512,640);g.strokeStyle='rgba(90,110,160,.35)';g.lineWidth=2;for(let i=0;i<16;i++){g.beginPath();g.moveTo(0,80+i*36);g.lineTo(512,80+i*36);g.stroke()}
  g.fillStyle='#b01818';g.font='900 54px M';g.textAlign='center';g.fillText('ПРАВИЛО',256,70);g.fillStyle='#1a1a3a';g.font='34px CR';g.textAlign='left';
  const L=['В 3:00 ночи','ПОГАСИ СВЕТ.','','Если приедет','белая «Волга» —','НЕ ПОДХОДИ.'];const tot=L.join('').length;let n=Math.floor(tot*p),k=0;
  L.forEach((l,i)=>{const s=l.slice(0,Math.max(0,Math.min(l.length,n-k)));k+=l.length;g.fillStyle=i===1||i===5?'#b01818':'#1a1a3a';g.font=(i===1||i===5?'900 40px M':'38px CR');g.fillText(s,40,150+i*72)});
  g.fillStyle='#888';g.beginPath();g.arc(256,18,10,0,7);g.fill()}
const BOARD=cvs(512,512);
function drawBoard(p,hi=0){const g=BOARD.getContext('2d');g.fillStyle='#f2f0e8';g.fillRect(0,0,512,512);g.strokeStyle='#3a3a3a';g.lineWidth=10;g.strokeRect(5,5,502,502);g.fillStyle='#1a3a8a';g.fillRect(5,5,502,70);
  g.fillStyle='#fff';g.font='900 40px M';g.textAlign='center';g.fillText('ГРАФИК СМЕН',256,55);g.textAlign='left';g.strokeStyle='#bbb';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(20,170+i*70);g.lineTo(492,170+i*70);g.stroke()}
  g.font='36px CR';g.fillStyle='#333';['Ахметов С.','Ким В.','Петренко А.'].forEach((l,i)=>{g.fillText(l,40,150+i*70);g.fillStyle='#888';g.fillText('ночь',360,150+i*70);g.fillStyle='#333'});
  const s='Ерлан';const n=Math.floor(s.length*p);g.fillStyle=hi?'#b01818':'#222';g.font=hi?'900 44px M':'40px CR';g.fillText(s.slice(0,n),40,360);if(p>=1){g.fillStyle='#888';g.font='36px CR';g.fillText('ночь',360,360)}}
const CLK3=cvs(256,128);
function drawClk3(t,on=1){const g=CLK3.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,256,128);g.fillStyle=on?'#ff3a2a':'#401010';g.font='900 92px M';g.textAlign='center';g.textBaseline='middle';g.fillText(Math.floor(t*2)%2||!on?'03:00':'03 00',128,68)}
const SCR=cvs(256,128);
function drawScr(v){const g=SCR.getContext('2d');g.fillStyle='#0a140a';g.fillRect(0,0,256,128);g.fillStyle='#5aff7a';g.font='900 44px M';g.textAlign='right';g.fillText(v,240,56);g.font='700 22px M';g.fillText('ЛИТРЫ   0.00',240,104)}
function carG(b){const W0='#f0eee6',CH='#cfd2d6';
  b.box(0,.28,0,1.8,.5,4.8,hex(W0));b.box(0,.78,.15,1.78,.24,4.6,hex(W0));b.box(0,.78,1.55,1.7,.26,1.6,hex(W0));
  b.box(0,.22,2.42,1.86,.16,.12,hex(CH));b.box(0,.22,-2.42,1.86,.16,.12,hex(CH));b.box(0,.5,2.41,1.2,.26,.05,hex('#8a8e94'));
  for(let i=0;i<7;i++)b.box(-.5+i*.17,.5,2.44,.03,.24,.03,hex(CH));b.box(0,.3,2.49,.52,.13,.02,hex('#ffffff'));b.box(0,.42,-2.49,.52,.13,.02,hex('#ffffff'));
  b.box(0,.88,.15,1.82,.04,4.62,hex(CH));
  for(const s of[-1,1]){for(const z of[.85,-.2,-1.25])b.box(s*.76,1.0,z,.07,.5,.08,hex(W0));b.box(s*.91,.62,.3,.02,.02,.4,hex('#444'));b.box(s*.91,.62,-.75,.02,.02,.4,hex('#444'))}
  b.box(0,1.48,-.2,1.6,.08,2.2,hex(W0));b.box(0,.42,-.95,1.5,.5,.5,hex('#6a1a1a'));b.box(0,.92,-1.15,1.5,.22,.14,hex('#6a1a1a'));b.box(-.4,.42,.25,.6,.5,.5,hex('#5a1616'));b.box(.4,.42,.25,.6,.5,.5,hex('#5a1616'));
  b.box(-.4,.92,.05,.6,.18,.12,hex('#5a1616'));b.box(.4,.92,.05,.6,.18,.12,hex('#5a1616'));b.cyl(-.4,.95,.65,.2,.2,.03,12,hex('#1a1a1a'));
  const xf=b.xf;for(const x of[-.86,.86])for(const z of[1.5,-1.5]){b.xf=M4.chain(xf||M4.I(),M4.T(x,.36,z),M4.RZ(Math.PI/2));b.cyl(0,-.13,0,.36,.36,.26,12,hex('#1a1a1a'),{cap:1,bot:1,capCol:hex('#bfc2c6')})}b.xf=xf}
function buildGs(){
  TX.asph=texAsphalt();TX.road=texRoad();TX.steppe=texSteppe();TX.tiles=texTiles();TX.ktiles=texTiles('#d8d2c2');TX.fascia=texFascia();TX.price=texPrice();
  drawNote(1);TX.note=texFromCanvas(NOTE,false);drawBoard(0);TX.board=texFromCanvas(BOARD,false);drawClk3(0);TX.clk3=texFromCanvas(CLK3,false);drawScr('0.00');TX.scr=texFromCanvas(SCR,false);drawKwin(0,0);TX.kwin=texFromCanvas(KWV,false);
  let b=new G();b.quad([GX-250,0,250],[GX+250,0,250],[GX+250,0,-250],[GX-250,0,-250],hex('#b8a466'),[[0,0],[60,0],[60,60],[0,60]]);W.steppe=b.mesh({tex:TX.steppe,group:'gs'});
  b=new G();b.quad([GX+9,.02,250],[GX+17,.02,250],[GX+17,.02,-250],[GX+9,.02,-250],hex('#ffffff'),[[0,0],[1,0],[1,62],[0,62]]);W.road=b.mesh({tex:TX.road,group:'gs',cast:false});
  b=new G();b.quad([GX-9,.03,9],[GX+9,.03,9],[GX+9,.03,-9],[GX-9,.03,-9],hex('#ffffff'),[[0,0],[4.5,0],[4.5,4.5],[0,4.5]]);W.court=b.mesh({tex:TX.tiles,group:'gs',cast:false});
  b=new G();
  // canopy
  b.box(GX+2,5,0,9,.7,10,hex('#e8e8e4'));for(const x of[-1.5,5.5])for(const z of[-3.5,3.5])b.box(GX+x,0,z,.45,5,.45,hex('#d8d8d4'),{cols:{f:hex('#d8302a')}});
  // islands + pumps
  for(const z of[-2.6,2.6]){b.box(GX+2,0,z,1.6,.22,4.4,hex('#d8d4c8'));b.box(GX+2,.22,z,.85,1.8,.6,hex('#f4f4f0'));b.box(GX+2,1.4,z,.9,.62,.66,hex('#d8302a'));b.box(GX+2,2.02,z,.86,.12,.62,hex('#1a3a8a'));
    rope(b,[GX+2.45,1.3,z+.2],[GX+2.7,.4,z+.5],.035,hex('#1a1a1a'));rope(b,[GX+2.7,.4,z+.5],[GX+2.5,1.0,z+.32],.035,hex('#1a1a1a'));b.box(GX+2,.2,z-1.8,.3,.9,.3,hex('#f0c030'));b.box(GX+2,.2,z+1.8,.3,.9,.3,hex('#f0c030'))}
  // kiosk
  b.box(GX-6,0,0,5,3.2,7.5,hex('#bdb6a6'));b.box(GX-6,3.2,0,5.4,.35,7.9,hex('#1a3a8a'));b.box(GX-3.48,0,-1.8,.06,2.3,1.1,hex('#5a6470'));
  b.box(GX-3.45,1.9,2.1,.06,.5,1.6,hex('#d8302a'));b.box(GX-6,0,3.78,1.2,1.0,.05,hex('#4a8a4a'));
  b.box(GX-3.6,0,3.1,.6,.9,.6,hex('#3a6a9a'));b.box(GX-3.6,0,-3.3,.5,.7,.5,hex('#8a8a8a'));
  // price pylon
  b.box(GX+8,0,-8,.5,5.5,.5,hex('#9a9a9a'));b.box(GX+8,5.5,-8,.8,.4,.8,hex('#5a5a5a'));
  // power poles
  for(let k=-6;k<=6;k++){const z=k*22;b.box(GX+20,0,z,.3,9,.3,hex('#5a4a3a'));b.box(GX+20,8.4,z,2.6,.18,.18,hex('#5a4a3a'));if(k<6)for(const dx of[-1.1,0,1.1]){const p=[GX+20+dx,8.6,z],q=[GX+20+dx,8.6,z+22];rope(b,p,[p[0],7.6,z+11],.02,hex('#222'));rope(b,[p[0],7.6,z+11],q,.02,hex('#222'))}}
  // trash, tires, fence, distant hills
  for(let i=0;i<3;i++)b.cyl(GX-8.9,0+i*.25,-5+i*.1,.35,.35,.25,10,hex('#1a1a1a'),{cap:1});
  for(let k=0;k<9;k++){const a=k/9*6.28+.3,r=170+rnd(k)*60;b.rock(GX+Math.cos(a)*r,-10,Math.sin(a)*r,22+rnd(k*3)*24,hex('#4a4038'),k+500,.5)}
  for(let i=0;i<40;i++){const x=GX-30+rnd(i*3)*70,z=-60+rnd(i*7)*120;if(Math.abs(x-GX)<11&&Math.abs(z)<11)continue;if(x>GX+8&&x<GX+18)continue;b.rock(x,.1,z,.25+rnd(i)*.3,hex('#6a6a3a'),i+600,.6)}
  W.gs=b.mesh({group:'gs'});
  b=new G();b.box(GX+2,4.98,0,8.6,.04,9.6,hex('#ffffff',.9),{});W.canGlow0=b.mesh({group:'gs',cast:false});
  b=new G();for(const x of[-.5,2,4.5])for(const z of[-3,0,3])b.box(GX+2+x-2,4.94,z,1.4,.06,.4,hex('#ffffff',3));W.canOn=b.mesh({group:'gs',cast:false});
  b=new G();b.quad([GX+6.52,5.05,5.0],[GX+6.52,5.05,-5.0],[GX+6.52,5.65,-5.0],[GX+6.52,5.65,5.0],[1,1,1,.8],[[0,1],[1,1],[1,0],[0,0]]);W.fascia=b.mesh({tex:TX.fascia,group:'gs',cast:false});
  b=new G();b.quad([GX+8.27,5.6,-7.4],[GX+8.27,5.6,-8.6],[GX+8.27,8.2,-8.6],[GX+8.27,8.2,-7.4],[1,1,1,1],[[0,1],[1,1],[1,0],[0,0]]);b.box(GX+8,5.6,-8,.5,2.6,1.3,hex('#14204a'));W.price=b.mesh({tex:TX.price,group:'gs',cast:false});
  b=new G();b.box(GX-3.47,1.0,1.2,.05,1.3,2.6,hex('#ffe0a0',1.4));b.box(GX-3.47,1.0,-1.8,.04,2.1,.9,hex('#ffe0a0',1.0));W.kwinOn=b.mesh({group:'gs',cast:false});
  b=new G();b.box(GX-3.47,1.0,1.2,.05,1.3,2.6,hex('#1a2230'));W.kwinOff=b.mesh({group:'gs',cast:false});
  b=new G();for(const z of[-2.6,2.6])for(const s of[-1,1])b.quad([GX+2+s*.46,1.52,z+s*.22],[GX+2+s*.46,1.52,z-s*.22],[GX+2+s*.46,1.86,z-s*.22],[GX+2+s*.46,1.86,z+s*.22],[1,1,1,1.2],[[0,1],[1,1],[1,0],[0,0]]);W.pscr=b.mesh({tex:TX.scr,group:'gs',cast:false});
  b=new G();b.quad([GX-3.44,1.0,-1.45],[GX-3.44,1.0,-2.15],[GX-3.44,1.85,-2.15],[GX-3.44,1.85,-1.45],[.85,.85,.85,.05],[[0,1],[1,1],[1,0],[0,0]]);W.note=b.mesh({tex:TX.note,group:'gs',cast:false});
  // car
  b=new G();carG(b);W.volga=b.mesh({group:'gs'});
  b=new G();b.box(0,.92,-.2,1.5,.54,2.04,hex('#1c2634',.15));W.glass=b.mesh({group:'gs',cast:false});
  b=new G();for(const s of[-1,1]){b.xf=M4.chain(M4.T(s*.62,.62,2.43),M4.RX(Math.PI/2));b.cyl(0,0,0,.15,.15,.04,12,hex('#fff6d8',3),{cap:1,bot:1})}b.xf=null;W.hl=b.mesh({group:'gs',cast:false});
  b=new G();for(const s of[-1,1])b.box(s*.7,.55,-2.46,.3,.14,.04,hex('#ff2a1a',2.5));W.tl=b.mesh({group:'gs',cast:false});
  b=new G();for(const s of[-1,1]){const L=26,R=4.5,seg=12;for(let i=0;i<seg;i++){const a0=i/seg*6.28,a1=(i+1)/seg*6.28;b.tri([s*.62,.62,2.5],[s*.62+Math.cos(a0)*R,.62+Math.sin(a0)*R*.45,2.5+L],[s*.62+Math.cos(a1)*R,.62+Math.sin(a1)*R*.45,2.5+L],hex('#fff1c8',.35),[.5,0],[0,1],[1,1])}}
  W.beams=b.mesh({group:'gs',glow:true,cast:false});
  /* ---------- kiosk interior (x=1000) ---------- */
  b=new G();b.xf=M4.T(KX,0,0);b.box(0,-.1,0,6,.1,5,hex('#ffffff'),{uv:.5});W.kfloor=b.mesh({tex:TX.ktiles,group:'ki'});
  b=new G();b.xf=M4.T(KX,0,0);const wc=hex('#7aa89a');b.box(0,0,-2.5,6,3,.15,wc);b.box(-3,0,0,.15,3,5,wc);b.box(3,0,-1.25,.15,3,2.5,wc);b.box(3,0,2.0,.15,3,1,wc);b.box(3,0,.75,.15,.9,1.5,wc);b.box(3,2.3,.75,.15,.7,1.5,wc);
  b.box(0,3,0,6.2,.12,5,hex('#e8e8e0'));b.box(0,0,-2.42,6,1.0,.03,hex('#5a8a7a'));
  b.box(.3,0,-.6,3.4,1.05,.8,hex('#8a5a32'));b.box(.3,1.05,-.6,3.5,.06,.9,hex('#5a3a22'));b.box(1.3,1.11,-.65,.6,.3,.5,hex('#2a2a2e'));b.box(1.3,1.41,-.75,.5,.25,.06,hex('#2a2a2e'));
  for(let r=0;r<3;r++){b.box(-.6,.3+r*.6,-2.25,3.6,.05,.4,hex('#9a9a9a'));for(let k=0;k<16;k++)b.box(-2.2+k*.21,.35+r*.6,-2.25,.14,.25+rnd(r*16+k)*.2,.14,hex(['#d8302a','#2a7ad8','#f0c030','#3aa04a','#e8e8e8','#8a3ab8'][(r*3+k)%6]))}
  b.box(-2.7,0,-1.6,.6,1.8,.6,hex('#d8d8d8'));b.box(-2.39,.4,-1.6,.02,1.2,.5,hex('#bfe6ff',.4));for(let r=0;r<3;r++)for(let k=0;k<3;k++)b.cyl(-2.5,.45+r*.42,-1.75+k*.15,.05,.05,.3,6,hex(['#c03020','#2a6ad8','#f0a020'][k]),{cap:1});
  b.cyl(-1.2,1.11,-.5,.06,.05,.12,8,hex('#f2f2f2'),{cap:1});b.box(-.4,1.11,-.4,.4,.02,.3,hex('#f4efe0'));b.box(-2.0,0,-.2,.45,.5,.45,hex('#3a3a3a'));
  W.kroom=b.mesh({group:'ki'});
  b=new G();b.xf=M4.T(KX,0,0);for(const x of[-1.5,1.5])b.box(x,2.88,0,1.6,.08,.18,hex('#f4fbff',3.5));W.tubeOn=b.mesh({group:'ki',cast:false});
  b=new G();b.xf=M4.T(KX,0,0);b.quad([2.92,.9,1.5],[2.92,.9,0],[2.92,2.3,0],[2.92,2.3,1.5],[1,1,1,1],[[1,1],[0,1],[0,0],[1,0]]);W.kwin=b.mesh({tex:TX.kwin,group:'ki',cast:false});
  b=new G();b.xf=M4.T(KX,0,0);b.quad([-2.92,1.0,.2],[-2.92,1.0,1.4],[-2.92,2.2,1.4],[-2.92,2.2,.2],[.9,.9,.9,.08],[[1,1],[0,1],[0,0],[1,0]]);W.board=b.mesh({tex:TX.board,group:'ki',cast:false});
  b=new G();b.xf=M4.T(KX,0,0);b.quad([.2,2.42,-2.4],[1.2,2.42,-2.4],[1.2,2.92,-2.4],[.2,2.92,-2.4],[1,1,1,1.2],[[0,1],[1,1],[1,0],[0,0]]);W.clk=b.mesh({tex:TX.clk3,group:'ki',cast:false});
}
const KWV=cvs(256,256);
function drawKwin(car,t){const g=KWV.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#05070f');gr.addColorStop(1,'#141a2a');g.fillStyle=gr;g.fillRect(0,0,256,256);
  g.fillStyle='#2a2620';g.fillRect(0,170,256,86);g.fillStyle='rgba(255,240,200,.7)';g.fillRect(0,60,256,10);
  if(car){g.save();g.shadowColor='#fff6d0';g.shadowBlur=40;g.fillStyle='#fffbe8';g.beginPath();g.arc(100,178,12,0,7);g.arc(160,178,12,0,7);g.fill();g.restore();g.fillStyle='rgba(230,228,220,.8)';g.fillRect(70,150,120,30);g.fillRect(90,128,80,24)}
  g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,0,256,256)}
function placeCar(x,z,yaw,on=1,beams=1){const M=M4.chain(M4.T(x,0,z),M4.RY(yaw));for(const k of['volga','glass','hl','tl','beams'])W[k].M=M;W.hl.visible=W.tl.visible=!!on;W.beams.visible=!!(on&&beams);return M}
