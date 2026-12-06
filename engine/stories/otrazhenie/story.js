/* «Последний автобус. Часть 2» — отражение */
const GL=[[S[7]-.1,.4],[S[10]-.05,.3],[wt(13,5)-.1,.3],[S[15]+.6,.45],[wt(0,5)-.1,.2],[wt(6,8)-.1,.2]];
const END_TXT=['Пиши «+», если хочешь узнать,','как выбраться из стекла'];
function sub(t,ms){let k=0,st=null;ms.forEach((m,j)=>{if(t>=m){k=j+1;st=m}});return [k,st]}
const HERO={mood:'neutral'};
function hero(o){person(Object.assign({x:540,y:960,s:1},o))}

function stop(t,o={}){ // bus stop shelter, right side of exterior
  const x=o.x??800;ctx.save();
  // lamp post + light cone
  ctx.strokeStyle='#2a2f3a';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(x+170,1300);ctx.lineTo(x+170,700);ctx.lineTo(x+90,690);ctx.stroke();
  const fl=o.flick?flick(t,4):1;ctx.save();ctx.globalAlpha=fl;ctx.globalCompositeOperation='lighter';
  const g=ctx.createLinearGradient(0,700,0,1300);g.addColorStop(0,'rgba(255,220,150,.45)');g.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(x+70,700);ctx.lineTo(x+110,700);ctx.lineTo(x+260,1300);ctx.lineTo(x-80,1300);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffe7b0';ctx.beginPath();ctx.ellipse(x+90,702,26,10,0,0,7);ctx.fill();ctx.restore();
  // shelter
  ctx.fillStyle='rgba(120,150,180,.18)';ctx.fillRect(x-150,960,260,330);ctx.strokeStyle='#3b4352';ctx.lineWidth=10;ctx.strokeRect(x-150,960,260,330);
  ctx.fillStyle='#232834';ctx.fillRect(x-175,935,310,34);
  ctx.fillStyle='#1b1f29';ctx.fillRect(x-130,1200,220,20);
  if(o.hero){person({x:x-20,y:1080,s:.24,mood:o.heroMood||'neutral',look:[-1,0]})}
  // sign
  ctx.strokeStyle='#4a5162';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x-215,1300);ctx.lineTo(x-215,880);ctx.stroke();
  ctx.fillStyle='#e6d84a';ctx.beginPath();ctx.arc(x-215,870,44,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.stroke();txt('A',x-215,872,48,INK);
  ctx.restore()}

function doors(t,v,op,o={}){bgfill('#11161f');
  ctx.fillStyle='#d8e6e8';rr(250,380,580,1200,20);ctx.fill();
  const g=ctx.createRadialGradient(540,980,50,540,980,700);g.addColorStop(0,o.dark?'rgba(40,60,70,.9)':'rgba(255,255,255,.9)');g.addColorStop(1,o.dark?'rgba(5,8,12,.9)':'rgba(160,190,200,.2)');ctx.fillStyle=g;rr(250,380,580,1200,20);ctx.fill();
  ctx.fillStyle=o.dark?'rgba(150,170,190,.08)':'rgba(255,255,255,.12)';for(let k=0;k<7;k++){ctx.beginPath();ctx.ellipse(250+((k*190+v*80)%700),1300+Math.sin(k)*120,240,60,0,0,7);ctx.fill()}
  if(o.inside)o.inside();
  for(const k of[-1,1]){const x0=k<0?250:540,dx=k*op*270;ctx.fillStyle='#2b3647';rr(x0+dx,380,290,1200,10);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=10;ctx.stroke();
    ctx.fillStyle='#0a0e15';rr(x0+dx+40,450,210,520,14);ctx.fill();ctx.fillStyle='#e6b84a';ctx.fillRect(x0+dx+(k<0?250:20),700,18,320)}
  ctx.strokeStyle='#59647a';ctx.lineWidth=40;rr(230,360,620,1240,30);ctx.stroke();ctx.fillStyle='#1c2029';ctx.fillRect(-200,1600,W+400,500)}

