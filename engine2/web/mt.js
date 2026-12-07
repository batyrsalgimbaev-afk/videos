/* mountain weather station (group 'mt', x=300) + station props inside the interior (IX=100) + helicopter */
const MX=300;window.NO_RING=1;
function mtH(x,z){const lx=x-MX,r=Math.hypot(lx,z);let h=.35*Math.sin(lx*.21+z*.13)+.25*Math.sin(lx*.07-z*.29)+.15*Math.sin(lx*.5+z*.4);
  h*=clamp((r-9)/8);h+=Math.pow(Math.max(0,r-30),1.45)*.035;return h}
function texSnow(){const c=cvs(256,256),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);
  for(let i=0;i<500;i++){g.fillStyle=`rgba(90,120,170,${rnd(i)*.06})`;g.beginPath();g.ellipse(rnd(i*3)*256,rnd(i*7)*256,6+rnd(i*5)*26,3+rnd(i*9)*10,rnd(i)*3,0,7);g.fill()}
  for(let i=0;i<300;i++){g.fillStyle='rgba(255,255,255,.9)';g.fillRect(rnd(i*11)*256,rnd(i*13)*256,1.5,1.5)}return texFromCanvas(c)}
const NOTE=cvs(384,512),SIGN=cvs(512,96),CHESS=cvs(256,256),OUTS=cvs(128,256),RADIO=cvs(256,128);
function drawNote(p=1){const g=NOTE.getContext('2d');g.fillStyle='#f3ead2';g.fillRect(0,0,384,512);g.fillStyle='rgba(120,90,40,.15)';for(let i=0;i<20;i++){g.beginPath();g.arc(rnd(i)*384,rnd(i*3)*512,10+rnd(i*5)*40,0,7);g.fill()}
  g.fillStyle='#c22';g.beginPath();g.arc(192,24,10,0,7);g.fill();g.fillStyle='#2a1a50';g.textAlign='center';g.font='34px CR';
  const L=['Каждый вечер','считайте куртки','на вешалке.','Их должно','быть ДВЕ.','Если ТРИ —','не выходите','до рассвета!'];
  L.forEach((l,i)=>{if(i>=5){g.fillStyle='#a01010';g.font='bold 38px CR'}g.fillText(l,192,80+i*54)});
  g.strokeStyle='#a01010';g.lineWidth=4;g.beginPath();g.moveTo(80,370);g.lineTo(304,370);g.stroke()}
function drawSign(){const g=SIGN.getContext('2d');g.fillStyle='#2a4a7a';g.fillRect(0,0,512,96);g.strokeStyle='#e8e2d0';g.lineWidth=6;g.strokeRect(6,6,500,84);g.fillStyle='#f4efe4';g.font='900 46px M';g.textAlign='center';g.textBaseline='middle';g.fillText('МЕТЕОСТАНЦИЯ',256,50)}
function drawChess(){const g=CHESS.getContext('2d');g.fillStyle='#5a3a22';g.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#3a2414':'#e8d4a8';g.fillRect(16+i*28,16+j*28,28,28)}}
function drawOuts(t){const g=OUTS.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#3a4a6a');gr.addColorStop(1,'#c8d4e8');g.fillStyle=gr;g.fillRect(0,0,128,256);
  g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<120;i++){const x=(rnd(i)*128+t*140)%128,y=(rnd(i*3)*256+t*90*(1+rnd(i*5)))%256;g.fillRect(x,y,2+rnd(i)*3,2+rnd(i)*3)}}
function drawRadio(t,on){const g=RADIO.getContext('2d');g.fillStyle='#3a4038';g.fillRect(0,0,256,128);g.fillStyle='#1a1e1a';g.fillRect(12,12,130,60);
  g.fillStyle=on?'#7cff9a':'#244a2c';g.fillRect(16,16,122,52);g.strokeStyle='#0a3a14';g.lineWidth=3;g.beginPath();for(let x=0;x<122;x+=2){const y=42+(on?Math.sin(x*.3+t*30)*rnd(Math.floor(t*20)+x)*18:0);x?g.lineTo(16+x,y):g.moveTo(16,y)}g.stroke();
  for(let i=0;i<3;i++){g.fillStyle='#ddd';g.beginPath();g.arc(170+i*30,40,11,0,7);g.fill();g.strokeStyle='#222';g.beginPath();g.moveTo(170+i*30,40);g.lineTo(170+i*30+Math.cos(i*2+t)*9,40+Math.sin(i*2+t)*9);g.stroke()}
  g.fillStyle='#222';for(let i=0;i<8;i++)g.fillRect(16+i*16,84,8,30);g.fillStyle=on?'#ff4030':'#502018';g.beginPath();g.arc(230,100,8,0,7);g.fill()}
