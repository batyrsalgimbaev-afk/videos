/* Аральск 1991 — «Тринадцатый корабль». Нужны be.js (cvTexB, sprX), sea.js (rope), lg.js (texSand).
   Группа 'ar' (x=3100, ARX): сухое дно Арала — песок с солевой коркой, дюны, саксаул, ракушки; 12 ржавых сейнеров trawlerG(b,seed) на SHIPS
   (наклон, ржавчина texRust); 13-й корабль W.s13 (+ светящиеся иллюминаторы W.p13, фонарь на палубе P13DECK); вода вокруг 13-го W.arWater (скрыта);
   будка сторожа (лампа W.boothLamp, окно), стул, чайник; следы W.prints (обрываются); свежая надпись на борту W.name (drawName(p) 0..1 — проявление).
   PRE.night.sky2 переопределён в бирюзу, PRE.desert — дневная дымка. */
const ARX=3100;
PRE.night.sky2=['#02060c','#06182a','#0f3045','#1a4a5a'];PRE.night.fog=[.06,.13,.17];PRE.night.sun=[.34,.5,.58];PRE.night.sky=[.16,.25,.32];
PRE.desert={ld:norm([.5,.7,.45]),sun:[1.45,1.2,.95],sky:[.6,.64,.72],gnd:[.55,.45,.35],fog:[.88,.8,.68],fogD:.009,water:0,sky2:['#4a7ab8','#8ab0d0','#e0d0b0','#f0d8a8'],tint:[1,1,1]};
const SHIPS=[[-14,-6,.4,.08],[-6,-12,-.3,-.1],[5,-8,.9,.12],[13,-15,-.6,-.06],[-21,-21,1.2,.1],[-9,-26,.2,-.14],[6,-24,-1.0,.07],[19,-29,.5,-.1],[-16,-37,-.4,.12],[-3,-41,.7,-.08],[10,-43,-.2,.1],[23,-46,1.1,-.12]];
const S13=[2,-72,.25,.05];
function texRust(seed=1){return cvTexB(256,256,g=>{const b=[[150,70,40],[120,60,45],[60,80,90],[160,140,110]][seed%4];g.fillStyle=`rgb(${b})`;g.fillRect(0,0,256,256);
  for(let i=0;i<500;i++){const r=rnd(i*3+seed);g.fillStyle=r>.6?`rgba(120,50,20,${rnd(i)*.45})`:r>.3?`rgba(200,110,50,${rnd(i)*.35})`:`rgba(30,20,15,${rnd(i)*.3})`;g.beginPath();g.arc(rnd(i*7+seed)*256,rnd(i*5+seed*3)*256,2+rnd(i*9)*12,0,7);g.fill()}
  for(let i=0;i<40;i++){const x=rnd(i*11+seed)*256;const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(110,40,10,.6)');gr.addColorStop(1,'rgba(110,40,10,0)');g.fillStyle=gr;g.fillRect(x,rnd(i)*80,3+rnd(i*3)*6,120+rnd(i*5)*130)}
  g.fillStyle='rgba(0,0,0,.25)';for(let y=0;y<256;y+=64)g.fillRect(0,y,256,3)})}
function texCrust(){return cvTexB(512,512,g=>{g.fillStyle='#d8c8a4';g.fillRect(0,0,512,512);for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rnd(i)>.5?255:120},${rnd(i)>.5?250:100},${rnd(i)>.5?240:70},${rnd(i*3)*.22})`;g.fillRect(rnd(i*5)*512,rnd(i*7)*512,3,3)}
  g.strokeStyle='rgba(90,70,50,.45)';g.lineWidth=2;for(let i=0;i<70;i++){let x=rnd(i*13)*512,y=rnd(i*17)*512;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x+=(rnd(i*5+k)-.5)*90;y+=(rnd(i*7+k)-.5)*90;g.lineTo(x,y)}g.stroke()}
  g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<160;i++){g.beginPath();g.ellipse(rnd(i*19)*512,rnd(i*23)*512,3,2,rnd(i)*3,0,7);g.fill()}})}
function texBooth(){return cvTexB(256,256,g=>{for(let i=0;i<8;i++){const l=.8+rnd(i*3)*.3;g.fillStyle=`rgb(${90*l|0},${110*l|0},${100*l|0})`;g.fillRect(i*32,0,32,256);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(i*32,0,3,256)}
  for(let i=0;i<120;i++){g.fillStyle=`rgba(230,220,200,${rnd(i)*.25})`;g.fillRect(rnd(i*3)*256,rnd(i*5)*256,8,4)}})}
const NAMEC=cvs(512,160);
function drawName(p){const g=NAMEC.getContext('2d');g.clearRect(0,0,512,160);const s='НУРЛАН';g.font='900 110px M';g.textAlign='left';g.textBaseline='middle';const wd=g.measureText(s).width;
  g.save();g.beginPath();g.rect(256-wd/2-10,0,(wd+20)*p,160);g.clip();g.fillStyle='#f4f4ee';g.fillText(s,256-wd/2,84);g.fillStyle='rgba(244,244,238,.9)';
  for(let i=0;i<14;i++){const x=256-wd/2+rnd(i)*wd;g.fillRect(x,110,4,10+rnd(i*3)*34)}g.restore()}
function trawlerG(b,seed,o={}){const H=hex('#ffffff'),D=hex('#2a2a2a');
  // hull: box mid + bow wedge
  b.box(0,-.6,-1.5,3,2.6,9,H,{uv:.25});const L=[-1.5,2.0,3],R=[1.5,2.0,3],T=[0,2.3,6.2],Lb=[-1.2,-.6,3],Rb=[1.2,-.6,3],Tb=[0,-.6,5.2];
  b.quad(Lb,Tb,T,L,H,[[0,0],[1,0],[1,.8],[0,.8]]);b.quad(Tb,Rb,R,T,H,[[0,0],[1,0],[1,.8],[0,.8]]);b.tri(L,T,R,hex('#6a5a4a'));
  b.box(0,2.0,-1.5,3.05,.25,9.05,hex('#3a2a22'));b.box(0,2.0,4,2.4,.35,.4,hex('#3a2a22'));
  // deckhouse + wheelhouse
  b.box(0,2.0,-2.6,2.2,1.5,3.0,hex('#e8e2d4'),{uv:.3});b.box(0,3.5,-2.2,1.9,1.15,1.8,hex('#f0ece0'),{uv:.3});b.box(0,4.65,-2.2,2.1,.12,2.0,hex('#3a3a3a'));
  b.box(0,3.85,-1.28,1.7,.45,.04,D);for(const s of[-1,1])b.box(s*.96,3.85,-2.2,.04,.45,1.4,D);
  // funnel, mast, boom
  b.cyl(0,3.5,-4.0,.38,.34,1.7,10,hex('#c8302a'));b.cyl(0,5.0,-4.0,.36,.36,.25,10,hex('#2a2a2a'));
  b.cyl(0,2.1,1.8,.09,.07,5.0,6,hex('#5a4a3a'));b.box(0,5.6,1.8,2.2,.08,.08,hex('#5a4a3a'));rope(b,[0,6.9,1.8],[0,2.2,5.6],.03,hex('#2a2018'));rope(b,[0,6.9,1.8],[0,2.2,-5.8],.03,hex('#2a2018'));
  rope(b,[0,2.6,1.8],[.4,3.2,4.8],.06,hex('#5a4a3a'));
  // rails
  for(const s of[-1,1]){rope(b,[s*1.45,2.75,-5.8],[s*1.45,2.75,2.8],.025,hex('#8a7a6a'));for(let z=-5.6;z<2.8;z+=1.2)rope(b,[s*1.45,2.2,z],[s*1.45,2.75,z],.02,hex('#8a7a6a'))}
  // portholes (dark)
  if(!o.noPorts)for(const s of[-1,1])for(let z=-4.5;z<2;z+=1.3)b.box(s*1.52,.83,z,.05,.34,.34,hex('#141618'));
  // rudder/prop poking out, rust hole
  b.box(0,-.6,-6.1,.15,1.4,.6,hex('#4a3a30'));b.box(s0(seed)*1.52,.2,.4,.04,.8,1.2,hex('#141010'))}
function s0(seed){return rnd(seed)>.5?1:-1}
function shipM(p,yOff=-.2){return M4.chain(M4.T(ARX+p[0],yOff,p[1]),M4.RY(p[2]),M4.RZ(p[3]))}
const P13DECK=()=>M4.xp(shipM(S13),[0,2.25,3.2]);
function buildAr(){
  TX.crust=texCrust();TX.rust=[0,1,2,3].map(texRust);TX.booth=texBooth();drawName(1);TX.name=texFromCanvas(NAMEC,false);
  let b=new G();b.box(ARX,-.3,-40,400,.3,320,hex('#ffffff'),{uv:.06});W.arG=b.mesh({tex:TX.crust,group:'ar'});
  b=new G();
  for(let k=0;k<14;k++)b.rock(ARX-160+k*24+rnd(k)*10,-3,-130-rnd(k*3)*30,20+rnd(k*5)*14,hex('#b89a70'),k+900,.22);
  for(let k=0;k<10;k++)b.rock(ARX-90+k*20,-1,30+rnd(k)*20,10+rnd(k*7)*8,hex('#c8a87a'),k+950,.18);
  for(let i=0;i<70;i++){const x=ARX-60+rnd(i*3)*120,z=-90+rnd(i*7)*110;let bad=false;for(const s of SHIPS)if(Math.hypot(x-ARX-s[0],z-s[1])<7)bad=true;if(bad||Math.hypot(x-ARX,z-8)<5)continue;
    const c=hex('#4a4030');for(let k=0;k<5;k++){const a=rnd(i*5+k)*6.28;rope(b,[x,0,z],[x+Math.cos(a)*.8,.5+rnd(k+i)*.7,z+Math.sin(a)*.8],.04,c)}b.rock(x,.3,z,.45,hex('#5a5a38'),i+60,.6)}
  for(let i=0;i<500;i++){const x=ARX-12+rnd(i*3)*24,z=-30+rnd(i*7)*42;b.rock(x,.02,z,.05+rnd(i)*.05,hex('#f0ece0'),i,.35)}
  // booth
  const BX=ARX,BZ=8;b.box(BX+.9,0,BZ+1.3,1.6,.08,1.0,hex('#6a5a4a'));b.box(BX,2.6,BZ,2.8,.15,2.6,hex('#4a3a2a'));
  b.cyl(BX+2.2,0,BZ+.8,.06,.06,3.6,6,hex('#3a3a3a'));b.box(BX+2.0,3.6,BZ+.8,.6,.1,.1,hex('#3a3a3a'));
  b.box(BX+1.6,0,BZ+2.2,.5,.05,.5,hex('#5a3a22'));for(const s of[-1,1])for(const q of[-1,1])b.box(BX+1.6+s*.2,0,BZ+2.2+q*.2,.04,.45,.04,hex('#3a2212'));b.box(BX+1.6,.45,BZ+2.2,.5,.05,.5,hex('#5a3a22'));b.box(BX+1.6,.45,BZ+2.42,.5,.5,.05,hex('#5a3a22'));
  b.cyl(BX+2.6,0,BZ+2.0,.25,.25,.5,8,hex('#6a6a6a'),{cap:1});b.cyl(BX+2.6,.5,BZ+2.0,.12,.1,.18,8,hex('#b8b8b0'),{cap:1});
  for(let i=0;i<8;i++)b.box(BX-3+i*.8,0,BZ+3.5,.08,1.0,.08,hex('#5a4a3a'));rope(b,[BX-3,.8,BZ+3.5],[BX+2.6,.8,BZ+3.5],.02,hex('#8a7a6a'));
  // old boat wrecks
  for(const [x,z,a] of[[-5,2,.6],[8,0,-.4],[-10,-2,1.2]]){b.xf=M4.chain(M4.T(ARX+x,-.1,z),M4.RY(a),M4.RZ(.3));boatG(b);b.xf=null}
  W.ar=b.mesh({group:'ar'});
  b=new G();b.box(BX,0,BZ,2.4,2.6,2.2,hex('#ffffff'),{uv:.5});W.booth=b.mesh({tex:TX.booth,group:'ar'});
  b=new G();b.box(BX+.5,1.2,BZ+1.11,.8,.7,.04,hex('#ffc860',1.6));W.boothWin=b.mesh({group:'ar',cast:false});
  b=new G();b.box(BX+1.75,3.45,BZ+.8,.3,.16,.22,hex('#fff0c0',3));W.boothLamp=b.mesh({group:'ar',cast:false});
  W.ships=[];SHIPS.forEach((p,i)=>{const g=new G();g.xf=shipM(p);trawlerG(g,i);W.ships.push(g.mesh({tex:TX.rust[i%4],group:'ar'}))});
  b=new G();b.xf=shipM(S13);trawlerG(b,13,{noPorts:1});W.s13=b.mesh({tex:TX.rust[1],group:'ar'});
  b=new G();b.xf=shipM(S13);for(const s of[-1,1])for(let z=-4.5;z<2;z+=1.3)b.box(s*1.53,.82,z,.06,.36,.36,hex('#ffc860',4));b.box(0,3.85,-1.26,1.6,.4,.04,hex('#ffc060',2.5));
  W.p13=b.mesh({group:'ar',cast:false});
  b=new G();b.grid(ARX+S13[0],S13[1]+8,90,70,40,30,.12,hex('#10303a'));W.arWater=b.mesh({water:1,group:'ar',cast:false});
  // footprints toward the 13th, ending
  b=new G();for(let i=0;i<40;i++){const u=i/40;const x=ARX+.4+u*1.2+(i%2?.18:-.18),z=BZ-1.4-u*24;b.quad([x-.08,.03,z+.15],[x+.08,.03,z+.15],[x+.08,.03,z-.15],[x-.08,.03,z-.15],hex('#6a5038'))}W.prints=b.mesh({group:'ar',cast:false});
  // fresh name on ship 12 (index 11) – port side facing +x local
  b=new G();b.xf=shipM(SHIPS[11]);b.quad([1.56,.5,1.4],[1.56,.5,-3.2],[1.56,1.9,-3.2],[1.56,1.9,1.4],hex('#ffffff',.2),[[0,1],[1,1],[1,0],[0,0]]);W.name=b.mesh({tex:TX.name,alpha:1,group:'ar',cast:false});
}
function shipTop(i){return M4.xp(shipM(i===13?S13:SHIPS[i]),[0,5.5,0])}
