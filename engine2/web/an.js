/* Антикитера 1901 / Афины 1902 / 2005 — «Антикитерский механизм». Нужны be.js (cvTexB, sprX), sea.js (rope), lg.js, pa.js (мастерская 'ws', WSX).
   Группы: 'uw' (x=3400, UWX) — морское дно: песок с рябью texSeabed, скалы, водоросли, амфоры amphora(), рёбра затонувшего корабля, мраморная лежачая статуя,
     бронзовая статуя-спрайт bronzeStatue(), зелёный ком W.lump; 'gr' (x=3600, GRX) — Эгейское море днём: остров с белыми домиками и часовней, лодка ловцов губок
     W.caique/placeCaique() (насос с колесом, мачта, парус); 'gk' (x=3800, GKX) — мраморная терраса на закате: колонны, архитрав, балюстрада, море внизу,
     стол с механизмом: корпус, шестерни W.gears (gearG — шестерня-призма, двигаются через M), циферблат на задней стенке W.dial (drawDial(t) + updTex(TX.dial,DIAL)).
   В мастерской 'ws' добавлены: ящик музея W.crate (+ком W.lumpC), две половинки кома W.lA/W.lB + шестерёнка W.g0, рентген-кольцо W.scan и монитор W.mon (2005).
   Спрайт водолаза: diver(id,s,pos,h) — медный шлем, скафандр, шланг вверх (s.t, s.look). Пресеты PRE.uw (под водой), PRE.aegean (день), PRE.lab (2005). */
const UWX=3400,GRX=3600,GKX=3800;
PRE.uw={ld:norm([.15,.95,.2]),sun:[.45,.85,.95],sky:[.12,.42,.52],gnd:[.04,.14,.18],fog:[.03,.22,.3],fogD:.075,water:0,sky2:['#02121a','#04303e','#0a5464','#1a7a88'],tint:[.9,1,1]};
PRE.aegean={ld:norm([.5,.75,.4]),sun:[1.4,1.3,1.1],sky:[.55,.7,.9],gnd:[.45,.4,.35],fog:[.75,.88,.98],fogD:.0035,water:.8,sky2:['#1a6ad0','#5aa2ea','#bfe2fa','#e8f6ff'],tint:[1,1,1]};
PRE.lab={ld:norm([.3,.9,.3]),sun:[.16,.22,.36],sky:[.1,.16,.28],gnd:[.04,.05,.08],fog:[.03,.05,.1],fogD:.02,water:0,sky2:['#000','#000','#000','#000'],tint:[.85,.95,1.15]};
function texSeabed(){return cvTexB(512,512,g=>{g.fillStyle='#c8b890';g.fillRect(0,0,512,512);
  for(let y=0;y<512;y+=14){g.strokeStyle=`rgba(120,100,70,${.25+rnd(y)*.2})`;g.lineWidth=4;g.beginPath();for(let x=0;x<=512;x+=16)g.lineTo(x,y+Math.sin(x*.04+y)*4);g.stroke()}
  for(let i=0;i<1500;i++){g.fillStyle=`rgba(${rnd(i)>.5?240:90},${rnd(i)>.5?230:80},${rnd(i)>.5?200:60},${rnd(i*3)*.3})`;g.fillRect(rnd(i*5)*512,rnd(i*7)*512,3,3)}
  for(let i=0;i<60;i++){g.fillStyle=`rgba(250,245,230,${.4+rnd(i)*.4})`;g.beginPath();g.ellipse(rnd(i*11)*512,rnd(i*13)*512,4,3,rnd(i)*3,0,7);g.fill()}})}
function texMarble(){return cvTexB(512,512,g=>{g.fillStyle='#ece6da';g.fillRect(0,0,512,512);g.strokeStyle='rgba(150,140,130,.35)';g.lineWidth=2;
  for(let i=0;i<30;i++){let x=rnd(i*7)*512,y=rnd(i*3)*512;g.beginPath();g.moveTo(x,y);for(let k=0;k<8;k++){x+=(rnd(i*9+k)-.3)*70;y+=(rnd(i*5+k)-.5)*50;g.lineTo(x,y)}g.stroke()}
  g.strokeStyle='rgba(90,80,70,.4)';g.lineWidth=3;for(let i=0;i<=512;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.moveTo(0,i);g.lineTo(512,i);g.stroke()}})}