const DIARY=cvs(700,512);
function drawLog(p){const g=LOG.getContext('2d');g.fillStyle='#ede2c4';g.fillRect(0,0,700,512);g.fillStyle='#cdbf9c';g.fillRect(346,0,8,512);
  g.strokeStyle='rgba(90,110,160,.35)';g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(20,60+i*32);g.lineTo(680,60+i*32);g.stroke()}
  g.fillStyle='#4a4038';g.font='21px CR';g.textAlign='left';['3 янв. −18°, ветер 4 м/с','6 янв. −22°, снег','9 янв. БУРАН. Рация молчит.','11 янв. Курток: 3 (С.)','11 янв. Курток: 2 (О.)'].forEach((l,i)=>g.fillText(l,26,88+i*32));
  const L=['Не открывай.','Это не я.'];const tot=L.join('').length;let n=Math.floor(tot*p),k=0;g.fillStyle='#8a1010';g.font='bold 44px CR';
  L.forEach((l,i)=>{const s=l.slice(0,Math.max(0,Math.min(l.length,n-k)));k+=l.length;g.fillText(s,380,130+i*70)});
  if(p>=1){g.strokeStyle='#8a1010';g.lineWidth=4;g.beginPath();g.moveTo(380,250);g.lineTo(640,240);g.stroke()}}
function coatG(b,x,y,z,col,wet){/* hanging parka, back to wall at z, hook at (x,y) */
  const c=hex(col),d=c.map((v,i)=>i<3?v*.75:v),P=(i,j,k)=>[x+i,y+j,z+k];
  b.quad(P(-.2,-.12,.16),P(.2,-.12,.16),P(.3,-1.15,.2),P(-.3,-1.15,.2),c);b.quad(P(.2,-.12,.02),P(-.2,-.12,.02),P(-.3,-1.15,.02),P(.3,-1.15,.02),d);
  b.quad(P(.2,-.12,.16),P(.2,-.12,.02),P(.3,-1.15,.02),P(.3,-1.15,.2),d);b.quad(P(-.2,-.12,.02),P(-.2,-.12,.16),P(-.3,-1.15,.2),P(-.3,-1.15,.02),d);
  b.quad(P(-.2,-.12,.02),P(.2,-.12,.02),P(.2,-.12,.16),P(-.2,-.12,.16),c);
  for(const s of[-1,1]){b.quad(P(s*.2,-.15,.14),P(s*.31,-.2,.14),P(s*.35,-.95,.15),P(s*.24,-.95,.15),d);}
  b.cyl(x,y-.2,z+.08,.14,.13,.22,8,d,{cap:1});b.box(x,y-1.15,z+.11,.62,.08,.2,hex(wet?'#2a2a2a':'#e8e2d0'));
  b.box(x,y-.65,z+.175,.03,.9,.01,hex('#222'));for(let i=0;i<2;i++)b.box(x+(i?.15:-.15),y-.8,z+.18,.16,.03,.01,hex('#222'));
  if(wet){for(let i=0;i<6;i++)b.box(x-.2+rnd(i)*.4,y-.15-rnd(i*3)*.12,z+.1+rnd(i*5)*.06,.12,.05,.1,hex('#f4f8ff',.2))}}
function tree(b,x,z,s,seed){const y=mtH(x,z)-.1;b.cyl(x,y,z,.18*s,.14*s,1*s,6,hex('#4a3222'));
  for(let k=0;k<4;k++){const yy=y+(.7+k*1.05)*s,r=(1.6-k*.33)*s;b.cyl(x,yy,z,r,0,1.7*s,8,hex(['#1f4a3a','#245442','#1b4234'][(k+seed)%3]));b.cyl(x,yy+.75*s,z,r*.55,0,.95*s,8,hex('#f2f6ff'))}}
