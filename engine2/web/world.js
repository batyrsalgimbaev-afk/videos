/* textures + geometry for 3 locations: island (isl), interior (int), stairs (st) */
function texPlanks(base='#a8703f'){const c=cvs(512,512),g=c.getContext('2d');for(let i=0;i<8;i++){const y=i*64;const l=.85+rnd(i)*.3;g.fillStyle=base;g.fillRect(0,y,512,64);g.fillStyle=`rgba(${l>1?255:0},${l>1?255:0},${l>1?255:0},${Math.abs(l-1)*.5})`;g.fillRect(0,y,512,64);
  g.strokeStyle='rgba(60,30,10,.25)';g.lineWidth=2;for(let k=0;k<6;k++){g.beginPath();g.moveTo(0,y+8+k*9+rnd(i*7+k)*4);g.bezierCurveTo(170,y+4+k*9,340,y+14+k*9,512,y+8+k*9);g.stroke()}
  g.fillStyle='rgba(40,20,5,.7)';g.fillRect(0,y,512,4);const x=rnd(i*3)*400;g.fillRect(x,y,4,64);g.fillStyle='#3a2a1a';g.beginPath();g.arc(x+14,y+32,3,0,7);g.arc(x-10,y+32,3,0,7);g.fill()}return texFromCanvas(c)}
function texStone(base='#8a8680',mortar='#5d5a55',bh=48,bw=96){const c=cvs(512,512),g=c.getContext('2d');g.fillStyle=mortar;g.fillRect(0,0,512,512);
  for(let r=0;r<512/bh;r++)for(let k=-1;k<512/bw+1;k++){const x=k*bw+(r%2)*bw/2,y=r*bh;const l=.8+rnd(r*31+k)*.4;g.fillStyle=base;g.globalAlpha=1;g.fillRect(x+3,y+3,bw-6,bh-6);g.fillStyle=l>1?'#fff':'#000';g.globalAlpha=Math.abs(l-1)*.5;g.fillRect(x+3,y+3,bw-6,bh-6);
    g.globalAlpha=.25;g.fillStyle='#fff';g.fillRect(x+3,y+3,bw-6,5);g.fillStyle='#000';g.fillRect(x+3,y+bh-8,bw-6,5)}g.globalAlpha=1;return texFromCanvas(c)}
function texRock(){const c=cvs(256,256),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){g.fillStyle=`rgba(0,0,0,${rnd(i)*.12})`;g.beginPath();g.arc(rnd(i*3)*256,rnd(i*7)*256,2+rnd(i*5)*10,0,7);g.fill()}
  g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;for(let i=0;i<30;i++){g.beginPath();let x=rnd(i*11)*256,y=rnd(i*13)*256;g.moveTo(x,y);for(let k=0;k<4;k++){x+=(rnd(i*k+1)-.5)*60;y+=(rnd(i*k+2)-.5)*60;g.lineTo(x,y)}g.stroke()}return texFromCanvas(c)}
function texGrass(){const c=cvs(256,256),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<1500;i++){g.strokeStyle=`rgba(${rnd(i)>.5?40:255},${rnd(i)>.5?60:255},0,${.08+rnd(i*2)*.12})`;g.lineWidth=2;const x=rnd(i*3)*256,y=rnd(i*7)*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd(i)-.5)*6,y-6-rnd(i*9)*8);g.stroke()}return texFromCanvas(c)}
function texPlaster(){const c=cvs(256,256),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<400;i++){g.fillStyle=`rgba(0,0,0,${rnd(i)*.05})`;g.beginPath();g.arc(rnd(i*3)*256,rnd(i*7)*256,4+rnd(i*5)*16,0,7);g.fill()}return texFromCanvas(c)}
const TX={};
const PAPER=cvs(512,700),LOG=cvs(700,512);
function drawContract(p){const g=PAPER.getContext('2d');g.fillStyle='#f1e6c8';g.fillRect(0,0,512,700);g.strokeStyle='#8a6a3a';g.lineWidth=10;g.strokeRect(14,14,484,672);
  g.fillStyle='#3a2a1a';g.font='900 46px M';g.textAlign='center';g.fillText('КОНТРАКТ',256,90);g.font='600 22px M';g.fillText('смотритель маяка · 1901',256,128);
  g.fillStyle='#8a7a66';for(let i=0;i<7;i++)g.fillRect(60,170+i*30,392-rnd(i)*120,8);
  g.fillStyle='#3a2a1a';g.font='800 30px M';g.fillText('ЖАЛОВАНЬЕ: ×3',256,420);
  g.save();g.globalAlpha=p;g.fillStyle='rgba(200,30,30,.12)';g.fillRect(40,450,432,150);g.strokeStyle='#c21f1f';g.lineWidth=6;g.strokeRect(40,450,432,150);g.fillStyle='#b01818';g.font='900 34px M';g.fillText('ПРАВИЛО:',256,500);g.font='800 26px M';g.fillText('НОЧЬЮ НА ПОСТУ ВСЕГДА ДВОЕ.',256,540);g.fillText('НИКОГДА — ОДИН.',256,575);g.restore();
  g.save();g.translate(380,640);g.rotate(-.2);g.strokeStyle='#c21f1f';g.lineWidth=5;g.beginPath();g.arc(0,0,40,0,7);g.stroke();g.font='900 16px M';g.fillStyle='#c21f1f';g.fillText('ПЕЧАТЬ',0,6);g.restore()}
