/* Open ocean (group 'oc', x=600) with a brigantine (Mary Celeste) + second ship, ship hold (group 'hold', x=700),
   cabin extras in the interior room (group 'int', x=100). Load after world.js, call buildSea() after buildWorld(). */
const OX=600,HX=700;window.NO_RING=0;
function rope(b,p,q,r,col){const d=norm(sub(q,p));let u=norm(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0]));const v=cross(d,u);u=scl(u,r);const v2=scl(v,r);
  const P=[add(u,v2),sub(u,v2),scl(add(u,v2),-1),sub(v2,u)];for(let i=0;i<4;i++){const a=P[i],c=P[(i+1)%4];b.quad(add(p,a),add(p,c),add(q,c),add(q,a),col)}}
function texName(){const c=cvs(512,128),g=c.getContext('2d');g.fillStyle='#1a1a1e';g.fillRect(0,0,512,128);g.strokeStyle='#c9a23a';g.lineWidth=6;g.strokeRect(8,8,496,112);
  g.fillStyle='#e8c34a';g.font='900 52px M';g.textAlign='center';g.fillText('MARY CELESTE',256,66);g.font='700 24px M';g.fillText('NEW YORK',256,104);return texFromCanvas(c,false)}
function texDeck(){const c=cvs(512,512),g=c.getContext('2d');for(let i=0;i<16;i++){const l=.85+rnd(i*5)*.3;g.fillStyle=`rgb(${190*l|0},${150*l|0},${105*l|0})`;g.fillRect(i*32,0,32,512);g.fillStyle='rgba(50,30,10,.55)';g.fillRect(i*32,0,3,512);
  for(let k=0;k<3;k++){const y=rnd(i*7+k)*512;g.fillRect(i*32,y,32,3);g.fillStyle='#3a2a1a';g.beginPath();g.arc(i*32+8,y+8,2.5,0,7);g.arc(i*32+24,y+8,2.5,0,7);g.fill();g.fillStyle='rgba(50,30,10,.55)'}}
  for(let i=0;i<300;i++){g.fillStyle=`rgba(80,50,20,${rnd(i)*.15})`;g.fillRect(rnd(i*3)*512,rnd(i*9)*512,2,20+rnd(i*4)*60)}return texFromCanvas(c)}
function texSail(){const c=cvs(256,256),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);g.strokeStyle='rgba(120,100,70,.25)';g.lineWidth=2;for(let i=0;i<256;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,256);g.stroke()}
  for(let i=0;i<120;i++){g.fillStyle=`rgba(140,120,80,${rnd(i)*.08})`;g.beginPath();g.arc(rnd(i*3)*256,rnd(i*7)*256,6+rnd(i*5)*20,0,7);g.fill()}g.strokeStyle='rgba(90,70,40,.5)';g.lineWidth=5;g.strokeRect(0,0,256,256);return texFromCanvas(c)}
function texBarrel(){const c=cvs(256,256),g=c.getContext('2d');for(let i=0;i<16;i++){const l=.8+rnd(i*3)*.35;g.fillStyle=`rgb(${150*l|0},${98*l|0},${55*l|0})`;g.fillRect(i*16,0,16,256);g.fillStyle='rgba(40,20,5,.5)';g.fillRect(i*16,0,2,256)}
  g.fillStyle='#3a3a3e';for(const y of[20,70,180,230])g.fillRect(0,y,256,12);return texFromCanvas(c)}
const SLATE=cvs(700,512);
function drawSlate(p){const g=SLATE.getContext('2d');g.fillStyle='#efe4c6';g.fillRect(0,0,700,512);g.fillStyle='#d3c49e';g.fillRect(346,0,8,512);
  g.strokeStyle='rgba(90,110,160,.35)';g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(20,60+i*32);g.lineTo(680,60+i*32);g.stroke()}
  g.fillStyle='#3a3028';g.font='22px CR';g.textAlign='left';['21 нояб. Ветер NW.','22 нояб. Курс на Азоры.','23 нояб. Шквалы.','24 нояб. Ровно.'].forEach((l,i)=>g.fillText(l,30,88+i*32));
  const L=['25 ноября, 8 утра.','Остров Санта-Мария','в 6 милях.','Всё спокойно.'];const tot=L.join('').length;let n=Math.floor(tot*p),k=0;g.fillStyle='#1a2050';g.font='30px CR';
  L.forEach((l,i)=>{const s=l.slice(0,Math.max(0,Math.min(l.length,n-k)));k+=l.length;g.fillText(s,372,92+i*44)});
  g.fillStyle='rgba(150,150,150,.3)';g.font='30px CR';for(let i=4;i<9;i++)g.fillText('',372,92+i*44)}
