/* Пионерлагерь у озера (группа 'lg', x=1500): берег, озеро (волны), пирс, лодка W.boat (placeBoat), сосны pine(), корпус-барак с крыльцом
   и светящимися окнами, дверь вожатской с запиской W.lnote/drawLNote(p), флагшток с флагом, арка-ворота «ПИОНЕРЛАГЕРЬ», фонари, скамейки, горн на стенде;
   спальня отряда (группа 'dm', x=1600): ряды железных кроватей W.beds с одеялами, тумбочки, окна с луной, лампа, стенгазета.
   Нужен sea.js (rope) и be.js (cvTexB). buildLg() после buildWorld(). */
const LX=1500,DX=1600;
function texSand(){return cvTexB(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<2200;i++){g.fillStyle=`rgba(${rnd(i)>.5?90:255},${rnd(i)>.5?80:250},${rnd(i)>.5?60:230},${rnd(i*3)*.18})`;g.fillRect(rnd(i*5)*256,rnd(i*7)*256,2,2)}})}
function texBoards(base='#6a8a5a'){return cvTexB(256,256,g=>{for(let i=0;i<8;i++){g.fillStyle=base;g.fillRect(i*32,0,32,256);g.fillStyle=`rgba(0,0,0,${.05+rnd(i)*.12})`;g.fillRect(i*32,0,32,256);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(i*32,0,3,256);
  g.strokeStyle='rgba(0,0,0,.12)';for(let k=0;k<5;k++){g.beginPath();g.moveTo(i*32+6+k*5,0);g.lineTo(i*32+8+k*5,256);g.stroke()}}})}
function texBlanket(){return cvTexB(256,256,g=>{g.fillStyle='#e8e4d8';g.fillRect(0,0,256,256);g.fillStyle='#2a4a8a';g.fillRect(0,36,256,14);g.fillRect(0,206,256,14);g.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<20;i++)g.fillRect(0,i*13,256,2)})}
function texArch(){return cvTexB(1024,160,g=>{g.fillStyle='#c8302a';g.fillRect(0,0,1024,160);g.strokeStyle='#f0d060';g.lineWidth=10;g.strokeRect(8,8,1008,144);g.fillStyle='#fff4d0';g.font='900 92px M';g.textAlign='center';g.fillText('ПИОНЕРЛАГЕРЬ',512,112)},false)}
function texGazeta(){return cvTexB(512,256,g=>{g.fillStyle='#f4efe0';g.fillRect(0,0,512,256);g.fillStyle='#c8302a';g.font='900 46px M';g.textAlign='center';g.fillText('БУДЬ ГОТОВ!',256,60);g.fillStyle='#555';for(let i=0;i<5;i++){g.fillRect(30,90+i*28,200,8);g.fillRect(280,90+i*28,200,8)}g.fillStyle='#3a7a3a';g.beginPath();g.arc(420,210,30,0,7);g.fill()},false)}
const LNOTE=cvs(512,640);
function drawLNote(p){const g=LNOTE.getContext('2d');g.fillStyle='#f2ecd8';g.fillRect(0,0,512,640);g.strokeStyle='rgba(90,110,160,.3)';g.lineWidth=2;for(let i=0;i<16;i++){g.beginPath();g.moveTo(0,80+i*36);g.lineTo(512,80+i*36);g.stroke()}
  g.fillStyle='#b01818';g.font='900 54px M';g.textAlign='center';g.fillText('ПРАВИЛО',256,70);g.textAlign='left';
  const L=['Ночью горн','НЕ ИГРАЕТ.','','Услышишь горн —','НЕ ВСТАВАЙ.'];const tot=L.join('').length;let n=Math.floor(tot*p),k=0;
  L.forEach((l,i)=>{const s=l.slice(0,Math.max(0,Math.min(l.length,n-k)));k+=l.length;const r=i===1||i===4;g.fillStyle=r?'#b01818':'#1a1a3a';g.font=r?'900 46px M':'40px CR';g.fillText(s,40,160+i*80)});
  g.fillStyle='#888';g.beginPath();g.arc(256,18,10,0,7);g.fill()}