function drawLog(p){const g=LOG.getContext('2d');g.fillStyle='#ede2c4';g.fillRect(0,0,700,512);g.fillStyle='#cdbf9c';g.fillRect(346,0,8,512);
  g.strokeStyle='rgba(90,110,160,.35)';g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(20,60+i*32);g.lineTo(680,60+i*32);g.stroke()}
  g.fillStyle='#4a4038';g.font='22px CR';g.textAlign='left';const old=['12 дек. Ветер усилился.','14 дек. Шторм. Лодки нет.','16 дек. Артур в жару.','18 дек. Джон не спит.'];old.forEach((l,i)=>g.fillText(l,30,88+i*32));
  const L=['Я один.','Кто-то поднимается','по лестнице.','Теперь нас','снова двое.'];const tot=L.join('').length;let n=Math.floor(tot*p),k=0;g.fillStyle='#2a1a50';g.font='30px CR';
  L.forEach((l,i)=>{const s=l.slice(0,Math.max(0,Math.min(l.length,n-k)));k+=l.length;g.fillText(s,375,92+i*44)});
  if(p>=1){g.fillStyle='rgba(120,10,10,.55)';g.beginPath();g.ellipse(560,420,26,18,.4,0,7);g.fill()}}
function lighthouse(b,x,y,z){
  b.cyl(x,y,z,3.0,2.8,1.2,18,hex('#8d877e'),{cap:1,uv:.5});
  const rows=10,H=12.5;for(let i=0;i<rows;i++){const r1=2.3-.75*i/rows,r2=2.3-.75*(i+1)/rows;b.cyl(x,y+1.2+i*H/rows,z,r1,r2,H/rows,20,hex(i%2?'#c8302b':'#f3efe6'))}
  const top=y+1.2+H;b.cyl(x,top,z,2.6,2.6,.35,20,hex('#2a2a2e'),{cap:1,bot:1});
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2;b.box(x+Math.cos(a)*2.45,top+.35,z+Math.sin(a)*2.45,.08,1,.08,hex('#2a2a2e'))}
  b.cyl(x,top+1.25,z,2.5,2.5,.1,24,hex('#2a2a2e'),{cap:1,bot:1});
  b.cyl(x,top+.35,z,1.45,1.45,.35,16,hex('#2a2a2e'),{cap:0});
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;b.box(x+Math.cos(a)*1.42,top+.7,z+Math.sin(a)*1.42,.1,1.8,.1,hex('#2a2a2e'))}
  b.cyl(x,top+2.5,z,1.7,.05,1.5,16,hex('#b02a25'),{});b.cyl(x,top+2.45,z,1.75,1.75,.1,16,hex('#2a2a2e'),{cap:1,bot:1});b.box(x,top+4,z,.12,.7,.12,hex('#2a2a2e'));
  b.box(x,y+1.2,z+2.15,1.1,2,.5,hex('#4a2c1a'));b.box(x+0,y+6,z+1.95,.7,.9,.3,hex('#1b2435'));b.box(x,y+10,z+1.75,.6,.8,.3,hex('#1b2435'))}
