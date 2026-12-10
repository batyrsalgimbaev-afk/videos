/* Париж 1739 / мастерская 1844 — «Утка Вокансона».
   Группы: 'pa' — вечерняя улица (x=1800, PX): каменные фасады, светящиеся окна, вход с баннером, афиша с уткой, фонари, брусчатка;
           'ha' — зал выставки (x=1900, HAX): мраморный шахматный пол, панели с позолотой, красные шторы, люстры со свечами, сцена,
                  пьедестал с шестерёнками PED, канаты-ограждения, бра; 'ws' — мастерская фокусника (x=2000, WSX): верстак, лампа,
                  инструменты, шестерни, часы, окно с луной.
   Утка — 2D-спрайт drawDuck(g,s)/duck(s,pos,h) (s.flap, beak, dip, peck, poop 0..1, open 0..1, glow, dusty). Нужны be.js (cvTexB, sprX, texCobble) и sea.js (rope). */
const PX=1800,HAX=1900,WSX=2000;
PRE.paris={ld:norm([-.5,.45,.65]),sun:[1.2,.8,.75],sky:[.42,.4,.62],gnd:[.42,.34,.4],fog:[.62,.5,.62],fogD:.006,water:0,sky2:['#1a1c48','#4a3c80','#c0688a','#f0a080'],tint:[1,1,1]};
PRE.hall={ld:norm([.3,.9,.35]),sun:[.55,.45,.32],sky:[.42,.32,.24],gnd:[.3,.18,.12],fog:[.22,.14,.08],fogD:.012,water:0,sky2:['#120a06','#1a0e08','#2a160a','#3a1e0c'],tint:[1,1,1]};
PRE.shop={ld:norm([-.4,.8,.6]),sun:[.28,.34,.55],sky:[.2,.24,.4],gnd:[.08,.07,.1],fog:[.06,.07,.12],fogD:.016,water:0,sky2:['#03050d','#0a1024','#16224a','#1c2a55'],tint:[1,1,1]};
function texStone(base=[214,196,160]){return cvTexB(512,512,g=>{g.fillStyle='#8a7a62';g.fillRect(0,0,512,512);for(let r=0;r<12;r++)for(let k=-1;k<5;k++){const x=k*128+(r%2)*64,y=r*43,l=.86+rnd(r*13+k)*.22;
  g.fillStyle=`rgb(${base[0]*l|0},${base[1]*l|0},${base[2]*l|0})`;g.fillRect(x+2,y+2,124,39);g.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<8;i++)g.fillRect(x+rnd(r+k*3+i)*110,y+4+rnd(i*7+r)*30,14,3)}
  const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'rgba(40,30,30,.0)');gr.addColorStop(1,'rgba(40,30,30,.25)');g.fillStyle=gr;g.fillRect(0,0,512,512)})}
function texMarble(){return cvTexB(512,512,g=>{for(let r=0;r<4;r++)for(let k=0;k<4;k++){const d=(r+k)%2;g.fillStyle=d?'#2a2224':'#efe8dc';g.fillRect(k*128,r*128,128,128);
  g.strokeStyle=d?'rgba(255,255,255,.12)':'rgba(120,100,90,.25)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();let x=k*128,y=r*128+rnd(r*9+k*3+i)*128;g.moveTo(x,y);for(let j=0;j<6;j++){x+=22;y+=(rnd(i+j*7+r)-.5)*30;g.lineTo(x,y)}g.stroke()}}
  g.strokeStyle='rgba(90,70,40,.5)';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,512);g.moveTo(0,i*128);g.lineTo(512,i*128);g.stroke()}})}
function texPanel(){return cvTexB(256,512,g=>{g.fillStyle='#7a2a2a';g.fillRect(0,0,256,512);for(let i=0;i<120;i++){g.fillStyle=`rgba(${rnd(i)>.5?255:0},0,0,.06)`;g.fillRect(rnd(i*3)*256,rnd(i*5)*512,40,6)}
  g.fillStyle='#efe2c4';g.fillRect(0,330,256,182);g.strokeStyle='#c8a040';g.lineWidth=8;g.strokeRect(24,40,208,250);g.strokeRect(24,360,208,120);g.lineWidth=3;g.strokeRect(40,56,176,218);
  g.fillStyle='#c8a040';g.fillRect(0,316,256,16);g.fillRect(0,0,256,10);for(let i=0;i<8;i++){g.beginPath();g.arc(16+i*32,324,6,0,7);g.fill()}
  g.strokeStyle='rgba(200,160,64,.7)';g.lineWidth=4;g.beginPath();g.moveTo(128,90);for(let a=0;a<12;a++)g.lineTo(128+Math.cos(a*1.3)*40*(a%2?1:.5),165+Math.sin(a*1.3)*60*(a%2?1:.5));g.closePath();g.stroke()})}
function texCurtain(){return cvTexB(256,256,g=>{for(let x=0;x<256;x++){const v=.55+.45*Math.sin(x/256*Math.PI*8);g.fillStyle=`rgb(${(150*v+40)|0},${(18*v+8)|0},${(24*v+10)|0})`;g.fillRect(x,0,1,256)}
  g.fillStyle='#d0a038';g.fillRect(0,236,256,20);for(let i=0;i<16;i++){g.beginPath();g.moveTo(i*16,236);g.lineTo(i*16+8,256);g.lineTo(i*16+16,236);g.fill()}})}
