/* 2D cartoon characters (white round heads, stick limbs) drawn into sprite canvases */
const OL='#141414';
function charCanvas(){return cvs(512,768)}
function drawChar(cv,c,s={}){
  const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,512,768);g.setTransform(2,0,0,2,0,0);const br=1+.018*Math.sin((s.t||0)*2.6+(c.seed||0));g.translate(128,370);g.scale(1/br,br);g.translate(-128,-370);g.lineCap='round';g.lineJoin='round';
  const shadow=c.shadow;const ink=shadow?'#000':OL;
  const bob=(s.bob||0);const wk=s.walk||0;const sw=Math.sin(wk*Math.PI*2);
  g.save();g.translate(0,bob);
  // legs
  g.strokeStyle=ink;g.lineWidth=7;
  for(const k of[-1,1]){const fx=128+k*18+(s.walk!==undefined?k*sw*16:0),fy=362-(s.walk!==undefined?Math.max(0,-k*sw)*10:0);
    g.beginPath();g.moveTo(128+k*14,286);g.lineTo(fx,fy);g.stroke();g.fillStyle=ink;g.beginPath();g.ellipse(fx+k*6,fy+5,17,9,0,0,7);g.fill()}
  if(shadow){for(let i=0;i<14;i++){const ph=((s.t||0)*.6+i/14)%1;g.fillStyle=`rgba(0,0,0,${.35*(1-ph)})`;g.beginPath();g.arc(128+Math.sin(i*2.3+(s.t||0))*60*ph+ (i%2?30:-30)*ph,330-ph*260,18+ph*30,0,7);g.fill()}}
  // body / coat
  const coat=shadow?'#050505':c.coat;
  g.fillStyle=coat;g.strokeStyle=ink;g.lineWidth=6;g.beginPath();g.moveTo(92,180);g.quadraticCurveTo(128,166,164,180);g.lineTo(176,292);g.quadraticCurveTo(128,302,80,292);g.closePath();g.fill();g.stroke();
  if(!shadow){g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.moveTo(128,178);g.lineTo(176,292);g.quadraticCurveTo(150,298,128,300);g.closePath();g.fill();
    if(c.vest){g.fillStyle=c.vest;g.beginPath();g.moveTo(112,182);g.lineTo(144,182);g.lineTo(138,286);g.lineTo(118,286);g.closePath();g.fill()}
    g.fillStyle='#f4efe4';g.beginPath();g.moveTo(112,176);g.lineTo(128,198);g.lineTo(144,176);g.closePath();g.fill();g.lineWidth=3;g.stroke();
    if(c.scarf){g.fillStyle=c.scarf;g.beginPath();g.ellipse(128,182,34,11,0,0,7);g.fill();g.lineWidth=4;g.stroke();g.fillRect(140,184,12,40);g.strokeRect(140,184,12,40)}
    g.fillStyle=OL;for(let i=0;i<3;i++){g.beginPath();g.arc(128,214+i*24,3.5,0,7);g.fill()}}
  // arms
  const pose=s.pose||'down';const sh=[[96,192],[160,192]];let hands;
  if(pose==='down')hands=[[84,268],[172,268]];
  else if(pose==='wave'){const a=Math.sin((s.t||0)*12)*16;hands=[[84,268],[196+a*.3,108+Math.abs(a)*.3]]}
  else if(pose==='hold')hands=[[112,238],[146,236]];
  else if(pose==='table')hands=[[96,250],[160,250]];
  else if(pose==='shrug')hands=[[52,196],[204,196]];
  else if(pose==='point')hands=[[84,268],[222,170]];
  else if(pose==='up')hands=[[60,110],[196,110]];
  else if(pose==='face')hands=[[110,150],[146,150]];
  g.strokeStyle=ink;g.lineWidth=7;
  for(let k=0;k<2;k++){g.beginPath();g.moveTo(...sh[k]);const m=[(sh[k][0]+hands[k][0])/2+(k?8:-8),(sh[k][1]+hands[k][1])/2+6];g.quadraticCurveTo(m[0],m[1],...hands[k]);g.stroke()}
  // held object
  const obj=s.obj;
  if(obj==='mug'){g.fillStyle='#f2f2f2';g.strokeStyle=OL;g.lineWidth=4;g.fillRect(118,222,26,26);g.strokeRect(118,222,26,26);g.beginPath();g.arc(146,234,7,-1.4,1.4);g.stroke();
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;for(let i=0;i<2;i++){const p=((s.t||0)*.8+i*.5)%1;g.globalAlpha=1-p;g.beginPath();g.moveTo(126+i*10,218-p*30);g.quadraticCurveTo(120+i*10,205-p*30,128+i*10,195-p*30);g.stroke()}g.globalAlpha=1}
  if(obj==='cards'){for(let i=0;i<4;i++){g.save();g.translate(130,226);g.rotate(-.4+i*.25);g.fillStyle='#fff';g.strokeStyle=OL;g.lineWidth=3;g.fillRect(-9,-30,18,28);g.strokeRect(-9,-30,18,28);g.fillStyle=i%2?'#d22':'#111';g.beginPath();g.arc(0,-18,4,0,7);g.fill();g.restore()}}
  if(obj==='horn'){g.strokeStyle='#8a6a1a';g.lineWidth=12;g.beginPath();g.moveTo(132,146);g.quadraticCurveTo(170,120,214,96);g.stroke();g.strokeStyle='#f0c040';g.lineWidth=7;g.stroke();g.fillStyle='#f0c040';g.strokeStyle=OL;g.lineWidth=4;g.beginPath();g.moveTo(206,86);g.lineTo(236,60);g.lineTo(246,92);g.closePath();g.fill();g.stroke()}
  if(obj==='pick'){g.save();g.translate(150,236);g.rotate(s.swing||-.5);g.strokeStyle=OL;g.lineWidth=12;g.beginPath();g.moveTo(-30,40);g.lineTo(40,-110);g.stroke();g.strokeStyle='#8a5a2a';g.lineWidth=7;g.stroke();
    g.fillStyle='#8a8a94';g.strokeStyle=OL;g.lineWidth=5;g.beginPath();g.moveTo(-20,-140);g.quadraticCurveTo(40,-130,100,-92);g.lineTo(96,-84);g.quadraticCurveTo(40,-112,-16,-124);g.closePath();g.fill();g.stroke();g.restore()}
  if(obj==='lantern'){g.fillStyle='#ffd45a';g.shadowColor='#ffcc33';g.shadowBlur=30;g.fillRect(118,226,24,30);g.shadowBlur=0;g.strokeStyle=OL;g.lineWidth=4;g.strokeRect(118,226,24,30);g.beginPath();g.moveTo(122,226);g.quadraticCurveTo(130,210,138,226);g.stroke()}
  if(obj==='paper'){g.fillStyle='#f3ead2';g.strokeStyle=OL;g.lineWidth=3;g.fillRect(108,206,46,56);g.strokeRect(108,206,46,56);g.fillStyle='#777';for(let i=0;i<5;i++)g.fillRect(114,216+i*9,34,3)}
  for(const h of hands){g.fillStyle=shadow?'#000':'#f7f3ea';g.strokeStyle=ink;g.lineWidth=4;g.beginPath();g.arc(h[0],h[1],9,0,7);g.fill();g.stroke()}
  // head
  g.save();g.translate(128,180);g.rotate(s.tilt||0);g.translate(-128,-180);
  const hy=104;const sk=shadow?'#030303':(s.sick?'#e3f0c8':(c.skin||'#f8f5ee'));
  g.fillStyle=sk;g.strokeStyle=ink;g.lineWidth=7;g.beginPath();g.arc(128,hy,76,0,7);g.fill();g.stroke();
  if(!shadow){g.fillStyle='rgba(0,0,0,.07)';g.beginPath();g.arc(128,hy,76,-.6,1.9);g.arc(108,hy-14,60,1.9,-.6,true);g.fill()}
  // face
  const mood=s.mood||'neutral',lk=s.look||[0,0];
  const ex=[102,154],ey=hy+2;
  if(shadow){g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=18;for(const x of ex){g.beginPath();g.ellipse(x+lk[0]*6,ey,13,9,0,0,7);g.fill()}g.shadowBlur=0;
    if(s.grin){g.fillStyle='#ddd';g.beginPath();g.moveTo(92,hy+40);g.quadraticCurveTo(128,hy+72,164,hy+40);g.quadraticCurveTo(128,hy+52,92,hy+40);g.fill()}}
  else{
    const closed=mood==='sleep'||mood==='laugh'||mood==='happy'||(s.blink||0)>.5;
    for(const x of ex){
      if(s.hollow){g.fillStyle='#0a0a0a';g.beginPath();g.ellipse(x,ey+2,13,17,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(x+3,ey-4,2.5,0,7);g.fill();continue}
      if(closed){g.strokeStyle=OL;g.lineWidth=5;g.beginPath();if(mood==='sleep')g.moveTo(x-13,ey+2),g.lineTo(x+13,ey+2);else g.arc(x,ey+8,12,Math.PI*1.15,Math.PI*1.85);g.stroke();continue}
      const big=mood==='scared'?1.25:1;g.fillStyle='#fff';g.strokeStyle=OL;g.lineWidth=4;g.beginPath();g.ellipse(x,ey,14*big,18*big,0,0,7);g.fill();g.stroke();
      const pr=mood==='scared'?5:8;g.fillStyle=OL;g.beginPath();g.arc(x+lk[0]*6,ey+lk[1]*6+2,pr,0,7);g.fill();
      if(mood==='tired'||mood==='sick'||mood==='smug'){g.fillStyle=sk;g.beginPath();g.rect(x-17,ey-22,34,mood==='smug'?18:20);g.fill();g.strokeStyle=OL;g.lineWidth=4;g.beginPath();g.moveTo(x-15,ey-3+(mood==='smug'?-4:0));g.lineTo(x+15,ey-3+(mood==='smug'?-4:0));g.stroke()}}
    // brows
    g.strokeStyle=OL;g.lineWidth=5;
    if(mood==='scared'||mood==='worried'){g.beginPath();g.moveTo(88,ey-34);g.lineTo(112,ey-40);g.moveTo(168,ey-34);g.lineTo(144,ey-40);g.stroke()}
    else if(mood==='angry'||mood==='smug'){g.beginPath();g.moveTo(88,ey-34);g.lineTo(114,ey-26);g.moveTo(168,ey-34);g.lineTo(142,ey-26);g.stroke()}
    if(c.glasses){g.strokeStyle=OL;g.lineWidth=5;g.fillStyle='rgba(200,230,255,.25)';for(const x of ex){g.beginPath();g.arc(x,ey,21,0,7);g.fill();g.stroke()}g.beginPath();g.moveTo(123,ey-2);g.quadraticCurveTo(128,ey-8,133,ey-2);g.stroke()}
    // mustache
    if(c.mustache){g.fillStyle=c.hair||'#5a3a24';g.beginPath();g.ellipse(114,hy+30,16,8,.2,0,7);g.ellipse(142,hy+30,16,8,-.2,0,7);g.fill()}
    if(c.beard){g.fillStyle=c.hair||'#5a3a24';g.beginPath();g.arc(128,hy+20,62,.25,Math.PI-.25);g.quadraticCurveTo(128,hy+100,186,hy+42);g.fill()}
    // mouth
    const my=hy+44;g.strokeStyle=OL;g.lineWidth=5;g.fillStyle='#5a1a1a';
    if(mood==='laugh'){g.beginPath();g.moveTo(102,my-6);g.quadraticCurveTo(128,my+38,154,my-6);g.closePath();g.fill();g.stroke();g.fillStyle='#e26';g.beginPath();g.ellipse(128,my+12,12,6,0,0,7);g.fill()}
    else if(mood==='happy'||mood==='smug'){g.beginPath();g.moveTo(108,my);g.quadraticCurveTo(128,my+16,148,my);g.stroke()}
    else if(mood==='scared'){g.beginPath();g.ellipse(128,my+6,11,15,0,0,7);g.fill();g.stroke()}
    else if(mood==='sleep'){g.beginPath();g.ellipse(128,my+4,7,8,0,0,7);g.stroke()}
    else if(mood==='worried'||mood==='sick'){g.beginPath();g.moveTo(110,my+8);g.quadraticCurveTo(128,my-4,146,my+8);g.stroke()}
    else{g.beginPath();g.moveTo(114,my+4);g.lineTo(142,my+4);g.stroke()}
    if(s.sweat||mood==='sick'){g.fillStyle='#8fd3ff';g.strokeStyle=OL;g.lineWidth=3;const sy=hy-30+((s.t||0)*30%30);g.beginPath();g.moveTo(186,sy-16);g.quadraticCurveTo(198,sy+4,186,sy+8);g.quadraticCurveTo(174,sy+4,186,sy-16);g.fill();g.stroke()}
    if(s.blush){g.fillStyle='rgba(255,90,90,.25)';g.beginPath();g.ellipse(84,hy+26,14,8,0,0,7);g.ellipse(172,hy+26,14,8,0,0,7);g.fill()}
  }
  if(c.noface||s.noface){g.fillStyle=sk;g.beginPath();g.arc(128,hy,71,0,7);g.fill();g.fillStyle='rgba(0,0,0,.08)';g.beginPath();g.ellipse(128,hy+10,40,30,0,0,7);g.fill()}
  if(s.drip){g.fillStyle='#8fd3ff';g.strokeStyle=OL;g.lineWidth=3;for(let i=0;i<3;i++){const y=hy+40+(((s.t||0)*.9+i/3)%1)*90,x=[78,180,104][i];g.beginPath();g.moveTo(x,y-12);g.quadraticCurveTo(x+9,y+4,x,y+7);g.quadraticCurveTo(x-9,y+4,x,y-12);g.fill();g.stroke()}}
  if(c.dirt&&!shadow){g.fillStyle='rgba(40,40,45,.28)';for(let i=0;i<7;i++){g.beginPath();g.ellipse(78+rnd(i*3+c.dirt)*100,hy-10+rnd(i*5+c.dirt)*70,8+rnd(i)*10,5+rnd(i*7)*6,rnd(i)*3,0,7);g.fill()}}
  // hats
  const hat=c.hat;g.strokeStyle=ink;g.lineWidth=6;
  if(hat==='cap'){g.fillStyle=shadow?'#000':c.hatCol||'#3f5f8f';g.beginPath();g.moveTo(54,hy-30);g.quadraticCurveTo(70,hy-110,150,hy-96);g.quadraticCurveTo(200,hy-80,204,hy-34);g.closePath();g.fill();
    if(!shadow){g.save();g.clip();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=7;for(let i=0;i<8;i++){g.beginPath();g.moveTo(60+i*20,hy-120);g.lineTo(52+i*20,hy-20);g.stroke()}g.restore()}
    g.strokeStyle=ink;g.lineWidth=6;g.stroke();g.fillStyle=shadow?'#000':'#222';g.beginPath();g.ellipse(170,hy-32,46,10,-.05,0,7);g.fill();g.stroke()}
  if(hat==='beanie'){g.fillStyle=shadow?'#000':c.hatCol||'#b0392f';g.beginPath();g.arc(128,hy-22,70,Math.PI*1.02,Math.PI*1.98);g.closePath();g.fill();g.stroke();g.fillStyle=shadow?'#000':'#8a2a22';g.fillRect(56,hy-34,144,22);g.strokeRect(56,hy-34,144,22);g.beginPath();g.arc(128,hy-96,12,0,7);g.fill();g.stroke()}
  if(hat==='captain'){g.fillStyle='#1d2a4a';g.beginPath();g.moveTo(58,hy-36);g.lineTo(66,hy-90);g.quadraticCurveTo(128,hy-118,190,hy-90);g.lineTo(198,hy-36);g.closePath();g.fill();g.stroke();g.fillStyle='#f4f4f4';g.beginPath();g.ellipse(128,hy-94,64,16,0,0,7);g.fill();g.stroke();
    g.fillStyle='#111';g.beginPath();g.ellipse(128,hy-34,74,12,0,0,7);g.fill();g.fillStyle='#e8c34a';g.beginPath();g.arc(128,hy-60,10,0,7);g.fill()}

  if(hat==='ushanka'){const fur=shadow?'#000':(c.hatCol||'#6b4a30'),fd=shadow?'#000':'#4a3220';g.fillStyle=fur;
    for(const k of[-1,1]){g.beginPath();g.moveTo(128+k*62,hy-40);g.quadraticCurveTo(128+k*86,hy+10,128+k*70,hy+48);g.quadraticCurveTo(128+k*50,hy+40,128+k*52,hy-10);g.closePath();g.fill();g.stroke()}
    g.beginPath();g.arc(128,hy-30,72,Math.PI*1.05,Math.PI*1.95);g.quadraticCurveTo(128,hy-60,58,hy-52);g.closePath();g.fill();g.stroke();
    g.fillStyle=fd;g.beginPath();g.moveTo(54,hy-36);g.quadraticCurveTo(128,hy-80,202,hy-36);g.quadraticCurveTo(206,hy-14,196,hy-12);g.quadraticCurveTo(128,hy-48,60,hy-12);g.quadraticCurveTo(48,hy-16,54,hy-36);g.fill();g.stroke();
    if(!shadow){g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;for(let i=0;i<12;i++){g.beginPath();g.moveTo(70+i*10,hy-30-Math.sin(i/11*Math.PI)*22);g.lineTo(73+i*10,hy-22-Math.sin(i/11*Math.PI)*22);g.stroke()}}}
  if(hat==='helmet'){g.fillStyle=c.hatCol||'#f2f2f2';g.beginPath();g.arc(128,hy-18,74,Math.PI*1.02,Math.PI*1.98);g.closePath();g.fill();g.stroke();g.fillStyle='#d83a2a';g.fillRect(118,hy-92,20,74);g.beginPath();g.ellipse(128,hy-20,84,10,0,0,7);g.fillStyle=c.hatCol||'#f2f2f2';g.fill();g.stroke()}
  if(hat==='bun'){const hc=c.hatCol||'#5a3420';g.fillStyle=hc;g.beginPath();g.arc(128,hy-4,79,Math.PI*1.0,Math.PI*2.0);g.quadraticCurveTo(200,hy+10,190,hy+40);g.quadraticCurveTo(178,hy-30,128,hy-40);g.quadraticCurveTo(78,hy-30,66,hy+40);g.quadraticCurveTo(56,hy+10,49,hy-4);g.closePath();g.fill();g.stroke();
    g.beginPath();g.arc(128,hy-86,26,0,7);g.fill();g.stroke();if(c.bow){g.fillStyle=c.bow;g.beginPath();g.moveTo(128,hy-62);g.lineTo(100,hy-78);g.lineTo(100,hy-50);g.closePath();g.moveTo(128,hy-62);g.lineTo(156,hy-78);g.lineTo(156,hy-50);g.closePath();g.fill();g.stroke()}}
  if(hat==='wig'||c.wig){const wc=c.wigCol||'#f2eee6';g.fillStyle=wc;g.strokeStyle=ink;g.lineWidth=5;for(const k of[-1,1])for(let i=0;i<2;i++){g.beginPath();g.arc(128+k*70,hy-10+i*34,20,0,7);g.fill();g.stroke()}
    if(hat==='wig'){g.lineWidth=6;g.beginPath();g.arc(128,hy-8,78,Math.PI*1.03,Math.PI*1.97);g.quadraticCurveTo(170,hy-40,128,hy-46);g.quadraticCurveTo(86,hy-40,52,hy-22);g.closePath();g.fill();g.stroke();
      g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.arc(84+i*22,hy-52-Math.sin(i/4*Math.PI)*22,10,Math.PI,0);g.stroke()}}}
  if(hat==='tricorn'){g.fillStyle=shadow?'#000':c.hatCol||'#1e1e24';g.strokeStyle=ink;g.lineWidth=6;g.beginPath();g.moveTo(28,hy-34);g.quadraticCurveTo(70,hy-130,128,hy-112);g.quadraticCurveTo(186,hy-130,228,hy-34);g.quadraticCurveTo(128,hy-70,28,hy-34);g.closePath();g.fill();g.stroke();
    g.strokeStyle='#d8b040';g.lineWidth=5;g.beginPath();g.moveTo(40,hy-40);g.quadraticCurveTo(128,hy-76,216,hy-40);g.stroke()}
  if(hat==='tophat'){g.fillStyle=shadow?'#000':'#18181c';g.strokeStyle=ink;g.lineWidth=6;g.beginPath();g.rect(80,hy-170,96,128);g.fill();g.stroke();g.fillStyle='#8a1a1a';g.fillRect(80,hy-70,96,16);g.fillStyle=shadow?'#000':'#18181c';g.beginPath();g.ellipse(128,hy-42,84,13,0,0,7);g.fill();g.stroke()}
  if(c.lamp&&!shadow){const on=s.lampOff?0:1;g.fillStyle='#3a3a3a';g.strokeStyle=ink;g.lineWidth=5;g.beginPath();g.roundRect(108,hy-66,40,26,6);g.fill();g.stroke();
    g.fillStyle=on?'#fff6c0':'#777';if(on){g.shadowColor='#ffe890';g.shadowBlur=40}g.beginPath();g.arc(128,hy-53,10,0,7);g.fill();g.shadowBlur=0}
  if(hat==='bowler'){g.fillStyle='#2a2a2a';g.beginPath();g.arc(128,hy-40,52,Math.PI,0);g.fill();g.stroke();g.beginPath();g.ellipse(128,hy-38,80,12,0,0,7);g.fill();g.stroke()}
  g.restore();
  if(s.shh){g.fillStyle='#f7f3ea';g.strokeStyle=OL;g.lineWidth=4;g.beginPath();g.roundRect(121,96,14,46,7);g.fill();g.stroke();g.beginPath();g.arc(128,150,13,0,7);g.fill();g.stroke()}
  if(s.zzz){g.fillStyle='#fff';g.strokeStyle=OL;g.lineWidth=5;g.font='900 34px M';for(let i=0;i<3;i++){const p=(((s.t||0)*.5+i/3)%1);g.globalAlpha=1-p;g.strokeText('Z',196+p*30+i*4,70-p*60);g.fillText('Z',196+p*30+i*4,70-p*60)}g.globalAlpha=1}
  g.restore();
}
/* sprite registry */
const CH={
  prof1:{coat:'#2a2a32',hat:'bowler',mustache:1,hair:'#3a2a1a',vest:'#8a6a4a'},prof2:{coat:'#4a3a2a',hat:'none',hair:'#d8d4cc',beard:1,glasses:1,vest:'#c8b890'},stais:{coat:'#3a4a3a',hat:'none',hair:'#2a1a10',mustache:1,glasses:1,vest:'#e0d2b0'},
  lab1:{coat:'#f4f4f0',hat:'none',hair:'#6a4a2a',glasses:1,scarf:'#2a6ab8'},lab2:{coat:'#f4f4f0',hat:'bun',hatCol:'#2a1a10',scarf:'#c83a2a'},
  hip:{coat:'#f0ebe0',hat:'none',hair:'#5a4a3a',beard:1,scarf:'#3a6aa8'},gk2:{coat:'#e8dcc0',hat:'none',hair:'#2a1a10',scarf:'#c8402a'},
  sp1:{coat:'#2a4a7a',hat:'beanie',hatCol:'#c8302a',mustache:1,hair:'#1a1a1a'},sp2:{coat:'#e8e0d0',hat:'cap',hatCol:'#2a2a2a',beard:1,hair:'#3a2a1a'},
  erik:{coat:'#2a5a9a',hat:'none',hair:'#1a1a1a',scarf:'#d8402a'},apa:{coat:'#3a3248',hat:'bun',hatCol:'#ecE8e0',scarf:'#f4f0e6',vest:'#7a2a3a',skin:'#eef0ea'},
  ana:{coat:'#8a3a3a',hat:'bun',hatCol:'#2a1a10',scarf:'#e8d8a0'},
  kate:{coat:'#d86a8a',hat:'bun',hatCol:'#5a3418',bow:'#f4f0e0',scarf:'#f4f0e0'},maggie:{coat:'#3a6aa8',hat:'bun',hatCol:'#3a2210',bow:'#d8302a',scarf:'#f4f0e0'},
  mom:{coat:'#5a4a5a',hat:'bun',hatCol:'#6a5a4a',scarf:'#e8e0d0',vest:'#e8e0d0'},dad:{coat:'#4a3a2a',hat:'none',hair:'#6a5a4a',beard:1,vest:'#8a6a3a'},
  mold:{coat:'#1e1e26',hat:'bun',hatCol:'#9a948c',scarf:'#e8e0d0'},nb1:{coat:'#6a3a2a',hat:'bowler',mustache:1,hair:'#3a2a1a'},nb2:{coat:'#7a6a3a',hat:'bun',hatCol:'#4a2a18',scarf:'#f0e0c0'},
  kd1:{coat:'#6a4a2a',hat:'cap',hatCol:'#3a3a3a',hair:'#3a2418'},kd2:{coat:'#3a5a7a',hat:'cap',hatCol:'#7a2a1a'},kd3:{coat:'#8a5a3a',hat:'none',hair:'#d8b060',scarf:'#c8302a'},
  nurlan:{coat:'#5a6a3a',hat:'ushanka',hatCol:'#5a4030',mustache:1,hair:'#2a1a10',scarf:'#c8a040'},aksakal:{coat:'#3a3a4a',hat:'beanie',hatCol:'#1a1a1a',beard:1,hair:'#ecE8e0',vest:'#6a4a2a'},
  fs1:{coat:'#2a4a6a',hat:'cap',hatCol:'#4a4a4a',mustache:1,hair:'#2a2a2a'},fs2:{coat:'#6a4a2a',hat:'beanie',hatCol:'#7a2a1a'},
  den:{coat:'#2a3a4a',hat:'helmet',hatCol:'#e8e4d8',lamp:1,dirt:3,scarf:'#c83a2a'},brig:{coat:'#3a3a32',hat:'helmet',hatCol:'#f0c030',lamp:1,mustache:1,hair:'#2a1a10',dirt:5},
  mn1:{coat:'#2a2e36',hat:'helmet',hatCol:'#e8e4d8',lamp:1,dirt:7,beard:1,hair:'#3a2a1a'},mn2:{coat:'#34302a',hat:'helmet',hatCol:'#d8d4c8',lamp:1,dirt:9},mn3:{coat:'#2e3640',hat:'helmet',hatCol:'#f0c030',lamp:1,dirt:11,mustache:1,hair:'#5a4a3a'},
  old:{coat:'#4a4e56',hat:'none',hair:'#d8d4cc',beard:1,vest:'#6a6a70'},denup:{coat:'#2a3a4a',hat:'none',hair:'#3a2418',dirt:3,scarf:'#c83a2a'},
  ghost:{coat:'#1a1c20',hat:'helmet',hatCol:'#6a6a60',lamp:1,skin:'#b8c0c4',noface:1},
  vauc:{coat:'#6a2a4a',hat:'wig',vest:'#e0c070',scarf:'#f4efe4'},volt:{coat:'#2a4a7a',hat:'wig',wigCol:'#e8e0cc',vest:'#c8a040'},
  houdin:{coat:'#1a1a22',hat:'none',hair:'#2a1a10',mustache:1,vest:'#a02020'},sci1:{coat:'#2a2a2a',hat:'wig',glasses:1,vest:'#8a7a5a'},sci2:{coat:'#4a3a6a',hat:'tricorn',wig:1,vest:'#e0d0a0'},
  sci3:{coat:'#5a2a1a',hat:'wig',wigCol:'#d8d0c0',mustache:1,hair:'#8a7a6a'},p1:{coat:'#2a5a4a',hat:'tricorn',wig:1},p2:{coat:'#c86a8a',hat:'bun',hatCol:'#e8e0d0',bow:'#4a8ad0'},
  p3:{coat:'#8a4a1a',hat:'tricorn',hatCol:'#3a2a1a',mustache:1,hair:'#3a2a1a'},p4:{coat:'#e0c070',hat:'bun',hatCol:'#6a3a1a',scarf:'#fff'},p5:{coat:'#4a4a8a',hat:'wig'},p6:{coat:'#7a2a2a',hat:'tricorn',wig:1,vest:'#e0c070'},
  thomas:{coat:'#2d5d7a',hat:'cap',hatCol:'#3d5c8c',mustache:1,hair:'#6b4426',vest:'#c9a23a'},
  john:{coat:'#7a4a2a',hat:'beanie',hatCol:'#c0392b',scarf:null,beard:0},
  arthur:{coat:'#3f7a4a',hat:'none',scarf:'#e0b02a'},
  captain:{coat:'#1d2a4a',hat:'captain',beard:1,hair:'#d9d2c4'},
  sailor:{coat:'#e9e6df',hat:'beanie',hatCol:'#2b4f8a'},
  shadow:{shadow:1,coat:'#000'},
  oleg:{coat:'#d8552a',hat:'beanie',hatCol:'#2b4f8a',mustache:1,hair:'#6b4426',scarf:'#e8e2d0'},
  samat:{coat:'#2d5d9a',hat:'ushanka',hatCol:'#7a5636',skin:'#f6eedf'},
  fake:{shadow:1,coat:'#000',hat:'ushanka'},
  rescuer:{coat:'#c8302b',hat:'helmet',vest:'#f0c030'},
  rescuer2:{coat:'#c8302b',hat:'helmet',hatCol:'#f0c030',beard:1,hair:'#3a2a1a'},
  found:{coat:'#8a8a86',hat:'none'},
  briggs:{coat:'#1d2a4a',hat:'captain',beard:1,hair:'#3a2a1a',vest:'#c9a23a'},
  sarah:{coat:'#6a3a5a',hat:'bun',hatCol:'#4a2a18',scarf:'#e8dcc8'},
  sophia:{coat:'#e89aaa',hat:'bun',hatCol:'#c8903a',bow:'#d8304a'},
  dg1:{coat:'#e9e6df',hat:'beanie',hatCol:'#2b4f8a',beard:1,hair:'#6b4426'},
  dg2:{coat:'#2f4f6f',hat:'beanie',hatCol:'#c8402a',mustache:1,hair:'#2a1a10'},
  dg3:{coat:'#8a6a3a',hat:'bowler',scarf:'#3a6a8a'},
  mate:{coat:'#4a4a52',hat:'beanie',hatCol:'#6a6a6a'},
  erlan:{coat:'#d8302a',hat:'cap',hatCol:'#c02a22',vest:'#f0c030'},
  smen:{coat:'#5a6a7a',hat:'beanie',hatCol:'#3a3a3a',mustache:1,hair:'#bdb6aa'},
  pale1:{coat:'#a8302a',hat:'cap',hatCol:'#8a2620',skin:'#cdd6d8',vest:'#b89a30'},
  pale2:{coat:'#a8302a',hat:'none',skin:'#cdd6d8',vest:'#b89a30',mustache:1,hair:'#2a2a2a'},
  vonosten:{coat:'#2a2a32',hat:'bowler',beard:1,hair:'#eeeae2',vest:'#8a6a4a',scarf:null},
  pfungst:{coat:'#5a6a46',hat:'none',hair:'#3a2a1a',glasses:1,vest:'#e0d2b0'},
  b1:{coat:'#6a3a2a',hat:'bowler',mustache:1,hair:'#3a2a1a'},b2:{coat:'#3a4a6a',hat:'cap',hatCol:'#4a4a4a'},b3:{coat:'#8a2a3a',hat:'bun',hatCol:'#6a3a1a',scarf:'#f0e0c0'},
  b4:{coat:'#4a5a3a',hat:'bowler',beard:1,hair:'#8a7a6a'},b5:{coat:'#2a3a4a',hat:'cap',hatCol:'#7a2a1a',mustache:1,hair:'#2a1a10'},b6:{coat:'#a86a3a',hat:'bun',hatCol:'#3a2418'},
  off:{coat:'#3a4a7a',hat:'cap',hatCol:'#2a3a6a',mustache:1,hair:'#d8d0c0',vest:'#d8b040'},circ:{coat:'#a8302a',hat:'bowler',mustache:1,hair:'#1a1a1a',vest:'#f0d060'},
  marat:{coat:'#eeeee6',hat:'none',hair:'#2a1a10',scarf:'#d8302a',mustache:1},
  kid1:{coat:'#f2f2ea',hat:'none',hair:'#3a2418',scarf:'#d8302a'},kid2:{coat:'#f2f2ea',hat:'bun',hatCol:'#c8903a',scarf:'#d8302a',bow:'#fff'},
  kid3:{coat:'#f2f2ea',hat:'cap',hatCol:'#d8302a',scarf:'#d8302a'},kid4:{coat:'#f2f2ea',hat:'none',hair:'#d8b060',scarf:'#d8302a'},
  wet:{coat:'#e4eae8',hat:'none',hair:'#1a2a2a',scarf:'#8a2a2a',skin:'#d6e2e0'},bugler:{coat:'#e8ece8',hat:'none',hair:'#1a1a1a',scarf:'#8a1a1a',skin:'#dfe6e4',noface:1},
  pale3:{coat:'#a8302a',hat:'beanie',hatCol:'#7a2420',skin:'#cdd6d8',vest:'#b89a30'},
};
const SPRC={};
function spr(id,ch,state,pos,h=1.85,o={}){let r=SPRC[id];if(!r){const cv=charCanvas();r=SPRC[id]={cv,tex:null}}
  const hs=(id.charCodeAt(0)*7+id.length*13)%10;if(state.blink===undefined&&state.t!==undefined)state.blink=((state.t+hs*.37)%3.4)<.13?1:0;drawChar(r.cv,Object.assign({seed:hs},CH[ch]),state);if(!r.tex)r.tex=texFromCanvas(r.cv,false);else updTex(r.tex,r.cv);
  SPRITES.push(Object.assign({tex:r.tex,pos,w:h*256/384,h},o))}