function house(b,x,y,z){b.box(x,y,z,6,3,4.5,hex('#efe6d6'),{uv:0});const ry=y+3;
  const P=(i,j,k)=>[x+i,ry+j,z+k];b.quad(P(-3.3,0,2.6),P(3.3,0,2.6),P(3.3,1.8,0),P(-3.3,1.8,0),hex('#8a3b2a'));b.quad(P(3.3,0,-2.6),P(-3.3,0,-2.6),P(-3.3,1.8,0),P(3.3,1.8,0),hex('#7a3424'));
  b.tri(P(3,0,2.25),P(3,0,-2.25),P(3,1.8,0),hex('#e6dccb'));b.tri(P(-3,0,-2.25),P(-3,0,2.25),P(-3,1.8,0),hex('#e6dccb'));
  b.box(x+1.8,ry+.6,z-1,.6,2,.6,hex('#7a6e64'));b.box(x-1.6,y,z+2.27,1,2.1,.1,hex('#5a3a22'));b.box(x-1.6,y+1.0,z+2.33,.1,.1,.05,hex('#e8c34a'))}
function houseWin(b,x,y,z,col,e){for(const dx of[.6,2.1])b.box(x+dx,y+1.2,z+2.26,.9,1,.06,hex(col,e));b.box(x+3.03,y+1.2,z,.06,1,.9,hex(col,e))}
function buildWorld(){
  TX.planks=texPlanks();TX.dark=texPlanks('#7a5232');TX.stone=texStone();TX.rock=texRock();TX.grass=texGrass();TX.plaster=texPlaster();TX.wallst=texStone('#9a948a','#4e4a44',40,80);
  drawContract(0);TX.paper=texFromCanvas(PAPER,false);drawLog(0);TX.log=texFromCanvas(LOG,false);
  /* ---------- island ---------- */
  let b=new G();b.grid(0,0,420,420,150,150,0,hex('#1d6c96'));W.sea=b.mesh({water:1,group:'isl',cast:false});
  b=new G();for(let k=0;k<34;k++){const a=k/34*Math.PI*2+rnd(k)*.2,r=11+rnd(k*3)*2.5;b.rock(Math.cos(a)*r,.6+rnd(k*5)*1.2,Math.sin(a)*r,2.2+rnd(k*7)*2,hex('#837a70'),k,.8)}
  for(let k=0;k<10;k++){const a=rnd(k*9)*6.28,r=14+rnd(k*4)*4;b.rock(Math.cos(a)*r,-.2,Math.sin(a)*r,1+rnd(k)*1.4,hex('#6f675e'),k+50,.7)}
  b.cyl(0,-1,0,12.6,11.8,4,28,hex('#8a8178'),{uv:.25});W.rocks=b.mesh({tex:TX.rock,group:'isl'});
  b=new G();b.cyl(0,3,0,11.8,11.2,.25,28,hex('#7f9a52'),{cap:1,capCol:hex('#86a356'),uv:.3});W.grass=b.mesh({tex:TX.grass,group:'isl'});
  b=new G();lighthouse(b,0,3.2,0);house(b,7,3.2,3);
  // pier
  for(let i=0;i<16;i++)b.box(-3,1.8,11+i*1.0,2.2,.12,.9,hex('#9a6a3e'));for(let i=0;i<6;i++)for(const s of[-1,1])b.cyl(-3+s*1.05,-.5,11.5+i*3,.15,.15,2.4,6,hex('#5a3c22'),{cap:1});
  b.box(-3,1.2,10.5,2.2,.6,1.5,hex('#8d877e'));
  // fence, barrels, crates
  for(let i=0;i<6;i++)b.box(9+i*.0,3.25,-1-i*1.2,.12,.9,.12,hex('#6b4a2a'));b.box(9,3.95,-4,.08,.08,7.2,hex('#6b4a2a'));
  b.cyl(4,3.25,6,.45,.45,1,10,hex('#8a5a32'),{cap:1});b.cyl(4.9,3.25,6.3,.45,.45,1,10,hex('#8a5a32'),{cap:1});b.box(-4,3.25,4,1,1,1,hex('#a0783c'));b.box(-4.2,4.25,4.1,.7,.7,.7,hex('#b08848'));
  W.lh=b.mesh({group:'isl'});
  b=new G();b.cyl(0,3.2+1.2+12.5+.35,0,1.35,1.35,1.8,16,hex('#ffc860',.9),{});W.lampOn=b.mesh({group:'isl',cast:false});
  b=new G();b.cyl(0,3.2+1.2+12.5+.35,0,1.35,1.35,1.8,16,hex('#6c8aa0',.0),{});W.lampOff=b.mesh({group:'isl',cast:false});
  b=new G();houseWin(b,7,3.2,3,'#ffcf6a',1.3);W.winOn=b.mesh({group:'isl',cast:false});
  b=new G();houseWin(b,7,3.2,3,'#20303e',0);W.winOff=b.mesh({group:'isl',cast:false});
  // beam (glow cone along +x)
  b=new G();{const L=70,R=7,seg=12;for(let i=0;i<seg;i++){const a0=i/seg*6.28,a1=(i+1)/seg*6.28;b.tri([0,0,0],[L,Math.cos(a0)*R,Math.sin(a0)*R],[L,Math.cos(a1)*R,Math.sin(a1)*R],hex('#fff1b8',.5),[.5,0],[0,1],[1,1])}}
  W.beam=b.mesh({group:'isl',glow:true,cast:false});
  // rowboat
  b=new G();b.box(0,0,0,1.5,.35,3.6,hex('#7a4a2a'));const P=(x,y,z)=>[x,y,z];b.quad(P(-.75,.35,1.8),P(.75,.35,1.8),P(0,.6,2.6),P(0,.6,2.6),hex('#6a3e22'));b.tri(P(-.75,0,1.8),P(.75,0,1.8),P(0,.6,2.6),hex('#6a3e22'));
  b.box(-.78,.3,0,.08,.45,3.6,hex('#c8302b'));b.box(.78,.3,0,.08,.45,3.6,hex('#c8302b'));b.box(0,.35,.5,1.5,.08,.4,hex('#a07040'));b.box(0,.35,-.8,1.5,.08,.4,hex('#a07040'));
  W.boat=b.mesh({group:'isl'});
  // steamship
  b=new G();b.box(0,0,0,4,2.2,14,hex('#2a2a30'),{cols:{t:hex('#c9b38a')}});b.box(0,1.6,0,4.04,.4,14.04,hex('#b02a25'),{skip:['t','d']});b.tri([-2,0,7],[2,0,7],[0,2.2,10],hex('#2a2a30'));b.tri([-2,2.2,7],[0,2.2,10],[2,2.2,7],hex('#c9b38a'));b.quad([-2,0,7],[0,2.2,10],[-2,2.2,7],[-2,2.2,7],hex('#24242a'));b.quad([2,0,7],[2,2.2,7],[0,2.2,10],[0,2.2,10],hex('#24242a'));
  b.box(0,2.2,-2,3,2,5,hex('#efe8da'));for(let i=0;i<4;i++)b.box(1.52,3.1,-4+i*1.2,.05,.6,.7,hex('#ffd27a',.8));b.cyl(0,4.2,-1.5,.6,.6,3,12,hex('#1c1c1c'));b.cyl(0,5.6,-1.5,.62,.62,.6,12,hex('#c8302b'));b.box(0,2.2,4,.15,6,.15,hex('#4a3a2a'));
  W.ship=b.mesh({group:'isl'});
  /* ---------- interior at (100,0,0) ---------- */
  const IX=100;b=new G();b.xf=M4.T(IX,0,0);
  b.box(0,-.1,0,8,.1,7,hex('#b47a48'),{uv:.5});W.floor=null;
  const wall=hex('#c08a58');
  b.box(0,0,-3.5,8,1.1,.2,wall,{uv:.5});b.box(-2.4,1.1,-3.5,3.2,1.5,.2,wall,{uv:.5});b.box(2.4,1.1,-3.5,3.2,1.5,.2,wall,{uv:.5});b.box(0,2.6,-3.5,8,1.4,.2,wall,{uv:.5});
  b.box(-4,0,0,.2,4,7,wall,{uv:.5});b.box(4,0,0,.2,4,7,wall,{uv:.5});b.box(0,4,0,8,.15,7,hex('#7a5232'),{uv:.5});
  for(let i=-3;i<=3;i+=1.5)b.box(i,3.7,0,.25,.3,7,hex('#5a3a22'));
  b.box(0,1.1,-3.45,1.6,.12,.35,hex('#5a3a22'));b.box(0,2.6,-3.45,1.6,.12,.3,hex('#5a3a22'));b.box(0,1.1,-3.5,.08,1.5,.12,hex('#5a3a22'));b.box(0,1.85,-3.5,1.6,.08,.12,hex('#5a3a22'));
  W.room=b.mesh({tex:TX.planks,group:'int'});
  b=new G();b.xf=M4.T(IX,0,0);
  b.box(0,.75,0,2,.1,1.2,hex('#8a5a32'));for(const [dx,dz] of[[-.9,-.5],[.9,-.5],[-.9,.5],[.9,.5]])b.box(dx,0,dz,.1,.75,.1,hex('#5a3a22'));
  for(const [cx,cz] of[[-1.5,0],[1.5,0],[0,1.1]]){b.box(cx,.45,cz,.5,.06,.5,hex('#7a4a2a'));for(const [dx,dz] of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])b.box(cx+dx,0,cz+dz,.06,.45,.06,hex('#5a3a22'))}
  b.cyl(-.75,.85,.35,.07,.07,.14,10,hex('#f2f2f2'),{cap:1});b.cyl(.8,.85,-.35,.07,.07,.14,10,hex('#3a6a9a'),{cap:1});
  for(let i=0;i<5;i++)b.box(.62+i*.06,.851,.3+rnd(i)*.08,.1,.01,.14,hex('#ffffff'));
  // bunk bed right wall
  b.box(3.2,0,-1.6,1.4,.5,2.6,hex('#6a4426'));b.box(3.2,.5,-1.6,1.3,.2,2.5,hex('#e9e3d6'));b.box(3.2,.7,-1.4,1.3,.12,2,hex('#a33a2a'));
  b.box(3.2,1.8,-1.6,1.4,.15,2.6,hex('#6a4426'));b.box(3.2,1.95,-1.6,1.3,.2,2.5,hex('#e9e3d6'));b.box(3.2,2.15,-1.4,1.3,.12,2,hex('#3a5a8a'));
  for(const [dx,dz] of[[-.68,-2.88],[.68,-2.88],[-.68,-.32],[.68,-.32]])b.box(3.2+dx,0,dz,.1,2.6,.1,hex('#5a3a22'));
  // stove
  b.box(-3.2,0,-2.6,1,1.1,.9,hex('#2a2a2a'));b.box(-3.2,.3,-2.14,.5,.4,.05,hex('#ff7a2a',1.2));b.cyl(-3.2,1.1,-2.6,.15,.15,3,8,hex('#222'));
  // shelf + life ring + map
  b.box(-3.85,2.2,1.2,.3,.06,1.6,hex('#6a4426'));b.box(-3.8,2.26,.8,.2,.3,.2,hex('#b8362a'));b.box(-3.8,2.26,1.3,.2,.4,.15,hex('#2a5a3a'));b.box(-3.8,2.26,1.7,.2,.25,.2,hex('#e8c34a'));
  b.box(1.6,1.5,-3.38,1.2,.9,.03,hex('#e6d6a8'));if(!window.NO_RING){b.box(-2.2,1.4,-3.38,.9,.9,.03,hex('#c8302b'));b.box(-2.2,1.4,-3.36,.5,.5,.03,hex('#c08a58'))}
  b.box(-3.9,0,2.2,.08,2.1,1,hex('#5a3a22'));
  W.furn=b.mesh({group:'int'});
  b=new G();b.xf=M4.T(IX,0,0);b.box(0,1.12,-3.5,1.5,1.45,.04,hex('#bfe6ff',1.0));W.glassDay=b.mesh({group:'int',cast:false});
  b=new G();b.xf=M4.T(IX,0,0);b.box(0,1.12,-3.5,1.5,1.45,.04,hex('#1a2b48',.6));W.glassNight=b.mesh({group:'int',cast:false});
  b=new G();b.xf=M4.T(IX,0,0);b.cyl(-.75,.85,-.4,.07,.06,.2,10,hex('#ffc860',.9),{cap:1});b.cyl(-.75,.85,-.4,.1,.1,.03,10,hex('#3a2a1a'),{cap:1});W.lamp=b.mesh({group:'int',cast:false});
  // paper planes on table
  b=new G();b.quad([-.36,.853,.46],[.36,.853,.46],[.36,.853,-.5],[-.36,.853,-.5],[1,1,1,0],[[0,1],[1,1],[1,0],[0,0]]);W.contract=b.mesh({tex:TX.paper,group:'int',cast:false});W.contract.M=M4.T(IX,0,0);
  b=new G();b.quad([-.55,.854,.38],[.55,.854,.38],[.55,.854,-.42],[-.55,.854,-.42],[1,1,1,0],[[0,1],[1,1],[1,0],[0,0]]);W.log=b.mesh({tex:TX.log,group:'int',cast:false});W.log.M=M4.T(IX,0,0);
  /* ---------- stairs at (200,0,0) ---------- */
  const SX=200;b=new G();b.xf=M4.T(SX,0,0);b.cyl(0,0,0,3.2,3.2,20,24,hex('#9a948a'),{inside:1,uv:.35});b.cyl(0,0,0,.45,.45,20,12,hex('#8a847a'),{uv:.5});W.tower=b.mesh({tex:TX.wallst,group:'st'});
  b=new G();b.xf=M4.T(SX,0,0);for(let i=0;i<60;i++){const a=i*.42,y=i*.3;b.xf=M4.chain(M4.T(SX,0,0),M4.RY(-a));b.box(1.8,y,0,2.7,.12,.75,hex('#7a5a3a'));b.box(3.05,y+.12,0,.05,.9,.05,hex('#2a2a2a'))}
  W.steps=b.mesh({tex:TX.dark,group:'st'});
  b=new G();for(let i=0;i<4;i++){const a=i*1.7,y=3+i*4;b.xf=M4.chain(M4.T(SX,0,0),M4.RY(-a));b.box(3.15,y,0,.06,1.2,.35,hex('#2a3c66',1.1))}W.slits=b.mesh({group:'st',cast:false});
  buildDetails();
}
const W={};
/* ---------- extra detail pass ---------- */
function texFoam(){const c=cvs(512,128),g=c.getContext('2d');g.clearRect(0,0,512,128);g.fillStyle='#fff';for(let i=0;i<260;i++){const x=rnd(i)*512,y=20+rnd(i*3)*88*(rnd(i*5)>.5?.5:1);g.beginPath();g.ellipse(x,y,6+rnd(i*7)*22,3+rnd(i*9)*9,0,0,7);g.fill()}
  for(let x=0;x<512;x+=4){g.fillRect(x,0,4,14+Math.sin(x*.05)*6)}return texFromCanvas(c)}