function mountain(b,x,z,r,h,seed){const y=-2;b.xf=M4.chain(M4.T(x,y,z),M4.RY(rnd(seed)*6));b.cyl(0,0,0,r,0,h,7,hex('#5d6676'));b.cyl(0,h*.52,0,r*.5,0,h*.48+.4,7,hex('#f4f7ff'));
  b.cyl(r*.35,0,r*.2,r*.6,0,h*.62,6,hex('#6a7282'));b.cyl(r*.35,h*.62*.55,r*.2,r*.6*.46,0,h*.62*.45+.3,6,hex('#eef3ff'));b.xf=null}
function heliG(){const b=new G();const red=hex('#d8452a'),wh=hex('#f1efe8'),dk=hex('#2a2e36');
  b.box(0,0,0,2.2,2.0,5.6,red,{cols:{t:wh}});b.box(0,.7,0,2.24,.35,5.64,wh,{skip:['t','d']});
  const P=(x,y,z)=>[x,y,z];b.quad(P(-1.1,2,2.8),P(1.1,2,2.8),P(.8,1.1,4.2),P(-.8,1.1,4.2),hex('#5a8ab8',.25));b.quad(P(-1.1,0,2.8),P(-.8,.3,4.2),P(.8,.3,4.2),P(1.1,0,2.8),red);
  b.quad(P(-.8,1.1,4.2),P(.8,1.1,4.2),P(.8,.3,4.2),P(-.8,.3,4.2),hex('#4a7aa8',.3));b.tri(P(1.1,0,2.8),P(1.1,2,2.8),P(.8,1.1,4.2),hex('#4a7aa8',.3));b.tri(P(1.1,0,2.8),P(.8,1.1,4.2),P(.8,.3,4.2),red);
  b.tri(P(-1.1,2,2.8),P(-1.1,0,2.8),P(-.8,1.1,4.2),hex('#4a7aa8',.3));b.tri(P(-1.1,0,2.8),P(-.8,.3,4.2),P(-.8,1.1,4.2),red);
  for(let i=0;i<3;i++){b.box(1.12,1.0,1.4-i*1.2,.04,.6,.7,hex('#3a6a98',.2));b.box(-1.12,1.0,1.4-i*1.2,.04,.6,.7,hex('#3a6a98',.2))}
  b.box(0,2,0,1.4,.6,2.6,red);b.cyl(0,2.6,.2,.15,.15,.5,8,dk);
  b.xf=M4.chain(M4.T(0,1.2,-2.8),M4.RX(Math.PI/2));b.cyl(0,0,0,.5,.18,6,10,red);b.xf=null;b.box(0,1.2,-8.6,.12,2.2,1.1,red);b.box(0,2.8,-8.9,.14,.5,.6,wh);
  for(const s of[-1,1]){b.box(s*1.2,-.75,0,.12,.12,5,dk);b.box(s*1.0,-.65,1.4,.4,.1,.1,dk);b.box(s*1.0,-.65,-1.4,.4,.1,.1,dk)}
  W.heli=b.mesh({group:'mt'});const r=new G();r.box(0,0,0,13,.06,.35,dk);r.box(0,0,0,.35,.06,13,dk);r.cyl(0,-.1,0,.3,.3,.25,8,dk,{cap:1});W.rotor=r.mesh({group:'mt',cast:false});
  const tr=new G();tr.box(0,0,0,.05,1.8,.15,dk);tr.box(0,0,0,.05,.15,1.8,dk);W.trotor=tr.mesh({group:'mt',cast:false})}
