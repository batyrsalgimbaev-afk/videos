/* Шахта под Карагандой, 1987 — «Не свисти».
   Группы: 'mn' — штрек на глубине 600 м (x=2200, MX): крепь (стойки+верхняки+затяжка), рельсы со шпалами, вагонетка, кабель, лампы,
           вентиляционная труба, забой, старый заколоченный штрек (W.boards трясутся, W.eyes — 12 огоньков за досками), завал W.rubble;
           'cg' — клеть в стволе (x=2300, CGX): сетчатые стены, ствол уезжает вверх (W.shaftW.M);
           'sf' — поверхность ночью (x=2400, SFX): копёр с колесами и красной звездой, террикон, корпуса с окнами, снег, фонари;
           'lr' — ламповая (x=2500, LRX): стеллажи с шахтёрскими лампами (огоньки зарядки), окошко выдачи, плакат ТБ, лампы дневного света.
   Нужны be.js (cvTexB) и sea.js (rope). */
const MX=2200,CGX=2300,SFX=2400,LRX=2500;
PRE.mine={ld:norm([.2,.9,.3]),sun:[.3,.28,.26],sky:[.2,.19,.2],gnd:[.08,.07,.07],fog:[.03,.03,.035],fogD:.035,water:0,sky2:['#000','#020203','#040406','#060608'],tint:[1,1,1]};
PRE.surf={ld:norm([-.4,.7,.6]),sun:[.32,.36,.55],sky:[.22,.26,.42],gnd:[.3,.32,.4],fog:[.12,.13,.22],fogD:.012,water:0,sky2:['#02040c','#081024','#1a2040','#3a2a3a'],tint:[1,1,1]};
PRE.lamp={ld:norm([.2,.9,.3]),sun:[.55,.62,.6],sky:[.5,.56,.55],gnd:[.25,.26,.25],fog:[.18,.2,.2],fogD:.02,water:0,sky2:['#0a0c0c','#121616','#1a2020','#202828'],tint:[1,1,1]};
function texCoal(){return cvTexB(512,512,g=>{g.fillStyle='#17161a';g.fillRect(0,0,512,512);for(let i=0;i<500;i++){const l=rnd(i)*40;g.fillStyle=`rgb(${20+l|0},${19+l|0},${22+l|0})`;g.beginPath();g.moveTo(rnd(i*3)*512,rnd(i*5)*512);
  for(let k=0;k<4;k++)g.lineTo(rnd(i*3)*512+(rnd(i+k*7)-.5)*60,rnd(i*5)*512+(rnd(i*2+k)-.5)*40);g.fill()}
  g.fillStyle='#6a6a78';for(let i=0;i<220;i++){g.globalAlpha=rnd(i*9)*.8;g.fillRect(rnd(i*11)*512,rnd(i*13)*512,2,2)}g.globalAlpha=1;
  g.strokeStyle='rgba(140,110,60,.25)';g.lineWidth=6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,80+i*120);g.bezierCurveTo(170,40+i*130,340,130+i*110,512,90+i*120);g.stroke()}})}
function texTimber(){return cvTexB(128,512,g=>{g.fillStyle='#6a4a2a';g.fillRect(0,0,128,512);for(let i=0;i<40;i++){g.strokeStyle=`rgba(${rnd(i)>.5?30:150},${rnd(i)>.5?20:110},10,.4)`;g.lineWidth=2+rnd(i*3)*3;g.beginPath();const x=rnd(i*5)*128;g.moveTo(x,0);g.bezierCurveTo(x+10,170,x-10,340,x+4,512);g.stroke()}
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,14,512);g.fillRect(114,0,14,512)})}
function texMesh(){return cvTexB(256,256,g=>{g.clearRect(0,0,256,256);g.strokeStyle='#8a8e94';g.lineWidth=5;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+128,256);g.stroke();g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32-128,256);g.stroke()}
  g.beginPath();g.moveTo(-128,0);g.lineTo(0,256);g.moveTo(256,0);g.lineTo(384,256);g.stroke()})}
