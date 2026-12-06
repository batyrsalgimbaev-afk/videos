/* «Лифт» — 13-й этаж */
const GL=[[S[6]+.9,.3],[S[9]-.1,.45],[wt(11,5)-.1,.3],[S[15]-.1,.3],[wt(13,8)-.1,.25],[S[3]+LN[3]-.3,.2]];
const END_TXT=['Пиши «+», если хочешь узнать,','кто живёт на 13-м'];
function sub(t,ms){let k=0,st=null;ms.forEach((m,j)=>{if(t>=m){k=j+1;st=m}});return [k,st]}
function hero(o){person(Object.assign({x:540,y:960,s:1},o))}
function floorAt(t){
  if(t<S[1]+1.6)return 1;
  if(t<S[5])return Math.min(5,1+Math.floor((t-S[1]-1.6)/((S[5]-S[1]-1.6)/4)));
  if(t<S[7])return 5;
  if(t<wt(8,0)-.05)return Math.min(8,5+Math.floor((t-S[7])/((wt(8,0)-S[7])/3)));
  if(t<S[9]-.05){let f=9;for(let k=1;k<4;k++)if(t>=wt(8,k)-.05)f=9+k;return f}
  return 13}

const DX0=190,DX1=890,DY0=380,DY1=1580; // door wall
function corridor(t,o={}){ // perspective hallway, vanishing at (540,900)
  const L=o.light??1;bgfill('#0b0d0c');
  const vx=540,vy=900,pr=(x,y,z)=>[vx+x*700/z,vy+y*700/z];
  const q=(a,b,c,d,f)=>quad(a,b,c,d,f);
  q(pr(-1,-1,1),pr(1,-1,1),pr(1,-1,9),pr(-1,-1,9),'#1b1f1c');
  q(pr(-1,1,1),pr(1,1,1),pr(1,1,9),pr(-1,1,9),'#1d1a17');
  q(pr(-1,-1,1),pr(-1,1,1),pr(-1,1,9),pr(-1,-1,9),'#26332c');q(pr(1,-1,1),pr(1,1,1),pr(1,1,9),pr(1,-1,9),'#22302a');
  q(pr(-1,.05,1),pr(-1,1,1),pr(-1,1,9),pr(-1,.05,9),'#3a2c22');q(pr(1,.05,1),pr(1,1,1),pr(1,1,9),pr(1,.05,9),'#36291f');
  for(const z of[2,4.5,7])for(const k of[-1,1]){q(pr(k,-.55,z),pr(k,1,z),pr(k,1,z+.9),pr(k,-.55,z+.9),'#4a2f20');const h=pr(k,.25,z+(k<0?.8:.8));ctx.fillStyle='#c9a646';ctx.beginPath();ctx.arc(h[0],h[1],30/z,0,7);ctx.fill()}
  const e0=pr(-1,-1,9),e1=pr(1,1,9);ctx.fillStyle='#090a09';ctx.fillRect(e0[0],e0[1],e1[0]-e0[0],e1[1]-e0[1]);
  const fl=L*(o.flick?flick(t,2):1);const b=pr(0,-.95,3.5);ctx.save();ctx.globalAlpha=fl;ctx.fillStyle='#fff3c8';ctx.shadowColor='#ffe9a0';ctx.shadowBlur=40;ctx.beginPath();ctx.arc(b[0],b[1],14,0,7);ctx.fill();ctx.restore();
  ctx.save();ctx.globalAlpha=.25*fl;rglow(b[0],b[1]+100,700,'rgba(255,230,160,.6)');ctx.restore();
  if(o.extra)o.extra(pr);
  if(L<1)shade((1-L)*.8)}