function buildMt(){
  TX.snow=texSnow();drawNote();TX.note=texFromCanvas(NOTE,false);drawSign();TX.sign=texFromCanvas(SIGN,false);drawChess();TX.chess=texFromCanvas(CHESS,false);drawOuts(0);TX.outs=texFromCanvas(OUTS,false);drawRadio(0,0);TX.radio=texFromCanvas(RADIO,false);
  /* ---- ground ---- */
  let b=new G();const S=260,n=90;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x0=MX-S/2+i*S/n,x1=x0+S/n,z0=-S/2+j*S/n,z1=z0+S/n;const c=hex('#f2f5fb');
    b.quad([x0,mtH(x0,z1),z1],[x1,mtH(x1,z1),z1],[x1,mtH(x1,z0),z0],[x0,mtH(x0,z0),z0],c,[[x0*.12,z1*.12],[x1*.12,z1*.12],[x1*.12,z0*.12],[x0*.12,z0*.12]])}
  W.mground=b.mesh({tex:TX.snow,group:'mt'});
  b=new G();for(let k=0;k<16;k++){const a=k/16*6.28+rnd(k)*.3,r=110+rnd(k*3)*60;mountain(b,MX+Math.cos(a)*r,Math.sin(a)*r,38+rnd(k*5)*30,60+rnd(k*7)*70,k)}
  for(let k=0;k<9;k++){const a=k/9*6.28+.3,r=62+rnd(k*9)*20;mountain(b,MX+Math.cos(a)*r,Math.sin(a)*r,18+rnd(k*2)*10,22+rnd(k*4)*20,k+40)}
  W.peaks=b.mesh({group:'mt'});
  /* ---- station ---- */
  b=new G();b.box(MX,-.3,0,7.4,.8,5.4,hex('#7a7a80'));W.base=null;
  b.box(MX,.5,0,7,3,5,hex('#7a5232'),{uv:.5});
  const ry=3.5,P=(i,j,k)=>[MX+i,ry+j,k];b.quad(P(-3.9,-.1,3.1),P(3.9,-.1,3.1),P(3.9,1.7,0),P(-3.9,1.7,0),hex('#5a3a2a'));b.quad(P(3.9,-.1,-3.1),P(-3.9,-.1,-3.1),P(-3.9,1.7,0),P(3.9,1.7,0),hex('#5a3a2a'));
  b.tri(P(3.5,0,2.5),P(3.5,0,-2.5),P(3.5,1.6,0),hex('#6a4426'));b.tri(P(-3.5,0,-2.5),P(-3.5,0,2.5),P(-3.5,1.6,0),hex('#6a4426'));
  W.cabin=b.mesh({tex:TX.planks,group:'mt'});
  b=new G();b.quad(P(-3.95,.05,3.18),P(3.95,.05,3.18),P(3.95,1.86,0),P(-3.95,1.86,0),hex('#ffffff'));b.quad(P(3.95,.05,-3.18),P(-3.95,.05,-3.18),P(-3.95,1.86,0),P(3.95,1.86,0),hex('#ffffff'));
  b.box(MX,ry-.1,3.15,7.9,.18,.12,hex('#ffffff'));for(let i=0;i<14;i++)b.box(MX-3.6+i*.55+rnd(i)*.1,ry-.35-rnd(i*3)*.25,3.12,.06,.3+rnd(i*3)*.25,.06,hex('#dff0ff',.3));
  b.box(MX+2,ry+.6,-1,.7,1.8,.7,hex('#8a8680'));b.box(MX+2,ry+2.4,-1,.8,.15,.8,hex('#ffffff'));
  // snowdrifts around cabin
  for(let i=0;i<12;i++){const a=i/12*6.28;b.rock(MX+Math.cos(a)*3.9,.05,Math.sin(a)*2.9,.9+rnd(i)*.5,hex('#f4f7ff'),i+200,.45)}
  W.stSnow=b.mesh({tex:TX.snow,group:'mt'});
  b=new G();
  // door + frame + porch
  b.box(MX-1.8,.5,2.52,1.2,2.2,.08,hex('#4a2c1a'));b.box(MX-1.8,2.7,2.55,1.5,.15,.15,hex('#3a2416'));b.box(MX-2.45,.5,2.55,.12,2.3,.12,hex('#3a2416'));b.box(MX-1.15,.5,2.55,.12,2.3,.12,hex('#3a2416'));
  b.box(MX-1.35,1.5,2.6,.08,.08,.06,hex('#e8c34a'));
  b.box(MX-1.8,.2,3.1,2.2,.15,1.2,hex('#6a4a2a'));b.box(MX-1.8,0,3.8,2.2,.2,.5,hex('#6a4a2a'));
  // window frames
  for(const dx of[.4,2.3]){b.box(MX+dx,1.2,2.53,1.2,1.2,.06,hex('#e8e2d0'));b.box(MX+dx-.85,1.2,2.55,.35,1.2,.05,hex('#2a5a8a'));b.box(MX+dx+.85,1.2,2.55,.35,1.2,.05,hex('#2a5a8a'));b.box(MX+dx,1.1,2.62,1.3,.1,.2,hex('#ffffff'))}
  b.box(MX+3.53,1.4,0,.06,1,1.1,hex('#e8e2d0'));
  // firewood stack
  for(let r=0;r<4;r++)for(let k=0;k<9;k++){b.xf=M4.chain(M4.T(MX-3.85,.55+r*.24,-1.8+k*.24+(r%2)*.12),M4.RZ(Math.PI/2));b.cyl(0,0,0,.11,.11,.7,7,hex(['#8a5a32','#7a4a2a','#9a6a3a'][(r+k)%3]),{cap:1,capCol:hex('#d8b080')});b.xf=null}
  b.box(MX-3.85,1.5,-.85,.8,.12,2.4,hex('#ffffff'));
  // barrels + crates
  b.cyl(MX+4.3,0,-1.4,.42,.42,1,10,hex('#3a6a4a'),{cap:1,capCol:hex('#ffffff')});b.cyl(MX+4.4,0,-.4,.42,.42,1,10,hex('#3a6a4a'),{cap:1,capCol:hex('#ffffff')});
  b.box(MX+4.2,0,-2.6,.9,.8,.9,hex('#a0783c'));b.box(MX+4.2,.8,-2.6,.92,.12,.92,hex('#ffffff'));
  // mast
  const mx=MX-5.5,mz=-1.5;for(let i=0;i<10;i++){const y=i*.95;const w=.55-i*.035;for(const [sx,sz] of[[-1,-1],[1,-1],[1,1],[-1,1]])b.box(mx+sx*w/2,y,mz+sz*w/2,.06,.98,.06,hex('#d0d4da'));
    b.box(mx,y+.45,mz+w/2,w,.04,.04,hex('#c8302b'));b.box(mx,y+.45,mz-w/2,w,.04,.04,hex('#c8302b'));b.box(mx+w/2,y+.45,mz,.04,.04,w,hex('#c8302b'));b.box(mx-w/2,y+.45,mz,.04,.04,w,hex('#c8302b'))}
  b.box(mx,9.5,mz,.06,1.5,.06,hex('#222'));b.box(mx+.4,10.6,mz,.9,.05,.05,hex('#222'));b.tri([mx+.85,10.4,mz],[mx+.85,10.9,mz],[mx+1.2,10.62,mz],hex('#c8302b'));
  for(const [dx,dz] of[[4,3],[-4,2],[0,-4.5]])b.box(mx+dx/2,4.6,mz+dz/2,.03,.03,.03,hex('#222'));
  b.box(mx,9.5,mz,.4,.25,.3,hex('#ffe08a',2));
  // Stevenson screen
  const ssx=MX+5.2,ssz=4.5;for(const [dx,dz] of[[-.4,-.3],[.4,-.3],[-.4,.3],[.4,.3]])b.box(ssx+dx,0,ssz+dz,.08,1.3,.08,hex('#e8e2d0'));
  b.box(ssx,1.3,ssz,1.0,.9,.8,hex('#f6f4ee'));for(let i=0;i<6;i++)b.box(ssx,1.36+i*.14,ssz+.405,.96,.03,.01,hex('#a8a49a'));b.box(ssx,2.2,ssz,1.2,.08,1.0,hex('#ffffff'));b.box(ssx,1.75,ssz+.41,.04,.88,.02,hex('#555'));
  // rain gauge + snow stake + sign
  b.cyl(MX+6.6,0,1.2,.08,.08,1,6,hex('#555'));b.cyl(MX+6.6,1,1.2,.22,.2,.5,12,hex('#c8ccd2'),{cap:1,capCol:hex('#ffffff')});
  for(let i=0;i<8;i++)b.box(MX+4,i*.3,8,.12,.3,.12,hex(i%2?'#c8302b':'#ffffff'));
  // fence path
  for(let i=0;i<8;i++)for(const s of[-1,1]){const z=4.6+i*2.2,x=MX-1.8+s*1.6+Math.sin(i*.8)*.4;b.box(x,mtH(x,z)-.2,z,.1,1.3,.1,hex('#5a3a22'));b.box(x,mtH(x,z)+1.12,z,.18,.08,.18,hex('#ffffff'))}
  W.props=b.mesh({group:'mt'});
  b=new G();b.quad([MX-2.02,1.12,2.575],[MX-1.58,1.12,2.575],[MX-1.58,1.68,2.575],[MX-2.02,1.68,2.575],[1,1,1,.55],[[0,1],[1,1],[1,0],[0,0]]);W.note=b.mesh({tex:TX.note,group:'mt',cast:false});
  b=new G();b.quad([MX-1.6,2.95,2.6],[MX+1.6,2.95,2.6],[MX+1.6,3.55,2.6],[MX-1.6,3.55,2.6],[1,1,1,.1],[[0,1],[1,1],[1,0],[0,0]]);W.sign=b.mesh({tex:TX.sign,group:'mt',cast:false});
  b=new G();for(const dx of[.4,2.3])b.box(MX+dx,1.2,2.565,1.05,1.05,.03,hex('#ffc860',1.5));b.box(MX+3.565,1.4,0,.03,.9,.95,hex('#ffc860',1.5));W.mwinOn=b.mesh({group:'mt',cast:false});
  b=new G();for(const dx of[.4,2.3])b.box(MX+dx,1.2,2.565,1.05,1.05,.03,hex('#26384e',.1));b.box(MX+3.565,1.4,0,.03,.9,.95,hex('#26384e',.1));W.mwinOff=b.mesh({group:'mt',cast:false});
  b=new G();b.cyl(0,0,0,.05,.05,.3,6,hex('#222'));for(let k=0;k<3;k++){const a=k/3*6.28;b.box(Math.cos(a)*.25,.3,Math.sin(a)*.25,.5*Math.abs(Math.cos(a))+.04,.03,.5*Math.abs(Math.sin(a))+.04,hex('#222'));b.cyl(Math.cos(a)*.5,.22,Math.sin(a)*.5,.09,.09,.16,8,hex('#c8302b'),{cap:1,bot:1})}W.anem=b.mesh({group:'mt'});
  // trees
  b=new G();let k2=0;for(let i=0;i<70;i++){const a=rnd(i*31)*6.28,r=13+rnd(i*37)*45,x=MX+Math.cos(a)*r,z=Math.sin(a)*r;if(z>3&&Math.abs(x-MX-2)<9)continue;tree(b,x,z,.8+rnd(i*7)*.9,i);k2++}W.trees=b.mesh({group:'mt'});
  // footprints to door
  b=new G();for(let i=0;i<22;i++){const z=3.9+i*.55,x=MX-1.8+(i%2?.2:-.2)+Math.sin(i*.4)*.25;b.box(x,mtH(x,z)+.02,z,.22,.03,.34,hex('#7f93b8'))}W.prints=b.mesh({group:'mt',cast:false});
  heliG();
  /* ---- interior additions (IX=100) ---- */
  const I=100;b=new G();b.xf=M4.T(I,0,0);
  b.box(-2.25,2.0,-3.36,2.0,.14,.1,hex('#5a3a22'));for(const dx of[-2.9,-2.25,-1.6])b.box(dx,1.94,-3.25,.05,.12,.16,hex('#222'));
  b.box(-2.25,0,-3.15,1.9,.35,.4,hex('#5a3a22'));for(let i=0;i<3;i++){b.box(-2.85+i*.6,.35,-3.1,.28,.22,.36,hex(['#3a2a1a','#4a3a2a','#2a2a2a'][i]))}
  // radio desk on right wall
  b.box(3.45,.8,1.5,1.0,.08,1.6,hex('#6a4426'));for(const dz of[.8,2.2])b.box(3.45,0,dz,.9,.8,.08,hex('#5a3a22'));
  b.box(3.6,.88,1.5,.6,.55,1.0,hex('#3a4038'));b.box(3.25,.88,1.0,.25,.05,.25,hex('#222'));b.box(3.25,.93,1.0,.04,.3,.04,hex('#222'));b.box(3.15,.88,2.0,.3,.04,.4,hex('#e6d6a8'));
  b.box(3.9,1.4,1.5,.05,.02,.02,hex('#222'));b.box(3.95,1.43,1.6,.02,1.2,.02,hex('#222'));
  // barometer + thermometer on right wall
  b.cyl(3.88,1.9,-0.1,.22,.22,.05,14,hex('#8a5a32'));b.box(3.9,1.6,.4,.04,.6,.1,hex('#f2f2f2'));b.box(3.88,1.62,.4,.02,.4,.02,hex('#d8302a',1.2));
  W.ist=b.mesh({group:'int'});
  b=new G();b.xf=M4.T(I,0,0);// chess pieces
  for(let i=0;i<10;i++){const x=-.24+rnd(i*3)*.48,z=-.22+rnd(i*7)*.44;b.cyl(x,.855,z,.025,.015,.07+(i%3)*.02,6,hex(i%2?'#f4efe4':'#1a1a1a'),{cap:1})}b.quad([-.28,.854,.28],[.28,.854,.28],[.28,.854,-.28],[-.28,.854,-.28],[1,1,1,0],[[0,1],[1,1],[1,0],[0,0]]);W.chess=b.mesh({tex:TX.chess,group:'int',cast:false});
  b=new G();b.xf=M4.T(I,0,0);b.quad([3.295,1.16,1.95],[3.295,1.16,1.05],[3.295,1.43,1.05],[3.295,1.43,1.95],[1,1,1,.3],[[0,1],[1,1],[1,0],[0,0]]);W.radio=b.mesh({tex:TX.radio,group:'int',cast:false});
  b=new G();coatG(b,I-2.9,1.92,-3.28,'#d8552a');W.coat1=b.mesh({group:'int'});
  b=new G();coatG(b,I-2.25,1.92,-3.28,'#2d5d9a');W.coat2=b.mesh({group:'int'});
  b=new G();coatG(b,I-1.6,1.92,-3.28,'#3a3e48',1);b.box(I-1.6,.005,-3.0,.7,.01,.5,hex('#2a3a4a',.1));W.coat3=b.mesh({group:'int'});
  b=new G();b.box(0,0,0,.06,2.1,1.0,hex('#4a2c1a'));b.box(.05,1.0,.4,.06,.1,.1,hex('#e8c34a'));W.idoor=b.mesh({group:'int'});
  b=new G();b.quad([I-3.885,0,2.7],[I-3.885,0,1.7],[I-3.885,2.1,1.7],[I-3.885,2.1,2.7],[1,1,1,1],[[0,1],[1,1],[1,0],[0,0]]);W.outs=b.mesh({tex:TX.outs,group:'int',cast:false});
}
function drawView(c,night){const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,night?'#060a18':'#4f8fd8');gr.addColorStop(.7,night?'#18264a':'#cfe4fa');g.fillStyle=gr;g.fillRect(0,0,256,256);
  g.fillStyle=night?'#2a3450':'#7a8496';g.beginPath();g.moveTo(0,170);g.lineTo(50,90);g.lineTo(90,140);g.lineTo(150,60);g.lineTo(210,150);g.lineTo(256,110);g.lineTo(256,256);g.lineTo(0,256);g.fill();
  g.fillStyle=night?'#8a9ac0':'#ffffff';g.beginPath();g.moveTo(32,118);g.lineTo(50,90);g.lineTo(68,118);g.lineTo(58,112);g.lineTo(46,120);g.fill();g.beginPath();g.moveTo(125,96);g.lineTo(150,60);g.lineTo(176,98);g.lineTo(160,92);g.lineTo(148,104);g.lineTo(136,92);g.fill();
  g.fillStyle=night?'#c8d4f0':'#ffffff';g.fillRect(0,200,256,56);if(night){g.fillStyle='#fff';for(let i=0;i<30;i++)g.fillRect(rnd(i*11)*256,rnd(i*13)*80,2,2)}}
function snowfall(t,a=1,wind=1,big=1){O.save();O.fillStyle=`rgba(255,255,255,${.85*Math.min(1,a)})`;const n=Math.floor(140*a);for(let i=0;i<n;i++){const s=(1+rnd(i*5)*2.5)*big;const sp=(120+rnd(i*7)*220)*s*.5;
  const x=((rnd(i)*900+t*sp*wind+Math.sin(t*2+i)*20)%900+900)%900-90,y=((rnd(i*3)*1400+t*sp)%1400)-60;O.beginPath();if(wind>2){O.ellipse(x,y,s*3.5,s*.9,.35,0,7)}else O.arc(x,y,s,0,7);O.fill()}O.restore()}