function brigG(b,sail,hullCol,o={}){
  const N=18,zs=i=>-9+i*18.5/N,wd=z=>Math.max(.05,2.3*Math.sqrt(Math.max(0,1-Math.pow((z+1)/10.5,2)))),dy=z=>1.2+.006*z*z;
  const hc=hex(hullCol),stripe=hex('#c9a23a'),rail=hex('#e9e3d6'),wood=hex('#6a4426'),dark=hex('#2a2a2e');
  for(let i=0;i<N;i++){const z0=zs(i),z1=zs(i+1),w0=wd(z0),w1=wd(z1),d0=dy(z0),d1=dy(z1);
    for(const s of[-1,1]){b.quad([s*w0,d0,z0],[s*w1,d1,z1],[s*w1*.45,-1.6,z1],[s*w0*.45,-1.6,z0],hc);
      b.quad([s*w0,d0+.7,z0],[s*w1,d1+.7,z1],[s*w1,d1,z1],[s*w0,d0,z0],hc);b.quad([s*w0*1.005,d0+.25,z0],[s*w1*1.005,d1+.25,z1],[s*w1*1.005,d1+.05,z1],[s*w0*1.005,d0+.05,z0],stripe);
      b.quad([s*w0,d0+.7,z0],[s*w1,d1+.7,z1],[s*(w1-.12),d1+.72,z1],[s*(w0-.12),d0+.72,z0],rail);
      b.quad([s*(w0-.12),d0+.7,z0],[s*(w1-.12),d1+.7,z1],[s*(w1-.12),d1,z1],[s*(w0-.12),d0,z0],hex('#d8cfbe'))}
    b.quad([-w0*.45,-1.6,z0],[w0*.45,-1.6,z0],[w1*.45,-1.6,z1],[-w1*.45,-1.6,z1],hc);
    if(!o.deckTex)b.quad([-w0,d0,z0],[w0,d0,z0],[w1,d1,z1],[-w1,d1,z1],hex('#b08a5a'))}
  const ws=wd(-9),ds=dy(-9);b.quad([-ws,ds+.7,-9],[ws,ds+.7,-9],[ws*.45,-1.6,-9],[-ws*.45,-1.6,-9],hc);
  // masts, yards, sails
  const FM=4.5,MM=-2.5;b.cyl(0,1.2,FM,.2,.14,15,8,wood);b.cyl(0,1.2,MM,.22,.15,16.5,8,wood);b.box(0,10.6,FM,.6,.15,.6,wood);b.box(0,11.6,MM,.6,.15,.6,wood);
  const yards=[[4.9,7.4],[8.0,6.4],[10.8,5.2],[13.4,4.0],[15.6,3.0]];for(const [y,wdt] of yards)rope(b,[-wdt/2,y,FM+.25],[wdt/2,y,FM+.25],.07,wood);
  const SW=o.slack||0;
  for(let k=0;k<4;k++){const [y0,w0]=yards[k+1],[y1,w1]=yards[k];const nI=6,nJ=4;const P=(i,j)=>{const v=j/nJ,ww=lerp(w0,w1,v)*.97;const bl=Math.sin(Math.PI*i/nI)*Math.sin(Math.PI*(v*.85+.15))*(k===1&&SW?-.2:.9);
      return[(i/nI-.5)*ww,lerp(y0-.1,y1+.15,v),FM+.35+bl]};
    for(let i=0;i<nI;i++)for(let j=0;j<nJ;j++)b.quad(P(i,j+1),P(i+1,j+1),P(i+1,j),P(i,j),sail,[[i/nI,j/nJ],[(i+1)/nI,j/nJ],[(i+1)/nI,(j+1)/nJ],[i/nI,(j+1)/nJ]])}
  // gaff mainsail
  {const A=[0,2.6,MM-.3],B=[0,13.2,MM-.3],C=[0,12.2,-9.6],D=[0,2.4,-9.6];const nI=5,nJ=5;const P=(i,j)=>{const u=i/nI,v=j/nJ;const p=V3lerp(V3lerp(A,D,u),V3lerp(B,C,u),v);p[0]+=Math.sin(Math.PI*u)*Math.sin(Math.PI*v)*1.1;return p};
    for(let i=0;i<nI;i++)for(let j=0;j<nJ;j++)b.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),sail,[[i/nI,j/nJ],[(i+1)/nI,j/nJ],[(i+1)/nI,(j+1)/nJ],[i/nI,(j+1)/nJ]]);
    rope(b,A,D,.08,wood);rope(b,B,C,.07,wood)}
  // bowsprit + jibs
  rope(b,[0,2.0,8.6],[0,3.9,15],.16,wood);b.tri([0,12.6,FM+.3],[0,3.7,14.4],[.25,2.3,9.6],sail,[0,0],[1,0],[1,1]);b.tri([0,9.8,FM+.3],[0,3.2,12.3],[.25,2.2,8.6],sail,[0,0],[1,0],[1,1]);
  // rigging
  for(const s of[-1,1]){for(const [z,mz,h] of[[FM-1,FM,14.5],[FM+1,FM,12],[MM-1,MM,15.5],[MM+1,MM,12.5]]){const w=wd(z);rope(b,[s*(w-.05),dy(z)+.7,z],[0,h,mz],.025,dark)}}
  rope(b,[0,15.8,FM],[0,3.9,15],.025,dark);rope(b,[0,16.5,MM],[0,15.5,FM],.025,dark);rope(b,[0,16.4,MM],[0,dy(-9)+.7,-9],.025,dark);
  // deckhouse, hatch frame, wheel post, davits, props
  b.box(0,dy(-5),-5.2,2.6,1.3,3,hex('#efe6d6'));b.box(0,dy(-5)+1.3,-5.2,2.8,.12,3.2,hex('#6a4426'));for(const s of[-1,1])for(const z of[-6,-4.4])b.box(s*1.31,dy(-5)+.55,z,.04,.45,.55,hex(o.lit?'#ffcf6a':'#22303e',o.lit?1.3:0));
  b.box(0,dy(-5),-3.69,.7,1.05,.04,hex('#5a3a22'));
  b.box(0,1.2,1.4,2.0,.4,2.0,hex('#5a3a22'));b.box(0,1.2,-.6,.8,.5,.8,hex('#6a4426'));
  b.box(0,dy(-8.3),-8.3,.18,1.0,.18,wood);
  for(const s of[-1,1]){rope(b,[s*1.2,dy(-8.6)+.7,-8.6],[s*1.25,dy(-8.6)+2.2,-9.2],.06,dark);rope(b,[s*1.25,dy(-8.6)+2.2,-9.2],[s*1.2,dy(-8.6)+2.25,-9.9],.06,dark);
    if(!o.boat){rope(b,[s*1.2,dy(-8.6)+2.2,-9.9],[s*1.15+s*.05,dy(-8.6)+.6,-10],.018,hex('#c9b07a'))}}
  if(o.boat){b.box(0,dy(-8.6)+1.0,-9.95,3.0,.5,.9,hex('#e9e3d6'))}
  b.cyl(1.2,1.3,6,.32,.32,.75,10,hex('#8a5a32'),{cap:1});b.cyl(-1.1,1.3,6.4,.32,.32,.75,10,hex('#8a5a32'),{cap:1});b.cyl(-1.2,1.26,-1.8,.5,.5,.12,12,hex('#c9b07a'),{cap:1});b.cyl(1.25,1.26,-2.2,.18,.15,.3,8,hex('#6a5a4a'),{cap:1});
}
function wheelG(b){const R=.55,n=14;for(let i=0;i<n;i++){const a0=i/n*6.28,a1=(i+1)/n*6.28;rope(b,[Math.cos(a0)*R,Math.sin(a0)*R,0],[Math.cos(a1)*R,Math.sin(a1)*R,0],.05,hex('#7a4a2a'))}
  for(let i=0;i<8;i++){const a=i/8*6.28;rope(b,[0,0,0],[Math.cos(a)*(R+.18),Math.sin(a)*(R+.18),0],.03,hex('#7a4a2a'))}b.cyl(0,-.1,0,.1,.1,.2,8,hex('#5a3a22'),{cap:1})}