function pine(b,x,z,s,seed,y=.3){b.cyl(x,y,z,.16*s,.1*s,1.2*s,6,hex('#3a2616'));for(let i=0;i<4;i++){const r=(1.5-i*.3)*s,yy=y+(1.0+i*1.05)*s;b.cyl(x,yy,z,r,0,1.7*s,8,hex(['#1e3a2a','#244634','#2a5038','#30583e'][i]),{bot:1})}}
function boatG(b){const C=hex('#d8d2c0'),D=hex('#4a5a6a');b.box(0,0,0,1.3,.12,3.4,D);for(const s of[-1,1])b.quad([s*.66,.1,1.7],[s*.66,.1,-1.7],[s*.78,.6,-1.6],[s*.78,.6,1.6],C);
  b.quad([-.66,.1,1.7],[.66,.1,1.7],[.78,.6,1.6],[-.78,.6,1.6],C);b.tri([-.78,.6,1.6],[.78,.6,1.6],[0,.65,2.3],C);b.tri([-.66,.1,1.7],[.66,.1,1.7],[0,.3,2.3],D);b.tri([-.66,.1,1.7],[0,.3,2.3],[-.78,.6,1.6],C);b.tri([.66,.1,1.7],[.78,.6,1.6],[0,.3,2.3],C);b.tri([-.78,.6,1.6],[0,.65,2.3],[0,.3,2.3],C);b.tri([.78,.6,1.6],[0,.3,2.3],[0,.65,2.3],C);
  b.quad([.66,.1,-1.7],[-.66,.1,-1.7],[-.78,.6,-1.6],[.78,.6,-1.6],C);b.box(0,.45,-.2,1.5,.08,.4,hex('#7a5a3a'));b.box(0,.45,1.0,1.4,.08,.35,hex('#7a5a3a'));
  for(const s of[-1,1])rope(b,[s*.8,.62,-.2],[s*2.0,-.05,.6],.04,hex('#8a6a4a'))}