function texCrate(){return cvTexB(256,256,g=>{for(let i=0;i<5;i++){const l=.85+rnd(i)*.3;g.fillStyle=`rgb(${170*l|0},${130*l|0},${80*l|0})`;g.fillRect(0,i*52,256,50);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,i*52+49,256,3)}
  for(let i=0;i<80;i++){g.strokeStyle=`rgba(90,60,30,${rnd(i)*.4})`;g.lineWidth=1;const y=rnd(i*3)*256;g.beginPath();g.moveTo(0,y);g.lineTo(256,y+rnd(i)*6);g.stroke()}
  g.fillStyle='rgba(30,20,10,.75)';g.font='bold 34px serif';g.fillText('Ε.Α.Μ. 15087',20,140)})}
function texHull(){return cvTexB(256,256,g=>{g.fillStyle='#f0f0ea';g.fillRect(0,0,256,256);g.fillStyle='#2a6ab8';g.fillRect(0,150,256,40);g.fillStyle='#e0a030';g.fillRect(0,190,256,10);g.fillStyle='#c83a2a';g.fillRect(0,200,256,56);
  for(let i=0;i<8;i++){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,i*32,256,2)}})}
const DIAL=cvs(512,512);
function drawDial(t){const g=DIAL.getContext('2d');g.fillStyle='#5a3a1e';g.fillRect(0,0,512,512);g.save();g.translate(256,256);
  const rg=g.createRadialGradient(0,0,20,0,0,250);rg.addColorStop(0,'#e8c070');rg.addColorStop(1,'#a8742a');g.fillStyle=rg;g.beginPath();g.arc(0,0,240,0,7);g.fill();g.strokeStyle='#3a2210';g.lineWidth=8;g.stroke();
  g.fillStyle='#3a2210';g.font='bold 30px serif';g.textAlign='center';g.textBaseline='middle';const L='ΑΒΓΔΕΖΗΘΙΚΛΜ';
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.save();g.rotate(a);g.fillText(L[i],0,-205);g.fillRect(-2,-240,4,18);g.restore()}
  g.lineWidth=3;g.beginPath();g.arc(0,0,180,0,7);g.stroke();for(let i=0;i<72;i++){const a=i/72*Math.PI*2;g.beginPath();g.moveTo(Math.cos(a)*180,Math.sin(a)*180);g.lineTo(Math.cos(a)*165,Math.sin(a)*165);g.stroke()}
  // sun pointer
  g.save();g.rotate(t*.6);g.fillStyle='#f8e08a';g.strokeStyle='#3a2210';g.lineWidth=4;g.beginPath();g.moveTo(-6,0);g.lineTo(0,-170);g.lineTo(6,0);g.fill();g.stroke();g.beginPath();g.arc(0,-150,18,0,7);g.fill();g.stroke();g.restore();
  // moon pointer with phase ball
  g.save();g.rotate(t*1.9+1);g.strokeStyle='#d8d8e0';g.lineWidth=6;g.beginPath();g.moveTo(0,0);g.lineTo(0,-120);g.stroke();g.fillStyle='#2a2a30';g.beginPath();g.arc(0,-120,22,0,7);g.fill();
  g.fillStyle='#f0f0f4';g.beginPath();g.arc(0,-120,22,-Math.PI/2,Math.PI/2);g.fill();g.restore();
  g.fillStyle='#3a2210';g.beginPath();g.arc(0,0,16,0,7);g.fill();g.restore()}
