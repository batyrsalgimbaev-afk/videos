const W=1080,H=1920,C=document.getElementById('c');let ctx=C.getContext('2d');
const INK='#0c0a12',RED='#e3193a',WH=new Set(D.WH);
const S=D.S,LN=D.LN,NS=D.S.length;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const eo=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
const lerp=(a,b,u)=>a+(b-a)*u;
function hash(n){const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)}
function wt(i,k){let a=[];for(const c of D.WT[i])for(const w of c)a.push(w[1]);return a[Math.min(k,a.length-1)]}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function flick(t,seed=0){const v=Math.sin(t*11.3+seed)*Math.sin(t*5.7+seed*3)*Math.sin(t*2.3);return v>0.82?0.25:1}

/* ---------- characters ---------- */
function person(o){
  const s=o.s,lw=8;ctx.save();ctx.translate(o.x,o.y);ctx.scale(s,s);ctx.rotate(o.rot||0);
  ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=INK;ctx.lineWidth=lw;
  const w=o.woman,sil=o.sil;
  if(o.shadow!==false&&!o.noBody){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,560,190,40,0,0,7);ctx.fill()}
  if(w){ctx.fillStyle=sil?'#020103':'#140910';rr(-185,-175,370,560,170);ctx.fill()}
  if(!o.noBody){
    let g=ctx.createLinearGradient(0,100,0,560);const bc=o.body||(w?['#3b2432','#1c1118']:['#7c8496','#4a5163']);
    g.addColorStop(0,sil?'#050307':bc[0]);g.addColorStop(1,sil?'#020103':bc[1]);
    ctx.fillStyle=g;rr(-160,105,320,470,[130,130,40,40]);ctx.fill();if(!sil)ctx.stroke();
    if(!w&&!sil){ctx.fillStyle=bc[1];rr(-125,92,250,72,36);ctx.fill();ctx.stroke();
      ctx.strokeStyle='#d9dde6';ctx.lineWidth=7;for(const k of[-1,1]){ctx.beginPath();ctx.moveTo(k*38,150);ctx.lineTo(k*44,265);ctx.stroke()}
      ctx.strokeStyle=INK;ctx.lineWidth=lw;
      ctx.fillStyle='rgba(0,0,0,.18)';rr(-90,330,180,110,30);ctx.fill()}
  }
  // head
  if(sil){ctx.fillStyle='#050307'}else{let g=ctx.createRadialGradient(-45,-55,20,0,0,175);
    const sk=w?['#f1e6e6','#cdb9bd']:['#f7d4b8','#d9a985'];g.addColorStop(0,sk[0]);g.addColorStop(1,sk[1]);ctx.fillStyle=g}
  if(!w&&!sil){for(const k of[-1,1]){ctx.beginPath();ctx.arc(k*148,15,34,0,7);ctx.fill();ctx.stroke()}}
  ctx.beginPath();ctx.arc(0,0,152,0,7);ctx.fill();if(!sil)ctx.stroke();
  // hair
  if(!sil){
    ctx.fillStyle=o.hair||(w?'#140910':'#4a3128');
    if(w){ctx.beginPath();ctx.ellipse(0,-62,160,110,0,Math.PI,0);ctx.lineTo(150,-50);ctx.lineTo(-150,-50);ctx.closePath();ctx.fill();
      rr(-182,-70,62,330,30);ctx.fill();rr(120,-70,62,330,30);ctx.fill();}
    else{ctx.beginPath();ctx.ellipse(0,-58,164,112,0,Math.PI*1.03,Math.PI*1.97);
      for(let k=0;k<=7;k++){ctx.lineTo(150-k*300/7,-58+(k%2?30:0))}ctx.closePath();ctx.fill();ctx.stroke()}
  }
  const mood=o.mood||'neutral',bl=o.blink||0,lk=o.look||[0,0];
  for(const k of[-1,1]){
    const ex=k*60,ey=12;
    if(mood==='creepy'||sil){
      ctx.save();if(o.glow||sil){ctx.shadowColor=sil?'#fff':'#000';ctx.shadowBlur=sil?40:0}
      if(sil){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(ex,ey,30,22,k*-.25,0,7);ctx.fill()}
      else{ctx.fillStyle='#030104';ctx.beginPath();ctx.ellipse(ex,ey,44,52,0,0,7);ctx.fill();
        ctx.fillStyle='#fff';ctx.shadowColor='#fff';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(ex+lk[0]*8,ey+lk[1]*8,8,0,7);ctx.fill()}
      ctx.restore();continue}
    if(mood==='sleep'||bl>.85){ctx.beginPath();ctx.arc(ex,ey-8,30,.25,Math.PI-.25);ctx.stroke();continue}
    const big=mood==='fear'?1.18:1,op=1-bl;
    ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(ex,ey,40*big,46*big*op+2,0,0,7);ctx.fill();ctx.lineWidth=6;ctx.stroke();ctx.lineWidth=lw;
    const pr=mood==='fear'?9:mood==='grin'?10:17,tr=o.tremble?Math.sin(o.tremble*80)*3:0;
    ctx.fillStyle=INK;ctx.beginPath();ctx.arc(ex+lk[0]*14+tr,ey+lk[1]*14,pr,0,7);ctx.fill();
    if(pr>12){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex+lk[0]*14-6,ey+lk[1]*14-7,5,0,7);ctx.fill()}
    if(mood==='fear'){ctx.beginPath();ctx.moveTo(ex-34,ey-72+k*12);ctx.lineTo(ex+34,ey-72-k*12);ctx.stroke()}
  }
  if(!sil&&mood!=='creepy'){ctx.fillStyle='rgba(255,110,120,.28)';for(const k of[-1,1]){ctx.beginPath();ctx.ellipse(k*112,70,30,16,0,0,7);ctx.fill()}}
  // mouth
  const my=88;ctx.save();
  if(mood==='grin'||mood==='creepy'||sil){
    const ww=mood==='creepy'||sil?(o.grinW||128):105,dp=mood==='creepy'||sil?(o.grinD||100):70;
    if(o.glow||sil){ctx.shadowColor='#fff';ctx.shadowBlur=sil?50:22}
    ctx.fillStyle='#f6f3e6';ctx.beginPath();ctx.moveTo(-ww,my-18);ctx.quadraticCurveTo(0,my+dp*1.5,ww,my-18);ctx.quadraticCurveTo(0,my+dp*.35,-ww,my-18);ctx.fill();
    ctx.shadowBlur=0;if(!sil)ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle=sil?'#999':INK;
    for(let i=-5;i<=5;i++){const x=i*ww/6;const y1=my-18+dp*.35*(1-(x/ww)**2)+2,y2=my-18+dp*1.5*(1-(x/ww)**2)*.5-2;ctx.beginPath();ctx.moveTo(x,y1);ctx.lineTo(x,y2);ctx.stroke()}
  }else if(mood==='fear'){ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(0,my+12,24,32,0,0,7);ctx.fill()}
  else if(mood==='sleep'){ctx.beginPath();ctx.arc(0,my-5,18,.3,Math.PI-.3);ctx.stroke()}
  else{ctx.beginPath();ctx.moveTo(-26,my+12);ctx.lineTo(26,my+12);ctx.stroke()}
  ctx.restore();
  if(o.sweat){ctx.fillStyle='#9fd8ff';ctx.beginPath();const sy=-70+((o.sweat*40)%90);ctx.moveTo(128,sy-30);ctx.quadraticCurveTo(150,sy,128,sy+14);ctx.quadraticCurveTo(106,sy,128,sy-30);ctx.fill();ctx.lineWidth=4;ctx.stroke()}
  if(w&&!sil&&!o.noBody){ctx.fillStyle=RED;rr(-135,118,270,78,36);ctx.fill();ctx.lineWidth=6;ctx.stroke();
    ctx.fillStyle='#b8122d';ctx.beginPath();ctx.moveTo(40,185);ctx.lineTo(118,185);ctx.lineTo(140,430);ctx.lineTo(62,430);ctx.closePath();ctx.fill();ctx.stroke()}
  ctx.restore();
}