function texRug(){const c=cvs(256,256),g=c.getContext('2d');g.fillStyle='#8a2a22';g.fillRect(0,0,256,256);g.strokeStyle='#e0b040';g.lineWidth=8;g.strokeRect(14,14,228,228);g.strokeStyle='#2a3a6a';g.lineWidth=6;g.strokeRect(34,34,188,188);
  g.fillStyle='#e0b040';for(let i=0;i<5;i++){g.save();g.translate(128,128);g.rotate(i*Math.PI/2.5);g.beginPath();g.moveTo(0,-70);g.lineTo(14,0);g.lineTo(0,70);g.lineTo(-14,0);g.fill();g.restore()}return texFromCanvas(c)}
const VIEWD=cvs(256,256),VIEWN=cvs(256,256);
function drawView(c,night){const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,night?'#0a1430':'#6fb2ec');gr.addColorStop(.6,night?'#1c2a55':'#d8ecfb');g.fillStyle=gr;g.fillRect(0,0,256,256);
  g.fillStyle=night?'#0b1a33':'#2f86b8';g.fillRect(0,150,256,106);g.fillStyle=night?'rgba(255,255,255,.15)':'rgba(255,255,255,.5)';for(let i=0;i<20;i++)g.fillRect(rnd(i)*256,160+rnd(i*3)*90,20+rnd(i*5)*30,3);
  g.fillStyle=night?'#050a18':'#5a6a7a';g.beginPath();g.moveTo(150,152);g.lineTo(190,128);g.lineTo(230,140);g.lineTo(256,152);g.fill();
  if(night){g.fillStyle='#fff';for(let i=0;i<30;i++)g.fillRect(rnd(i*11)*256,rnd(i*13)*130,2,2)}else{g.fillStyle='#fff';for(let i=0;i<3;i++){g.beginPath();g.ellipse(40+i*80,40+i*15,30,12,0,0,7);g.fill()}}}