function glass(t,draw,o={}){ // bus window seen from inside, dark glass with reflection
  bgfill('#16202d');ctx.fillStyle='#010205';rr(110,330,860,1060,80);ctx.fill();
  ctx.save();rr(110,330,860,1060,80);ctx.clip();
  ctx.strokeStyle='rgba(120,140,170,.12)';ctx.lineWidth=3;for(let k=0;k<20;k++){const x=((k*137-t*(o.speed??700))%1000+1000)%1000;ctx.beginPath();ctx.moveTo(x,330+k*55);ctx.lineTo(x+40,330+k*55);ctx.stroke()}
  for(let k=0;k<5;k++){const x=((k*260-t*(o.speed??700)*.6)%1400+1400)%1400-200;rglow(x,1250,120,'rgba(255,200,120,.10)')}
  draw();
  const g=ctx.createLinearGradient(110,330,970,1390);g.addColorStop(0,'rgba(255,255,255,.07)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(.52,'rgba(255,255,255,.05)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(110,330,860,1060);
  ctx.restore();ctx.strokeStyle='#6d7a8c';ctx.lineWidth=28;rr(110,330,860,1060,80);ctx.stroke();ctx.fillStyle='#2a3646';ctx.fillRect(-200,1400,W+400,600);
  ctx.fillStyle='#3a5aa8';rr(-60,1430,560,500,60);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=10;ctx.stroke()}

function busWin(t,draw,o={}){ // exterior close-up of one bus window
  bgfill('#05070c');const g=ctx.createLinearGradient(0,200,0,1700);g.addColorStop(0,'#41618f');g.addColorStop(1,'#1c2c46');ctx.fillStyle=g;ctx.fillRect(-300,150,W+600,1600);
  ctx.fillStyle='#e3193a';ctx.fillRect(-300,1380,W+600,60);
  ctx.save();ctx.shadowColor='#bfe4ff';ctx.shadowBlur=60;ctx.fillStyle='rgba(190,226,255,.9)';rr(150,330,780,920,50);ctx.fill();ctx.restore();
  ctx.save();rr(150,330,780,920,50);ctx.clip();const gg=ctx.createLinearGradient(0,330,0,1250);gg.addColorStop(0,'#cfe6f5');gg.addColorStop(1,'#7c95ab');ctx.fillStyle=gg;ctx.fillRect(150,330,780,920);
  ctx.fillStyle='#3a5aa8';rr(250,700,580,700,80);ctx.fill();draw();
  ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.moveTo(150,330);ctx.lineTo(500,330);ctx.lineTo(150,800);ctx.fill();ctx.restore();
  ctx.strokeStyle=INK;ctx.lineWidth=16;rr(150,330,780,920,50);ctx.stroke();
  for(let k=0;k<3;k++){ctx.fillStyle='rgba(140,170,200,.08)';ctx.beginPath();ctx.ellipse(((k*500+t*60)%1600)-200,1650+k*40,500,90,0,0,7);ctx.fill()}}

function scene(t){
  const i=t>=END0?NS:seat(t),s0=i<NS?S[i]-.15:END0,u=t-s0;
  if(i===0){const [k,st]=sub(t,[wt(0,5)-.12]);
    if(!k){cam(1.08-.06*u/3,540,1000,0,2,t);exterior(t,{x:t*520});shot('0a',s0)}
    else{const v=t-st;cam(1.15+.25*ease(v/2),540,900,0,2,t);bgfill('#0d0710');rglow(540,880,800,'rgba(150,20,40,.4)');
      person({x:540,y:900,s:2.1,mood:v>.9?'creepy':'grin',woman:1,glow:1,grinW:110+30*eo(v/1.5),grinD:90+20*eo(v/1.5)});shot('0b',st)}}
  else if(i===1){const [k,st]=sub(t,[wt(1,3)-.1]);
    if(!k){cam(1+.05*u/3,540,960,0,0,t);
      cardShot(t,u,0,'',()=>{ctx.fillStyle='#ebe6d8';ctx.fillRect(110,450,860,880);ctx.fillStyle=RED;ctx.fillRect(110,450,860,150);txt('ДЕКАБРЬ',540,525,70,'#fff');
        for(let d=0;d<7;d++){const x=240+(d%4)*200,y=760+Math.floor(d/4)*260;txt(String(d+1),x,y,110,INK);const p=eo((u-.25-d*.22)/.2);
          if(p>0){ctx.save();ctx.strokeStyle='rgba(227,25,58,.9)';ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-60,y-60);ctx.lineTo(x-60+120*p,y-60+120*p);ctx.stroke();if(p>=1){ctx.beginPath();ctx.moveTo(x+60,y-60);ctx.lineTo(x-60,y+60);ctx.stroke()}ctx.restore()}}});
      // hide the rule banner of cardShot
      shot('1a',s0)}
    else{const v=t-st;cam(1.25-.1*ease(v/2.5),540,1000,Math.sin(t*9)*.02,4,t);bgfill('#141b28');
      ctx.strokeStyle='rgba(180,200,230,.25)';ctx.lineWidth=6;for(let j=0;j<14;j++){const y=200+j*120,x=((j*233-t*2600)%1600+1600)%1600-300;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+260,y);ctx.stroke()}
      hero({x:540,y:950+Math.abs(Math.sin(t*9))*-40,s:1.9,mood:'fear',sweat:t,look:[.6,0],rot:.08});
      ctx.save();ctx.translate(820,520);ctx.rotate(.15);ctx.fillStyle='#0b0b12';rr(-110,-60,220,120,26);ctx.fill();txt('00:58',0,2,64,'#f6cc4c',{glow:'#f6cc4c',gb:15});ctx.restore();shot('1b',st)}}
  else if(i===2){const [k,st]=sub(t,[wt(2,2)-.1,wt(2,7)-.1]);
    if(!k){cam(1.05+.05*u/2,540,1050,0,1,t);exterior(t,{x:0,bx:-1400,speed:0,fog:1});stop(t,{x:780,hero:1,flick:1});shot('2a',s0)}
    else if(k===1){const v=t-st,p=eo(v/2.4);cam(1.0,540,1050,0,1+2*(1-p),t);exterior(t,{x:(1-p)*900,bx:lerp(-700,330,p),speed:1-p,fog:1,brakeLight:p>.6});stop(t,{x:840,hero:1,heroMood:'fear'});shot('2b',st)}
    else{const v=t-st;cam(1.05+.2*ease(v/2),540,900,0,1,t);bgfill('#05070c');ctx.fillStyle='#1c2c46';rr(80,600,920,600,40);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=14;ctx.stroke();
      ctx.fillStyle='#030306';rr(130,650,820,500,20);ctx.fill();
      ctx.fillStyle='rgba(255,60,40,.06)';for(let y=670;y<1140;y+=16)for(let x=150;x<930;x+=16){ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()}
      const on=v>.15&&(Math.floor(v*8)%9!==4);if(on){led(360,900,420,'0','#ff6a1a',{gb:60});txt('НОЧНОЙ',720,820,70,'#ff6a1a',{glow:'#ff6a1a',gb:25});txt('НИКУДА',720,980,70,'#ff6a1a',{glow:'#ff6a1a',gb:25})}
      shot('2c',st)}}
  else if(i===3){cam(1+.1*ease(u/3),540,1000,0,1,t);
    phoneShot(t,u,()=>{const p=eo((u-.25)/.35);ctx.fillStyle='#262c44';rr(220,430-(1-p)*200,640,190,38);ctx.fill();
      ctx.fillStyle=RED;ctx.beginPath();ctx.arc(290,525-(1-p)*200,40,0,7);ctx.fill();txt('?',290,527-(1-p)*200,52,'#fff');
      txt('НЕИЗВЕСТНЫЙ НОМЕР',350,490-(1-p)*200,38,'#f6cc4c',{align:'left'});txt('тот же номер · 01:00',350,555-(1-p)*200,30,'#9aa2bd',{align:'left'});
      txt('01:00',540,800,150,'rgba(255,255,255,.85)');
      if(u>1.2){ctx.fillStyle='rgba(227,25,58,.85)';rr(300,1000,480,90,45);ctx.fill();txt('ОН СНОВА ПИШЕТ',540,1047,38,'#fff')}},{buzz:1});shot('3',s0)}
  else if(i===4){const me=S[4]+LN[4]-.5;
    if(t<me){cam(1.05+.2*ease(u/LN[4]),540,820,0,1,t);
      phoneShot(t,u,()=>{txt('НЕИЗВЕСТНЫЙ НОМЕР',540,480,40,'#f6cc4c');const L=typed(['Садись.','Иначе она придёт','за тобой САМА.'],u,LN[4]*.8);
        ctx.fillStyle='#283050';rr(220,570,640,420,40);ctx.fill();L.forEach((l,j)=>txt(l,540,660+j*115,j===2?62:54,j===2?RED:'#fff',j===2?{glow:RED,gb:25}:{}));
        if(Math.floor(t*2)%2)txt('печатает...',540,1060,30,'#7a84a6')});shot('4a',s0)}
    else{const v=t-me;cam(1.02+.08*ease(v/2),540,960,0,1,t);doors(t,v,eo(v/.9),{dark:1});shot('4b',me)}}
  else if(i===5){cam(1+.04*u/6,540,960,0,0,t);
    cardShot(t,u,1,'ОТРАЖЕНИЕ',()=>{ctx.fillStyle='#0a0d14';rr(230,520,620,640,40);ctx.fill();ctx.strokeStyle='#6d7a8c';ctx.lineWidth=16;ctx.stroke();
      ctx.save();rr(230,520,620,640,40);ctx.clip();ctx.globalAlpha=.35;hero({x:540,y:800,s:1.05,mood:'neutral'});ctx.restore();
      ctx.save();ctx.shadowColor=RED;ctx.shadowBlur=20;ctx.strokeStyle=RED;ctx.lineWidth=30;ctx.beginPath();ctx.arc(540,840,190,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(406,706);ctx.lineTo(674,974);ctx.stroke();ctx.restore();
      txt('НЕ СМОТРИ В СТЕКЛО',540,1240,60,RED)});shot('5',s0)}
  else if(i===6){const [k,st]=sub(t,[wt(6,2)-.1,wt(6,6)-.1,wt(6,8)-.1]);
    if(!k){const v=ease(u/2);cam(1.5-.4*v,540,lerp(1300,950,v),0,1.5,t);interior(t,{flick:0,people:(key)=>['0_-1','2_1','4_-1','5_1'].includes(key)?'sleep':null});shot('6a',s0)}
    else if(k===1){const v=t-st;cam(1.0+.12*ease(v/2),540,900,0,1,t);glass(t,()=>{ctx.globalAlpha=.22;hero({x:600,y:900,s:1.5,mood:'neutral',look:[-.4,0]});ctx.globalAlpha=1});shot('6b',st)}
    else if(k===2){const v=t-st;cam(1.3,540,980,0,1,t);bgfill('#141a26');ctx.fillStyle='#22345f';rr(20,560,1040,1500,140);ctx.fill();
      const bl=clamp(1-Math.abs(v-.45)/.2);hero({x:540,y:1000,s:1.9,mood:'neutral',blink:bl,look:[-.5,0]});shot('6c',st)}
    else{const v=t-st;cam(1.05+.4*ease(v/2.5),560,880,0,1,t);glass(t,()=>{ctx.globalAlpha=.32;hero({x:600,y:900,s:1.5,mood:'neutral',look:[0,0]});ctx.globalAlpha=1});shot('6d',st)}}
  else if(i===7){cam(1.3+.5*eo(u/1.2),560,880,0,3*clamp(1-u),t);glass(t,()=>{ctx.globalAlpha=.6;rglow(600,900,500,'rgba(255,30,60,.35)');
      hero({x:600,y:900,s:1.5,mood:u>.5?'creepy':'grin',grinW:100+40*eo(u/1),grinD:80+40*eo(u/1),glow:1,look:[0,0]});ctx.globalAlpha=1},{speed:300});shot('7',s0)}
  else if(i===8){cam(1+.04*u/6,540,960,0,0,t);
    cardShot(t,u,2,'ИМЯ',()=>{ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=10;rr(220,540,640,300,60);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(320,830);ctx.lineTo(280,940);ctx.lineTo(420,835);ctx.fill();
      txt('«...ЭТО Я»',540,690,90,INK);
      ctx.save();ctx.translate(540,1060);ctx.strokeStyle=RED;ctx.lineWidth=26;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,90,Math.PI*.1,Math.PI*1.4);ctx.stroke();
      ctx.beginPath();ctx.moveTo(-200,-120);ctx.lineTo(200,120);ctx.stroke();ctx.restore();
      txt('НЕ ОБОРАЧИВАЙСЯ',540,1250,60,RED)});shot('8',s0)}
  else if(i===9){const v=ease(u/(LN[9]+.5));cam(1.05+1.4*v,540,lerp(880,805,v),0,1,t);
    interior(t,{flick:1,light:.75,people:(key)=>['0_-1','2_1','4_-1','5_1'].includes(key)?'sleep':null});
    const p=P(0,-.45,10.3);const ps=.25*(F/10.3)/150;ctx.save();ctx.globalAlpha=eo(u/.8);person({x:p[0],y:p[1],s:ps,sil:1,grinW:90,grinD:70,noBody:0,shadow:false});ctx.restore();shot('9',s0)}
  else if(i===10){cam(1.15+.25*ease(u/1.5),540,960,0,3,t);bgfill('#1a0508');rglow(540,900,900,'rgba(200,20,40,.35)');
    hero({x:540,y:1000,s:2.2,mood:'fear',look:[-.9,0],tremble:t,sweat:t});
    const p=eo((u-.2)/.3);ctx.save();ctx.globalAlpha=p;ctx.translate(60+60*p,520);ctx.fillStyle='rgba(240,236,226,.95)';rr(0,0,560,150,50);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.stroke();
    txt('солнышко... обернись',280,77,44,INK,{it:1});ctx.restore();shot('10',s0)}
  else if(i===11){cam(1+.04*u/6,540,960,0,0,t);
    cardShot(t,u,3,'КАРТА',()=>{ctx.fillStyle='#dfe8d8';ctx.fillRect(110,450,860,880);ctx.strokeStyle='#c6d2c0';ctx.lineWidth=4;for(let k=0;k<9;k++){ctx.beginPath();ctx.moveTo(110,470+k*100);ctx.lineTo(970,500+k*95);ctx.stroke()}
      const pts=[[220,1100],[340,940],[500,960],[640,800],[820,700]];ctx.strokeStyle='#24418f';ctx.lineWidth=18;ctx.lineJoin='round';ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();
      pts.forEach(([x,y],k)=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,26,0,7);ctx.fill();ctx.lineWidth=8;ctx.stroke();txt(String(k+1),x,y+60,34,'#24418f')});
      const p=eo((t-wt(11,6))/.5);if(p>0){ctx.save();ctx.globalAlpha=p;ctx.setLineDash([20,16]);ctx.strokeStyle=RED;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(500,960);ctx.lineTo(720,1150);ctx.stroke();ctx.setLineDash([]);
        ctx.shadowColor=RED;ctx.shadowBlur=30;ctx.fillStyle=RED;ctx.beginPath();ctx.arc(740,1170,40,0,7);ctx.fill();txt('0',740,1172,48,'#fff');ctx.restore()}
      txt('ОСТАНОВКИ НЕТ НА КАРТЕ',540,1260,50,RED)});shot('11',s0)}
  else if(i===12){const [k,st]=sub(t,[wt(12,2)-.1,wt(12,5)-.1]);
    if(!k){const v=u,sp=clamp(1-v/1.6);cam(1.05,540,1000,0,6*(1-sp),t);exterior(t,{x:t*520-((1-sp)**2)*300,speed:sp,tilt:.03*Math.sin(clamp(v/1.6)*Math.PI),brakeLight:1,fog:1});shot('12a',s0)}
    else if(k===1){const v=t-st;cam(1.0+.25*ease(v/2.2),540,760,0,1,t);bgfill('#04060b');rglow(540,500,700,'rgba(120,150,200,.12)');
      ctx.strokeStyle='#4a5162';ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(540,1900);ctx.lineTo(540,600);ctx.stroke();
      const fl=flick(t,7);ctx.save();ctx.globalAlpha=.4+.6*fl;ctx.fillStyle='#e6d84a';rr(250,420,580,360,30);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=10;ctx.stroke();
      txt('ОСТАНОВКА',540,530,72,INK);txt('0',540,680,170,RED);ctx.restore();
      ctx.fillStyle='rgba(120,140,170,.1)';for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(((j*400+t*50)%1600)-200,1500+j*60,500,90,0,0,7);ctx.fill()}shot('12b',st)}
    else{const v=t-st;cam(1.02+.1*ease(v/2),540,960,0,1,t);doors(t,v,1,{dark:1,inside:()=>{ctx.globalAlpha=.9;person({x:540,y:1250+v*20,s:.7,sil:1,grinW:0.1,grinD:0.1});ctx.globalAlpha=1}});shot('12c',st)}}
  else if(i===13){const [k,st]=sub(t,[wt(13,2)-.1,wt(13,7)-.1]);
    if(!k){const v=u;cam(1.02,540,960,0,1,t);doors(t,v,1-eo(v/1.2),{dark:1});shot('13a',s0)}
    else if(k===1){const v=t-st;cam(1.0+.15*ease(v/2),540,1000,0,1,t);exterior(t,{x:0,bx:540,speed:0,fog:1});
      // pale face in 3rd window
      const p=eo(v/1);ctx.save();ctx.beginPath();ctx.rect(540-420+280,1095-140,118,120);ctx.clip();person({x:540-420+280+59,y:1095-80,s:.17,mood:'creepy',grinW:120,grinD:100});ctx.restore();
      rglow(540-420+280+59,1095-80,140*p,'rgba(255,30,60,.4)');shot('13b',st)}
    else{const v=t-st;cam(1.05+.2*ease(v/2.2),540,850,0,1,t);busWin(t,()=>{hero({x:540,y:820,s:1.25,mood:'creepy',grinW:130,grinD:110,glow:1});
      hand(820,900+Math.sin(v*7)*10,.9,Math.sin(v*7)*.35)});shot('13c',st)}}
  else if(i===14){cam(1+.12*ease(u/4),540,980,0,1,t);
    phoneShot(t,u,()=>{txt('НЕИЗВЕСТНЫЙ НОМЕР',540,480,40,'#f6cc4c');const L=typed(['Спасибо,','что поменялся','местами :)'],u-.5,LN[14]*.6);
      ctx.fillStyle='#283050';rr(220,570,640,420,40);ctx.fill();L.forEach((l,j)=>txt(l,540,660+j*115,58,j===2?RED:'#fff',j===2?{glow:RED,gb:25}:{}))},{buzz:1});shot('14',s0)}
  else if(i===15){cam(1.0+.45*eo(u/2.6),540,900,0,u>.8?2:0,t);bgfill('#05070c');
    // you are inside the glass now
    ctx.fillStyle='#020306';rr(110,330,860,1060,80);ctx.fill();ctx.save();rr(110,330,860,1060,80);ctx.clip();
    ctx.globalAlpha=.55;rglow(540,860,600,'rgba(90,130,200,.25)');hero({x:540,y:860,s:1.45,mood:'fear',look:[0,0],tremble:t});
    hand(225,640+Math.sin(t*3)*6,.7,-.25,['#c9b7a8','#9e8a7a']);hand(855,640+Math.sin(t*3+1)*6,.7,.25,['#c9b7a8','#9e8a7a']);ctx.globalAlpha=1;
    const g=ctx.createLinearGradient(110,330,970,1390);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(.5,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(110,330,860,1060);ctx.restore();
    ctx.strokeStyle='#6d7a8c';ctx.lineWidth=28;rr(110,330,860,1060,80);ctx.stroke();
    if(u>1.6){ctx.save();ctx.globalAlpha=eo((u-1.6)/.6);person({x:540,y:1700,s:.9,mood:'creepy',noBody:0,grinW:130,grinD:110,glow:1});ctx.restore()}
    shot('15',s0)}
  else{cam(1.03+.03*u/3,540,960,0,0,t);bgfill('#030205');person({x:540,y:1350,s:1.8,sil:1,grinW:130,grinD:110});shot('16',s0)}
  return {i,u,t};
}
function hud(t,i){
  chip(60,150,190,'01:'+String(Math.min(59,Math.floor(t/1.3))).padStart(2,'0'),'#0b0b12','#fff');
  if(i>=2)chip(270,150,400,'МАРШРУТ: 0',i>=12?RED:'#1c2030','#fff');
  if(i>=5)chip(690,150,330,'ПРАВИЛ: '+(1+(i>=8)+(i>=11)),'#3a2a08','#f6cc4c')}