/* ---------- bus interior (camera at front, looking to back) ---------- */
const F=560,VX=540,VY=820;
const P=(X,Y,Z)=>[VX+X*F/Z,VY+Y*F/Z];
function quad(a,b,c,d,fill){ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.lineTo(...d);ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
const ROWS=[2.6,3.6,4.6,5.6,6.6,7.6,8.6,9.6];
function interior(t,o={}){
  const L=o.light??1;
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d2836');g.addColorStop(1,'#0d1119');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);
  const ZN=.45,ZF=11;
  quad(P(-1.6,-1.15,ZN),P(1.6,-1.15,ZN),P(1.6,-1.15,ZF),P(-1.6,-1.15,ZF),'#2a3646');
  g=ctx.createLinearGradient(0,VY,0,H);g.addColorStop(0,'#141821');g.addColorStop(1,'#2b2f3a');
  quad(P(-1.6,1,ZN),P(1.6,1,ZN),P(1.6,1,ZF),P(-1.6,1,ZF),g);quad(P(-.42,1,ZN),P(.42,1,ZN),P(.42,1,ZF),P(-.42,1,ZF),'#2a1c24');
  for(const k of[-1,1]){quad(P(k*1.6,-1.15,ZN),P(k*1.6,1,ZN),P(k*1.6,1,ZF),P(k*1.6,-1.15,ZF),'#1f2a38');
    for(let z=1.6;z<ZF-1;z+=1.25){
      quad(P(k*1.6,-.8,z),P(k*1.6,-.08,z),P(k*1.6,-.08,z+1),P(k*1.6,-.8,z+1),'#03050a');
      if(o.rain){ctx.strokeStyle='rgba(140,170,200,.25)';ctx.lineWidth=2;for(let r=0;r<6;r++){const zz=z+hash(r+z*9)*.9,yy=-.8+((t*.6+hash(r*3+z))%1)*.7;const a=P(k*1.6,yy,zz),b=P(k*1.6,yy+.06,zz+.03);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()}}
      const a=P(k*1.6,-.8,z),b=P(k*1.6,-.08,z+1);ctx.strokeStyle='#5d6b7c';ctx.lineWidth=Math.max(2,10/z);
      ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...P(k*1.6,-.8,z+1));ctx.lineTo(...b);ctx.lineTo(...P(k*1.6,-.08,z));ctx.closePath();ctx.stroke()}}
  // back window
  const bw0=P(-1.2,-.8,ZF),bw1=P(1.2,0,ZF);ctx.fillStyle='#020306';ctx.fillRect(bw0[0],bw0[1],bw1[0]-bw0[0],bw1[1]-bw0[1]);
  // ceiling lights
  for(const k of[-1,1])for(let z=1;z<ZF;z+=1.4){
    const on=(o.offFrom===undefined||z<o.offFrom)?1:0;const fl=L*on*(o.flick?flick(t,z*3+k):1);
    if(fl<.05)continue;ctx.save();ctx.globalAlpha=fl;ctx.shadowColor='#bfe4ff';ctx.shadowBlur=60/z+10;
    quad(P(k*.75,-1.14,z),P(k*1.0,-1.14,z),P(k*1.0,-1.14,z+1.1),P(k*.75,-1.14,z+1.1),'#e6f4ff');ctx.restore();
    ctx.save();ctx.globalAlpha=.07*fl;const c=P(k*.85,-1.1,z+.5);const gg=ctx.createRadialGradient(c[0],c[1],0,c[0],c[1],900/z);gg.addColorStop(0,'#cfe9ff');gg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg;ctx.fillRect(c[0]-900/z,c[1]-900/z,1800/z,1800/z);ctx.restore()}
  // aisle floor lights
  for(let z=1.2;z<ZF;z+=.8)for(const k of[-1,1]){const p=P(k*.33,1,z);ctx.fillStyle=`rgba(255,240,200,${.6*L})`;ctx.beginPath();ctx.arc(p[0],p[1],7/z+1,0,7);ctx.fill()}
  // seats + people far to near
  const order=[...ROWS].reverse();
  for(const z of order){
    const fog=clamp(1-(z-2)/10,.35,1)*(.45+.55*L);ctx.save();
    for(const k of[-1,1]){
      const X=k*1.08,sc=F/z;
      const p=P(X,-.35,z),w=.82*sc,h=.95*sc;
      let g=ctx.createLinearGradient(0,p[1]-h/2,0,p[1]+h/2);g.addColorStop(0,'#3a5aa8');g.addColorStop(1,'#203566');
      ctx.fillStyle=g;rr(p[0]-w/2,p[1]-h*.62,w,h,w*.18);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=Math.max(2,18/z);ctx.stroke();
      ctx.fillStyle='#c3ccda';rr(p[0]-w*.32,p[1]-h*.58,w*.64,h*.14,w*.08);ctx.fill();
      const key=ROWS.indexOf(z)+'_'+k;
      const occ=o.people?o.people(key,z,k):'sleep';
      ctx.save();ctx.beginPath();ctx.rect(-600,-600,2400,p[1]+h*.32+600);ctx.clip();
      if(occ){const ps=.25*sc/150;
        if(occ==='woman'||occ==='womanCreepy')person({x:p[0],y:P(X,-.36,z)[1],s:ps,mood:occ==='woman'?'grin':'creepy',woman:1,glow:L<.6});
        else person({x:p[0]+Math.sin(t*1.1+z+k)*3*ps*10,y:P(X,-.34,z)[1]+Math.sin(t*1.4+z*2+k)*4*ps*10,s:ps,mood:'sleep',hair:['#4a3128','#8a6236','#22222a','#5b2c1f'][(ROWS.indexOf(z)+(k>0?1:0)+3)%4],body:[['#6b7488','#3d4456'],['#566b5a','#33423a'],['#7a5c5c','#4a3535']][(ROWS.indexOf(z)+(k>0?2:0))%3]})}
      ctx.restore();
      g=ctx.createLinearGradient(0,p[1]+h*.25,0,p[1]+h*.6);g.addColorStop(0,'#2c4688');g.addColorStop(1,'#16244a');
      ctx.fillStyle=g;rr(p[0]-w*.55,p[1]+h*.28,w*1.1,h*.36,w*.12);ctx.fill();ctx.stroke();
    }
    // standing figure in aisle at this depth
    if(o.stand&&o.stand.z<=z+.6&&o.stand.z>z-.6){}
    ctx.restore();
    if(o.stand&&o.stand.z>z-1.2&&o.stand.z<=z){standFig(o.stand,t,L)}
    // poles
    if(Math.abs(z-3.6)<.01||Math.abs(z-6.6)<.01)for(const k of[-1,1]){const a=P(k*.58,-1.15,z-.5),b=P(k*.58,1,z-.5);ctx.strokeStyle=`rgba(230,190,70,${.5+.5*fog})`;ctx.lineWidth=26/z;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()}
  }
  if(o.stand&&o.stand.z<=ROWS[0])standFig(o.stand,t,L);
  {const fg=ctx.createRadialGradient(VX,VY-40,0,VX,VY-40,520);fg.addColorStop(0,'rgba(4,6,12,.7)');fg.addColorStop(1,'rgba(4,6,12,0)');ctx.fillStyle=fg;ctx.fillRect(VX-520,VY-560,1040,1040)}
  // hanging handles
  for(let z=1.6;z<ZF;z+=1.6)for(const k of[-1,1]){const sw=Math.sin(t*1.8+z)*.06*(o.brake||1);const a=P(k*.6,-1.15,z),b=P(k*.6+sw,-.92,z);
    ctx.strokeStyle='#8995a6';ctx.lineWidth=Math.max(1.5,8/z);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();ctx.beginPath();ctx.arc(b[0],b[1]+22/z,22/z,0,7);ctx.stroke()}
  if(L<1){ctx.fillStyle=`rgba(0,0,6,${(1-L)*.85})`;ctx.fillRect(-200,-200,W+400,H+400)}
}
function standFig(st,t,L){const sc=F/st.z,p=P(st.x||0,-.7,st.z);
  ctx.save();
  person({x:p[0],y:p[1]+(st.bob||0)*sc*.03,s:.25*sc/150,mood:st.mood||'grin',woman:1,glow:L<.7});ctx.restore()}