function texGears(){return cvTexB(512,384,g=>{g.fillStyle='#3a2414';g.fillRect(0,0,512,384);g.strokeStyle='#c8a040';g.lineWidth=14;g.strokeRect(7,7,498,370);g.fillStyle='#120c08';g.fillRect(30,30,452,324);
  const gear=(x,y,r,n,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,rr=i%2?r:r*.82;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill();g.fillStyle='#120c08';g.beginPath();g.arc(x,y,r*.35,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x,y,r*.12,0,7);g.fill()};
  gear(140,170,95,16,'#c89030');gear(270,250,60,12,'#e0b050');gear(360,140,80,14,'#a87028');gear(430,280,45,10,'#d0a040');gear(90,300,40,9,'#b88030');
  g.strokeStyle='#e8c060';g.lineWidth=4;for(let i=0;i<5;i++){g.beginPath();g.moveTo(30,60+i*60);g.lineTo(482,80+i*55);g.stroke()}
  g.fillStyle='rgba(255,230,160,.18)';g.beginPath();g.moveTo(30,30);g.lineTo(200,30);g.lineTo(60,354);g.lineTo(30,354);g.fill()},false)}
function texPlank(base=[120,84,52]){return cvTexB(256,256,g=>{for(let i=0;i<8;i++){const l=.8+rnd(i*7)*.35;g.fillStyle=`rgb(${base[0]*l|0},${base[1]*l|0},${base[2]*l|0})`;g.fillRect(0,i*32,256,32);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,i*32,256,2);
  for(let k=0;k<6;k++){g.fillStyle=`rgba(40,20,10,${rnd(i*11+k)*.2})`;g.fillRect(rnd(i+k*5)*256,i*32+4+rnd(k*3+i)*24,60,2)}}})}
/* banner + posters (drawn on canvases) */
const BANNER=cvs(1024,192),POST=cvs(384,512),CLK=cvs(256,256);
function drawBanner(){const g=BANNER.getContext('2d');g.fillStyle='#7a1420';g.fillRect(0,0,1024,192);g.strokeStyle='#e8c050';g.lineWidth=10;g.strokeRect(10,10,1004,172);g.lineWidth=3;g.strokeRect(24,24,976,144);
  g.fillStyle='#f6d870';g.textAlign='center';g.font='900 70px M';g.fillText('LE CANARD DIGÉRATEUR',512,100);g.font='italic 40px CR';g.fillStyle='#f4ead0';g.fillText('M. de Vaucanson · 1739',512,152)}
function drawPoster(){const g=POST.getContext('2d');g.fillStyle='#f0e2c0';g.fillRect(0,0,384,512);g.strokeStyle='#3a2a1a';g.lineWidth=8;g.strokeRect(10,10,364,492);
  g.fillStyle='#8a1a1a';g.textAlign='center';g.font='900 46px M';g.fillText('LE CANARD',192,70);g.fillStyle='#2a1a10';g.font='26px CR';g.fillText('qui mange et digère',192,108);
  g.save();g.translate(192,290);g.scale(.42,.42);g.translate(-384,-340);drawDuck(g,{t:0,beak:.3});g.restore();g.font='900 34px M';g.fillStyle='#8a1a1a';g.fillText('3 LIVRES',192,470)}
function drawClock(t){const g=CLK.getContext('2d');g.fillStyle='#2a1a10';g.fillRect(0,0,256,256);g.fillStyle='#f0e6cc';g.beginPath();g.arc(128,128,110,0,7);g.fill();g.strokeStyle='#c8a040';g.lineWidth=10;g.stroke();
  g.fillStyle='#2a1a10';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillRect(128+Math.cos(a)*88-4,128+Math.sin(a)*88-4,8,8)}g.strokeStyle='#1a1a1a';g.lineCap='round';
  g.lineWidth=8;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(-1.2)*50,128+Math.sin(-1.2)*50);g.stroke();g.lineWidth=5;const a=t*.5;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*80,128+Math.sin(a)*80);g.stroke()}
/* ---- the duck (side view, faces right) ---- */
function gear2(g,x,y,r,n,a,c){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.strokeStyle=OL;g.lineWidth=4;g.beginPath();for(let i=0;i<n*2;i++){const b=i/(n*2)*Math.PI*2,rr=i%2?r:r*.8;g.lineTo(Math.cos(b)*rr,Math.sin(b)*rr)}g.closePath();g.fill();g.stroke();
  g.fillStyle='#3a2410';g.beginPath();g.arc(0,0,r*.28,0,7);g.fill();g.restore()}