function lift(t,o={}){
  const L=o.light??1,op=o.open??0;bgfill('#202427');
  // side walls
  let g=ctx.createLinearGradient(0,0,DX0,0);g.addColorStop(0,'#5d6266');g.addColorStop(1,'#3d4145');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-300,-300);ctx.lineTo(DX0,DY0);ctx.lineTo(DX0,DY1);ctx.lineTo(-300,H+300);ctx.fill();
  g=ctx.createLinearGradient(DX1,0,W,0);g.addColorStop(0,'#3d4145');g.addColorStop(1,'#5d6266');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(W+300,-300);ctx.lineTo(DX1,DY0);ctx.lineTo(DX1,DY1);ctx.lineTo(W+300,H+300);ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=3;for(let k=1;k<6;k++){ctx.beginPath();ctx.moveTo(-300+k*(DX0+300)/6,-300+k*(DY0+300)/6);ctx.lineTo(-300+k*(DX0+300)/6,H+300-k*(H+300-DY1)/6);ctx.stroke();
    ctx.beginPath();ctx.moveTo(W+300-k*(W+300-DX1)/6,-300+k*(DY0+300)/6);ctx.lineTo(W+300-k*(W+300-DX1)/6,H+300-k*(H+300-DY1)/6);ctx.stroke()}
  // ceiling
  ctx.fillStyle='#1a1c1f';ctx.beginPath();ctx.moveTo(-300,-300);ctx.lineTo(W+300,-300);ctx.lineTo(DX1,DY0);ctx.lineTo(DX0,DY0);ctx.fill();
  const fl=L*(o.flick?flick(t,9):1);ctx.save();ctx.globalAlpha=.3+.7*fl;ctx.fillStyle='#eaf4ff';ctx.shadowColor='#cfe6ff';ctx.shadowBlur=50;
  ctx.beginPath();ctx.moveTo(260,120);ctx.lineTo(820,120);ctx.lineTo(720,300);ctx.lineTo(360,300);ctx.fill();ctx.restore();
  // floor
  ctx.fillStyle='#2a2522';ctx.beginPath();ctx.moveTo(-300,H+300);ctx.lineTo(W+300,H+300);ctx.lineTo(DX1,DY1);ctx.lineTo(DX0,DY1);ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=4;for(let k=1;k<6;k++){const y=DY1+(H+300-DY1)*Math.pow(k/6,1.6);const xl=lerp(DX0,-300,(y-DY1)/(H+300-DY1)),xr=lerp(DX1,W+300,(y-DY1)/(H+300-DY1));ctx.beginPath();ctx.moveTo(xl,y);ctx.lineTo(xr,y);ctx.stroke()}
  for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(540+k*100,DY1);ctx.lineTo(540+k*500,H+300);ctx.stroke()}
  if(o.puddle){ctx.fillStyle='rgba(120,150,170,.35)';ctx.beginPath();ctx.ellipse(540,1700,260*o.puddle,70*o.puddle,0,0,7);ctx.fill()}
  // door wall
  g=ctx.createLinearGradient(DX0,0,DX1,0);g.addColorStop(0,'#6c7178');g.addColorStop(.5,'#8c9198');g.addColorStop(1,'#6c7178');ctx.fillStyle=g;ctx.fillRect(DX0,DY0,DX1-DX0,DY1-DY0);
  // opening
  const ox0=300,ox1=780,oy0=560;
  ctx.save();ctx.beginPath();ctx.rect(ox0,oy0,ox1-ox0,DY1-oy0);ctx.clip();
  if(op>0){ctx.save();ctx.translate(ox0,oy0);ctx.scale((ox1-ox0)/W,(DY1-oy0)/H);(o.beyond||(()=>corridor(t,{light:.5,flick:1})))();ctx.restore()}
  for(const k of[-1,1]){const x=k<0?ox0-op*240:540+op*240;g=ctx.createLinearGradient(x,0,x+240,0);g.addColorStop(0,'#9aa0a6');g.addColorStop(.5,'#b8bdc2');g.addColorStop(1,'#8e949a');ctx.fillStyle=g;ctx.fillRect(x,oy0,240,DY1-oy0);
    ctx.strokeStyle='#3a3e42';ctx.lineWidth=4;ctx.strokeRect(x,oy0,240,DY1-oy0)}
  ctx.restore();ctx.strokeStyle='#2c3034';ctx.lineWidth=14;ctx.strokeRect(ox0,oy0,ox1-ox0,DY1-oy0);
  // display
  ctx.fillStyle='#050506';rr(430,420,220,110,14);ctx.fill();ctx.strokeStyle='#2c3034';ctx.lineWidth=6;ctx.stroke();
  led(540,478,90,String(o.floor??floorAt(t)),o.floor===13||floorAt(t)===13?RED:'#ff8a1a',{gb:25});
  // button panel on right wall
  ctx.fillStyle='#2c2f33';ctx.beginPath();ctx.moveTo(930,800);ctx.lineTo(1010,770);ctx.lineTo(1010,1230);ctx.lineTo(930,1180);ctx.fill();
  for(let r=0;r<6;r++)for(let c=0;c<2;c++){const n=r*2+c+1;ctx.fillStyle=n===9?'#ffb347':'#9aa0a6';ctx.beginPath();ctx.ellipse(950+c*36,815+r*62-c*6,11,14,0,0,7);ctx.fill()}
  if(L<1)shade((1-L)*.85);if(o.flick)shade((1-fl)*.6)}