/* ---------- exterior ---------- */
function exterior(t,o={}){
  const sp=o.speed??1,X=o.x??0;
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#03050b');g.addColorStop(.55,'#0d1424');g.addColorStop(1,'#05070c');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);
  for(let i=0;i<70;i++){ctx.fillStyle=`rgba(200,215,255,${.2+.5*hash(i)})`;ctx.beginPath();ctx.arc(hash(i*3)*W,hash(i*7)*900,1+hash(i*5)*2,0,7);ctx.fill()}
  ctx.fillStyle='#090d17';ctx.beginPath();ctx.moveTo(-200,1000);for(let x=-200;x<=W+200;x+=60)ctx.lineTo(x,960-60*Math.sin((x+X*.15)*.006)-30*Math.sin((x+X*.15)*.017));ctx.lineTo(W+200,1300);ctx.lineTo(-200,1300);ctx.fill();
  for(let layer=0;layer<2;layer++){const par=layer?1:.45,y0=layer?1180:1060,sz=layer?1.6:1;ctx.fillStyle=layer?'#020306':'#060a12';
    for(let i=-2;i<14;i++){const x=((i*170-X*par)%2380+2380)%2380-300,h=(180+120*hash(i+layer*30))*sz;
      ctx.beginPath();ctx.moveTo(x,y0);for(let s=0;s<4;s++){const yy=y0-h*(s+1)/4,ww=(70-s*15)*sz;ctx.lineTo(x-ww,yy+40*sz);ctx.lineTo(x,yy);ctx.lineTo(x+ww,yy+40*sz)}ctx.lineTo(x,y0);ctx.fill();ctx.fillRect(x-6*sz,y0-10,12*sz,60)}}
  ctx.fillStyle='#0a0c11';ctx.fillRect(-200,1230,W+400,700);ctx.fillStyle='#171a22';ctx.fillRect(-200,1250,W+400,240);
  for(let i=-2;i<12;i++){const x=((i*260-X*1.6)%2860+2860)%2860-400;ctx.fillStyle='#565a48';ctx.fillRect(x,1365,130,12)}
  // bus
  const bx=o.bx??540,by=1095+Math.sin(t*9)*3*sp,tilt=o.tilt||0;ctx.save();ctx.translate(bx,by);ctx.rotate(tilt);
  ctx.save();ctx.globalCompositeOperation='lighter';let hg=ctx.createRadialGradient(-470,110,10,-470,110,520);hg.addColorStop(0,'rgba(255,240,190,.55)');hg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.moveTo(-470,90);ctx.lineTo(-1100,-80);ctx.lineTo(-1100,330);ctx.closePath();ctx.fill();ctx.restore();
  g=ctx.createLinearGradient(0,-180,0,170);g.addColorStop(0,'#41618f');g.addColorStop(1,'#1c2c46');ctx.fillStyle=g;rr(-480,-180,960,330,[60,40,30,30]);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.stroke();
  ctx.fillStyle='#e3193a';ctx.fillRect(-476,40,952,22);
  for(let i=0;i<6;i++){const wx=-420+i*140;ctx.save();ctx.shadowColor='#bfe4ff';ctx.shadowBlur=30;ctx.fillStyle=`rgba(190,226,255,${.85*(o.light??1)})`;rr(wx,-140,118,120,14);ctx.fill();ctx.restore();
    if(hash(i)>.3){ctx.fillStyle='#1a2030';ctx.beginPath();ctx.arc(wx+59,-48,26,Math.PI,0);ctx.fill();ctx.fillRect(wx+33,-48,52,30)}
    ctx.strokeStyle=INK;ctx.lineWidth=6;rr(wx,-140,118,120,14);ctx.stroke()}
  ctx.fillStyle='#bfe4ff';rr(-475,-140,40,150,10);ctx.fill();ctx.fillStyle='#ffeeb0';ctx.beginPath();ctx.arc(-470,100,16,0,7);ctx.fill();
  ctx.fillStyle='#ff2a3c';ctx.shadowColor='#ff2a3c';ctx.shadowBlur=o.brakeLight?50:15;rr(462,40,18,50,6);ctx.fill();ctx.shadowBlur=0;
  for(const wx of[-300,300]){ctx.fillStyle='#07080b';ctx.beginPath();ctx.arc(wx,150,72,0,7);ctx.fill();ctx.fillStyle='#4b5160';ctx.beginPath();ctx.arc(wx,150,34,0,7);ctx.fill();
    ctx.strokeStyle='#22252e';ctx.lineWidth=6;const r=X*.03;for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(wx,150);ctx.lineTo(wx+34*Math.cos(r+k*1.57),150+34*Math.sin(r+k*1.57));ctx.stroke()}}
  ctx.restore();
  if(o.fog){ctx.fillStyle='rgba(120,140,170,.08)';for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(((i*300+t*40)%1600)-200,1230+i*20,400,70,0,0,7);ctx.fill()}}
}