function placeBoat(x,z,yaw,t){const r=Math.sin(t*1.3)*.04,p=Math.sin(t*.9)*.03;W.boat.M=M4.chain(M4.T(x,-.18+Math.sin(t*1.1)*.04,z),M4.RY(yaw),M4.RZ(r),M4.RX(p))}
function buildLg(){
  TX.sand=texSand();TX.boards=texBoards();TX.boardsW=texBoards('#8a6a4a');TX.blanket=texBlanket();TX.arch=texArch();TX.gazeta=texGazeta();if(!TX.grass)TX.grass=texGrass();drawLNote(1);TX.lnote=texFromCanvas(LNOTE,false);
  let b=new G();b.grid(LX,-70,240,124,70,40,0,hex('#16323a'));W.lake=b.mesh({water:1,group:'lg',cast:false});
  b=new G();b.box(LX,0,24,240,.3,64,hex('#4a6a3a'),{uv:.2});W.land=b.mesh({tex:TX.grass,group:'lg'});
  b=new G();b.quad([LX-120,.31,-6],[LX+120,.31,-6],[LX+120,.05,-9.5],[LX-120,.05,-9.5],hex('#b8a888'),[[0,0],[60,0],[60,1],[0,1]]);b.box(LX,0,-1,240,.31,10,hex('#c8b898'),{uv:.25});W.beach=b.mesh({tex:TX.sand,group:'lg'});
  b=new G();
  // pier
  b.box(LX,.55,-16,2.4,.14,22,hex('#ffffff'),{uv:.5});W.pierTop=null;
  for(let z=-6;z>=-26;z-=2.5)for(const s of[-1,1])b.box(LX+s*1.1,-.8,z,.18,1.4,.18,hex('#5a4a3a'));
  for(const s of[-1,1])b.box(LX+s*1.15,.69,-16,.08,.08,20,hex('#5a4a3a'));
  W.pier=b.mesh({tex:TX.boardsW,group:'lg'});
  b=new G();
  // camp barrack
  b.box(LX-6,.3,14,14,3.4,6,hex('#ffffff'),{uv:.25});W.bar=b.mesh({tex:TX.boards,group:'lg'});b=new G();
  b.quad([LX-13.4,3.7,17.4],[LX+1.4,3.7,17.4],[LX+1.4,5.4,14],[LX-13.4,5.4,14],hex('#7a2a22'));b.quad([LX+1.4,3.7,10.6],[LX-13.4,3.7,10.6],[LX-13.4,5.4,14],[LX+1.4,5.4,14],hex('#7a2a22'));
  b.tri([LX+1,3.7,10.6],[LX+1,3.7,17.4],[LX+1,5.4,14],hex('#8aa07a'));b.tri([LX-13,3.7,17.4],[LX-13,3.7,10.6],[LX-13,5.4,14],hex('#8aa07a'));
  b.box(LX-6,.3,10.2,6,.25,1.6,hex('#7a5a3a'));for(const x of[-8.8,-3.2])b.box(LX+x,.55,9.5,.14,2.8,.14,hex('#e8e0d0'));b.box(LX-6,3.3,10.0,6.4,.12,2.0,hex('#7a2a22'));
  b.box(LX-6,.55,10.98,1.2,2.2,.06,hex('#4a3a2a'));for(let i=0;i<4;i++){b.box(LX-12+i*1.9+(i>1?6.2:0)-(i>1?2.2:0),1.6,10.97,1.0,1.1,.05,hex('#e8e0d0'))}
  // flagpole + flag
  b.cyl(LX+5,.3,6,.08,.05,9,8,hex('#d8d8d8'));b.box(LX+5,.3,6,1.6,.25,1.6,hex('#c8c0b0'));
  // arch gate
  for(const s of[-1,1])b.box(LX+12+s*2.2,.3,18,.3,4.4,.3,hex('#e8e0d0'));
  // lamps, benches, bugle stand
  for(const [x,z] of[[LX-2,7],[LX+8,10],[LX+1,-3.5]]){b.cyl(x,.3,z,.07,.06,3.4,8,hex('#2a2a2a'));b.box(x,3.6,z,.6,.12,.3,hex('#2a2a2a'))}
  for(const [x,z] of[[LX-3,4],[LX+3.5,3]]){b.box(x,.75,z,2.2,.08,.45,hex('#7a5a3a'));for(const s of[-1,1])b.box(x+s*.9,.3,z,.08,.45,.4,hex('#3a3a3a'))}
  for(let i=0;i<36;i++){const a=rnd(i*3)*6.28,r=16+rnd(i*7)*26;const x=LX+Math.cos(a)*r,z=8+Math.abs(Math.sin(a))*r*.9;if(Math.abs(x-LX-12)<3&&z<22)continue;pine(b,x,z,1.3+rnd(i)*1.2,i)}
  for(let i=0;i<26;i++){const x=LX-110+i*8.6+rnd(i)*4,z=-110-rnd(i*3)*10;pine(b,x,z,3+rnd(i*5)*2.5,i+40,0)}
  for(let k=0;k<8;k++)b.rock(LX-60+k*18,-6,-118,16+rnd(k)*10,hex('#1e2e2a'),k+800,.5);
  for(let i=0;i<14;i++){const x=LX-9+rnd(i*3)*18,z=-6.5-rnd(i)*2.5;b.box(x,0,z,.05,.8+rnd(i*5)*.8,.05,hex('#3a5a2a'))}
  W.lg=b.mesh({group:'lg'});
  b=new G();b.box(LX+12,4.2,18,5.0,.8,.2,hex('#c8302a'));b.quad([LX+9.6,4.25,18.12],[LX+14.4,4.25,18.12],[LX+14.4,4.95,18.12],[LX+9.6,4.95,18.12],[1,1,1,.3],[[0,1],[1,1],[1,0],[0,0]]);b.quad([LX+14.4,4.25,17.88],[LX+9.6,4.25,17.88],[LX+9.6,4.95,17.88],[LX+14.4,4.95,17.88],[1,1,1,.3],[[0,1],[1,1],[1,0],[0,0]]);W.arch=b.mesh({tex:TX.arch,group:'lg'});
  b=new G();for(let i=0;i<4;i++)b.box(LX-12+i*1.9+(i>1?4:0),1.6,10.95,.9,1.0,.05,hex('#ffd890',1.6));W.lwin=b.mesh({group:'lg',cast:false});
  b=new G();for(const [x,z] of[[LX-2,7],[LX+8,10],[LX+1,-3.5]])b.box(x,3.48,z,.5,.12,.24,hex('#fff0c0',3));W.lamps=b.mesh({group:'lg',cast:false});
  b=new G();b.quad([LX-5.72,1.3,10.93],[LX-6.28,1.3,10.93],[LX-6.28,2.0,10.93],[LX-5.72,2.0,10.93],[.85,.85,.85,.1],[[0,1],[1,1],[1,0],[0,0]]);W.lnote=b.mesh({tex:TX.lnote,group:'lg',cast:false});
  b=new G();b.quad([LX+5.05,7.9,6],[LX+6.6,7.9,6],[LX+6.6,8.9,6],[LX+5.05,8.9,6],hex('#d8202a',.2));W.flag=b.mesh({group:'lg',cast:false});
  b=new G();boatG(b);W.boat=b.mesh({group:'lg'});
  /* ---------- dorm (x=1600) ---------- */
  b=new G();b.box(DX,0,0,10,.1,14,hex('#ffffff'),{uv:.5});W.dfloor=b.mesh({tex:TX.boardsW,group:'dm'});
  b=new G();b.box(DX-5,0,0,.2,3.2,14,hex('#c8d8c0'));b.box(DX+5,0,0,.2,3.2,14,hex('#c8d8c0'));b.box(DX,0,-7,10,3.2,.2,hex('#c8d8c0'));b.box(DX,3.2,0,10,.2,14,hex('#e8e4d8'));b.box(DX,0,7,10,3.2,.2,hex('#c8d8c0'));
  for(const s of[-1,1])b.box(DX+s*4.88,0,0,.05,1.0,14,hex('#6a8a6a'));
  for(let i=0;i<4;i++){b.box(DX-4.88,1.2,-5+i*3.2,.06,1.3,1.1,hex('#1a2a3a'));b.box(DX-4.86,1.82,-5+i*3.2,.08,.06,1.2,hex('#e8e0d0'))}
  W.dm=b.mesh({group:'dm'});
  b=new G();for(let i=0;i<4;i++)b.box(DX-4.85,1.25,-5+i*3.2,.03,1.2,1.0,hex('#3a5a7a',.6));W.dwin=b.mesh({group:'dm',cast:false});
  b=new G();for(const s of[-1,1])for(let i=0;i<5;i++){const x=DX+s*2.6,z=-5.6+i*2.6;for(const dz of[-.45,.45])for(const dx of[-.95,.95])b.box(x+dx,0,z+dz,.05,.75,.05,hex('#3a4a5a'));
    b.box(x-s*1.0,0,z,.05,1.0,.9,hex('#3a4a5a'));b.box(x,.5,z,1.9,.08,.9,hex('#3a4a5a'));b.box(x-s*.75,.58,z,.4,.14,.7,hex('#f4f4f0'));b.box(DX+s*1.2,0,z+1.3,.5,.7,.5,hex('#8a6a4a'))}W.beds=b.mesh({group:'dm'});
  b=new G();for(const s of[-1,1])for(let i=0;i<5;i++){const x=DX+s*2.6,z=-5.6+i*2.6;b.box(x+s*.25,.58,z,1.4,.26,.92,hex('#ffffff'))}W.blank=b.mesh({tex:TX.blanket,group:'dm'});
  b=new G();b.quad([DX-1.4,1.4,-6.88],[DX+1.4,1.4,-6.88],[DX+1.4,2.8,-6.88],[DX-1.4,2.8,-6.88],[1,1,1,.05],[[0,1],[1,1],[1,0],[0,0]]);W.gaz=b.mesh({tex:TX.gazeta,group:'dm',cast:false});
  b=new G();b.cyl(DX,2.95,0,.25,.08,.2,10,hex('#e8e4d0',.8));W.dlamp=b.mesh({group:'dm',cast:false});
}