function liftFront(t,o={}){ // lobby view of the open lift
  bgfill('#0c0e10');ctx.fillStyle='#1a1d1b';ctx.fillRect(-300,1500,W+600,700);
  ctx.fillStyle='#243029';ctx.fillRect(-300,-300,W+600,1800);
  for(let k=0;k<4;k++){ctx.fillStyle='#3a3020';rr(-120+k*90,980,70,90,6);ctx.fill()} // mailboxes
  const fl=flick(t,5);ctx.save();ctx.globalAlpha=.5+.5*fl;ctx.fillStyle='#dcefff';ctx.shadowColor='#cfe6ff';ctx.shadowBlur=90;ctx.fillRect(330,560,420,940);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(330,560,420,940);ctx.clip();ctx.translate(330,560);ctx.scale(420/W,940/H);lift(t,{open:0,flick:1,floor:1});ctx.restore();
  ctx.strokeStyle='#5d6266';ctx.lineWidth=30;ctx.strokeRect(315,545,450,970);
  ctx.save();ctx.globalAlpha=.35*(.5+.5*fl);ctx.globalCompositeOperation='lighter';ctx.fillStyle='#bcd8f0';ctx.beginPath();ctx.moveTo(330,1500);ctx.lineTo(750,1500);ctx.lineTo(1000,2000);ctx.lineTo(80,2000);ctx.fill();ctx.restore();
  ctx.fillStyle='#050506';rr(480,470,120,60,8);ctx.fill();led(540,502,46,'1','#ff8a1a',{gb:15})}

function building(t){bgfill('#04060c');
  for(let i=0;i<60;i++){ctx.fillStyle=`rgba(200,215,255,${.2+.5*hash(i)})`;ctx.beginPath();ctx.arc(hash(i*3)*W,hash(i*7)*700,1+hash(i*5)*2,0,7);ctx.fill()}
  ctx.save();ctx.shadowColor='#dfe8ff';ctx.shadowBlur=60;ctx.fillStyle='#e8eeff';ctx.beginPath();ctx.arc(830,300,70,0,7);ctx.fill();ctx.restore();
  ctx.fillStyle='#14171e';ctx.fillRect(170,360,740,1200);ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.strokeRect(170,360,740,1200);
  for(let r=0;r<13;r++)for(let c=0;c<6;c++){const x=215+c*115,y=395+r*88,lit=hash(r*13+c*7)>.86||(r===0&&c===2);
    ctx.fillStyle=lit?(r===0?'#ff3a4a':'#f3c46a'):'#0a0c11';ctx.fillRect(x,y,70,52);if(lit){ctx.save();ctx.globalAlpha=.25;rglow(x+35,y+26,80,r===0?'rgba(255,40,60,1)':'rgba(255,200,100,1)');ctx.restore()}}
  ctx.fillStyle='#0b0d10';ctx.fillRect(-200,1560,W+400,500);
  ctx.fillStyle='#2a2f38';ctx.fillRect(470,1420,140,140);ctx.fillStyle='#ffe7b0';ctx.beginPath();ctx.arc(540,1400,10,0,7);ctx.fill();rglow(540,1440,200,'rgba(255,220,150,.3)');
  person({x:lerp(200,470,clamp(t/6)),y:1500,s:.12,mood:'neutral'})}