/* extruded convex polygon (XY plane, z0..z1) */
function prism(b,P,z0,z1,col){const n=P.length;for(let i=1;i<n-1;i++){b.tri([P[0][0],P[0][1],z1],[P[i][0],P[i][1],z1],[P[i+1][0],P[i+1][1],z1],col);b.tri([P[0][0],P[0][1],z0],[P[i+1][0],P[i+1][1],z0],[P[i][0],P[i][1],z0],col)}
  for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n];b.quad([a[0],a[1],z0],[c[0],c[1],z0],[c[0],c[1],z1],[a[0],a[1],z1],col)}}
function gearG(b,r,teeth,th,col,o={}){const seg=Math.max(16,teeth);const P=[];for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2;P.push([Math.cos(a)*r,Math.sin(a)*r])}prism(b,P,-th/2,th/2,col);
  const tw=Math.PI*2*r/teeth*.45,tl=Math.min(.06,r*.18);for(let i=0;i<teeth;i++){const a=i/teeth*Math.PI*2,c=Math.cos(a),s=Math.sin(a),px=-s,py=c;
    const Q=[[c*(r-.01)-px*tw/2,s*(r-.01)-py*tw/2],[c*(r+tl)-px*tw*.35,s*(r+tl)-py*tw*.35],[c*(r+tl)+px*tw*.35,s*(r+tl)+py*tw*.35],[c*(r-.01)+px*tw/2,s*(r-.01)+py*tw/2]];prism(b,Q,-th/2,th/2,col)}
  const dk=o.dark||hex('#5a3a14');if(r>.14){const H=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;H.push([Math.cos(a)*r*.72,Math.sin(a)*r*.72])}prism(b,H,th/2,th/2+.004,dk);
    for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.4,c=Math.cos(a),s=Math.sin(a),w2=r*.09;prism(b,[[-s*w2,c*w2],[c*r*.74-s*w2,s*r*.74+c*w2],[c*r*.74+s*w2,s*r*.74-c*w2],[s*w2,-c*w2]].reverse(),th/2,th/2+.008,col)}}
  const hub=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;hub.push([Math.cos(a)*r*.16,Math.sin(a)*r*.16])}prism(b,hub,-th/2-.02,th/2+.02,o.hub||hex('#3a2a14'))}
function amphora(b,x,z,a,s,col){b.xf=M4.chain(M4.T(x,.22*s,z),M4.RY(a),M4.RZ(1.35));b.cyl(0,-.45*s,0,.1*s,.26*s,.35*s,10,col,{bot:1});b.cyl(0,-.1*s,0,.26*s,.12*s,.4*s,10,col);b.cyl(0,.3*s,0,.07*s,.07*s,.3*s,8,col,{cap:1});
  rope(b,[.06*s,.55*s,0],[.2*s,.3*s,0],.02*s,col);rope(b,[-.06*s,.55*s,0],[-.2*s,.3*s,0],.02*s,col);b.xf=null}
function caiqueG(b){const H=hex('#ffffff'),W2=hex('#e8e0cc');b.box(0,-.4,0,1.8,.9,5,H,{uv:.2});const L=[-.9,.5,2.5],R=[.9,.5,2.5],T=[0,.8,3.9],Lb=[-.6,-.4,2.5],Rb=[.6,-.4,2.5],Tb=[0,-.3,3.6];
  b.quad(Lb,Tb,T,L,H,[[0,.4],[1,.4],[1,.8],[0,.8]]);b.quad(Tb,Rb,R,T,H,[[0,.4],[1,.4],[1,.8],[0,.8]]);b.tri(L,T,R,hex('#8a6a40'));
  b.box(0,.5,0,1.82,.08,5.02,hex('#2a6ab8'));b.box(0,.42,0,1.6,.04,4.8,hex('#a87a48'));
  b.box(0,.46,-1.6,1.3,.55,1.2,W2);b.box(0,1.01,-1.6,1.4,.06,1.3,hex('#2a6ab8'));
  b.cyl(0,.46,.6,.07,.05,4.6,6,hex('#6a4a2a'));b.box(0,3.0,.6,.06,.06,2.4,hex('#6a4a2a'));
  b.tri([0,1.2,.62],[0,4.9,.62],[0,1.25,3.2],hex('#f4ead0'));b.tri([0,1.2,.58],[0,1.25,3.2],[0,4.9,.58],hex('#f4ead0'));
  rope(b,[0,5.0,.6],[0,.8,3.9],.015,hex('#3a2a18'));rope(b,[0,5.0,.6],[0,.6,-2.4],.015,hex('#3a2a18'));
  // air pump with wheels
  b.box(.3,.46,1.3,.6,.5,.5,hex('#7a2a1a'));for(const s of[-1,1]){b.xf=M4.chain(M4.T(.3+s*.33,.85,1.3),M4.RZ(Math.PI/2));b.cyl(0,-.02,0,.32,.32,.04,14,hex('#3a3a3a'));b.xf=null}
  rope(b,[.3,.95,1.3],[.9,.4,2.0],.03,hex('#2a2a2a'));
  for(let i=0;i<5;i++)b.rock(-.5+(i%2)*.2,.55,-.2+i*.25,.12,hex('#c8a060'),i+70,.6)}