function drawDuck(g,s,place){const t=s.t||0;g.save();if(place){g.translate(place[0],place[1]);g.scale(place[2],place[2]);g.translate(-384,-340)}
  g.lineJoin='round';g.lineCap='round';const dusty=s.dusty||0;
  const GA=dusty?'#a89a80':'#f2c45a',GB=dusty?'#7a6e5c':'#c88a2a',GC=dusty?'#4a4236':'#7a4a16',BK='#f08a1a';
  const metal=(x0,y0,x1,y1)=>{const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,GA);gr.addColorStop(.5,GB);gr.addColorStop(1,GC);return gr};
  // legs + webbed feet
  for(const [x,dx] of[[330,0],[400,10]]){g.strokeStyle=OL;g.lineWidth=26;g.beginPath();g.moveTo(x,440);g.lineTo(x+dx,560);g.stroke();g.strokeStyle=BK;g.lineWidth=15;g.stroke();
    g.fillStyle=BK;g.strokeStyle=OL;g.lineWidth=6;g.beginPath();g.moveTo(x+dx-20,560);g.lineTo(x+dx+60,580);g.lineTo(x+dx+44,596);g.lineTo(x+dx-26,592);g.closePath();g.fill();g.stroke()}
  // tail
  g.fillStyle=metal(100,280,200,400);g.strokeStyle=OL;g.lineWidth=9;g.beginPath();g.moveTo(190,300);g.lineTo(88,250);g.lineTo(110,300);g.lineTo(84,330);g.lineTo(180,400);g.closePath();g.fill();g.stroke();
  // poop: green blob falls from under the tail to the tray
  const pp=s.poop||0;if(pp>0){const y=lerp(410,566,eo(clamp((pp-.25)/.5)));const sq=pp<.25?pp/.25:1;g.fillStyle='#6a9a2a';g.strokeStyle=OL;g.lineWidth=5;
    g.beginPath();g.ellipse(176,y,46*sq,(pp>.75?26:38)*sq,0,0,7);g.fill();g.stroke();g.fillStyle='#9ac84a';g.beginPath();g.ellipse(166,y-10,14*sq,8*sq,0,0,7);g.fill();
    if(pp>.75){g.fillStyle='rgba(150,200,90,.5)';for(let i=0;i<6;i++){g.beginPath();g.arc(176+Math.cos(i)*36*(pp-.75)*4,592-Math.abs(Math.sin(i*2))*20*(pp-.75)*4,4,0,7);g.fill()}}}
  // body
  g.fillStyle=metal(260,230,420,480);g.strokeStyle=OL;g.lineWidth=10;g.beginPath();g.ellipse(350,360,200,112,0,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,250,220,.35)';g.beginPath();g.ellipse(340,300,150,36,-.08,0,7);g.fill();
  // panel seams + rivets
  g.strokeStyle='rgba(60,30,10,.55)';g.lineWidth=4;g.beginPath();g.moveTo(230,270);g.quadraticCurveTo(220,360,240,450);g.moveTo(470,270);g.quadraticCurveTo(490,360,470,450);g.moveTo(170,360);g.lineTo(548,360);g.stroke();
  g.fillStyle='#5a3410';for(let i=0;i<9;i++){g.beginPath();g.arc(190+i*44,366,4,0,7);g.fill()}
  // gear window
  const op=clamp(s.open||0);
  if(op<.05){g.fillStyle='#1a0e06';g.strokeStyle=OL;g.lineWidth=8;g.beginPath();g.arc(320,405,46,0,7);g.fill();g.stroke();g.save();g.beginPath();g.arc(320,405,42,0,7);g.clip();
    gear2(g,305,395,30,10,t*2,'#e0b050');gear2(g,345,425,20,8,-t*3,'#c89030');g.restore();g.strokeStyle='#f0d070';g.lineWidth=6;g.beginPath();g.arc(320,405,46,0,7);g.stroke()}
  else{// cutaway: two hidden compartments
    g.save();g.globalAlpha=op;g.fillStyle='#120a04';g.strokeStyle=OL;g.lineWidth=8;g.beginPath();g.roundRect(196,330,320,120,14);g.fill();g.stroke();
    g.fillStyle='#2a1a0c';g.fillRect(356,334,8,112);
    const gl=s.glow||0;const pulse=.5+.5*Math.sin(t*8);
    // front compartment (grain): tube from neck
    g.strokeStyle='#8a6a3a';g.lineWidth=16;g.beginPath();g.moveTo(520,300);g.quadraticCurveTo(470,320,450,350);g.stroke();
    g.fillStyle='#3a2410';g.beginPath();g.roundRect(372,352,132,88,8);g.fill();
    g.fillStyle='#f0c850';for(let i=0;i<40;i++){g.beginPath();g.ellipse(382+rnd(i)*112,430-rnd(i*3)*30*(s.grain??1),5,3.5,rnd(i*5)*3,0,7);g.fill()}
    if(s.fall){for(let i=0;i<6;i++){const y=354+((t*160+i*30)%80);g.beginPath();g.ellipse(446+Math.sin(i)*8,y,5,3.5,0,0,7);g.fill()}}
    // rear compartment (green crumbs)
    g.fillStyle='#3a2410';g.beginPath();g.roundRect(212,352,136,88,8);g.fill();
    g.fillStyle='#6aa02a';for(let i=0;i<46;i++){g.beginPath();g.arc(222+rnd(i*7)*116,432-rnd(i*11)*36,4+rnd(i)*4,0,7);g.fill()}g.fillStyle='#a8d860';for(let i=0;i<14;i++){g.beginPath();g.arc(226+rnd(i*13)*110,412-rnd(i*17)*20,3,0,7);g.fill()}
    if(gl){g.lineWidth=8;g.strokeStyle=`rgba(255,220,60,${.5+.5*pulse})`;g.shadowColor='#ffd040';g.shadowBlur=30;if(gl&1){g.strokeRect(372,352,132,88)}if(gl&2){g.strokeRect(212,352,136,88)}g.shadowBlur=0}
    g.restore();
    // swung-down panel door
    }
  // neck + head (dip to drink / peck)
  const dip=clamp(Math.max(s.dip||0,(s.peck||0)*Math.max(0,Math.sin(t*10))));
  const hx=lerp(590,660,dip),hy=lerp(170,470,dip);
  g.strokeStyle=OL;g.lineWidth=74;g.beginPath();g.moveTo(480,300);g.quadraticCurveTo(lerp(560,620,dip),lerp(250,340,dip),hx,hy);g.stroke();g.strokeStyle=GB;g.lineWidth=58;g.stroke();
  g.strokeStyle=GA;g.lineWidth=20;g.beginPath();g.moveTo(476,282);g.quadraticCurveTo(lerp(550,606,dip),lerp(236,326,dip),hx-12,hy-12);g.stroke();
  g.strokeStyle='rgba(60,30,10,.6)';g.lineWidth=5;for(let i=1;i<5;i++){const u=i/5;const x=lerp(480,hx,u),y=lerp(300,hy,u)-Math.sin(u*Math.PI)*30;g.beginPath();g.moveTo(x-26,y+10);g.lineTo(x+24,y-12);g.stroke()}
  g.save();g.translate(hx,hy);g.rotate(dip*.9);
  g.fillStyle=metal(-60,-60,60,60);g.strokeStyle=OL;g.lineWidth=9;g.beginPath();g.arc(0,0,60,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,250,220,.35)';g.beginPath();g.ellipse(-14,-30,28,12,-.4,0,7);g.fill();
  const bk=clamp(s.beak||0)*.45;g.fillStyle=BK;g.strokeStyle=OL;g.lineWidth=7;
  g.beginPath();g.moveTo(40,-6);g.quadraticCurveTo(110,-30-bk*40,146,-8-bk*60);g.quadraticCurveTo(100,4,44,10);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(42,14);g.quadraticCurveTo(96,14+bk*50,136,12+bk*80);g.quadraticCurveTo(90,36+bk*30,40,30);g.closePath();g.fill();g.stroke();
  const lk=s.look||[0,0];if((s.blink||0)>.5){g.strokeStyle=OL;g.lineWidth=6;g.beginPath();g.arc(10,-12,15,.2,Math.PI-.2);g.stroke()}
  else{g.fillStyle='#fff';g.strokeStyle=OL;g.lineWidth=6;g.beginPath();g.ellipse(10,-16,s.big?22:18,s.big?26:22,0,0,7);g.fill();g.stroke();g.fillStyle=OL;g.beginPath();g.arc(12+lk[0]*7,-14+lk[1]*7,s.big?6:9,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(15+lk[0]*7,-18+lk[1]*7,3,0,7);g.fill()}
  if(s.brow){g.strokeStyle=OL;g.lineWidth=7;g.beginPath();g.moveTo(-12,-48+s.brow*4);g.lineTo(32,-44-s.brow*8);g.stroke()}
  g.fillStyle='#5a3410';g.beginPath();g.arc(-30,10,4,0,7);g.arc(-20,32,4,0,7);g.fill();
  g.restore();
  // wing (flaps)
  const fa=(s.flap||0)*(.25+.55*Math.max(0,Math.sin(t*13)));g.save();g.translate(410,300);g.rotate(op>0?op*1.15:-fa);
  g.fillStyle=metal(-200,-40,0,100);g.strokeStyle=OL;g.lineWidth=9;g.beginPath();g.moveTo(20,0);g.quadraticCurveTo(-60,-40,-230,10);g.lineTo(-200,40);g.lineTo(-215,66);g.lineTo(-170,80);g.quadraticCurveTo(-60,110,30,50);g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(60,30,10,.6)';g.lineWidth=5;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-30-i*34,20+i*4);g.lineTo(-70-i*34,70+i*2);g.stroke()}g.restore();
  if(dusty){g.fillStyle='rgba(200,190,170,.25)';for(let i=0;i<30;i++){g.beginPath();g.arc(200+rnd(i)*380,240+rnd(i*3)*220,10+rnd(i*5)*20,0,7);g.fill()}
    g.strokeStyle='rgba(230,230,230,.6)';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();g.moveTo(560,100+i*10);g.quadraticCurveTo(620+i*10,60,700,110+i*14);g.stroke()}}
  g.restore()}