function feet(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  for(const k of[-1,1]){ctx.save();ctx.translate(k*80,0);ctx.rotate(k*.08);ctx.fillStyle='#d6d4d8';ctx.strokeStyle=INK;ctx.lineWidth=7;
    ctx.beginPath();ctx.ellipse(0,40,52,110,0,0,7);ctx.fill();ctx.stroke();
    for(let j=0;j<5;j++){const tx=k*(-36+j*18)*-1,ty=-62-Math.sin(j/4*Math.PI)*10+(j===0?-4:0);ctx.beginPath();ctx.arc(k<0?-36+j*18:36-j*18,ty,j===0?17:12,0,7);ctx.fill();ctx.stroke()}
    ctx.fillStyle='rgba(120,130,160,.35)';ctx.beginPath();ctx.ellipse(0,90,30,40,0,0,7);ctx.fill();ctx.restore()}
  if(o.drip!==undefined)for(let j=0;j<6;j++){const ph=(o.drip*1.3+j/6)%1;ctx.fillStyle=`rgba(150,190,220,${.8*(1-ph)})`;ctx.beginPath();ctx.ellipse(-120+j*48,150+ph*90,7,11,0,0,7);ctx.fill()}
  ctx.restore()}
function shoes(y){for(const k of[-1,1]){ctx.fillStyle='#1d2433';rr(540+k*150-75,y,150,280,70);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.stroke();ctx.fillStyle='#e8e8ee';rr(540+k*150-75,y+230,150,50,25);ctx.fill();ctx.stroke()}}
function floorView(t,o){bgfill('#2a2522');
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=6;for(let k=0;k<12;k++){ctx.beginPath();ctx.moveTo(-200,300+k*160);ctx.lineTo(W+200,300+k*160);ctx.stroke();ctx.beginPath();ctx.moveTo(-200+k*160,0);ctx.lineTo(-200+k*160,H);ctx.stroke()}
  ctx.fillStyle='#0a0b0b';ctx.fillRect(-200,-200,W+400,420);ctx.fillStyle='#8c9198';ctx.fillRect(-200,220,W+400,40);
  if(o.puddle){ctx.fillStyle='rgba(120,150,175,.35)';ctx.beginPath();ctx.ellipse(540,o.fy+120,330*o.puddle,150*o.puddle,0,0,7);ctx.fill()}
  if(o.fy!==undefined)feet(540,o.fy,1.4,{drip:o.drip});
  shoes(1500)}

