/* Хайдсвилл 1848 — «Сёстры Фокс». Нужны be.js (cvTexB, sprX), sea.js (rope, texBarrel), lg.js (pine), pa.js (texStone, texPlank).
   Группы: 'fx' — ферма ночью (x=2700, FXX): дощатый дом с крыльцом, светящиеся окна, ставни, труба, забор, сарай, колодец, голые деревья, снег пятнами, лес;
           'fi' — комната (x=2800, FIX): обои, дощатый пол, кровать с лоскутным одеялом, тумбочка со свечой, окно с луной, кресло-качалка,
                  круглый стол для сеансов, люк в подвал W.trap, задняя стена W.fiBack (трясётся при стуке);
           'cl' — подвал (x=2900, CLX): каменные стены, земляной пол, лестница, бочки, полки с банками, ящики; ниша в стене W.clPatch (закрыта) —
                  спрячь, чтобы открыть пролом со скелетом skeleton(pos,h,s). */
const FXX=2700,FIX=2800,CLX=2900;
PRE.farm={ld:norm([-.45,.75,-.5]),sun:[.32,.4,.62],sky:[.16,.2,.36],gnd:[.07,.07,.1],fog:[.08,.1,.2],fogD:.012,water:0,sky2:['#03050d','#0a1024','#16224a','#1c2a55'],tint:[1,1,1]};
PRE.room={ld:norm([.3,.9,.35]),sun:[.18,.2,.32],sky:[.2,.18,.24],gnd:[.1,.07,.06],fog:[.06,.04,.03],fogD:.02,water:0,sky2:['#03050d','#0a1024','#16224a','#1c2a55'],tint:[1,1,1]};
PRE.cellar={ld:norm([.2,.95,.3]),sun:[.06,.07,.1],sky:[.12,.12,.15],gnd:[.05,.04,.04],fog:[.02,.02,.03],fogD:.05,water:0,sky2:['#000','#000','#000','#000'],tint:[1,1,1]};
function texClap(base=[226,220,204]){return cvTexB(256,256,g=>{for(let i=0;i<8;i++){const l=.86+rnd(i*5)*.2;g.fillStyle=`rgb(${base[0]*l|0},${base[1]*l|0},${base[2]*l|0})`;g.fillRect(0,i*32,256,32);
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,i*32+28,256,4);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(0,i*32,256,3);for(let k=0;k<5;k++){g.fillStyle=`rgba(60,50,40,${rnd(i*9+k)*.12})`;g.fillRect(rnd(i+k*7)*256,i*32+6+rnd(k+i)*18,40,2)}}})}
function texPaper(){return cvTexB(256,256,g=>{g.fillStyle='#c8b48a';g.fillRect(0,0,256,256);for(let x=0;x<256;x+=64){g.fillStyle='rgba(120,60,50,.22)';g.fillRect(x+28,0,8,256)}
  for(let r=0;r<4;r++)for(let k=0;k<4;k++){const x=k*64+(r%2)*32,y=r*64+16;g.fillStyle='#8a3a3a';for(let a=0;a<5;a++){g.beginPath();g.ellipse(x+Math.cos(a*1.26)*7,y+Math.sin(a*1.26)*7,5,3,a*1.26,0,7);g.fill()}
   g.fillStyle='#e0c060';g.beginPath();g.arc(x,y,3,0,7);g.fill();g.strokeStyle='#4a6a3a';g.lineWidth=2;g.beginPath();g.moveTo(x,y+8);g.quadraticCurveTo(x+8,y+20,x,y+30);g.stroke()}
  g.fillStyle='rgba(40,20,10,.12)';for(let i=0;i<30;i++)g.fillRect(rnd(i*3)*256,rnd(i*5)*256,20,20)})}