function texSnow(){return cvTexB(256,256,g=>{g.fillStyle='#dfe6f0';g.fillRect(0,0,256,256);for(let i=0;i<500;i++){g.fillStyle=`rgba(${rnd(i)>.5?255:150},${rnd(i)>.5?255:160},${rnd(i)>.5?255:190},.35)`;g.beginPath();g.arc(rnd(i*3)*256,rnd(i*7)*256,1+rnd(i*5)*4,0,7);g.fill()}})}
function texBrick2(){return cvTexB(256,256,g=>{g.fillStyle='#6a6660';g.fillRect(0,0,256,256);for(let r=0;r<16;r++)for(let k=-1;k<5;k++){const l=.75+rnd(r*9+k)*.4;g.fillStyle=`rgb(${150*l|0},${92*l|0},${70*l|0})`;g.fillRect(k*64+(r%2)*32+2,r*16+2,60,13)}})}
function texTile(){return cvTexB(256,256,g=>{g.fillStyle='#9aa8a2';g.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let k=0;k<8;k++){const l=.9+rnd(r*8+k)*.15;g.fillStyle=`rgb(${190*l|0},${208*l|0},${200*l|0})`;g.fillRect(k*32+2,r*32+2,28,28)}
  g.fillStyle='#4a6a5a';g.fillRect(0,0,256,40)})}
const SIGN=cvs(512,384),POSTER=cvs(384,512);
function drawSign(){const g=SIGN.getContext('2d');g.fillStyle='#d8d0b0';g.fillRect(0,0,512,384);g.strokeStyle='#b81a1a';g.lineWidth=18;g.strokeRect(9,9,494,366);
  for(let i=0;i<60;i++){g.fillStyle=`rgba(60,40,20,${rnd(i)*.18})`;g.beginPath();g.arc(rnd(i*3)*512,rnd(i*7)*384,8+rnd(i*5)*30,0,7);g.fill()}
  g.fillStyle='#b81a1a';g.font='900 66px M';g.textAlign='center';g.fillText('ВХОД',256,110);g.fillText('ЗАПРЕЩЁН',256,190);g.fillStyle='#1a1a1a';g.font='900 54px M';g.fillText('ШТРЕК №7',256,275);g.font='700 44px M';g.fillText('ЗАКРЫТ 1952',256,340)}
function drawTB(){const g=POSTER.getContext('2d');g.fillStyle='#f0e8d0';g.fillRect(0,0,384,512);g.fillStyle='#b81a1a';g.fillRect(0,0,384,110);g.fillStyle='#fff';g.font='900 44px M';g.textAlign='center';g.fillText('ШАХТЁР!',192,70);
  g.fillStyle='#1a1a1a';g.font='900 34px M';g.fillText('ПРОВЕРЬ',192,170);g.fillText('ЛАМПУ',192,214);g.fillStyle='#b81a1a';g.font='900 30px M';g.fillText('САМОСПАСАТЕЛЬ',192,300);g.fillText('ВСЕГДА С СОБОЙ',192,340);
  g.fillStyle='#333';for(let i=0;i<4;i++)g.fillRect(50,380+i*28,284,9)}