function buildSea(){
  TX.deck=texDeck();TX.sail=texSail();TX.name=texName();TX.barrel=texBarrel();drawSlate(0);TX.slate=texFromCanvas(SLATE,false);
  let b=new G();b.grid(OX,0,420,420,150,150,0,hex('#1f6f9a'));W.ocean=b.mesh({water:1,group:'oc',cast:false});
  b=new G();brigG(b,hex('#f3ecd8'),'#232328',{deckTex:1});W.brig=b.mesh({tex:TX.sail,group:'oc'});
  b=new G();{const N=18,zs=i=>-9+i*18.5/N,wd=z=>Math.max(.05,2.3*Math.sqrt(Math.max(0,1-Math.pow((z+1)/10.5,2)))),dy=z=>1.2+.006*z*z;
    for(let i=0;i<N;i++){const z0=zs(i),z1=zs(i+1),w0=wd(z0)-.12,w1=wd(z1)-.12;b.quad([-w0,dy(z0)+.01,z0],[w0,dy(z0)+.01,z0],[w1,dy(z1)+.01,z1],[-w1,dy(z1)+.01,z1],hex('#ffffff'),[[-w0*.25,z0*.25],[w0*.25,z0*.25],[w1*.25,z1*.25],[-w1*.25,z1*.25]])}}
  W.brigDeck=b.mesh({tex:TX.deck,group:'oc'});
  b=new G();b.quad([-1.3,1.75,-9.02],[1.3,1.75,-9.02],[1.3,2.35,-9.02],[-1.3,2.35,-9.02],[1,1,1,.15],[[1,1],[0,1],[0,0],[1,0]]);W.name=b.mesh({tex:TX.name,group:'oc',cast:false});
  b=new G();wheelG(b);W.wheel=b.mesh({group:'oc'});
  b=new G();b.box(0,0,-.9,1.8,.12,1.8,hex('#6a4426'));W.hatch=b.mesh({group:'oc'});
  b=new G();b.box(0,1.602,1.4,1.75,.01,1.75,hex('#070504'));W.hole=b.mesh({group:'oc',cast:false});
  b=new G();brigG(b,hex('#e8dcc0'),'#3a2a22',{boat:1,lit:1});W.dg=b.mesh({tex:TX.sail,group:'oc'});
  b=new G();b.box(0,0,0,1.5,.35,3.4,hex('#e9e3d6'));b.box(0,.3,0,1.3,.08,3.0,hex('#6a4426'));b.box(0,.35,.5,1.5,.08,.35,hex('#a07040'));W.yawl=b.mesh({group:'oc'});
  // gulls placeholder none; lantern glow on dg stern
  /* ---------- hold (x=700) ---------- */
  b=new G();b.xf=M4.T(HX,0,0);b.box(0,-.1,0,7,.1,16,hex('#9a7048'),{uv:.5});
  for(const s of[-1,1]){b.quad([s*3.5,0,-8],[s*3.5,0,8],[s*4.2,3.2,8],[s*4.2,3.2,-8],hex('#8a6038'),[[0,0],[8,0],[8,1.6],[0,1.6]])}
  b.box(0,3.2,0,8.6,.15,16,hex('#6a4426'),{uv:.5});for(let z=-7;z<=7;z+=1.6)b.box(0,2.9,z,8.4,.3,.3,hex('#4a2c18'));b.box(0,0,-8,8.6,3.3,.2,hex('#7a5232'),{uv:.5});
  for(let z=-6;z<=6;z+=3)for(const s of[-1,1])b.box(s*2.9,0,z,.25,2.9,.25,hex('#4a2c18'));
  // ladder under hatch (hatch opening at z=4)
  for(let i=0;i<7;i++)b.box(0,.35+i*.42,4.6-i*.12,1.0,.06,.22,hex('#5a3a22'));for(const s of[-1,1])rope(b,[s*.5,0,4.8],[s*.5,3.2,3.9],.05,hex('#5a3a22'));
  // sacks + water casks (food)
  for(let i=0;i<10;i++)b.rock(-2.6+(i%4)*.55,.3+Math.floor(i/4)*.45,6.6+rnd(i)*.4,.38,hex('#c8b48a'),i+700,.6);
  for(let i=0;i<3;i++)b.cyl(2.4,0,5.6+i*.9,.42,.42,1.0,12,hex('#8a5a32'),{cap:1,uv:.5});
  W.hold=b.mesh({tex:TX.planks,group:'hold'});
  b=new G();b.xf=M4.T(HX,0,0);const BAR=[];for(let r=0;r<3;r++)for(let k=0;k<11;k++){const x=-2.2+r*1.1,z=-7+k*1.0;if(r===1&&k>8)continue;BAR.push([x,z]);
    b.cyl(x,0,z,.4,.4,1.05,12,hex('#ffffff'),{cap:1,uv:.62,capCol:hex('#8a5a32')});b.cyl(x,1.05,z,.4,.4,.0,12,hex('#5a3a22'))}
  for(let k=0;k<9;k++){const z=-7+k*1.2;b.cyl(2.2,0,z,.4,.4,1.05,12,hex('#ffffff'),{cap:1,uv:.62,capCol:hex('#8a5a32')})}
  W.barrels=b.mesh({tex:TX.barrel,group:'hold'});W.EMPTY=[...Array(9)].map((_,k)=>[HX+2.2,1.35,-7+k*1.2]);
  b=new G();b.xf=M4.T(HX,0,0);{const L=3.4,R0=.55,R1=1.4,seg=10;for(let i=0;i<seg;i++){const a0=i/seg*6.28,a1=(i+1)/seg*6.28;b.quad([Math.cos(a0)*R0,3.3,4+Math.sin(a0)*R0],[Math.cos(a1)*R0,3.3,4+Math.sin(a1)*R0],[Math.cos(a1)*R1+.4,3.3-L,4+Math.sin(a1)*R1],[Math.cos(a0)*R1+.4,3.3-L,4+Math.sin(a0)*R1],hex('#fff4d0',.55),[[0,0],[1,0],[1,1],[0,1]])}}
  W.shaft=b.mesh({group:'hold',glow:true,cast:false});
  b=new G();b.xf=M4.T(HX,0,0);b.box(0,3.25,4,1.6,.04,1.6,hex('#dfefff',2));W.skyhole=b.mesh({group:'hold',cast:false});
  /* ---------- cabin extras (interior x=100) ---------- */
  b=new G();b.xf=M4.T(100,0,0);
  b.cyl(-.5,.85,-.3,.2,.2,.02,14,hex('#f4f2ea'),{cap:1});b.cyl(.45,.85,.3,.2,.2,.02,14,hex('#f4f2ea'),{cap:1});b.cyl(-.82,.85,.42,.06,.05,.22,8,hex('#2a5a3a'),{cap:1});
  b.box(-2.6,0,2.4,.45,.35,.3,hex('#c8402a'));b.box(-2.6,.35,2.55,.12,.25,.12,hex('#c8402a'));for(const dx of[-.15,.15])for(const dz of[-.1,.1])b.box(-2.6+dx,-.0,2.4+dz,.05,.08,.05,hex('#3a2a1a'));
  b.rock(-1.9,.18,2.7,.18,hex('#3a7ad8'),900,1);b.rock(-2.2,.14,3.0,.14,hex('#f0c030'),901,1);
  b.box(2.4,0,2.6,.9,.75,.55,hex('#2a2a2a'));b.box(2.4,.75,2.6,.6,.25,.2,hex('#1a1a1a'));b.cyl(2.65,.9,2.6,.08,.08,.08,8,hex('#c9a23a'),{cap:1});
  b.box(-3.85,1.6,-2.4,.1,1.0,.55,hex('#6a3a5a'));b.box(-3.85,1.3,-1.7,.1,1.3,.6,hex('#1d2a4a'));b.box(-3.85,2.6,-2.0,.12,.06,1.6,hex('#5a3a22'));
  W.cabx=b.mesh({group:'int'});
  b=new G();b.quad([-.55,.856,.38],[.55,.856,.38],[.55,.856,-.42],[-.55,.856,-.42],[1,1,1,0],[[0,1],[1,1],[1,0],[0,0]]);W.slate=b.mesh({tex:TX.slate,group:'int',cast:false});W.slate.M=M4.T(100,0,0);
}
function shipM(x,z,yaw,t,amp=1){const bob=Math.sin(t*1.1)*.18*amp,roll=Math.sin(t*.8)*.05*amp,pitch=Math.sin(t*.63+1)*.03*amp;return M4.chain(M4.T(x,bob,z),M4.RY(yaw),M4.RZ(roll),M4.RX(pitch))}
function placeBrig(x,z,yaw,t,amp=1,wheelA=0){const M=shipM(x,z,yaw,t,amp);for(const k of['brig','brigDeck','name','hole'])W[k].M=M;W.wheel.M=M4.chain(M,M4.T(0,1.2+.006*64+1.0,-8.0),M4.RZ(wheelA));W.hatch.M=M4.chain(M,M4.T(0,1.6,2.3));return M}
function placeDG(x,z,yaw,t){W.dg.M=shipM(x,z,yaw,t+2,1)}