function scene(t){
  const i=t>=END0?NS:seat(t),s0=i<NS?S[i]-.15:END0,u=t-s0;
  if(i===0){const [k,st]=sub(t,[wt(0,7)-.12,wt(0,11)-.12]);
    if(!k){cam(1.0+.15*ease(u/3),540,1200,0,1,t);building(t);shot('0a',s0)}
    else if(k===1){const v=t-st;cam(1.0+.2*ease(v/2.5),540,1000,0,1,t);liftFront(t);shot('0b',st)}
    else{const v=t-st;cam(1.2+.1*ease(v/2),540,1000,0,1.5,t);bgfill('#162027');rglow(540,700,900,'rgba(190,220,255,.25)');hero({x:540,y:1000,s:2.1,mood:'neutral',look:[0,-.2],blink:clamp(1-Math.abs(v-.9)/.12)});shot('0c',st)}}
  else if(i===1){const [k,st]=sub(t,[wt(1,3)-.1]);
    if(!k){cam(1.0+.1*ease(u/1.5),540,960,0,0,t);bgfill('#3d4145');ctx.fillStyle='#2c2f33';rr(240,260,600,1400,40);ctx.fill();ctx.strokeStyle='#5d6266';ctx.lineWidth=12;ctx.stroke();
      const pr=eo((u-.5)/.3);for(let r=0;r<6;r++)for(let c=0;c<2;c++){const n=12-(r*2+(1-c));const x=420+c*240,y=420+r*200,on=n===9&&pr>.5;
        ctx.save();if(on){ctx.shadowColor='#ffb347';ctx.shadowBlur=40}ctx.fillStyle=on?'#ffb347':'#9aa0a6';ctx.beginPath();ctx.arc(x,y,70,0,7);ctx.fill();ctx.restore();ctx.strokeStyle='#4a4e52';ctx.lineWidth=8;ctx.stroke();txt(String(n),x,y+3,60,on?'#3a2000':'#2c2f33')}
      // finger
      const fx=lerp(1000,430,eo(u/.6)),fy=lerp(1500,600,eo(u/.6))+(pr>0&&pr<1?10:0);ctx.save();ctx.translate(fx,fy);ctx.rotate(-.6);const g=ctx.createLinearGradient(-40,0,40,0);g.addColorStop(0,'#d9a985');g.addColorStop(1,'#f7d4b8');ctx.fillStyle=g;ctx.strokeStyle=INK;ctx.lineWidth=8;rr(-45,0,90,700,45);ctx.fill();ctx.stroke();ctx.fillStyle='#f3e3d8';rr(-28,12,56,60,20);ctx.fill();ctx.restore();shot('1a',s0)}
    else{const v=t-st;cam(1.0+.06*v,540,1000,0,0,t);lift(t,{open:1-eo(v/1.2),floor:1});shot('1b',st)}}
  else if(i===2){const [k,st]=sub(t,[wt(2,6)-.1]);const zoom=k?1.6:1+.08*ease(u/2);
    cam(zoom,540,k?640:1000,0,1,t);
    phoneShot(t,u,()=>{txt('ДОМОВОЙ ЧАТ',540,470,42,'#9aa2bd');txt('«Наш дом» · 214 участников',540,520,28,'#6a7290');
      const p=eo((u-.3)/.35);ctx.globalAlpha=p;ctx.fillStyle='#262c44';rr(220,580,640,260,38);ctx.fill();
      ctx.fillStyle=RED;ctx.beginPath();ctx.arc(295,650,42,0,7);ctx.fill();txt('13',295,653,40,'#fff');
      txt('Кв. 13А',360,640,44,'#f6cc4c',{align:'left'});txt('03:00',820,640,28,'#6a7290',{align:'right'});txt('ты сейчас в лифте?',360,710,36,'#fff',{align:'left'});
      if(k){const q=eo((t-st-.2)/.3);ctx.globalAlpha=q;ctx.fillStyle='rgba(227,25,58,.9)';rr(250,760,580,60,30);ctx.fill();txt('В ДОМЕ НЕТ КВАРТИРЫ 13А',540,791,30,'#fff')}
      ctx.globalAlpha=1;txt('03:00',540,1100,140,'rgba(255,255,255,.6)')},{buzz:1});shot(k?'2b':'2a',k?st:s0)}
  else if(i===3){const me=S[3]+LN[3]-.3;
    if(t<me){cam(1.05+.2*ease(u/LN[3]),540,820,0,1,t);
      phoneShot(t,u,()=>{txt('Кв. 13А',540,480,40,'#f6cc4c');const Ls=typed(['Если ты в лифте...','НЕ ОТВЕЧАЙ','ЕЙ.'],u,LN[3]*.8);
        ctx.fillStyle='#283050';rr(220,570,640,420,40);ctx.fill();Ls.forEach((l,j)=>txt(l,540,660+j*115,j?78:50,j?RED:'#fff',j?{glow:RED,gb:25}:{}));
        if(Math.floor(t*2)%2)txt('печатает...',540,1060,30,'#7a84a6')});shot('3a',s0)}
    else{const v=t-me;cam(1.2+.3*ease(v/.8),540,480,0,2,t);lift(t,{flick:1});shot('3b',me)}}
  else if(i===4){cam(1+.04*u/6,540,960,0,0,t);
    cardShot(t,u,1,'СМОТРИ В ПОЛ',()=>{ctx.fillStyle='#2a2522';ctx.fillRect(110,450,860,880);ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=6;for(let k=0;k<6;k++){ctx.beginPath();ctx.moveTo(110,450+k*170);ctx.lineTo(970,450+k*170);ctx.stroke();ctx.beginPath();ctx.moveTo(110+k*170,450);ctx.lineTo(110+k*170,1330);ctx.stroke()}
      ctx.fillStyle='#fff';for(const k of[-1,1]){ctx.beginPath();ctx.ellipse(540+k*110,700,80,60,0,0,7);ctx.fill();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(540+k*110,735,26,0,7);ctx.fill();ctx.fillStyle='#fff'}
      ctx.strokeStyle='#f6cc4c';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(540,850);ctx.lineTo(540,1080);ctx.moveTo(460,1000);ctx.lineTo(540,1080);ctx.lineTo(620,1000);ctx.stroke();
      txt('НЕ ПОДНИМАЙ ГЛАЗА',540,1240,60,RED)});shot('4',s0)}
  else if(i===5){const [k,st]=sub(t,[wt(5,4)-.1,wt(5,6)-.1]);
    if(!k){const j=clamp(1-(u-.4)/.6);cam(1.05,540,1000,Math.sin(u*40)*.015*j,10*j+1,t);lift(t,{flick:1});shot('5a',s0)}
    else if(k===1){const v=t-st;cam(2.6+.4*ease(v/1.2),540,478,0,1,t);lift(t,{floor:5});shot('5b',st)}
    else{const v=t-st;cam(1.05+.1*ease(v/2),540,1000,0,1,t);lift(t,{open:eo(v/1.2),floor:5,flick:1});shot('5c',st)}}
  else if(i===6){const [k,st]=sub(t,[wt(6,5)-.1]);
    if(!k){const v=u;cam(1.0,540,960,0,1,t);floorView(t,{fy:lerp(-200,520,eo((v-.5)/1.4)),drip:t});shot('6a',s0)}
    else{const v=t-st;cam(1.5+.4*ease(v/2.5),540,700,0,1,t);floorView(t,{fy:520,drip:t,puddle:eo(v/2)});shot('6b',st)}}
  else if(i===7){cam(1+.04*u/6,540,960,0,0,t);
    cardShot(t,u,2,'НЕ ДЫШИ',()=>{ctx.fillStyle='#0a0a0c';ctx.fillRect(110,450,860,880);
      ctx.fillStyle='#050506';rr(250,560,580,360,30);ctx.fill();ctx.strokeStyle='#3a3e42';ctx.lineWidth=10;ctx.stroke();
      const n=t<wt(7,9)?'12':'13';led(540,745,260,n,n==='13'?RED:'#ff8a1a',{gb:50});
      txt('МАКСИМУМ: 12 ЭТАЖ',540,1040,52,'#f6cc4c');txt('БОЛЬШЕ — НЕ ДЫШИ',540,1220,62,RED,{glow:RED,gb:20})});shot('7',s0)}
  else if(i===8){const [k,st]=sub(t,[wt(8,2)-.1,wt(8,3)-.1]);
    if(k!==1){const v=t-(st??s0);cam(2.3+.2*ease(v/2),540,478,0,1,t);lift(t,{flick:k===2});shot('8'+k,st??s0)}
    else{const v=t-st;cam(1.25,540,960,0,2,t);bgfill('#1a1d21');rglow(540,300,900,'rgba(190,220,255,.15)');hero({x:540,y:1000,s:2.1,mood:'fear',look:[0,1],sweat:t,tremble:t});shot('8b',st)}}
  else if(i===9){cam(2.4+.8*eo(u/.8),540,478,Math.sin(u*30)*.01*clamp(1-u),6*clamp(1-u),t);lift(t,{floor:13,flick:1});shade(.2,'120,0,10');shot('9',s0)}
  else if(i===10){cam(1+.04*u/6,540,960,0,0,t);
    cardShot(t,u,3,'МОЛЧИ',()=>{ctx.fillStyle='#ebe6d8';ctx.fillRect(110,450,860,880);
      ctx.fillStyle='#c84a5a';ctx.beginPath();ctx.ellipse(540,800,230,110,0,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=10;ctx.stroke();ctx.beginPath();ctx.moveTo(320,800);ctx.lineTo(760,800);ctx.stroke();
      ctx.save();ctx.translate(540,800);for(const r of[.35,-.35]){ctx.save();ctx.rotate(r);ctx.fillStyle='#d8d0b8';rr(-280,-38,560,76,8);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=4;ctx.stroke();ctx.restore()}ctx.restore();
      txt('«КАКОЙ ТЕБЕ ЭТАЖ?»',540,1050,58,INK,{it:1});txt('НЕ ОТВЕЧАЙ',540,1220,66,RED)});shot('10',s0)}
  else if(i===11){const [k,st]=sub(t,[wt(11,5)-.1]);
    if(!k){cam(1.3+.15*ease(u/2),560,980,0,2,t);bgfill('#14181d');rglow(540,600,900,'rgba(190,220,255,.15)');
      ctx.save();ctx.fillStyle='#0b0507';const p=eo(u/2);ctx.beginPath();ctx.moveTo(W+200,200);ctx.quadraticCurveTo(lerp(1200,860,p),700,lerp(1200,900,p),1500);ctx.lineTo(W+200,1700);ctx.fill();ctx.restore();
      hero({x:480,y:1000,s:2.0,mood:'fear',look:[.9,0],sweat:t,tremble:t});
      for(let j=0;j<4;j++){const ph=((u*.6+j*.25)%1);ctx.fillStyle=`rgba(220,235,255,${.35*(1-ph)})`;ctx.beginPath();ctx.ellipse(lerp(900,700,ph),880+j*30,60+80*ph,40+40*ph,0,0,7);ctx.fill()}shot('11a',s0)}
    else{const v=t-st;cam(1.15+.15*ease(v/2),600,900,0,1.5,t);bgfill('#0a0709');rglow(760,760,700,'rgba(150,20,40,.35)');
      person({x:770,y:760,s:1.7,mood:'creepy',woman:1,glow:1,grinW:120,grinD:100,look:[-.8,.2]});hero({x:380,y:1150,s:1.8,mood:'fear',look:[.4,0],sweat:t,tremble:t});shot('11b',st)}}
  else if(i===12){const [k,st]=sub(t,[wt(12,4)-.1]);
    if(!k){cam(1.3+.25*ease(u/2),540,980,0,2,t);bgfill('#1a0508');rglow(540,960,900,`rgba(220,20,40,${.25+.2*Math.sin(t*7)})`);
      hero({x:540,y:1000,s:2.1,mood:'neutral',look:[0,.6],tremble:t,sweat:t});ctx.fillStyle='rgba(255,70,90,.35)';for(const kk of[-1,1]){ctx.beginPath();ctx.ellipse(540+kk*2.1*112,1000+2.1*70,2.1*40,2.1*26,0,0,7);ctx.fill()}shot('12a',s0)}
    else{const v=t-st;cam(1.05+.1*ease(v/2),540,1000,0,1,t);lift(t,{open:eo(v/1.2),floor:13,beyond:()=>corridor(t,{light:.8})});shot('12b',st)}}
  else if(i===13){const [k,st]=sub(t,[wt(13,4)-.1,wt(13,6)-.1]);
    if(!k){cam(1.0+.15*ease(u/2.5),540,900,0,1,t);corridor(t,{light:.9});shot('13a',s0)}
    else if(k===1){const v=t-st;cam(1.05+.12*ease(v/1.5),540,900,0,1,t);bgfill('#22302a');ctx.fillStyle='#4a2f20';rr(290,380,500,1180,10);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=12;ctx.stroke();
      ctx.fillStyle='#c9a646';ctx.beginPath();ctx.arc(720,1000,24,0,7);ctx.fill();ctx.fillStyle='#d8d0b8';rr(440,520,200,110,10);ctx.fill();ctx.stroke();txt('36',540,577,72,INK);
      ctx.fillStyle='#1d1a17';ctx.fillRect(-200,1560,W+400,500);shot('13b',st)}
    else{const v=t-st,turn=eo((v-1.6)/1);cam(1.4+.5*ease(v/3.5),540,900,0,1,t);
      corridor(t,{light:.9,extra:(pr)=>{const p=pr(.0,.2,3);person({x:p[0],y:p[1]-90,s:.5,mood:turn>.5?'creepy':'neutral',look:[lerp(-1,0,turn),0],grinW:120,grinD:100,glow:turn>.5});
        ctx.save();ctx.strokeStyle='#e6c84a';ctx.lineWidth=7;ctx.beginPath();ctx.arc(p[0]+95,p[1]+130,18,0,7);ctx.stroke();ctx.fillStyle='#e6c84a';ctx.fillRect(p[0]+90,p[1]+145,10,40);ctx.restore()}});shot('13c',st)}}
  else if(i===14||i===15){
    const tB=wt(15,3)-.1,tC=wt(15,6)-.1;
    if(t<tB){const v=t-s0;const sh=i===14?'14':'15a';const st=i===14?s0:S[15]-.15;cam(1.0+.15*ease((t-S[14])/4)+(i===15?.2:0),540,900,0,1,t);bgfill('#3d4145');
      ctx.fillStyle='#1c1f22';rr(170,300,740,1300,30);ctx.fill();ctx.save();rr(200,330,680,1240,20);ctx.clip();ctx.translate(200,330);ctx.scale(680/W,1240/H);
      lift(t,{floor:13,flick:1});if(i===15){ctx.globalAlpha=eo((t-S[15])/1.2);person({x:540,y:900,s:1.9,mood:'grin',woman:1,glow:1});ctx.globalAlpha=1}
      ctx.restore();const g=ctx.createLinearGradient(200,330,880,1570);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.4,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(200,330,680,1240);
      ctx.strokeStyle='#9aa0a6';ctx.lineWidth=20;rr(185,315,710,1270,26);ctx.stroke();shot(sh,st)}
    else if(t<tC){const v=t-tB;cam(1.0+.1*ease(v/2),540,1100,0,1,t);bgfill('#0d0710');rglow(540,1100,900,'rgba(160,20,40,.35)');person({x:540,y:700,s:2.4,mood:'grin',woman:1,glow:1});shot('15b',tB)}
    else{const v=t-tC;cam(1.05+.35*ease(v/3),540,900,0,1,t);bgfill('#08050a');person({x:540,y:900,s:2.6,mood:'creepy',woman:1,grinW:110+40*eo(v/1.5),grinD:90+40*eo(v/1.5),glow:1,look:[0,.3]});shot('15c',tC)}}
  else{cam(1.03+.03*u/3,540,960,0,0,t);bgfill('#030205');person({x:540,y:1350,s:1.8,sil:1,grinW:130,grinD:110});shot('16',s0)}
  return {i,u,t};
}
window.BGDRAW=()=>lift(0,{floor:1});
function hud(t,i){
  chip(60,150,190,'03:'+String(Math.min(59,Math.floor(t/1.4))).padStart(2,'0'),'#0b0b12','#fff');
  if(i>=1){const f=floorAt(t);chip(270,150,340,'ЭТАЖ: '+f,f>=13?RED:'#1c2030','#fff')}
  if(i>=4)chip(630,150,330,'ПРАВИЛ: '+(1+(i>=7)+(i>=10)),'#3a2a08','#f6cc4c')}