function texQuilt(){return cvTexB(256,256,g=>{const C=['#c83a3a','#e8d8b0','#3a5a9a','#d89a3a','#5a8a4a','#8a3a6a'];for(let r=0;r<8;r++)for(let k=0;k<8;k++){g.fillStyle=C[(r*3+k*5)%6];g.fillRect(k*32,r*32,32,32);
  if((r+k)%3===0){g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(k*32,r*32);g.lineTo(k*32+32,r*32+32);g.lineTo(k*32,r*32+32);g.fill()}g.strokeStyle='rgba(255,255,255,.35)';g.setLineDash([3,3]);g.strokeRect(k*32+2,r*32+2,28,28);g.setLineDash([])}})}
function texDirt(){return cvTexB(256,256,g=>{g.fillStyle='#4a3a2a';g.fillRect(0,0,256,256);for(let i=0;i<1600;i++){g.fillStyle=`rgba(${rnd(i)>.5?20:140},${rnd(i)>.5?14:110},${rnd(i)>.5?8:80},${rnd(i*3)*.3})`;g.fillRect(rnd(i*5)*256,rnd(i*7)*256,3,3)}})}
function texShelf(){return cvTexB(256,256,g=>{g.fillStyle='#2a1a10';g.fillRect(0,0,256,256);const C=['#d8a040','#c83a2a','#6a8a3a','#e8d0a0','#a05a2a'];for(let r=0;r<3;r++){g.fillStyle='#6a4a2a';g.fillRect(0,r*85+78,256,7);
  for(let k=0;k<7;k++){const x=6+k*36,h=40+rnd(r*9+k)*24;g.fillStyle=C[(r+k*2)%5];g.globalAlpha=.85;g.fillRect(x,r*85+78-h,28,h);g.globalAlpha=1;g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+4,r*85+82-h,5,h-10);g.fillStyle='#8a7a6a';g.fillRect(x+2,r*85+72-h,24,8)}}})}
const NEWS=cvs(512,640);
function drawNews(){const g=NEWS.getContext('2d');g.fillStyle='#efe6cf';g.fillRect(0,0,512,640);g.fillStyle='#1a1410';g.textAlign='center';g.font='900 44px CR';g.fillText('NEW-YORK',256,64);g.font='900 52px CR';g.fillText('TRIBUNE',256,118);
  g.fillRect(20,134,472,5);g.fillRect(20,144,472,2);g.font='900 40px M';g.fillText('SPIRIT',256,206);g.fillText('RAPPINGS!',256,252);g.font='italic 26px CR';g.fillText('The Fox Sisters of Hydesville',256,296);
  g.fillStyle='#2a2018';for(let c=0;c<3;c++)for(let i=0;i<14;i++)g.fillRect(28+c*158,320+i*20,140-rnd(c*20+i)*30,7);g.strokeStyle='#1a1410';g.lineWidth=3;g.strokeRect(10,10,492,620)}
function bareTree(b,x,z,s,seed){b.cyl(x,0,z,.2*s,.12*s,3*s,7,hex('#2a2220'));const C=hex('#2a2220');
  for(let i=0;i<7;i++){const a=rnd(seed+i)*6.28,h=(1.6+rnd(seed*3+i)*1.3)*s,l=(1+rnd(seed*7+i))*s;const p=[x,h,z],q=[x+Math.cos(a)*l,h+l*.8,z+Math.sin(a)*l];rope(b,p,q,.06*s,C);
    for(let k=0;k<2;k++){const a2=a+(k?.7:-.7);rope(b,q,[q[0]+Math.cos(a2)*l*.5,q[1]+l*.4,q[2]+Math.sin(a2)*l*.5],.03*s,C)}}}
