/* Берлин 1904: двор с брусчаткой (группа 'be', x=1200) — кирпичные доходные дома с окнами, мансарды, трубы, шпиль вдали,
   афишная тумба (Litfaßsäule), меловая доска на мольберте (drawBrd), стол комиссии, флажки-гирлянды, осенние деревья, сено, бочки,
   фонари, ворота-арка, конюшня. Конь — 2D-спрайт drawHorse()/horse(). Пресет света PRE.autumn. Загружать после world.js, buildBe() после buildWorld(). */
const BX=1200;
PRE.autumn={ld:norm([-.55,.55,.6]),sun:[1.65,1.25,.9],sky:[.55,.6,.78],gnd:[.46,.37,.3],fog:[.96,.84,.68],fogD:.0045,water:0,sky2:['#3a78c8','#8ab8e8','#f4d6a8','#ffc888'],tint:[1,1,1]};
function cvTexB(w,h,f,rep=true){const c=cvs(w,h);f(c.getContext('2d'));return texFromCanvas(c,rep)}
function texCobble(){return cvTexB(512,512,g=>{g.fillStyle='#4a4440';g.fillRect(0,0,512,512);for(let r=0;r<16;r++)for(let k=0;k<17;k++){const x=k*32+(r%2)*16,y=r*32,l=.75+rnd(r*17+k)*.45;
  g.fillStyle=`rgb(${150*l|0},${140*l|0},${128*l|0})`;g.beginPath();g.ellipse(x+15,y+15,13,12,rnd(k+r)*.5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x+12,y+11,7,5,0,0,7);g.fill()}})}
function texFacade(base='#a5523a'){return cvTexB(512,512,g=>{g.fillStyle='#d9c8a8';g.fillRect(0,0,512,512);
  for(let r=0;r<32;r++)for(let k=-1;k<9;k++){const x=k*64+(r%2)*32,y=r*16,l=.8+rnd(r*31+k)*.4;g.fillStyle=base;g.globalAlpha=1;g.fillRect(x+2,y+2,60,13);g.fillStyle=l>1?'#fff':'#000';g.globalAlpha=Math.abs(l-1)*.45;g.fillRect(x+2,y+2,60,13)}g.globalAlpha=1;
  g.fillStyle='#e8dcc0';g.fillRect(0,0,512,22);g.fillRect(150,92,212,20);// cornice + lintel
  g.fillStyle='#f2ead8';g.fillRect(170,110,172,262);g.fillStyle='#1d2a3a';g.fillRect(184,124,144,234);
  const gr=g.createLinearGradient(184,124,328,358);gr.addColorStop(0,'rgba(200,230,255,.55)');gr.addColorStop(.4,'rgba(120,160,200,.1)');gr.addColorStop(1,'rgba(255,220,160,.35)');g.fillStyle=gr;g.fillRect(184,124,144,234);
  g.fillStyle='#f2ead8';g.fillRect(250,124,12,234);g.fillRect(184,220,144,10);g.fillStyle='#c8b890';g.fillRect(160,372,192,18);
  if(rnd(base.length)>-1){g.fillStyle='#8a3a2a';g.fillRect(186,380,140,26);for(let i=0;i<6;i++){g.fillStyle=['#e84a5a','#f0c030','#fff'][i%3];g.beginPath();g.arc(200+i*22,376,9,0,7);g.fill()}}})}