/* ---------- phone ---------- */
let BG=null;
function blurBG(){if(BG)return BG;BG=mk(W,H);const o=ctx;const c2=BG.getContext('2d');
  const save=ctx;window.ctx2=null;return BG}
function phoneShot(t,u,draw,o={}){
  ctx.drawImage(BGB,0,0);ctx.fillStyle='rgba(5,6,12,.55)';ctx.fillRect(-200,-200,W+400,H+400);
  const bz=o.buzz?Math.sin(u*90)*12*clamp(1-u/1.4):0;ctx.save();ctx.translate(bz,0);
  ctx.save();ctx.shadowColor='rgba(120,170,255,.45)';ctx.shadowBlur=120;ctx.fillStyle='#161a28';rr(170,330,740,1430,84);ctx.fill();ctx.restore();
  ctx.strokeStyle='#5b6582';ctx.lineWidth=10;rr(170,330,740,1430,84);ctx.stroke();
  let g=ctx.createLinearGradient(0,350,0,1740);g.addColorStop(0,'#111628');g.addColorStop(1,'#0a0c16');ctx.fillStyle=g;rr(192,352,696,1386,66);ctx.fill();
  ctx.fillStyle='#030306';rr(440,372,200,44,22);ctx.fill();
  ctx.save();rr(192,352,696,1386,66);ctx.clip();draw();ctx.restore();
  for(let i=0;i<4;i++){g=ctx.createLinearGradient(80,0,220,0);g.addColorStop(0,'#d9a985');g.addColorStop(1,'#f7d4b8');ctx.fillStyle=g;rr(88,1220+i*128,130,100,48);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.stroke()}
  g=ctx.createLinearGradient(870,0,1010,0);g.addColorStop(0,'#f7d4b8');g.addColorStop(1,'#d9a985');ctx.fillStyle=g;rr(872,1290,140,440,66);ctx.fill();ctx.stroke();
  ctx.restore();
}
function txt(s,x,y,size,col,o={}){ctx.save();ctx.font=`${size}px ${o.it?'FBI':'FB'}`;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.glow){ctx.shadowColor=o.glow;ctx.shadowBlur=o.gb||30}
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle=INK;ctx.lineJoin='round';ctx.strokeText(s,x,y)}ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.restore()}
function cardShot(t,u,n,title,draw){
  ctx.drawImage(BGB,0,0);ctx.fillStyle='rgba(4,5,10,.72)';ctx.fillRect(-200,-200,W+400,H+400);
  const p=eo(u/.35);ctx.save();ctx.globalAlpha=p;
  if(title){ctx.fillStyle='rgba(58,42,8,.95)';rr(110,300,860,96,48);ctx.fill();ctx.strokeStyle='#f2c440';ctx.lineWidth=5;ctx.stroke();
  ctx.fillStyle='#f2c440';ctx.beginPath();ctx.arc(170,348,26,0,7);ctx.fill();txt('!',170,350,40,'#3a2a08');
  txt(`ПРАВИЛО ${n} · ${title}`,560,350,50,'#f6cc4c');}
  ctx.translate(540,890);ctx.scale(.86+.14*p,.86+.14*p);ctx.translate(-540,-890);
  ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=60;ctx.fillStyle='#ebe6d8';rr(110,450,860,880,44);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle=RED;ctx.lineWidth=12;ctx.stroke();ctx.save();rr(110,450,860,880,44);ctx.clip();draw();ctx.restore();ctx.restore();
}