function placeCaique(x,z,yaw,t){W.caique.M=M4.chain(M4.T(x,-.05+Math.sin(t*1.1)*.06,z),M4.RY(yaw),M4.RZ(Math.sin(t*1.3)*.035),M4.RX(Math.sin(t*.9)*.025))}
/* gear layout on the mechanism front plate: [x,y,r,teeth,speed] local to plate center */
const GEARS=[[-.1,.32,.24,48,.25],[.2,.42,.11,22,-.55],[.22,.18,.13,26,.46],[-.32,.14,.09,18,-.67],[.06,.08,.07,14,.86],[-.34,.45,.08,16,-.75],[.36,.33,.06,12,1.0],[.02,.5,.05,10,-1.2],[-.12,.32,.1,20,-.6],[.34,.06,.05,10,-1.2]];
const MECH=[GKX,.95,0];
function buildAn(){
  TX.seabed=texSeabed();TX.marble=texMarble();TX.crate=texCrate();TX.hullG=texHull();drawDial(0);TX.dial=texFromCanvas(DIAL,false);
  /* ---- underwater ---- */
  let b=new G();b.box(UWX,-.3,-10,120,.3,90,hex('#ffffff'),{uv:.12});W.uwG=b.mesh({tex:TX.seabed,group:'uw'});
  b=new G();
  for(let k=0;k<26;k++){const a=rnd(k*3)*6.28,r=6+rnd(k*5)*16;b.rock(UWX+Math.cos(a)*r,-.2,-4+Math.sin(a)*r-3,.6+rnd(k*7)*1.6,hex(k%3?'#5a6a5a':'#6a5a4a'),k+300,.6)}
  for(let k=0;k<6;k++)b.rock(UWX-30+k*12,-2,-34-rnd(k)*6,7+rnd(k*3)*5,hex('#3a4a48'),k+330,.8);
  for(let i=0;i<160;i++){const x=UWX-9+rnd(i*3)*18,z=-12+rnd(i*7)*15;if(Math.hypot(x-UWX-.8,z+1)<1.2)continue;const h=.3+rnd(i)*.7,c=hex(i%3?'#3a7a3a':'#5a8a2a');rope(b,[x,0,z],[x+(rnd(i*9)-.5)*.3,h,z+(rnd(i*11)-.5)*.3],.025,c)}
  for(let i=0;i<14;i++)amphora(b,UWX-4+rnd(i*3)*8,-4+rnd(i*5)*5,rnd(i)*6.28,.9+rnd(i*7)*.4,hex(i%2?'#b8683a':'#a85a30'));
  // wreck ribs + keel
  const WR=[UWX-2.6,-6];b.box(WR[0],0,WR[1],.35,.3,11,hex('#3a2a1c'));
  for(let i=0;i<9;i++){const z=WR[1]-5+i*1.25,h=1.2+rnd(i)*1.4;for(const s of[-1,1]){if(rnd(i*s+5)<.25)continue;const p1=[WR[0]+s*.2,.1,z],p2=[WR[0]+s*1.4,h*.55,z],p3=[WR[0]+s*1.6,h,z+.1];rope(b,p1,p2,.09,hex('#4a3422'));rope(b,p2,p3,.08,hex('#4a3422'))}}
  for(let i=0;i<5;i++)b.box(WR[0]+1.1,.15+i*.05,WR[1]-3+i*1.3,.3,.06,1.6+rnd(i)*1.2,hex('#5a4030'));
  // lying marble statue
  const MS=[UWX+2.2,-3.4];b.box(MS[0],0,MS[1],.55,.32,1.0,hex('#e4ded2'));b.rock(MS[0],.25,MS[1]-.72,.22,hex('#e8e2d6'),5,.9);for(const s of[-1,1])b.box(MS[0]+s*.15,0,MS[1]+.95,.2,.22,1.1,hex('#dcd6ca'));b.box(MS[0]+.36,.05,MS[1]-.1,.16,.16,.8,hex('#dcd6ca'));
  b.cyl(UWX-1.0,0,-4.6,.3,.28,.9,12,hex('#d8d2c6'));b.cyl(UWX+3.4,0,-1.4,.3,.3,.5,12,hex('#d8d2c6'),{cap:1});b.xf=M4.chain(M4.T(UWX+3.4,.3,.6),M4.RZ(Math.PI/2));b.cyl(0,-1,0,.3,.3,2,12,hex('#d8d2c6'));b.xf=null;
  W.uw=b.mesh({group:'uw'});
  b=new G();b.rock(UWX+.8,.12,-1,.34,hex('#3e7a5e'),42,.5);b.rock(UWX+.95,.15,-1.05,.18,hex('#6a9a5a'),43,.6);W.lump=b.mesh({group:'uw'});
  /* ---- Aegean surface ---- */
  b=new G();b.grid(GRX,-10,240,200,60,50,0,hex('#1e7aa0'));W.grSea=b.mesh({water:1,group:'gr',cast:false});
  b=new G();
  for(let k=0;k<12;k++)b.rock(GRX-40+k*7+rnd(k)*4,-3,-46-rnd(k*3)*10,9+rnd(k*5)*7,hex(k%2?'#a88a62':'#9a7a58'),k+500,.55);
  for(let k=0;k<6;k++)b.rock(GRX+40+k*14,-2,-80-rnd(k)*20,10+rnd(k*3)*6,hex('#8a7a6a'),k+520,.4);
  for(let i=0;i<16;i++){const x=GRX-30+rnd(i*3)*40,z=-40-rnd(i*7)*8,y=2.4+rnd(i*5)*2.2,s=.9+rnd(i)*.8;b.box(x,y,z,1.6*s,1.2*s,1.4*s,hex('#f6f4ee'));b.box(x,y+1.2*s,z,1.65*s,.1,1.45*s,hex('#e8e4dc'));
    b.box(x+.2*s,y,z+.71*s,.4*s,.7*s,.04,hex(i%3?'#1a5ab8':'#2a8ad0'));b.box(x-.45*s,y+.6*s,z+.71*s,.3*s,.3*s,.04,hex('#1a3a6a'))}
  b.box(GRX-12,5.2,-44,2.2,2,2.2,hex('#f6f4ee'));b.rock(GRX-12,7.2,-44,1.15,hex('#2a6ad0'),9,.8);b.box(GRX-12,8.2,-44,.1,.8,.1,hex('#ffffff'));b.box(GRX-12,8.6,-44,.5,.1,.1,hex('#ffffff'));
  W.grI=b.mesh({group:'gr'});
  b=new G();caiqueG(b);W.caique=b.mesh({tex:TX.hullG,group:'gr'});
  /* ---- Greek terrace at sunset ---- */
  b=new G();b.box(GKX,-.4,-1,22,.4,16,hex('#ffffff'),{uv:.35});W.gkF=b.mesh({tex:TX.marble,group:'gk'});
  b=new G();
  for(let i=0;i<7;i++){const x=GKX-9+i*3;b.box(x,0,-6.5,1.1,.3,1.1,hex('#e4dccc'));b.cyl(x,.3,-6.5,.42,.36,5.6,16,i2=>hex(i2%2?'#ece4d4':'#dcd4c4'));b.box(x,5.9,-6.5,1.1,.35,1.1,hex('#e4dccc'))}
  b.box(GKX,6.25,-6.5,20,.7,1.3,hex('#e8e0d0'));b.box(GKX,6.95,-6.5,20.4,.25,1.5,hex('#d8d0c0'));
  for(const s of[-1,1])for(let i=0;i<3;i++){const z=-3.5+i*3;b.box(GKX+s*10,0,z,1.1,.3,1.1,hex('#e4dccc'));b.cyl(GKX+s*10,.3,z,.42,.36,5.6,16,i2=>hex(i2%2?'#ece4d4':'#dcd4c4'))}
  b.box(GKX,0,6.9,22,.25,.4,hex('#e4dccc'));b.box(GKX,.95,6.9,22,.15,.45,hex('#e4dccc'));for(let i=0;i<40;i++)b.cyl(GKX-10.6+i*.55,.25,6.9,.1,.13,.7,8,hex('#e8e0d0'));
  b.box(GKX,0,0,2.2,.06,1.4,hex('#a87a48'));b.box(GKX,.9,0,2.0,.08,1.2,hex('#8a5a30'));for(const s of[-1,1])for(const q of[-1,1])b.box(GKX+s*.9,0,q*.5,.1,.9,.1,hex('#6a4022'));
  for(let i=0;i<6;i++)b.cyl(GKX-.8+i*.12,.98,.4,.04,.04,.01,10,hex('#c8a040'),{cap:1});b.box(GKX+.75,.98,.3,.3,.02,.4,hex('#e8dcc0'));
  b.box(GKX-6,0,-3,1.2,.8,.8,hex('#a87a48'));b.cyl(GKX-4.5,0,-4.6,.35,.3,1.0,12,hex('#b8683a'));b.cyl(GKX-4.5,1.0,-4.6,.3,.12,.35,12,hex('#b8683a'));
  b.cyl(GKX+5,0,-4,.5,.45,.5,12,hex('#c8b89a'),{cap:1});b.rock(GKX+5,.8,-4,.45,hex('#3a6a2a'),7,1.0);
  for(let k=0;k<6;k++)b.rock(GKX-60+k*26,-14,90+rnd(k)*30,14+rnd(k*3)*10,hex('#8a6a7a'),k+600,.45);
  W.gk=b.mesh({group:'gk'});
  b=new G();b.grid(GKX,60,300,160,50,30,-12,hex('#2a5a8a'));W.gkSea=b.mesh({water:1,group:'gk',cast:false});
  // mechanism case (front plate open at +z, dial at -z)
  const [mx,my,mz]=MECH;b=new G();b.box(mx,my,mz,.9,.66,.5,hex('#7a5028'),{skip:['f']});b.box(mx,my,mz+.2,.86,.62,.02,hex('#5a3a14'));
  b.box(mx,my+.66,mz,.96,.05,.56,hex('#5a3418'));b.box(mx+.47,my+.3,mz,.04,.08,.08,hex('#3a2a14'));b.xf=M4.chain(M4.T(mx+.52,my+.34,mz),M4.RZ(Math.PI/2));b.cyl(0,0,0,.05,.05,.12,8,hex('#c8a040'),{cap:1});b.xf=null;b.box(mx+.6,my+.25,mz,.04,.12,.04,hex('#c8a040'));
  W.case=b.mesh({group:'gk'});
  b=new G();b.quad([mx+.42,my+.05,mz-.255],[mx-.42,my+.05,mz-.255],[mx-.42,my+.63,mz-.255],[mx+.42,my+.63,mz-.255],hex('#ffffff',.25),[[.07,.95],[.93,.95],[.93,.05],[.07,.05]]);W.dial=b.mesh({tex:TX.dial,group:'gk',cast:false});
  W.gears=GEARS.map((q,i)=>{const g=new G();gearG(g,q[2],q[3],.03,hex(i%3===1?'#c89838':'#b88a30',.15),{});const m=g.mesh({group:'gk'});m.base=[mx+q[0],my+q[1],mz+.24+(i%2)*.035];m.spd=q[4];return m});
  /* ---- workshop props (museum / lab) ---- */
  b=new G();b.box(WSX-3.6,0,-1.2,1.3,.75,1.0,hex('#ffffff'),{uv:.8,skip:['t']});W.crate=b.mesh({tex:TX.crate,group:'ws'});
  b=new G();b.box(WSX-3.6,.7,-1.2,1.2,.04,.9,hex('#d8b860'));for(let i=0;i<40;i++)rope(b,[WSX-4.2+rnd(i)*1.2,.72,-1.6+rnd(i*3)*.8],[WSX-4.2+rnd(i*5)*1.2,.78,-1.6+rnd(i*7)*.8],.01,hex('#e8c870'));
  b.rock(WSX-3.6,.82,-1.2,.3,hex('#3e7a5e'),42,.45);b.box(WSX-2.7,0,-.6,.8,.06,.4,hex('#a07a48'));W.lumpC=b.mesh({group:'ws'});
  const LP=[WSX+.4,1.06,-3.0];W.LP=LP;
  b=new G();b.rock(0,.14,0,.28,hex('#3e7a5e'),44,.45);W.lA=b.mesh({group:'ws'});b=new G();b.rock(0,.14,0,.26,hex('#46805e'),45,.45);W.lB=b.mesh({group:'ws'});
  b=new G();gearG(b,.065,16,.02,hex('#d8a840',.22));W.g0=b.mesh({group:'ws',cast:false});
  b=new G();for(let i=0;i<40;i++){const a=i/40*Math.PI*2,a2=(i+1)/40*Math.PI*2;const p=r=>[LP[0]+Math.cos(a)*r,LP[1]+.3+Math.sin(a)*r,LP[2]],q=r=>[LP[0]+Math.cos(a2)*r,LP[1]+.3+Math.sin(a2)*r,LP[2]];
    b.quad(add(p(.85),[0,0,.25]),add(q(.85),[0,0,.25]),add(q(.85),[0,0,-.25]),add(p(.85),[0,0,-.25]),hex('#d8dce4'));b.quad(add(p(1.05),[0,0,-.25]),add(q(1.05),[0,0,-.25]),add(q(1.05),[0,0,.25]),add(p(1.05),[0,0,.25]),hex('#c8ccd4'));
    b.quad(add(p(.85),[0,0,.25]),add(p(1.05),[0,0,.25]),add(q(1.05),[0,0,.25]),add(q(.85),[0,0,.25]),hex('#e8ecf0'));b.quad(add(q(.85),[0,0,.26]),add(q(.89),[0,0,.26]),add(p(.89),[0,0,.26]),add(p(.85),[0,0,.26]),hex('#4ab8ff',3))}
  W.scan=b.mesh({group:'ws'});
  b=new G();b.box(WSX-1.7,1.06,-3.6,.9,.6,.08,hex('#1a1a20'));b.box(WSX-1.7,1.12,-3.55,.82,.5,.02,hex('#3a9aff',2.2));b.box(WSX-1.7,1.06,-3.65,.12,.06,.2,hex('#2a2a30'));b.box(WSX-1.3,1.06,-2.6,.5,.03,.2,hex('#2a2a30'));W.mon=b.mesh({group:'ws',cast:false});
}
function diver(id,s,pos,h=1.9){sprX(id,256,384,g=>{const t=s.t||0;g.translate(128,0);g.lineJoin='round';g.lineCap='round';g.strokeStyle='#141414';
  // hose
  g.lineWidth=6;g.strokeStyle='#2a2a2a';g.beginPath();g.moveTo(30,60);g.quadraticCurveTo(60+Math.sin(t*2)*10,20,40,-10);g.stroke();g.strokeStyle='#141414';
  // legs + boots
  g.lineWidth=5;g.fillStyle='#8a8a84';for(const k of[-1,1]){const sw=Math.sin(t*2.4+k)*6;g.beginPath();g.roundRect(k*24-14+sw*.3,240,28,90,10);g.fill();g.stroke();g.fillStyle='#3a3a3a';g.beginPath();g.roundRect(k*24-18+sw*.3,320,36,30,6);g.fill();g.stroke();g.fillStyle='#8a8a84'}
  // body suit
  g.fillStyle='#9a9a90';g.beginPath();g.moveTo(-58,120);g.quadraticCurveTo(0,100,58,120);g.lineTo(62,250);g.quadraticCurveTo(0,262,-62,250);g.closePath();g.fill();g.stroke();
  g.fillStyle='#4a4a44';g.fillRect(-60,180,120,16);g.strokeRect(-60,180,120,16);g.fillStyle='#c8a040';g.fillRect(-60,226,120,8);
  // arms
  g.fillStyle='#9a9a90';for(const k of[-1,1]){const a=Math.sin(t*1.8+k*2)*.3;g.save();g.translate(k*56,130);g.rotate(k*(.25+a));g.beginPath();g.roundRect(-14,0,28,100,12);g.fill();g.stroke();g.fillStyle='#d8c8a8';g.beginPath();g.arc(0,108,14,0,7);g.fill();g.stroke();g.fillStyle='#9a9a90';g.restore()}
  // brass helmet
  const hg=g.createRadialGradient(-18,40,6,0,62,70);hg.addColorStop(0,'#ffe8a0');hg.addColorStop(.5,'#d89a3a');hg.addColorStop(1,'#8a5a1a');g.fillStyle=hg;g.lineWidth=6;
  g.beginPath();g.arc(0,64,62,0,7);g.fill();g.stroke();g.fillStyle='#b87a2a';g.beginPath();g.ellipse(0,118,70,16,0,0,7);g.fill();g.stroke();
  g.fillStyle='#1a3a48';g.beginPath();g.arc(0+(s.look?s.look[0]*8:0),64,30,0,7);g.fill();g.lineWidth=7;g.strokeStyle='#6a4a1a';g.stroke();
  g.strokeStyle='#6a4a1a';g.lineWidth=4;g.beginPath();g.moveTo(-30,64);g.lineTo(30,64);g.moveTo(0,34);g.lineTo(0,94);g.stroke();
  g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(-12,50,8,5,-.6,0,7);g.fill();
  for(const k of[-1,1]){g.fillStyle='#d89a3a';g.strokeStyle='#141414';g.lineWidth=4;g.beginPath();g.arc(k*52,56,13,0,7);g.fill();g.stroke()}},[pos[0],pos[1],pos[2]],h)}
function bronzeStatue(id,pos,h=2){sprX(id,256,512,g=>{g.translate(128,0);g.lineJoin='round';const c='#3e6a52';g.fillStyle=c;g.strokeStyle='#141414';g.lineWidth=7;
  g.beginPath();g.arc(0,70,42,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-50,120);g.quadraticCurveTo(0,108,50,120);g.lineTo(44,300);g.lineTo(-44,300);g.closePath();g.fill();g.stroke();
  g.save();g.translate(48,128);g.rotate(-2.2);g.beginPath();g.roundRect(-12,0,24,120,10);g.fill();g.stroke();g.restore();g.beginPath();g.roundRect(-62,130,22,60,8);g.fill();g.stroke();
  for(const k of[-1,1]){g.beginPath();g.roundRect(k*20-14,296,28,180,10);g.fill();g.stroke()}
  g.fillStyle='rgba(120,200,150,.35)';for(let i=0;i<40;i++){g.beginPath();g.arc((rnd(i)-.5)*90,60+rnd(i*3)*400,3+rnd(i*5)*8,0,7);g.fill()}
  g.fillStyle='#141414';g.beginPath();g.arc(-14,66,5,0,7);g.arc(14,66,5,0,7);g.fill()},pos,h)}