function texSlate(){return cvTexB(256,256,g=>{g.fillStyle='#3a3e48';g.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let k=0;k<9;k++){g.fillStyle=`rgba(255,255,255,${rnd(r*9+k)*.08})`;g.fillRect(k*32+(r%2)*16,r*32,30,30)}})}
function texHay(){return cvTexB(256,256,g=>{g.fillStyle='#e0b850';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){g.strokeStyle=`rgba(${rnd(i)>.5?120:255},${rnd(i)>.5?80:230},20,.35)`;g.lineWidth=2;const x=rnd(i*3)*256,y=rnd(i*7)*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd(i)-.5)*30,y+(rnd(i*5)-.5)*10);g.stroke()}})}
function texPoster(){return cvTexB(1024,512,g=>{const cols=['#f2e4c0','#e8c060','#d8e0e8','#f0d0c0'];for(let i=0;i<4;i++){g.fillStyle=cols[i];g.fillRect(i*256,0,256,512);g.strokeStyle='#3a2a1a';g.lineWidth=6;g.strokeRect(i*256+6,6,244,500)}
  g.fillStyle='#8a1a1a';g.font='900 52px M';g.textAlign='center';g.fillText('DER KLUGE',128,90);g.fillText('HANS',128,150);g.fillStyle='#2a1a10';g.font='32px CR';g.fillText('täglich 12 Uhr',128,470);
  drawHorse(g,{t:0},[128,300,.32]);g.fillStyle='#1a3a6a';g.font='900 46px M';g.fillText('ZIRKUS',384,100);g.font='900 80px M';g.fillStyle='#c02a1a';g.fillText('BUSCH',384,190);g.fillStyle='#2a2a2a';g.font='30px CR';g.fillText('Berlin 1904',384,450);
  g.fillStyle='#2a2a2a';g.font='900 40px M';g.fillText('BIER',640,120);g.fillStyle='#8a5a1a';g.beginPath();g.ellipse(640,290,70,110,0,0,7);g.fill();g.fillStyle='#fff';g.font='900 38px M';g.fillText('1904',896,120);g.font='30px CR';g.fillStyle='#333';for(let i=0;i<7;i++)g.fillRect(800,170+i*40,190,8)},false)}