/* ---------- camera ---------- */
let SHOT='',SHOT0=0;
function shot(id,t0){if(id!==SHOT){SHOT=id}SHOT0=t0}
function cam(z,cx,cy,rot,shake,t){const hx=(Math.sin(t*1.7)+.5*Math.sin(t*3.9))*shake,hy=(Math.cos(t*1.3)+.5*Math.sin(t*2.9))*shake;
  ctx.setTransform(1,0,0,1,0,0);ctx.translate(540,960);ctx.rotate(rot||0);ctx.scale(z,z);ctx.translate(-cx+hx,-cy+hy)}
function seat(t){for(let i=S.length-1;i>=0;i--)if(t>=S[i]-.15)return i;return 0}
const END0=S[NS-1]+LN[NS-1]+.35;
// generic hand (palm toward viewer)
function hand(x,y,s,rot=0,col=['#f7d4b8','#d9a985']){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.strokeStyle=INK;ctx.lineWidth=7;ctx.lineJoin='round';
  const g=ctx.createLinearGradient(0,-120,0,90);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);ctx.fillStyle=g;
  for(const [fx,fl,fa] of[[-48,95,-.12],[-16,118,-.04],[16,122,.03],[47,100,.12]]){ctx.save();ctx.translate(fx,-40);ctx.rotate(fa);rr(-15,-fl,30,fl+20,15);ctx.fill();ctx.stroke();ctx.restore()}
  ctx.save();ctx.translate(-70,20);ctx.rotate(-.7);rr(-15,-70,30,85,15);ctx.fill();ctx.stroke();ctx.restore();
  rr(-68,-55,136,135,40);ctx.fill();ctx.stroke();rr(-45,75,90,80,10);ctx.fill();ctx.restore()}