const CLOCK=cvs(128,128);
function drawClock(t){const g=CLOCK.getContext('2d');g.fillStyle='#f3ead2';g.fillRect(0,0,128,128);g.strokeStyle='#3a2a1a';g.lineWidth=8;g.beginPath();g.arc(64,64,56,0,7);g.stroke();
  g.lineWidth=3;for(let i=0;i<12;i++){const a=i/12*6.28;g.beginPath();g.moveTo(64+Math.cos(a)*44,64+Math.sin(a)*44);g.lineTo(64+Math.cos(a)*52,64+Math.sin(a)*52);g.stroke()}
  g.lineWidth=6;const h=t*.05,m=t*.6;g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.sin(h)*28,64-Math.cos(h)*28);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.sin(m)*44,64-Math.cos(m)*44);g.stroke()}
function buildDetails(){
  TX.foam=texFoam();TX.rug=texRug();drawView(VIEWD,0);drawView(VIEWN,1);TX.viewD=texFromCanvas(VIEWD,false);TX.viewN=texFromCanvas(VIEWN,false);drawClock(0);TX.clock=texFromCanvas(CLOCK,false);
  let b=new G();
  const inHouse=(x,z)=>x>3.5&&x<10.5&&z>0&&z<6;
  for(let i=0;i<160;i++){const a=rnd(i*17)*6.28,r=3.4+rnd(i*19)*7.8,x=Math.cos(a)*r,z=Math.sin(a)*r;if(inHouse(x,z))continue;const col=hex(['#4f7a32','#5f8a3a','#6c9a44','#3f6a2a'][i%4]);
    b.cyl(x,3.25,z,.14+rnd(i)*.1,0,.35+rnd(i*3)*.35,5,col);if(i%5===0)b.box(x+.1,3.25+.3,z,.12,.12,.12,hex(['#f4e04a','#e85a8a','#ffffff','#8a6ae8'][i%4]))}
  for(let i=0;i<9;i++){const k=i/8;b.box(lerp(0,5.4,k)+Math.sin(i)*.15,3.26,lerp(3,6.2,k),.7,.05,.5,hex('#a8a29a'))}
  for(let i=0;i<9;i++){const k=i/8;b.box(lerp(-.4,-3,k)+Math.sin(i*1.3)*.15,3.26,lerp(3,10.4,k),.7,.05,.5,hex('#a8a29a'))}
  b.box(9.3,3.25,6.2,1.6,.45,.45,hex('#8a5a32'));b.box(9.3,3.7,6.0,1.6,.08,.05,hex('#7a4a2a'));b.box(9.3,3.7,6.4,1.6,.5,.06,hex('#7a4a2a'));
  for(const z of[13,19,25])for(const s of[-1,1]){b.cyl(-3+s*1.15,1.86,z,.06,.06,1.6,6,hex('#2a2a2e'));b.box(-3+s*1.15,3.46,z,.25,.06,.25,hex('#2a2a2e'))}
  b.box(-2.2,1.86,22,.8,.6,.8,hex('#a0783c'));b.cyl(-3.6,1.86,24,.35,.35,.7,10,hex('#7a5232'),{cap:1});b.cyl(-2.5,1.86,15.5,.5,.5,.15,12,hex('#c9b07a'),{cap:1});
  for(let i=0;i<4;i++)b.box(7+[-2.6,-1.0,1.4,2.6][i],3.2+.9,3+2.27,.12,1.2,.08,hex('#2f5a7a'));
  for(let k=0;k<7;k++){const a=k/7*6.28+.4,r=150+rnd(k)*70;b.rock(Math.cos(a)*r,-6,Math.sin(a)*r,18+rnd(k*3)*22,hex('#5a6470'),k+300,.9)}
  W.det=b.mesh({group:'isl'});
  b=new G();const lw=(x,y,z,dx,dz)=>b.box(x,y,z,.5,.6,.1,hex('#ffcf6a',1.2));
  b.box(0,3.2+6,1.98,.5,.7,.1,hex('#ffcf6a',1.2));b.box(0,3.2+10,1.78,.45,.6,.1,hex('#ffcf6a',1.2));
  for(const z of[13,19,25])for(const s of[-1,1])b.box(-3+s*1.15,3.2,z,.2,.25,.2,hex('#ffd27a',1.6));W.lampsOn=b.mesh({group:'isl',cast:false});
  // foam ring
  b=new G();{const n=48;for(let i=0;i<n;i++){const a0=i/n*6.28,a1=(i+1)/n*6.28;const p=(r,a)=>[Math.cos(a)*r,.18,Math.sin(a)*r];b.quad(p(12.2,a0),p(12.2,a1),p(16.5,a1),p(16.5,a0),hex('#f4fbff',.25),[[i/4,0],[(i+1)/4,0],[(i+1)/4,1],[i/4,1]])}}
  W.foam=b.mesh({tex:TX.foam,alpha:1,group:'isl',cast:false});
  // interior details
  b=new G();b.xf=M4.T(100,0,0);b.box(0,-.05,.3,3.2,.07,2.4,[1,1,1,0],{});W.rug=b.mesh({tex:TX.rug,group:'int',cast:false});
  {const g2=new G();g2.xf=M4.T(100,0,0);g2.quad([-.75,.38,-3.38],[.75,.38,-3.38],[.75,1.83,-3.38],[-.75,1.83,-3.38],[1,1,1,.9],[[0,1],[1,1],[1,0],[0,0]]);
    W.glassDay.visible=false;W.glassDay=g2.mesh({tex:TX.viewD,group:'int',cast:false});W.glassDay.M=M4.T(0,.74,0);
    const g3=new G();g3.xf=M4.T(100,0,0);g3.quad([-.75,.38,-3.38],[.75,.38,-3.38],[.75,1.83,-3.38],[-.75,1.83,-3.38],[1,1,1,.5],[[0,1],[1,1],[1,0],[0,0]]);W.glassNight.visible=false;W.glassNight=g3.mesh({tex:TX.viewN,group:'int',cast:false});W.glassNight.M=M4.T(0,.74,0)}
  b=new G();b.xf=M4.T(100,0,0);
  b.box(-3.85,0,-1.0,.35,2.2,1.4,hex('#6a4426'));for(let r=0;r<4;r++){b.box(-3.82,.05+r*.55,-1.0,.33,.04,1.35,hex('#5a3a22'));for(let k=0;k<7;k++)b.box(-3.75,.09+r*.55,-1.55+k*.17+rnd(r*9+k)*.03,.25,.3+rnd(r*7+k)*.15,.12,hex(['#8a2a22','#2a5a3a','#2a3a6a','#c9a23a','#6a3a6a'][(r+k)%5]))}
  b.box(2.4,1.7,3.42,.7,.5,.04,hex('#3a2a1a'));b.box(-1.6,2.2,3.42,.6,.7,.04,hex('#3a2a1a'));
  b.cyl(3.3,0,2.4,.35,.35,.35,12,hex('#b08a5a'),{cap:1});b.cyl(3.3,.35,2.4,.28,.28,.05,12,hex('#9a7a4a'),{cap:1});
  b.box(-3.88,1.2,2.8,.05,.8,.5,hex('#e9e3d6'));
  W.int2=b.mesh({group:'int'});
  b=new G();b.xf=M4.T(100,0,0);b.box(1.8,2.6,-3.37,.5,.5,.03,[1,1,1,.3]);W.clock=b.mesh({tex:TX.clock,group:'int',cast:false});W.clock.M=M4.I();
  {const g4=new G();g4.box(0,-.5,0,.02,.5,.02,hex('#222'));g4.cyl(0,-.85,0,.12,.1,.3,10,hex('#ffc860',1.1),{cap:1});g4.cyl(0,-.55,0,.14,.04,.12,10,hex('#2a2a2a'),{});W.hang=g4.mesh({group:'int',cast:false})}
  // stair sconces
  b=new G();for(let i=0;i<7;i++){const a=i*1.3+.5,y=2+i*2.4;b.xf=M4.chain(M4.T(200,0,0),M4.RY(-a));b.box(3.05,y,0,.2,.35,.2,hex('#2a2a2a'));b.box(3.0,y+.35,0,.07,.16,.07,hex('#ffb040',2))}W.sconce=b.mesh({group:'st',cast:false});
}