function duck(s,pos,h=1.5,o={}){if(s.blink===undefined)s.blink=((s.t||0)%3.1)<.12?1:0;sprX('duck'+(o.k||''),768,640,g=>drawDuck(g,s),[pos[0],pos[1]-h*.06,pos[2]],h,Object.assign({flip:o.flip},o))}
const PED=[HAX,1.95,-8];  // top of the pedestal (duck stands here)
function buildPa(){
  TX.stone=texStone();TX.stone2=texStone([200,170,150]);TX.marble=texMarble();TX.panel=texPanel();TX.curt=texCurtain();TX.gears=texGears();TX.plank=texPlank();TX.plank2=texPlank([70,52,40]);
  if(!TX.cob)TX.cob=texCobble();drawBanner();TX.banner=texFromCanvas(BANNER,false);drawPoster();TX.poster2=texFromCanvas(POST,false);drawClock(0);TX.clk=texFromCanvas(CLK,false);
  /* ===== street (pa) ===== */
  let b=new G();b.quad([PX-70,0,40],[PX+70,0,40],[PX+70,0,-60],[PX-70,0,-60],hex('#ffffff'),[[0,0],[35,0],[35,50],[0,50]]);W.paCob=b.mesh({tex:TX.cob,group:'pa'});
  b=new G();for(const [x,z,w2,h,d] of[[PX,-12,24,14,8],[PX-20,-13,16,16,9],[PX+20,-12.5,16,13,8],[PX-36,-14,16,15,9],[PX+36,-13,16,16,8],[PX-10,26,40,15,8],[PX+24,26,24,14,8]])b.box(x,0,z,w2,h,d,hex('#ffffff'),{uv:.25});
  W.paFac=b.mesh({tex:TX.stone,group:'pa'});
  b=new G();const mans=(x,y,z,w2,d,h)=>{b.box(x,y,z,w2+.4,.4,d+.4,hex('#6a6a78'));b.quad([x-w2/2,y+.4,z+d/2],[x+w2/2,y+.4,z+d/2],[x+w2/2-.6,y+h,z+d/2-1.6],[x-w2/2+.6,y+h,z+d/2-1.6],hex('#4a5068'));
    b.quad([x+w2/2,y+.4,z-d/2],[x-w2/2,y+.4,z-d/2],[x-w2/2+.6,y+h,z-d/2+1.6],[x+w2/2-.6,y+h,z-d/2+1.6],hex('#4a5068'));b.box(x,y+h,z,w2-1.2,.1,d-3.2,hex('#3a4058'));
    for(let k=-2;k<=2;k++){const dx=x+k*w2/5.5;b.box(dx,y+.6,z+d/2-.9,1.1,1.3,1,hex('#d8ccb0'));b.box(dx,y+.62,z+d/2-.38,.7,.8,.05,hex('#ffc070',.9));b.cyl(dx,y+1.9,z+d/2-.9,.75,0,.6,4,hex('#4a5068'))}
    for(const k of[-.35,.3])b.box(x+k*w2,y+h,z,.8,1.6,.8,hex('#a8684a'))};
  mans(PX,14,-12,24,8,3);mans(PX-20,16,-13,16,9,3);mans(PX+20,13,-12.5,16,8,3);mans(PX-36,15,-14,16,9,3);mans(PX+36,16,-13,16,8,3);
  // windows on fronts (lit warm / dark), balconies
  const win=(x,y,z,lit)=>{b.box(x,y-.15,z+.05,1.5,.15,.35,hex('#e8dcc0'));b.box(x,y,z,1.3,2.2,.12,hex('#e8dcc0'));b.box(x,y+.1,z+.07,1.05,2.0,.04,lit?hex('#ffcf80',1.15):hex('#2a2a44',.15));
    b.box(x,y+.1,z+.1,.06,2.0,.03,hex('#e8dcc0'));b.box(x,y+1.0,z+.1,1.05,.06,.03,hex('#e8dcc0'));b.box(x,y+2.2,z+.05,1.6,.25,.3,hex('#d8ccb0'))};
  for(const [cx,z,w2,fl] of[[PX,-8,24,3],[PX-20,-8.5,16,4],[PX+20,-8.5,16,3],[PX-36,-9.5,16,3],[PX+36,-9,16,4]])for(let f=0;f<fl;f++)for(let k=0;k<Math.floor(w2/3);k++){const x=cx-w2/2+1.6+k*3;if(Math.abs(x-PX)<2.4&&f===0)continue;win(x,2.2+f*3.4,z,rnd(x*3+f*7)>.45);
    if(f===1&&k%2===0){b.box(x,2.2+f*3.4-.2,z+.5,2,.12,1,hex('#2a2a2a'));for(let i=0;i<7;i++)b.box(x-.9+i*.3,2.2+f*3.4-.1,z+.95,.04,.8,.04,hex('#1a1a1a'));b.box(x,2.2+f*3.4+.7,z+.95,2,.06,.06,hex('#1a1a1a'))}}
  // entrance: arch door, steps, banner, poster easel, flags, lamps
  b.box(PX,0,-7.9,4.0,4.6,.3,hex('#e8dcc0'));b.box(PX,0,-7.75,2.8,3.8,.1,hex('#4a2818'));b.box(PX-.7,0,-7.68,1.3,3.6,.05,hex('#6a3a20'));b.box(PX+.7,0,-7.68,1.3,3.6,.05,hex('#6a3a20'));
  b.box(PX,3.8,-7.68,2.8,.5,.05,hex('#ffd890',1.1));b.cyl(PX-.25,1.7,-7.6,.06,.06,.12,8,hex('#e0c050'));b.cyl(PX+.25,1.7,-7.6,.06,.06,.12,8,hex('#e0c050'));
  for(let i=0;i<3;i++)b.box(PX,0,-7+i*.4,5-i*.4,.18*(3-i),.4,hex('#cfc2a8'));
  for(const s of[-1,1]){b.cyl(PX+s*2.4,0,-7.5,.3,.25,5.0,10,hex('#e8dcc0'),{cap:1});b.box(PX+s*2.4,5,-7.5,.8,.3,.8,hex('#d8ccb0'))}
  for(const s of[-1,1]){b.cyl(PX+s*3.4,0,-6.6,.06,.06,2.4,6,hex('#2a1a10'));b.box(PX+s*3.4,2.4,-6.6,.1,.1,.1,hex('#e0c050'))}
  // street lamps
  for(const x of[PX-12,PX-4,PX+6,PX+16]){b.cyl(x,0,-4.2,.12,.09,4.4,8,hex('#1e1e26'));b.box(x,4.4,-4.2,.6,.75,.6,hex('#1e1e26'));b.box(x,4.47,-4.2,.48,.6,.48,hex('#ffd890',1.6));b.cyl(x,5.15,-4.2,.45,0,.35,4,hex('#1e1e26'))}
  // carriage-ish props: barrels, crates, flower pots
  for(const [x,z] of[[PX+9,-6.6],[PX+9.8,-6.2],[PX-14,-6.8]])b.cyl(x,0,z,.4,.4,.95,12,hex('#7a4a28'),{cap:1,capCol:hex('#5a3418')});
  for(const [x,z] of[[PX-6,-6.9],[PX+5,-6.9]]){b.box(x,0,z,.9,.6,.5,hex('#8a5a3a'));for(let i=0;i<5;i++)b.rock(x-.3+i*.15,.75,z,.18,hex(['#d83a4a','#f0c030','#e86aa0'][i%3]),i+x,.8)}
  // trees on far side
  for(const [x,z] of[[PX-24,16],[PX-8,18],[PX+10,17]]){b.cyl(x,0,z,.25,.18,3,7,hex('#3a2a1a'));b.rock(x,3.6,z,1.6,hex('#3a5a3a'),x,.9);b.rock(x+.8,4.4,z,1.1,hex('#4a6a3a'),x+3,.9)}
  W.pa=b.mesh({group:'pa'});
  b=new G();b.quad([PX-2.6,4.75,-7.55],[PX+2.6,4.75,-7.55],[PX+2.6,5.95,-7.55],[PX-2.6,5.95,-7.55],hex('#ffffff',.35),[[0,1],[1,1],[1,0],[0,0]]);W.banner=b.mesh({tex:TX.banner,group:'pa',cast:false});
  b=new G();const ex=PX+3.4;b.quad([ex-.7,.9,-6.5],[ex+.7,.9,-6.5],[ex+.7,2.75,-6.5],[ex-.7,2.75,-6.5],hex('#ffffff',.25),[[0,1],[1,1],[1,0],[0,0]]);
  b.quad([PX-4.1,.9,-6.5],[PX-2.7,.9,-6.5],[PX-2.7,2.75,-6.5],[PX-4.1,2.75,-6.5],hex('#ffffff',.25),[[0,1],[1,1],[1,0],[0,0]]);W.poster2=b.mesh({tex:TX.poster2,group:'pa',cast:false});
  /* ===== hall (ha) ===== */
  b=new G();b.quad([HAX-12,0,8],[HAX+12,0,8],[HAX+12,0,-16],[HAX-12,0,-16],hex('#ffffff'),[[0,0],[6,0],[6,6],[0,6]]);W.haFloor=b.mesh({tex:TX.marble,group:'ha'});
  b=new G();b.box(HAX,0,-16.3,24,9,.6,hex('#ffffff'),{uv:.25});b.box(HAX-12.3,0,-4,.6,9,24,hex('#ffffff'),{uv:.25});b.box(HAX+12.3,0,-4,.6,9,24,hex('#ffffff'),{uv:.25});b.box(HAX,0,8.3,24,9,.6,hex('#ffffff'),{uv:.25});
  W.haWall=b.mesh({tex:TX.panel,group:'ha'});
  // curtains behind stage
  b=new G();b.quad([HAX-6,0,-15.6],[HAX+6,0,-15.6],[HAX+6,8.4,-15.6],[HAX-6,8.4,-15.6],hex('#ffffff'),[[0,1],[5,1],[5,0],[0,0]]);
  for(const s of[-1,1]){const x0=HAX+s*4.2;b.quad([x0-1.4,0,-14.2],[x0+1.4,0,-14.2],[x0+1.6,8.4,-14.9],[x0-1.6,8.4,-14.9],hex('#ffffff'),[[0,1],[1.2,1],[1.2,0],[0,0]])}
  b.quad([HAX-6.4,6.8,-14.1],[HAX+6.4,6.8,-14.1],[HAX+6.4,8.4,-14.4],[HAX-6.4,8.4,-14.4],hex('#ffffff'),[[0,1],[6,1],[6,.5],[0,.5]]);W.curt=b.mesh({tex:TX.curt,group:'ha'});
  b=new G();b.box(HAX,8.9,-4,24.6,.4,24.6,hex('#2a1810'));
  for(let i=-2;i<=2;i++)b.box(HAX+i*5,8.4,-4,.5,.5,24,hex('#c8a040'));
  // stage + pedestal
  b.box(HAX,0,-9,9,.5,5,hex('#5a2a1a'));b.box(HAX,.5,-9,9.2,.06,5.2,hex('#c8a040'));for(let i=0;i<2;i++)b.box(HAX,0,-6.3+i*.35,7-i*.6,.17*(2-i),.4,hex('#6a3420'));
  b.box(HAX,.5,-8,2.6,.18,1.7,hex('#c8a040'));b.box(HAX,1.82,-8,2.5,.14,1.6,hex('#c8a040'));b.box(HAX,1.96,-8,2.2,.04,1.4,hex('#6a1a1a'));
  for(const s of[-1,1])for(const z of[-.75,.75])b.cyl(HAX+s*1.15,.68,-8+z,.1,.1,1.14,8,hex('#e0b850'));
  b.cyl(HAX+.75,1.96,-7.6,.22,.16,.12,12,hex('#d8dce0'),{cap:1,capCol:hex('#4a8ad0',.4)}); // water bowl
  b.cyl(HAX-.6,1.96,-7.9,.42,.42,.03,14,hex('#d8dce0'),{cap:1}); // silver tray under tail
  // rope barrier
  for(let i=-3;i<=3;i++){const x=HAX+i*1.5;b.cyl(x,0,-5.2,.07,.07,1.0,8,hex('#d8b040'));b.cyl(x,1.0,-5.2,.13,.13,.1,8,hex('#d8b040'),{cap:1});if(i<3)for(let k=0;k<6;k++){const u0=k/6,u1=(k+1)/6;
    rope(b,[x+u0*1.5,.95-Math.sin(u0*Math.PI)*.22,-5.2],[x+u1*1.5,.95-Math.sin(u1*Math.PI)*.22,-5.2],.04,hex('#a01828'))}}
  // chandeliers + sconces + candelabra
  const chand=(x,y,z,s=1)=>{b.cyl(x,y,z,.03,.03,8.8-y,4,hex('#c8a040'));b.cyl(x,y-.2,z,.25*s,.5*s,.35,10,hex('#d8b048'));b.cyl(x,y+.15,z,.5*s,.1,.25,10,hex('#d8b048'));
    for(let i=0;i<8;i++){const a=i/8*6.283;const cx=x+Math.cos(a)*1.1*s,cz=z+Math.sin(a)*1.1*s;rope(b,[x,y-.05,z],[cx,y-.2,cz],.025,hex('#d8b048'));b.cyl(cx,y-.25,cz,.12,.12,.06,8,hex('#d8b048'),{cap:1});
      b.cyl(cx,y-.19,cz,.035,.035,.22,6,hex('#f6f0e0'));b.rock(cx,y+.07,cz,.05,hex('#ffd060',3),i,1.6)}
    for(let i=0;i<14;i++){const a=i/14*6.283;b.rock(x+Math.cos(a)*.55*s,y-.45-rnd(i)*.15,z+Math.sin(a)*.55*s,.06,hex('#f0f4ff',.6),i+7,1.4)}};
  chand(HAX-4.5,6.4,-6);chand(HAX+4.5,6.4,-6);chand(HAX,6.8,0,1.2);
  for(const x of[HAX-12,HAX+12])for(const z of[-12,-6,0,5]){const s=x<HAX?1:-1;b.box(x+s*.35,3.2,z,.12,.5,.3,hex('#c8a040'));for(const dz of[-.18,.18]){b.cyl(x+s*.5,3.6,z+dz,.03,.03,.22,6,hex('#f6f0e0'));b.rock(x+s*.5,3.88,z+dz,.05,hex('#ffd060',3),z+dz,1.6)}}
  for(const s of[-1,1]){const x=HAX+s*3.6;b.cyl(x,.5,-8,.25,.08,1.8,8,hex('#d8b048'));b.box(x,2.3,-8,1.1,.06,.06,hex('#d8b048'));for(const dx of[-.5,0,.5]){b.cyl(x+dx,2.3,-8,.035,.035,.3,6,hex('#f6f0e0'));b.rock(x+dx,2.66,-8,.06,hex('#ffd060',3),x+dx,1.6)}}
  // tall windows (night blue) on side walls, mirrors with gold frames
  for(const z of[-11,-3,4]){for(const s of[-1,1]){const x=HAX+s*11.95;b.box(x,1.6,z,.06,4.6,2.0,hex('#c8a040'));b.box(x-s*.04,1.75,z,.04,4.3,1.7,s<0?hex('#2a3a7a',.5):hex('#d8e0e8',.15))}}
  // benches
  for(const z of[1,3.6])for(const s of[-1,1]){b.box(HAX+s*4,0,z,5,.45,.9,hex('#6a2a1a'));b.box(HAX+s*4,.45,z,5,.12,.9,hex('#a01828'));b.box(HAX+s*4,.45,z+.45,5,.9,.12,hex('#6a2a1a'))}
  W.ha=b.mesh({group:'ha'});
  b=new G();b.quad([HAX-1.2,.68,-7.14],[HAX+1.2,.68,-7.14],[HAX+1.2,1.8,-7.14],[HAX-1.2,1.8,-7.14],hex('#ffffff',.25),[[0,1],[1,1],[1,0],[0,0]]);
  b.quad([HAX+1.29,.68,-7.2],[HAX+1.29,.68,-8.8],[HAX+1.29,1.8,-8.8],[HAX+1.29,1.8,-7.2],hex('#ffffff',.2),[[0,1],[1,1],[1,0],[0,0]]);W.ped=b.mesh({tex:TX.gears,group:'ha'});
  /* ===== workshop (ws) ===== */
  b=new G();b.quad([WSX-7,0,6],[WSX+7,0,6],[WSX+7,0,-6],[WSX-7,0,-6],hex('#ffffff'),[[0,0],[3,0],[3,3],[0,3]]);W.wsFloor=b.mesh({tex:TX.plank,group:'ws'});
  b=new G();b.box(WSX,0,-6.3,14,5,.6,hex('#ffffff'),{uv:.4});b.box(WSX-7.3,0,0,.6,5,12.6,hex('#ffffff'),{uv:.4});b.box(WSX+7.3,0,0,.6,5,12.6,hex('#ffffff'),{uv:.4});W.wsWall=b.mesh({tex:TX.plank2,group:'ws'});
  b=new G();b.box(WSX,5,0,14.6,.3,12.6,hex('#1a120c'));for(let i=-3;i<=3;i++)b.box(WSX+i*2,4.7,0,.3,.3,12.4,hex('#3a2416'));
  // window with moon
  b.box(WSX+3.5,1.6,-5.98,2.6,2.4,.06,hex('#4a5a9a',.7));b.rock(WSX+4.2,3.3,-5.94,.28,hex('#f4f2e0',3),5,.05);
  b.box(WSX+3.5,1.5,-5.92,2.9,.14,.12,hex('#3a2416'));b.box(WSX+3.5,4.0,-5.92,2.9,.14,.12,hex('#3a2416'));for(const dx of[-1.4,0,1.4])b.box(WSX+3.5+dx,1.5,-5.92,.12,2.6,.12,hex('#3a2416'));b.box(WSX+3.5,2.75,-5.92,2.9,.1,.1,hex('#3a2416'));
  // workbench
  b.box(WSX,.9,-3.2,5,.16,1.8,hex('#8a5a32'));for(const s of[-1,1])for(const dz of[-.75,.75])b.box(WSX+s*2.3,0,-3.2+dz,.16,.9,.16,hex('#5a3418'));b.box(WSX,.3,-3.2,4.6,.06,1.6,hex('#5a3418'));
  b.box(WSX+1.8,0,-3.2,1.2,.85,1.5,hex('#6a4022'));for(let i=0;i<3;i++){b.box(WSX+1.8,.12+i*.26,-2.44,1.0,.2,.04,hex('#7a4a28'));b.box(WSX+1.8,.2+i*.26,-2.4,.2,.05,.05,hex('#d8b048'))}
  // vise, tools, gears on bench
  b.box(WSX-2.1,1.06,-2.6,.4,.3,.3,hex('#3a3a44'));b.box(WSX-2.1,1.36,-2.6,.12,.25,.5,hex('#3a3a44'));
  for(let i=0;i<7;i++){const x=WSX-1.4+rnd(i*3)*2.4,z=-3.6+rnd(i*7)*.6;b.cyl(x,1.06,z,.08+rnd(i)*.12,.08+rnd(i)*.12,.04,12,hex(i%2?'#d8a840':'#b88030'),{cap:1})}
  for(let i=0;i<5;i++)b.box(WSX-.8+i*.3,1.06,-2.5,.04,.02,.4,hex('#8a8a94'));
  // oil lamp
  b.cyl(WSX-1.4,1.06,-3.6,.18,.14,.12,10,hex('#c8a040'),{cap:1});b.cyl(WSX-1.4,1.18,-3.6,.13,.13,.34,10,hex('#ffd890',2.2),{cap:1});b.cyl(WSX-1.4,1.52,-3.6,.08,.05,.18,8,hex('#c8a040'));
  // pegboard with tools
  b.box(WSX-1.5,1.4,-5.95,3.6,2.2,.06,hex('#7a5a3a'));for(let i=0;i<9;i++){const x=WSX-3.0+i*.36,l=.4+rnd(i)*.5;b.box(x,3.1-l,-5.9,.06,l,.04,hex(i%3?'#9a9aa4':'#6a4022'));b.box(x,3.1-l,-5.9,.16,.1,.05,hex('#5a5a64'))}
  b.cyl(WSX-.4,2.7,-5.9,.3,.3,.04,8,hex('#9a9aa4'));
  // shelves with automata parts
  for(let k=0;k<3;k++){b.box(WSX-6.7,1.2+k*1.1,-1,.6,.06,4,hex('#5a3418'));for(let i=0;i<5;i++){const z=-2.6+i*.8;if(rnd(k*5+i)>.5)b.cyl(WSX-6.7,1.26+k*1.1,z,.15+rnd(i+k)*.12,.15+rnd(i+k)*.12,.06,12,hex('#c89030'),{cap:1});
    else b.box(WSX-6.7,1.26+k*1.1,z,.3,.3+rnd(i*3+k)*.3,.3,hex(['#7a2a2a','#2a4a6a','#e0d0b0'][i%3]))}}
  // clock on wall
  b.box(WSX-6.95,2.4,2.4,.1,1.4,1.0,hex('#3a2416'));
  // crates
  b.box(WSX+5.5,0,-4.8,1.2,1,1.2,hex('#8a6a3a'));b.box(WSX+5.3,1,-4.8,.9,.8,.9,hex('#7a5a30'));b.box(WSX+5.8,0,-3.2,.9,.7,.9,hex('#8a6a3a'));
  W.ws=b.mesh({group:'ws'});
  b=new G();b.quad([WSX-6.89,2.0,2.85],[WSX-6.89,2.0,1.95],[WSX-6.89,2.9,1.95],[WSX-6.89,2.9,2.85],hex('#ffffff',.3),[[0,1],[1,1],[1,0],[0,0]]);W.clk=b.mesh({tex:TX.clk,group:'ws',cast:false});
}