function shade(a,col='0,0,6'){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(${col},${a})`;ctx.fillRect(0,0,W,H);ctx.restore()}
function bgfill(c){ctx.fillStyle=c;ctx.fillRect(-400,-400,W+800,H+800)}
function rglow(x,y,r,c){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
function typed(lines,u,dur){const tot=lines.reduce((a,l)=>a+l.length,0),n=Math.floor(tot*clamp(u/dur));let k=0;return lines.map(l=>{const p=l.slice(0,clamp(n-k,0,l.length));k+=l.length;return p})}
// LED digits panel
function led(x,y,s,str,col=RED,o={}){ctx.save();ctx.font=`${s}px FB`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(255,40,60,.08)';ctx.fillText('88',x,y);ctx.shadowColor=col;ctx.shadowBlur=o.gb||40;ctx.fillStyle=col;ctx.fillText(str,x,y);ctx.restore()}

/* ---------- overlay ---------- */
let BGB,GRAIN=[];
function ctxSwap(c,fn){const o=ctx;ctx=c;try{fn()}finally{ctx=o}}
function prep(){
  BGB=mk(W,H);const c2=BGB.getContext('2d');const tmp=mk(W,H);const tctx=tmp.getContext('2d');
  ctxSwap(tctx,()=>{ctx.setTransform(1,0,0,1,0,0);(window.BGDRAW||(()=>interior(0,{})))()});
  c2.filter='blur(14px) brightness(.7)';c2.drawImage(tmp,0,0);
  for(let k=0;k<4;k++){const g=mk(540,960),gc=g.getContext('2d'),id=gc.createImageData(540,960);for(let j=0;j<id.data.length;j+=4){const v=128+(Math.random()-.5)*110;id.data[j]=id.data[j+1]=id.data[j+2]=v;id.data[j+3]=255}gc.putImageData(id,0,0);GRAIN.push(g)}
}
function post(n,t,info){
  ctx.setTransform(1,0,0,1,0,0);
  const sp=t-SHOT0;if(sp<.12&&t>.2){ctx.fillStyle=`rgba(0,0,0,${.75*(1-sp/.12)})`;ctx.fillRect(0,0,W,H)}
  for(const [g0,gd] of GL)if(t>=g0&&t<g0+gd){const tmp=post.tmp||(post.tmp=mk(W,H));const tc=tmp.getContext('2d');tc.clearRect(0,0,W,H);tc.drawImage(C,0,0);
    const k=Math.round(34*(1-(t-g0)/gd));ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=.55;
    ctx.filter='sepia(1) saturate(8) hue-rotate(-40deg)';ctx.drawImage(tmp,k,0);ctx.filter='sepia(1) saturate(8) hue-rotate(160deg)';ctx.drawImage(tmp,-k,0);ctx.restore();ctx.filter='none';
    for(let j=0;j<7;j++){const y=Math.floor(hash(n*7+j)*H),h=20+hash(n*3+j)*110,dx=(hash(n*5+j)-.5)*200;ctx.drawImage(tmp,0,y,W,h,dx,y,W,h)}}
  let g=ctx.createRadialGradient(540,960,350,540,960,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.78)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  if(WH.has(info.i)||info.i===NS){const b=.5+.5*Math.cos(((t%.9)/.9)*Math.PI*2);g=ctx.createRadialGradient(540,960,420,540,960,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(170,0,20,${.25+.3*b})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.35;ctx.drawImage(GRAIN[n%4],0,0,W,H);ctx.restore();
  const i=info.i;
  if(i<NS){hud(t,i);captions(t,i)}
  else{ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,W,H);const p=eo((t-END0)/.5);ctx.save();ctx.translate(540,700);ctx.scale(1.4-.4*p,1.4-.4*p);txt('ЧАСТЬ 2?',0,0,170,'#cdff3c',{stroke:14,glow:'#cdff3c',gb:30});ctx.restore();
    END_TXT.forEach((l,k)=>txt(l,540,880+k*70,52,'#fff',{stroke:8}))}
}
function chip(x,y,w,s,bg,fg){ctx.fillStyle=bg;rr(x,y,w,82,22);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=2;ctx.stroke();txt(s,x+w/2,y+43,40,fg)}
function captions(t,i){
  if(t>S[i]+LN[i]+.45)return;let ch=null;for(const c of D.WT[i])if(c[0][1]<=t+.03)ch=c;if(!ch)return;
  const wh=WH.has(i),f0=wh?68:74,font=s=>`${s}px ${wh?'FBI':'FB'}`;
  const ws=ch.map(w=>w[0].toUpperCase());let f=f0;ctx.font=font(f);const sp=()=>ctx.measureText(' ').width;
  let tot=()=>ws.reduce((a,w)=>a+ctx.measureText(w).width,0)+sp()*(ws.length-1);while(tot()>960){f-=3;ctx.font=font(f)}
  let x=540-tot()/2;let act=0;ch.forEach((w,k)=>{if(k===0||w[1]<=t+.03)act=k});
  const ci=t-ch[0][1],enter=eo(ci/.18);
  ws.forEach((w,k)=>{ctx.font=font(f);const bw=ctx.measureText(w).width;const pop=k===act?1+.1*clamp(1-(t-ch[act][1])/.15):1;
    const col=k===act?(wh?'#ff4a62':'#d4ff3c'):(k<act?(wh?'#f3d6da':'#fff'):(wh?'#8a7076':'#8b8f9c'));
    ctx.save();ctx.translate(x+bw/2,1490+(1-enter)*30);ctx.scale(pop,pop);ctx.globalAlpha=enter;
    txt(w,0,0,f,col,{stroke:14,it:wh,glow:k===act?(wh?'rgba(255,40,70,.8)':'rgba(200,255,60,.5)'):null,gb:20});ctx.restore();x+=bw+sp()*1.15})}
function render(n){const t=n/30;ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  const info=scene(t);ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;post(n,t,info);return C.toDataURL('image/jpeg',.9)}
window.READY=document.fonts.load('70px FB').then(()=>document.fonts.load('70px FBI')).then(()=>{prep();return true});