function buildMn(){
  TX.coal=texCoal();TX.timber=texTimber();TX.mesh=texMesh();TX.snow=texSnow();TX.brick2=texBrick2();TX.tile=texTile();drawSign();TX.sign=texFromCanvas(SIGN,false);drawTB();TX.tb=texFromCanvas(POSTER,false);
  /* ===== tunnel (mn): runs along z from +10 to -34 ===== */
  let b=new G();
  b.box(MX-2.4,0,-12,.6,3.6,46,hex('#ffffff'),{uv:.3});b.box(MX+2.4,0,-12,.6,3.6,46,hex('#ffffff'),{uv:.3});b.box(MX,3.4,-12,5.4,.6,46,hex('#ffffff'),{uv:.3});b.box(MX,0,-34.5,5.4,3.6,.6,hex('#ffffff'),{uv:.3});
  b.quad([MX-2.4,0,10],[MX+2.4,0,10],[MX+2.4,0,-35],[MX-2.4,0,-35],hex('#6a6670'),[[0,0],[2,0],[2,18],[0,18]]);
  for(let i=0;i<30;i++)b.rock(MX+(rnd(i)-.5)*4.2,0,-30+rnd(i*3)*38,.15+rnd(i*5)*.25,hex('#2a2a2e'),i,.6);
  // coal face rubble
  for(let i=0;i<14;i++)b.rock(MX-1.8+rnd(i*7)*3.6,0,-33.6+rnd(i*9)*1.2,.3+rnd(i*5)*.4,hex('#1e1e22'),i+50,.8);
  W.mnRock=b.mesh({tex:TX.coal,group:'mn'});
  b=new G();
  for(let z=8;z>-34;z-=2){if(Math.abs(z+14)<1.2)continue;for(const s of[-1,1])b.box(MX+s*1.95,0,z,.28,3.0,.28,hex('#ffffff'),{uv:1});b.box(MX,3.0,z,4.3,.3,.32,hex('#ffffff'),{uv:1});
    b.box(MX-1.95,2.6,z+.4,.12,.4,.6,hex('#ffffff'));}
  for(let i=0;i<9;i++)b.box(MX-1.6+i*.4,3.3,-12,.3,.08,44,hex('#ffffff'),{uv:.5});
  W.mnTim=b.mesh({tex:TX.timber,group:'mn'});
  b=new G();
  // rails + sleepers
  for(let z=9.5;z>-33;z-=.7)b.box(MX,.0,z,1.5,.08,.22,hex('#3a2a1a'));for(const s of[-.5,.5]){b.box(MX+s,.08,-12,.07,.1,44,hex('#6a6a70'));b.box(MX+s,.18,-12,.12,.03,44,hex('#9a9aa4'))}
  // vent duct along ceiling
  b.cyl(MX+1.2,0,0,0,0,0,4,hex('#000'));b.xf=M4.chain(M4.T(MX+1.3,2.65,10),M4.RX(-Math.PI/2));b.cyl(0,0,0,.32,.32,43,14,hex('#4a5a3a'));for(let k=0;k<11;k++)b.cyl(0,k*4,0,.35,.35,.12,14,hex('#3a4a2a'));b.xf=null;
  // cables on left wall
  for(const y of[1.9,2.05,2.2])b.box(MX-2.06,y,-12,.05,.05,44,hex(y>2?'#1a1a1a':'#2a2a2a'));
  // lamps (emissive) every 6m
  for(let z=7;z>-33;z-=6){b.box(MX,2.85,z,.3,.12,.3,hex('#2a2a2a'));b.box(MX,2.75,z,.22,.1,.22,hex('#ffd890',2.2))}
  // mine cart
  const cart=(z,c)=>{b.box(MX,.22,z,1.3,.9,2.0,hex(c));b.box(MX,1.12,z,1.36,.08,2.06,hex('#2a2a2a'));for(const s of[-.55,.55])for(const dz of[-.6,.6]){b.xf=M4.chain(M4.T(MX+s,.22,z+dz),M4.RZ(Math.PI/2));b.cyl(0,-.06,0,.2,.2,.12,10,hex('#1a1a1a'),{cap:1});b.xf=null}
    for(let i=0;i<7;i++)b.rock(MX-.45+rnd(i+z)*.9,1.15,z-.8+rnd(i*3+z)*1.6,.22+rnd(i)*.1,hex('#141418'),i+z*7,.7)};
  cart(-6,'#5a4a3a');cart(-8.4,'#4a5a4a');cart(4,'#5a4a3a');
  // tool box, picks on wall, first-aid box, phone
  b.box(MX+1.9,0,-20,.6,.6,1.2,hex('#7a2a1a'));for(let i=0;i<3;i++){b.box(MX+2.05,.6,-22.4+i*.4,.06,1.6,.06,hex('#6a4a2a'));b.box(MX+2.05,2.1,-22.6+i*.4,.08,.08,.5,hex('#8a8a94'))}
  b.box(MX+2.06,1.4,-1,.08,.6,.5,hex('#e8e4d8'));b.box(MX+2.02,1.55,-1,.06,.25,.08,hex('#c81a1a',.5));b.box(MX+2.02,1.65,-1,.06,.08,.25,hex('#c81a1a',.5));
  b.box(MX-2.06,1.3,-4,.1,.5,.35,hex('#2a3a2a'));b.box(MX-2.0,1.45,-4,.04,.12,.12,hex('#3ad04a',1.2));
  // coal face: drill + wet glints
  b.xf=M4.chain(M4.T(MX+.6,1.1,-32.4),M4.RX(-Math.PI/2.2));b.cyl(0,0,0,.12,.12,1.4,8,hex('#6a6a74'));b.cyl(0,1.4,0,.05,.02,.6,6,hex('#aaaab4'));b.xf=null;
  // old drift opening on left wall at z=-14 (x=-2.4): frame of old black timber + nailed boards (separate mesh)
  b.box(MX-2.3,0,-14,.4,3.2,2.6,hex('#000000'));
  W.mn=b.mesh({group:'mn'});
  b=new G();for(const dz of[-1.15,1.15])b.box(MX-2.0,0,-14+dz,.3,2.8,.3,hex('#3a2a1a'));b.box(MX-2.0,2.8,-14,.34,.3,2.7,hex('#3a2a1a'));W.oldFrame=b.mesh({tex:TX.timber,group:'mn'});
  b=new G();for(let i=0;i<6;i++){const y=.3+i*.42;b.box(MX-1.95,y,-14,.08,.26,2.4+((i%2)*.1),hex('#8a6a42'));}
  b.xf=M4.chain(M4.T(MX-1.9,1.4,-14),M4.RX(.75));b.box(0,-.15,0,.08,.3,3.4,hex('#7a5a36'));b.xf=null;b.xf=M4.chain(M4.T(MX-1.9,1.4,-14),M4.RX(-.75));b.box(0,-.15,0,.08,.3,3.4,hex('#7a5a36'));b.xf=null;
  W.boards=b.mesh({tex:TX.timber,group:'mn'});
  b=new G();b.quad([MX-1.88,1.55,-13.45],[MX-1.88,1.55,-14.55],[MX-1.88,2.35,-14.55],[MX-1.88,2.35,-13.45],hex('#ffffff',.08),[[0,1],[1,1],[1,0],[0,0]]);W.sign=b.mesh({tex:TX.sign,group:'mn',cast:false});
  // 12 lamps in the void behind the boards
  b=new G();for(let i=0;i<12;i++){const z=-14+(rnd(i*3)-.5)*1.8,y=1.0+rnd(i*7)*1.4,x=MX-2.25-rnd(i*5)*.08;b.box(x,y,z,.03,.11,.11,hex('#fff2b0',6))}W.eyes=b.mesh({group:'mn',cast:false});
  // rubble pile after collapse (around z=-20)
  b=new G();for(let i=0;i<40;i++){const a=rnd(i)*6.28,r=rnd(i*3)*2.0;b.rock(MX+Math.cos(a)*r*.9,rnd(i*5)*1.2*(1-r/2.2),-20+Math.sin(a)*r*1.3,.3+rnd(i*7)*.35,hex('#222226'),i+200,.8)}
  for(let i=0;i<4;i++){b.xf=M4.chain(M4.T(MX-1+i*.6,.6+rnd(i)*.5,-20+rnd(i*3)-.5),M4.RZ(.4+rnd(i)*1.2),M4.RY(rnd(i*5)*3));b.box(0,0,0,.25,.25,3,hex('#5a3a1a'));b.xf=null}
  W.rubble=b.mesh({group:'mn'});
  b=new G();b.xf=M4.chain(M4.T(MX+.4,.55,-19.2),M4.RZ(-.3));b.box(0,0,0,.06,.06,.9,hex('#8a5a2a'));b.box(0,0,.45,.5,.08,.08,hex('#8a8a94'));b.xf=null;W.pick=b.mesh({group:'mn'});
  /* ===== cage (cg) ===== */
  b=new G();b.box(CGX,0,0,2.4,.12,2.4,hex('#4a4a50'));b.box(CGX,3.0,0,2.4,.12,2.4,hex('#3a3a40'));for(const s of[-1,1])for(const t of[-1,1])b.box(CGX+s*1.15,0,t*1.15,.12,3.0,.12,hex('#6a6a72'));
  b.box(CGX,2.9,0,.25,.1,.25,hex('#ffe0a0',2.5));W.cage=b.mesh({group:'cg'});
  b=new G();for(const [p,q,r,s2] of[[[CGX-1.15,0,-1.15],[CGX+1.15,0,-1.15],[CGX+1.15,3,-1.15],[CGX-1.15,3,-1.15]],[[CGX-1.15,0,1.15],[CGX-1.15,0,-1.15],[CGX-1.15,3,-1.15],[CGX-1.15,3,1.15]],[[CGX+1.15,0,-1.15],[CGX+1.15,0,1.15],[CGX+1.15,3,1.15],[CGX+1.15,3,-1.15]]])b.quad(p,q,r,s2,hex('#ffffff'),[[0,0],[2,0],[2,2.5],[0,2.5]]);
  W.cageMesh=b.mesh({tex:TX.mesh,group:'cg',alpha:1});
  b=new G();b.box(CGX,-60,-2.0,6,120,.4,hex('#ffffff'),{uv:.25});b.box(CGX-2.0,-60,0,.4,120,6,hex('#ffffff'),{uv:.25});b.box(CGX+2.0,-60,0,.4,120,6,hex('#ffffff'),{uv:.25});
  for(let y=-58;y<60;y+=4){b.box(CGX,y,-1.75,4,.25,.2,hex('#5a3a1a'));b.box(CGX-1.75,y,0,.2,.25,4,hex('#5a3a1a'));b.box(CGX+1.75,y,0,.2,.25,4,hex('#5a3a1a'))}
  for(let y=-56;y<60;y+=12)b.box(CGX+1.7,y,-1.6,.15,.15,.15,hex('#ffd890',2));
  W.shaftW=b.mesh({tex:TX.coal,group:'cg'});
  /* ===== surface (sf) ===== */
  b=new G();b.quad([SFX-80,0,40],[SFX+80,0,40],[SFX+80,0,-90],[SFX-80,0,-90],hex('#ffffff'),[[0,0],[40,0],[40,60],[0,60]]);W.sfSnow=b.mesh({tex:TX.snow,group:'sf'});
  b=new G();for(const [x,z,w2,h,d] of[[SFX-12,-8,10,7,8],[SFX+13,-10,12,9,10],[SFX-28,-22,16,10,10],[SFX+30,-26,14,8,10]])b.box(x,0,z,w2,h,d,hex('#ffffff'),{uv:.3});W.sfBld=b.mesh({tex:TX.brick2,group:'sf'});
  b=new G();
  // headframe: four lattice legs + platform + wheels + star
  const leg=(p,q)=>rope(b,p,q,.18,hex('#5a6a7a'));const H=18,cx=SFX,cz=-14;
  for(const s of[-1,1])for(const t of[-1,1])leg([cx+s*3,0,cz+t*3],[cx+s*1.2,H,cz+t*1.2]);
  for(let y=2;y<H;y+=2.5){const k=1-y/H*.6;for(const [a,c] of[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]]){const r=3*k+1.2*(1-k);rope(b,[cx+a[0]*r,y,cz+a[1]*r],[cx+c[0]*r,y,cz+c[1]*r],.08,hex('#4a5a6a'))}
    rope(b,[cx-3*k,y,cz+3*k],[cx+3*k,y+2.5,cz+3*k],.06,hex('#4a5a6a'))}
  b.box(cx,H,cz,3.4,.3,3.4,hex('#3a4a5a'));
  for(const s of[-.8,.8]){b.xf=M4.chain(M4.T(cx+s,H+1.8,cz),M4.RZ(Math.PI/2));b.cyl(0,-.15,0,1.6,1.6,.3,20,hex('#6a7a8a'));b.cyl(0,-.2,0,.25,.25,.4,8,hex('#2a2a2a'));b.xf=null;
    for(let i=0;i<8;i++){const a=i/8*6.28;rope(b,[cx+s,H+1.8,cz],[cx+s,H+1.8+Math.sin(a)*1.55,cz+Math.cos(a)*1.55],.05,hex('#5a6a7a'))}}
  b.box(cx-1.6,H-.5,cz+.2,.15,1,.15,hex('#5a6a7a'));
  // star
  const star=(x,y,z,r,col)=>{for(let i=0;i<5;i++){const a=i/5*6.283-Math.PI/2,a2=a+Math.PI/5,a0=a-Math.PI/5;b.tri([x,y,z],[x+Math.cos(a0)*r*.42,y-Math.sin(a0)*r*.42,z],[x+Math.cos(a)*r,y-Math.sin(a)*r,z],col);b.tri([x,y,z],[x+Math.cos(a)*r,y-Math.sin(a)*r,z],[x+Math.cos(a2)*r*.42,y-Math.sin(a2)*r*.42,z],col)}};
  star(cx,H+4.6,cz+.3,1.3,hex('#ff2a1a',2.6));
  // cables from wheels to engine house
  rope(b,[cx,H+3.3,cz],[SFX+13,8.5,-10],.04,hex('#1a1a1a'));rope(b,[cx,H+3.0,cz],[SFX+13,8.0,-10.6],.04,hex('#1a1a1a'));
  // spoil heap (terrikon)
  b.cyl(SFX-40,0,-60,26,1.5,30,16,hex('#26262a'));b.cyl(SFX+44,0,-70,22,1.2,24,14,hex('#2a2a2e'));
  // windows (lit) on buildings
  for(const [x,z,w2,h,d] of[[SFX-12,-8,10,7,8],[SFX+13,-10,12,9,10],[SFX-28,-22,16,10,10],[SFX+30,-26,14,8,10]])for(let f=0;f<Math.floor(h/3);f++)for(let k=0;k<Math.floor(w2/2.5);k++){const lx=x-w2/2+1.4+k*2.5;
    b.box(lx,1.2+f*3,z+d/2+.02,1.2,1.4,.05,rnd(lx+f*3)>.4?hex('#ffc070',1.6):hex('#1a2030',.2))}
  // street lamps (sodium) + fence
  for(const x of[SFX-16,SFX-6,SFX+4,SFX+14]){b.cyl(x,0,2,.1,.08,5.2,8,hex('#2a2a30'));b.box(x+.5,5.2,2,1.2,.12,.3,hex('#2a2a30'));b.box(x+.9,5.1,2,.5,.12,.3,hex('#ffa040',2.4))}
  for(let x=SFX-30;x<SFX+30;x+=1.6){b.box(x,0,8,.08,1.4,.08,hex('#3a3a40'))}b.box(SFX,1.2,8,60,.06,.06,hex('#3a3a40'));b.box(SFX,.6,8,60,.06,.06,hex('#3a3a40'));
  // snow drifts
  for(let i=0;i<30;i++)b.rock(SFX-30+rnd(i)*60,0,-4+rnd(i*3)*14,.6+rnd(i*5)*1.2,hex('#d8e0ec'),i+300,.35);
  W.sf=b.mesh({group:'sf'});
  // snow on roofs
  b=new G();for(const [x,z,w2,h,d] of[[SFX-12,-8,10,7,8],[SFX+13,-10,12,9,10],[SFX-28,-22,16,10,10],[SFX+30,-26,14,8,10]])b.box(x,h,z,w2+.3,.25,d+.3,hex('#ffffff'));W.sfRoof=b.mesh({tex:TX.snow,group:'sf'});
  /* ===== lamp room (lr) ===== */
  b=new G();b.quad([LRX-6,0,6],[LRX+6,0,6],[LRX+6,0,-6],[LRX-6,0,-6],hex('#6a6a64'),[[0,0],[6,0],[6,6],[0,6]]);
  b.box(LRX,0,-6.3,12,4,.6,hex('#ffffff'),{uv:.5});b.box(LRX-6.3,0,0,.6,4,12.6,hex('#ffffff'),{uv:.5});b.box(LRX+6.3,0,0,.6,4,12.6,hex('#ffffff'),{uv:.5});W.lrWall=b.mesh({tex:TX.tile,group:'lr'});
  b=new G();b.box(LRX,4,0,12.6,.3,12.6,hex('#2a2e2e'));
  for(const x of[-3,0,3])b.box(LRX+x,3.85,-1,.25,.1,3,hex('#e8fff8',2.4));
  // racks of lamps
  for(const [rx,rz] of[[-4,-5.4],[0,-5.4],[4,-5.4]]){b.box(LRX+rx,0,rz,3.4,3.2,.5,hex('#3a4a44'));for(let r=0;r<6;r++)for(let k=0;k<8;k++){const x=LRX+rx-1.4+k*.4,y=.4+r*.46;
    b.box(x,y,rz+.28,.28,.3,.06,hex('#2a2a2a'));b.box(x,y+.18,rz+.32,.14,.12,.03,hex('#f0e8c0',.3));b.box(x+.1,y+.05,rz+.32,.04,.04,.02,rnd(x*7+r)>.15?hex('#3aff5a',3):hex('#ff3a2a',3))}}
  // counter with window
  b.box(LRX+4.5,0,2,3,1.1,.8,hex('#5a6a64'));b.box(LRX+4.5,1.1,2,3.1,.08,.9,hex('#3a3a34'));
  b.box(LRX-5.9,0,1,.5,1,2.4,hex('#4a5a54'));
  W.lr=b.mesh({group:'lr'});
  b=new G();b.quad([LRX-1.0,1.3,-5.98],[LRX+0.0,1.3,-5.98],[LRX+0.0,2.6,-5.98],[LRX-1.0,2.6,-5.98],hex('#ffffff',.15),[[0,1],[1,1],[1,0],[0,0]]);
  // (poster placed on the side wall instead, rack covers back wall)
  b=new G();b.quad([LRX-5.98,1.4,-1.2],[LRX-5.98,1.4,-2.4],[LRX-5.98,3.0,-2.4],[LRX-5.98,3.0,-1.2],hex('#ffffff',.15),[[0,1],[1,1],[1,0],[0,0]]);W.tb=b.mesh({tex:TX.tb,group:'lr',cast:false});
}