const SKEL={};
function drawSkel(g,s={}){g.save();g.lineCap='round';g.lineJoin='round';const ink='#141414',bone='#e8e2cc';g.translate(256,40);g.rotate(s.tilt||0);
  const B=(pts,w)=>{g.strokeStyle=ink;g.lineWidth=w+8;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.strokeStyle=bone;g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()};
  B([[0,120],[0,330]],14);for(let i=0;i<5;i++){B([[-6,150+i*26],[-70+i*4,170+i*28],[-60+i*6,190+i*26]],8);B([[6,150+i*26],[70-i*4,170+i*28],[60-i*6,190+i*26]],8)}
  B([[-60,130],[60,130]],12);B([[-60,130],[-90,230],[-80,320]],10);B([[60,130],[100,220],[120,300]],10);B([[-40,330],[40,330],[30,360],[-30,360],[-40,330]],12);
  B([[-26,360],[-34,480],[-30,590]],12);B([[26,360],[40,480],[44,590]],12);
  g.fillStyle=bone;g.strokeStyle=ink;g.lineWidth=7;g.beginPath();g.ellipse(0,60,54,62,0,0,7);g.fill();g.stroke();g.beginPath();g.rect(-30,100,60,26);g.fill();g.stroke();
  g.fillStyle=ink;g.beginPath();g.ellipse(-20,58,15,18,0,0,7);g.ellipse(20,58,15,18,0,0,7);g.fill();g.beginPath();g.moveTo(0,76);g.lineTo(-7,90);g.lineTo(7,90);g.fill();
  for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*11,100);g.lineTo(i*11,126);g.stroke()}
  if(s.glow){g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,60,40,${s.glow})`;g.beginPath();g.arc(-20,58,8,0,7);g.arc(20,58,8,0,7);g.fill()}g.restore()}
function skeleton(pos,h=1.7,s={}){sprX('skel',512,680,g=>drawSkel(g,s),pos,h,{noShadow:1})}
function buildFx(){
  TX.clap=texClap();TX.clapR=texClap([150,52,40]);TX.wpaper=texPaper();TX.quilt=texQuilt();TX.dirt=texDirt();TX.shelf=texShelf();TX.cstone=texStone([120,112,100]);TX.fplank=texPlank([110,78,48]);
  if(!TX.grass)TX.grass=texGrass();drawNews();TX.news=texFromCanvas(NEWS,false);
  /* ---------- exterior ---------- */
  let b=new G();b.box(FXX,-.3,0,260,.3,220,hex('#3a4a34'),{uv:.15});W.fxG=b.mesh({tex:TX.grass,group:'fx'});
  b=new G();for(let i=0;i<46;i++){const x=FXX-40+rnd(i*3)*80,z=-30+rnd(i*7)*50;if(Math.abs(x-FXX)<6&&z>-8&&z<4)continue;b.cyl(x,0,z,1+rnd(i)*2.4,1.2+rnd(i)*2.4,.04,10,hex('#e8eef6'),{cap:1})}
  b.box(FXX,.01,4.5,1.4,.03,9,hex('#8a7a62'));W.fxSnow=b.mesh({group:'fx',cast:false});
  b=new G();
  // house body
  b.box(FXX,0,-4,7,3.4,5,hex('#ffffff'),{uv:.5});W.fxH=b.mesh({tex:TX.clap,group:'fx'});b=new G();
  const R=hex('#3a3238');b.quad([FXX-3.8,3.3,-1.2],[FXX+3.8,3.3,-1.2],[FXX+3.8,5.4,-4],[FXX-3.8,5.4,-4],R);b.quad([FXX+3.8,3.3,-6.8],[FXX-3.8,3.3,-6.8],[FXX-3.8,5.4,-4],[FXX+3.8,5.4,-4],R);
  b.tri([FXX+3.5,3.4,-1.5],[FXX+3.5,3.4,-6.5],[FXX+3.5,5.2,-4],hex('#e2dccc'));b.tri([FXX-3.5,3.4,-6.5],[FXX-3.5,3.4,-1.5],[FXX-3.5,5.2,-4],hex('#e2dccc'));
  b.box(FXX+2,3.6,-4.6,.7,2.6,.7,hex('#7a3a2a'));b.box(FXX+2,6.2,-4.6,.85,.15,.85,hex('#4a2a20'));
  // porch
  b.box(FXX,0,-.9,5,.35,1.8,hex('#6a5a4a'));b.box(FXX,2.6,-.9,5.4,.12,2.0,hex('#3a3238'));for(const dx of[-2.4,-.8,.8,2.4])b.box(FXX+dx,.35,-.1,.14,2.3,.14,hex('#e8e2d4'));
  b.box(FXX,.35,-.1,5,.08,.06,hex('#e8e2d4'));b.box(FXX,.95,-.1,5,.08,.06,hex('#e8e2d4'));for(let i=0;i<12;i++)b.box(FXX-2.3+i*.42,.35,-.1,.05,.6,.05,hex('#e8e2d4'));
  b.box(FXX,.35,-1.48,1.1,2.1,.08,hex('#4a2a1a'));b.box(FXX+.35,1.3,-1.42,.08,.08,.06,hex('#c8a040'));b.box(FXX,0,.3,1.4,.18,.6,hex('#6a5a4a'));
  // shutters + window frames
  for(const [x,y] of[[-2.3,1.1],[2.3,1.1],[-2.3,4.0],[2.3,4.0]]){if(y>3)continue;for(const s of[-1,1])b.box(FXX+x+s*.72,y,-1.48,.36,1.3,.06,hex('#2a4a3a'));b.box(FXX+x,y-.08,-1.46,1.1,.1,.12,hex('#e8e2d4'));b.box(FXX+x,y+1.22,-1.46,1.1,.1,.12,hex('#e8e2d4'))}
  b.box(FXX,4.0,-1.55,1.0,.9,.06,hex('#e8e2d4'));
  // fence
  for(let i=0;i<34;i++){const x=FXX-12+i*.72;if(Math.abs(x-FXX)<.9)continue;b.box(x,0,2.6,.12,1.0+(i%2)*.1,.06,hex('#d8d2c4'));b.tri([x-.06,1.0+(i%2)*.1,2.6],[x+.06,1.0+(i%2)*.1,2.6],[x,1.15+(i%2)*.1,2.6],hex('#d8d2c4'))}
  b.box(FXX,.35,2.6,24,.08,.05,hex('#b8b2a4'));b.box(FXX,.8,2.6,24,.08,.05,hex('#b8b2a4'));
  // barn
  // well
  b.cyl(FXX+6,0,1,.8,.8,.9,12,hex('#6a6460'));b.cyl(FXX+6,.9,1,.85,.85,.08,12,hex('#4a4440'));for(const s of[-1,1])b.box(FXX+6+s*.75,.9,1,.1,1.4,.1,hex('#4a3a2a'));
  b.quad([FXX+5,2.3,.4],[FXX+7,2.3,.4],[FXX+7,2.7,1],[FXX+5,2.7,1],hex('#3a3238'));b.quad([FXX+7,2.3,1.6],[FXX+5,2.3,1.6],[FXX+5,2.7,1],[FXX+7,2.7,1],hex('#3a3238'));
  // trees, woodpile, cart
  for(const [x,z,s,k] of[[-6,-1,1.3,1],[5.5,-6,1.5,2],[-3,6,1.1,3],[9,4,1.2,4],[-15,2,1.4,5]])bareTree(b,FXX+x,z,s,k*11);
  for(let i=0;i<10;i++)b.cyl(FXX+4.4,.12+(i%3)*.22,-1.0+Math.floor(i/3)*.01-i*.0,.11,.11,1.0,6,hex('#7a5a3a'));
  for(let i=0;i<30;i++){const x=FXX-60+i*4.2+rnd(i)*2,z=-40-rnd(i*3)*12;pine(b,x,z,2.5+rnd(i*5)*2.2,i+90,0)}
  for(let k=0;k<6;k++)b.rock(FXX-70+k*28,-8,-80,26+rnd(k)*10,hex('#1a2230'),k+300,.4);
  W.fx=b.mesh({group:'fx'});
  b=new G();b.box(FXX-12,0,-8,7,4,6,hex('#ffffff'),{uv:.4});W.barn=b.mesh({tex:TX.clapR,group:'fx'});
  b=new G();b.quad([FXX-15.8,4,-4.8],[FXX-8.2,4,-4.8],[FXX-8.2,6,-8],[FXX-15.8,6,-8],hex('#2a2428'));b.quad([FXX-8.2,4,-11.2],[FXX-15.8,4,-11.2],[FXX-15.8,6,-8],[FXX-8.2,6,-8],hex('#2a2428'));
  b.tri([FXX-8.5,4,-5],[FXX-8.5,4,-11],[FXX-8.5,5.9,-8],hex('#963428'));b.box(FXX-12,0,-4.97,2.6,3,.06,hex('#5a1e18'));for(const s of[-1,1])rope(b,[FXX-13.3,.1,-4.92],[FXX-10.7,2.9,-4.92],.05,hex('#e8e2d4'));
  rope(b,[FXX-10.7,.1,-4.92],[FXX-13.3,2.9,-4.92],.05,hex('#e8e2d4'));W.barnR=b.mesh({group:'fx'});
  b=new G();for(const x of[-2.3,2.3])b.box(FXX+x,1.12,-1.47,1.0,1.1,.04,hex('#ffc860',1.8));b.box(FXX,4.05,-1.58,.8,.7,.04,hex('#ffc860',1.4));b.box(FXX-12,2.6,-4.95,.8,.6,.04,hex('#ffb040',.8));
  for(const z of[-3,-5.4])b.box(FXX+3.52,1.2,z,.04,1.0,.9,hex('#ffc860',1.6));W.fxWin=b.mesh({group:'fx',cast:false});
  b=new G();b.box(FXX-1.2,2.0,-.2,.18,.28,.18,hex('#ffd060',3));W.fxLamp=b.mesh({group:'fx',cast:false});
  /* ---------- room ---------- */
  b=new G();b.quad([FIX-4.5,0,3.5],[FIX+4.5,0,3.5],[FIX+4.5,0,-3.5],[FIX-4.5,0,-3.5],hex('#ffffff'),[[0,0],[4,0],[4,3],[0,3]]);W.fiFloor=b.mesh({tex:TX.fplank,group:'fi'});
  b=new G();b.box(FIX-4.6,0,0,.2,3.2,7.2,hex('#ffffff'),{uv:.5});b.box(FIX+4.6,0,0,.2,3.2,7.2,hex('#ffffff'),{uv:.5});b.box(FIX,0,3.6,9.2,3.2,.2,hex('#ffffff'),{uv:.5});W.fiWall=b.mesh({tex:TX.wpaper,group:'fi'});
  b=new G();b.box(FIX,0,-3.6,9.2,3.2,.2,hex('#ffffff'),{uv:.5});W.fiBack=b.mesh({tex:TX.wpaper,group:'fi'});
  b=new G();b.box(FIX,3.2,0,9.4,.2,7.4,hex('#5a4030'));for(let i=-3;i<=3;i++)b.box(FIX+i*1.3,3.0,0,.2,.2,7.2,hex('#4a3020'));
  for(const [x,z,w,d] of[[0,-3.47,9,.06],[-4.47,0,.06,7],[4.47,0,.06,7]])b.box(FIX+x,0,z,w,.22,d,hex('#3a2418'));
  // bed (back wall, left)
  const BX0=FIX-2.4,BZ=-2.4;b.box(BX0,0,BZ,2.0,.5,2.0,hex('#5a3a22'));b.box(BX0,0,BZ-1.05,2.1,1.5,.12,hex('#4a2e1a'));b.box(BX0,0,BZ+1.05,2.1,.8,.12,hex('#4a2e1a'));
  for(const s of[-1,1])for(const dz of[-1.05,1.05])b.cyl(BX0+s*1.02,0,BZ+dz,.07,.07,dz<0?1.7:1.0,8,hex('#3a2212'),{cap:1});
  b.box(BX0-.5,.62,BZ-.75,.8,.22,.42,hex('#f4f0e6'));b.box(BX0+.5,.62,BZ-.75,.8,.22,.42,hex('#f4f0e6'));
  // night table + candle, chair, rocking chair, chest, shelf, round table
  b.box(FIX-.8,0,-3.0,.7,.75,.6,hex('#6a4428'));b.cyl(FIX-.8,.75,-3.0,.09,.09,.04,10,hex('#c8a040'),{cap:1});b.cyl(FIX-.8,.79,-3.0,.045,.045,.28,8,hex('#f4ecd8'),{cap:1});
  b.box(FIX+3.6,0,-2.6,1.2,.7,.7,hex('#5a3a22'));b.box(FIX+3.6,.7,-2.6,1.24,.08,.74,hex('#3a2212'));
  b.box(FIX+1.5,2.1,-3.44,2.2,.08,.3,hex('#5a3a22'));for(let i=0;i<5;i++)b.box(FIX+.6+i*.42,2.18,-3.42,.3,.24+rnd(i)*.15,.22,hex(['#c8a040','#8a3a3a','#3a5a8a','#e8e0d0','#5a7a3a'][i]));
  b.cyl(FIX+1.6,0,.9,.12,.18,.72,10,hex('#5a3a22'));b.cyl(FIX+1.6,.72,.9,1.05,1.05,.08,18,hex('#7a4a2a'),{cap:1,bot:1});
  for(let i=0;i<5;i++){const a=i/5*6.28,x=FIX+1.6+Math.cos(a)*1.45,z=.9+Math.sin(a)*1.45;b.box(x,.45,z,.42,.06,.42,hex('#5a3a22'));for(const s of[-1,1])for(const t of[-1,1])b.box(x+s*.17,0,z+t*.17,.05,.45,.05,hex('#4a2a1a'))}
  b.cyl(FIX+1.6,.8,.9,.12,.12,.05,10,hex('#c8a040'),{cap:1});b.cyl(FIX+1.6,.85,.9,.05,.05,.26,8,hex('#f4ecd8'),{cap:1});
  // rocking chair
  b.box(FIX-3.6,.5,1.8,.7,.07,.7,hex('#6a4428'));b.box(FIX-3.6,.5,2.12,.7,1.0,.07,hex('#6a4428'));for(const s of[-1,1]){b.box(FIX-3.6+s*.32,.05,1.8,.05,.45,.05,hex('#4a2a1a'));b.box(FIX-3.6+s*.32,0,1.8,.06,.06,1.0,hex('#4a2a1a'))}
  // trapdoor
  b.box(FIX+2.4,.005,-1.6,1.2,.02,1.0,hex('#3a2414'));b.box(FIX+2.4,.03,-1.6,1.0,.02,.06,hex('#6a6a6a'));W.fi=b.mesh({group:'fi'});
  b=new G();b.box(BX0,.5,BZ+.15,2.0,.22,1.7,hex('#ffffff'));W.quilt=b.mesh({tex:TX.quilt,group:'fi'});
  b=new G();b.box(FIX-4.48,1.2,-.2,.04,1.3,1.1,hex('#2a3a6a',1.2));W.fiWin=b.mesh({group:'fi',cast:false});
  b=new G();b.box(FIX-4.44,1.2,-.2,.06,1.4,.08,hex('#e8e2d4'));b.box(FIX-4.44,1.82,-.2,.06,.08,1.2,hex('#e8e2d4'));b.box(FIX-4.44,1.2,-.2,.06,.08,1.2,hex('#e8e2d4'));
  for(const s of[-1,1])b.box(FIX-4.42,.6,-.2+s*.75,.05,2.0,.35,hex('#8a2a2a'));W.fiWinF=b.mesh({group:'fi'});
  b=new G();b.rock(FIX-.8,1.12,-3.0,.05,hex('#ffd060',4),1,1.8);b.rock(FIX+1.6,1.17,.9,.05,hex('#ffd060',4),2,1.8);W.flames=b.mesh({group:'fi',cast:false});
  /* ---------- cellar ---------- */
  b=new G();b.quad([CLX-4,0,3],[CLX+4,0,3],[CLX+4,0,-3],[CLX-4,0,-3],hex('#ffffff'),[[0,0],[3,0],[3,2],[0,2]]);W.clFloor=b.mesh({tex:TX.dirt,group:'cl'});
  b=new G();b.box(CLX-4.1,0,0,.2,2.6,6.2,hex('#ffffff'),{uv:.4});b.box(CLX+4.1,0,0,.2,2.6,6.2,hex('#ffffff'),{uv:.4});b.box(CLX,0,3.1,8.2,2.6,.2,hex('#ffffff'),{uv:.4});
  b.box(CLX-2.4,0,-3.1,3.4,2.6,.2,hex('#ffffff'),{uv:.4});b.box(CLX+2.4,0,-3.1,3.4,2.6,.2,hex('#ffffff'),{uv:.4});b.box(CLX,1.9,-3.1,1.4,.7,.2,hex('#ffffff'),{uv:.4});
  b.box(CLX,0,-3.9,1.4,1.9,.2,hex('#ffffff'),{uv:.4});b.box(CLX-.75,0,-3.5,.1,1.9,.8,hex('#ffffff'),{uv:.4});b.box(CLX+.75,0,-3.5,.1,1.9,.8,hex('#ffffff'),{uv:.4});W.clWall=b.mesh({tex:TX.cstone,group:'cl'});
  b=new G();b.box(CLX,0,-3.12,1.42,1.92,.22,hex('#ffffff'),{uv:.4});W.clPatch=b.mesh({tex:TX.cstone,group:'cl'});
  b=new G();b.box(CLX,2.6,0,8.4,.2,6.4,hex('#3a2a1e'));for(let i=-3;i<=3;i++)b.box(CLX+i*1.2,2.4,0,.22,.2,6.2,hex('#2a1e14'));
  for(let i=0;i<7;i++)b.box(CLX+3.0,i*.35,1.6-i*.38,1.0,.08,.36,hex('#5a3e26'));for(const s of[-1,1])rope(b,[CLX+3+s*.5,.1,1.9],[CLX+3+s*.5,2.5,-.8],.05,hex('#4a3020'));
  for(const [x,z,k] of[[-3.3,-2.2,0],[-3.3,-1.2,1],[-2.5,-2.4,2],[3.2,-2.4,3]]){b.cyl(CLX+x,0,z,.38,.38,.95,12,hex('#ffffff'),{cap:1})}
  W.clB=null;
  for(let i=0;i<12;i++)b.rock(CLX-1.2+rnd(i*3)*2.4,.08,-2.6+rnd(i*5)*.5,.12+rnd(i)*.12,hex('#6a6258'),i+500,.7);
  b.box(CLX-3.4,0,1.0,.9,.5,.7,hex('#6a4a2a'));b.box(CLX-3.3,.5,1.2,.7,.4,.6,hex('#7a5a32'));for(let i=0;i<6;i++)b.rock(CLX-3.4+rnd(i)*.5,.55,.9+rnd(i*3)*.3,.1,hex('#b88a3a'),i+700,.9);
  W.cl=b.mesh({group:'cl'});
  b=new G();for(const [x,z] of[[-3.3,-2.2],[-3.3,-1.2],[-2.5,-2.4],[3.2,-2.4]])b.cyl(CLX+x,0,z,.4,.4,.96,12,hex('#ffffff'));W.clBar=b.mesh({tex:texBarrel(),group:'cl'});
  b=new G();b.quad([CLX-3.98,.3,2.4],[CLX-3.98,.3,-.2],[CLX-3.98,2.2,-.2],[CLX-3.98,2.2,2.4],hex('#ffffff'),[[0,1],[1,1],[1,0],[0,0]]);W.clShelf=b.mesh({tex:TX.shelf,group:'cl'});
  b=new G();b.box(CLX,-.01,-3.55,1.3,.02,.8,hex('#2a2018'));W.clNiche=b.mesh({group:'cl'});
}
function newsFly(t,t0,n=7){const u=t-t0;if(u<0||u>3.2)return;for(let i=0;i<n;i++){const p=clamp((u-i*.18)/1.2);if(p<=0)continue;const x=lerp(i%2?820:-120,140+rnd(i*3)*440,eo(p)),y=lerp(200+rnd(i)*900,260+rnd(i*5)*700,eo(p));
  O.save();O.translate(x,y);O.rotate(lerp(i%2?1.2:-1.2,(rnd(i*7)-.5)*.5,eo(p)));const s=.42+rnd(i*9)*.12;O.scale(s,s);O.shadowColor='rgba(0,0,0,.5)';O.shadowBlur=20;O.drawImage(NEWS,-256,-320);O.restore()}}