/* ---- chalkboard ---- */
const BRD=cvs(512,384);
function drawBrd(lines,o={}){const g=BRD.getContext('2d');g.fillStyle='#1f3a2c';g.fillRect(0,0,512,384);for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,255,${rnd(i)*.05})`;g.beginPath();g.arc(rnd(i*3)*512,rnd(i*7)*384,10+rnd(i*5)*40,0,7);g.fill()}
  g.strokeStyle='#8a5a2a';g.lineWidth=22;g.strokeRect(0,0,512,384);g.fillStyle='#f4f2e8';g.textAlign='center';g.textBaseline='middle';
  lines.forEach((l,i)=>{g.font=(l.s||110)+'px CR';g.fillStyle=l.c||'#f4f2e8';g.globalAlpha=l.a??1;g.fillText(l.t,256,(l.y??(110+i*150)))});g.globalAlpha=1;
  if(o.tally){g.strokeStyle='#f4f2e8';g.lineWidth=7;for(let i=0;i<o.tally;i++){const x=110+i*34+(i>=4?40:0);g.beginPath();g.moveTo(x,300);g.lineTo(x+6,360);g.stroke()}}}
/* ---- horse sprite (side view, faces right) ---- */
function drawHorse(g,s,place){const t=s.t||0;g.save();if(place){g.translate(place[0],place[1]);g.scale(place[2],place[2]);g.translate(-384,-340)}
  g.lineJoin='round';g.lineCap='round';const C=s.coat||'#9a6236',D='#2a1a10',L='#c4875a',H='#3a2618';
  const leg=(x0,y0,x1,y1,x2,y2,col)=>{g.strokeStyle=OL;g.lineWidth=40;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle=col;g.lineWidth=28;g.stroke();
    g.save();g.translate(x2,y2);g.fillStyle=H;g.strokeStyle=OL;g.lineWidth=6;g.beginPath();g.rect(-22,-2,44,26);g.fill();g.stroke();g.restore()};
  // tail
  const sw=Math.sin(t*2.2)*.12;g.strokeStyle=OL;g.lineWidth=34;g.beginPath();g.moveTo(170,270);g.quadraticCurveTo(110+sw*100,340,130+sw*160,480);g.stroke();g.strokeStyle=D;g.lineWidth=24;g.stroke();
  // far legs (darker)
  leg(230,360,226,470,232,566,'#7a4a28');leg(470,360,468,470,472,566,'#7a4a28');
  // body
  g.fillStyle=C;g.strokeStyle=OL;g.lineWidth=9;g.beginPath();g.ellipse(355,320,205,100,0,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,230,190,.25)';g.beginPath();g.ellipse(340,295,170,55,0,0,7);g.fill();g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.ellipse(355,375,170,40,0,0,7);g.fill();
  // saddle blanket
  if(s.blanket!==0){g.fillStyle='#b02a2a';g.strokeStyle=OL;g.lineWidth=6;g.beginPath();g.moveTo(290,226);g.lineTo(410,226);g.lineTo(420,330);g.lineTo(280,330);g.closePath();g.fill();g.stroke();g.fillStyle='#f0c030';g.fillRect(286,312,130,10)}
  // near legs; front one taps
  leg(270,370,262,470,270,566,C);const k=clamp(s.tap||0);leg(510,360,510+28*k,468-46*k,516+78*k,566-86*k,C);
  // neck + mane
  const hu=(s.head||0)*20;g.fillStyle=C;g.strokeStyle=OL;g.lineWidth=9;g.beginPath();g.moveTo(455,250);g.quadraticCurveTo(510,170,570,120+hu);g.lineTo(650,150+hu);g.quadraticCurveTo(600,250,560,330);g.closePath();g.fill();g.stroke();
  g.strokeStyle=D;g.lineWidth=22;g.beginPath();g.moveTo(450,246);for(let i=0;i<=6;i++){const u=i/6;g.lineTo(450+u*120+(i%2)*14,246-u*130+hu*u-(i%2)*10)}g.stroke();
  // head
  g.save();g.translate(600,140+hu);g.rotate(.55+(s.tilt||0));
  g.fillStyle=C;g.strokeStyle=OL;g.lineWidth=9;g.beginPath();g.ellipse(55,0,100,52,0,0,7);g.fill();g.stroke();
  g.fillStyle=L;g.beginPath();g.ellipse(128,10,42,40,0,0,7);g.fill();g.stroke();g.fillStyle=OL;g.beginPath();g.ellipse(140,-4,7,10,.3,0,7);g.fill();
  g.strokeStyle=OL;g.lineWidth=6;g.beginPath();g.moveTo(108,34);g.quadraticCurveTo(128,44,150,32);g.stroke();
  g.fillStyle='#f4efe4';g.beginPath();g.moveTo(10,-40);g.quadraticCurveTo(70,-36,104,-22);g.lineTo(98,-8);g.quadraticCurveTo(60,-22,14,-24);g.closePath();g.fill();
  // ears
  for(const dx of[-28,-6]){g.fillStyle=C;g.strokeStyle=OL;g.lineWidth=7;g.beginPath();g.moveTo(dx-14,-40);g.lineTo(dx-26+(s.ears||0)*10,-98);g.lineTo(dx+14,-46);g.closePath();g.fill();g.stroke()}
  // eye
  const lk=s.look||[0,0];if((s.blink||0)>.5){g.strokeStyle=OL;g.lineWidth=6;g.beginPath();g.arc(30,-10,16,.2,Math.PI-.2);g.stroke()}
  else{g.fillStyle='#fff';g.strokeStyle=OL;g.lineWidth=6;g.beginPath();g.ellipse(30,-14,19,23,0,0,7);g.fill();g.stroke();g.fillStyle=OL;g.beginPath();g.arc(30+lk[0]*7,-12+lk[1]*7,9,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(33+lk[0]*7,-16+lk[1]*7,3,0,7);g.fill();
    if(s.brow){g.strokeStyle=OL;g.lineWidth=7;g.beginPath();g.moveTo(8,-44-s.brow*6);g.lineTo(52,-40+s.brow*6);g.stroke()}}
  // bridle
  g.strokeStyle='#5a2a1a';g.lineWidth=7;g.beginPath();g.moveTo(-10,-30);g.lineTo(0,40);g.moveTo(0,10);g.lineTo(110,20);g.stroke();
  g.restore();
  if(s.sweat){g.fillStyle='#8fd3ff';g.strokeStyle=OL;g.lineWidth=4;const y=60+(t*40%40);g.beginPath();g.moveTo(560,y-20);g.quadraticCurveTo(576,y+6,560,y+10);g.quadraticCurveTo(544,y+6,560,y-20);g.fill();g.stroke()}
  g.restore()}
const SPX={};
function sprX(id,Wc,Hc,draw,pos,h,o={}){let r=SPX[id];if(!r)r=SPX[id]={cv:cvs(Wc,Hc),tex:null};const g=r.cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,Wc,Hc);draw(g);
  if(!r.tex)r.tex=texFromCanvas(r.cv,false);else updTex(r.tex,r.cv);SPRITES.push(Object.assign({tex:r.tex,pos,w:h*Wc/Hc,h},o))}
function horse(s,pos,h=2.5,o={}){if(s.blink===undefined)s.blink=((s.t||0)%3.7)<.12?1:0;sprX('horse'+(o.k||''),768,640,g=>drawHorse(g,s),[pos[0],pos[1]-h*.06,pos[2]],h,Object.assign({flip:o.flip},o))}
function autumnTree(b,x,z,s,seed){b.cyl(x,0,z,.22*s,.15*s,2.6*s,7,hex('#4a3222'));const cols=['#e0a030','#d8702a','#c8a83a','#e8c050'];
  for(let i=0;i<6;i++){const a=rnd(seed+i)*6.28,r=rnd(seed*3+i)*1.0*s;b.rock(x+Math.cos(a)*r,2.6*s+rnd(seed+i*7)*1.4*s,z+Math.sin(a)*r,(1.0+rnd(seed*5+i)*.6)*s,hex(cols[i%4]),seed*10+i,.85)}}
function buildBe(){
  TX.cob=texCobble();TX.fac=texFacade();TX.fac2=texFacade('#c8a070');TX.fac3=texFacade('#8a6a5a');TX.slate=texSlate();TX.hay=texHay();TX.poster=texPoster();
  drawBrd([{t:'3 + 2 = ?'}]);TX.brd=texFromCanvas(BRD,false);
  let b=new G();b.quad([BX-80,0,80],[BX+80,0,80],[BX+80,0,-80],[BX-80,0,-80],hex('#ffffff'),[[0,0],[40,0],[40,40],[0,40]]);W.cob=b.mesh({tex:TX.cob,group:'be'});
  // buildings around the yard
  b=new G();b.box(BX,0,-17,36,13,6,hex('#ffffff'),{uv:.25});b.box(BX-18,0,-3,6,13,34,hex('#ffffff'),{uv:.25});W.facA=b.mesh({tex:TX.fac,group:'be'});
  b=new G();b.box(BX+18,0,-3,6,12,34,hex('#ffffff'),{uv:.25});b.box(BX-30,0,-30,14,16,10,hex('#ffffff'),{uv:.25});W.facB=b.mesh({tex:TX.fac2,group:'be'});
  b=new G();b.box(BX+28,0,-32,16,15,10,hex('#ffffff'),{uv:.25});b.box(BX-12,0,-40,18,18,10,hex('#ffffff'),{uv:.25});b.box(BX+10,0,-44,16,14,8,hex('#ffffff'),{uv:.25});W.facC=b.mesh({tex:TX.fac3,group:'be'});
  // mansard roofs
  b=new G();const roof=(x,y,z,w,d,h)=>{b.quad([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2-.8,y+h,z+d/2-1.6],[x-w/2+.8,y+h,z+d/2-1.6],hex('#ffffff'),[[0,0],[w/2,0],[w/2,1],[0,1]]);b.quad([x+w/2,y,z-d/2],[x-w/2,y,z-d/2],[x-w/2+.8,y+h,z-d/2+1.6],[x+w/2-.8,y+h,z-d/2+1.6],hex('#ffffff'),[[0,0],[w/2,0],[w/2,1],[0,1]]);
    b.quad([x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x+w/2-.8,y+h,z-d/2+1.6],[x+w/2-.8,y+h,z+d/2-1.6],hex('#ffffff'));b.quad([x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x-w/2+.8,y+h,z+d/2-1.6],[x-w/2+.8,y+h,z-d/2+1.6],hex('#ffffff'));
    b.box(x,y+h,z,w-1.6,.1,d-3.2,hex('#ffffff'))};
  roof(BX,13,-17,36.4,6.4,2.4);roof(BX-18,13,-3,6.4,34.4,2.4);roof(BX+18,12,-3,6.4,34.4,2.4);roof(BX-30,16,-30,14.4,10.4,2.6);roof(BX+28,15,-32,16.4,10.4,2.6);roof(BX-12,18,-40,18.4,10.4,2.6);roof(BX+10,14,-44,16.4,8.4,2.4);
  W.roofs=b.mesh({tex:TX.slate,group:'be'});
  b=new G();for(const [x,y,z] of[[BX-10,15,-17],[BX+6,15,-18],[BX-18,15,6],[BX+18,14,-10],[BX+18,14,8],[BX-30,18.5,-30],[BX+28,17.4,-32]]){b.box(x,y,z,.9,2.2,.9,hex('#8a4a32'));b.box(x,y+2.2,z,1.1,.25,1.1,hex('#5a3a2a'))}
  // dormers
  for(let k=-3;k<=3;k++){b.box(BX+k*4.5,13.2,-14.6,1.4,1.5,1.2,hex('#e8dcc0'));b.box(BX+k*4.5,14.5,-14.6,1.7,.3,1.4,hex('#3a3e48'))}
  // church spire far away
  b.box(BX+4,0,-70,7,22,7,hex('#b8a888'));b.cyl(BX+4,22,-70,4.4,0,14,4,hex('#4a7a6a'));b.cyl(BX+4,36,-70,.12,.12,2.4,4,hex('#e0c040'));b.box(BX+3.5,37.2,-70,1.2,.12,.12,hex('#e0c040'));
  b.box(BX+4,14,-66.4,2.6,2.6,.1,hex('#f0e8d0'));
  // gate arch (dark passage) in back building
  b.box(BX-8,0,-13.95,3.2,4.2,.12,hex('#120e0c'));b.box(BX-8,4.2,-13.9,3.8,.5,.3,hex('#e8dcc0'));
  // stable doors right building
  for(const z of[-8,-2]){b.box(BX+14.95,0,z,.1,3.2,2.6,hex('#7a4a28'));b.box(BX+14.88,1.6,z,.06,.18,2.4,hex('#5a3418'))}
  // easel + chalkboard
  const ex=BX+2.8,ez=-.6;for(const s of[-1,1])b.box(ex+s*.75,0,ez+.12,.08,2.5,.08,hex('#7a4a28'));b.box(ex,0,ez-.45,.08,2.4,.08,hex('#7a4a28'));b.box(ex,1.05,ez+.1,1.75,.08,.2,hex('#7a4a28'));
  // commission table
  b.box(BX,.78,-6,8,.1,1.4,hex('#6a4022'));for(const x of[-3.8,3.8])for(const z of[-.6,.6])b.box(BX+x,0,-6+z,.12,.78,.12,hex('#4a2a14'));b.box(BX,.2,-5.32,8,.6,.04,hex('#2a5a3a'));
  for(let i=0;i<9;i++){b.box(BX-3.5+i*.9,.88,-5.8,.36,.01,.48,hex('#f4efe0'));if(i%3===0)b.cyl(BX-3.3+i*.9,.88,-6.2,.06,.05,.1,8,hex('#1a1a2a'),{cap:1})}
  for(let i=0;i<7;i++){const x=BX-3.3+i*1.1;b.box(x,0,-7.1,.5,.5,.5,hex('#5a3418'));b.box(x,.5,-7.35,.5,.8,.06,hex('#5a3418'))}
  // bunting
  for(const [p,q] of[[[BX-15,8.5,-14],[BX+15,8.5,4]],[[BX-15,8.5,4],[BX+15,8.5,-14]],[[BX-15,9.5,-6],[BX+15,9.5,-6]]]){rope(b,p,q,.025,hex('#333'));for(let i=1;i<20;i++){const u=i/20,c=V3lerp(p,q,u);c[1]-=Math.sin(u*Math.PI)*1.2;const d=norm(sub(q,p));
    const col=hex(['#d8302a','#f0c030','#2a5ab0','#f4f4f0'][i%4],.15);b.tri([c[0]-d[0]*.25,c[1],c[2]-d[2]*.25],[c[0]+d[0]*.25,c[1],c[2]+d[2]*.25],[c[0],c[1]-.6,c[2]],col)}}
  // advertising column
  b.cyl(BX-9,0,5,1.05,1.05,.4,18,hex('#3a5a4a'),{cap:1});b.cyl(BX-9,3.4,5,1.1,.3,.8,18,hex('#3a5a4a'),{cap:1});b.cyl(BX-9,4.2,5,.12,.02,.5,8,hex('#c0a030'));
  // hay, barrels, trough, cart wheel, lamps
  b.cyl(BX+8,0,-11,.45,.45,1.0,12,hex('#7a4a28'),{cap:1,capCol:hex('#5a3418')});b.cyl(BX+9,0,-11.4,.45,.45,1.0,12,hex('#7a4a28'),{cap:1,capCol:hex('#5a3418')});b.cyl(BX+8.5,1.0,-11.2,.45,.45,1.0,12,hex('#7a4a28'),{cap:1,capCol:hex('#5a3418')});
  b.box(BX+12.4,0,4,.9,.6,2.4,hex('#6a6a70'));b.box(BX+12.4,.55,4,.75,.06,2.2,hex('#3a6a8a',.2));
  b.xf=M4.chain(M4.T(BX+14.6,1.1,-5),M4.RZ(Math.PI/2));b.cyl(0,0,0,1.0,1.0,.12,14,hex('#7a4a28'));b.xf=null;
  for(const [x,z] of[[BX-12,8],[BX+11,9],[BX-12,-11]]){b.cyl(x,0,z,.1,.08,4.2,8,hex('#1e2a24'));b.box(x,4.2,z,.5,.6,.5,hex('#1e2a24'));b.box(x,4.25,z,.4,.5,.4,hex('#fff0c0',.6));b.cyl(x,4.8,z,.36,0,.3,4,hex('#1e2a24'))}
  for(const [x,z,s,k] of[[BX-13,-9,1.1,1],[BX+12,-12,1.0,2],[BX+13,10,1.2,3],[BX-14,12,1.0,4]])autumnTree(b,x,z,s,k);
  // fallen leaves
  for(let i=0;i<160;i++){const x=BX-14+rnd(i*3)*28,z=-13+rnd(i*7)*26;const c=hex(['#e0a030','#d8702a','#c8a83a'][i%3]);b.quad([x,.015,z],[x+.14,.015,z+.05],[x+.16,.015,z-.1],[x+.02,.015,z-.12],c)}
  W.be=b.mesh({group:'be'});
  b=new G();b.cyl(BX-9,.4,5,1.06,1.06,3.0,18,hex('#ffffff'),{uv:.0});W.poster=b.mesh({tex:TX.poster,group:'be'});
  // fix poster UVs: map around cylinder
  { const g2=new G();const seg=18;for(let i=0;i<seg;i++){const a0=i/seg*6.283,a1=(i+1)/seg*6.283;const p=(a,y)=>[BX-9+Math.cos(a)*1.07,y,5+Math.sin(a)*1.07];
    g2.quad(p(a1,.4),p(a0,.4),p(a0,3.4),p(a1,3.4),hex('#ffffff'),[[1-(i+1)/seg,1],[1-i/seg,1],[1-i/seg,0],[1-(i+1)/seg,0]])}MESHES.splice(MESHES.indexOf(W.poster),1);W.poster=g2.mesh({tex:TX.poster,group:'be'})}
  b=new G();b.box(BX+10,0,-12.5,1.6,.9,1.0,hex('#ffffff'));b.box(BX+11.2,0,-12.0,1.4,.9,1.0,hex('#ffffff'));b.box(BX+10.6,.9,-12.3,1.5,.9,1.0,hex('#ffffff'));W.hay=b.mesh({tex:TX.hay,group:'be'});
  b=new G();b.quad([ex-.8,1.15,ez+.22],[ex+.8,1.15,ez+.22],[ex+.8,2.3,ez+.22],[ex-.8,2.3,ez+.22],[1,1,1,.15],[[0,1],[1,1],[1,0],[0,0]]);W.brd=b.mesh({tex:TX.brd,group:'be',cast:false});
}
