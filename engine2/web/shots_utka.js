/* «Утка Вокансона» — реальная тайна-фокус, Париж 1739 / 1844 */
const KEY=new Set(['париж','1739','очереди','утка','туалет','металлическая','вокансон','крыльями','крякает','воду','зерно','глотает','помёт','шоке','переваривает','еду','вольтер','франции','100','лет','1844','робер-уден','фокусник','вскрывает','два','тайника','зелёный','крошки','ничего','заряжали','шоу','поверил','утку']);
function caption(t){if(t>w(107)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…:]/g,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],GRN=['#e8ffd0','#8ad84a','#3a8a1a'],GLD=['#fff6b0','#ffcf3a','#f29a14'],WHT=['#ffffff','#f0f0f0','#c8c8d0'],BLU=['#e0f0ff','#7ab8ff','#2a5ab0'];
let SHOTS=null,LVP=null;
const CUTS=[3,10,15,18,23,27,29,32,35,43,49,55,60,69,75,79,84,88,97,101];
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'P0');CUTS.forEach((i,k)=>add(w(i)-.1,'P'+(k+1)));add(w(107)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],160,560),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function sparkle(p,t,s=1){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;O.save();O.globalCompositeOperation='screen';for(let i=0;i<4;i++){const ph=(t*1.3+i*.25)%1;const a=Math.sin(ph*Math.PI);const x=q[0]+(rnd(i*3+Math.floor(t*1.3))-.5)*160*s,y=q[1]+(rnd(i*7+Math.floor(t*1.3))-.5)*120*s;
  O.fillStyle=`rgba(255,240,180,${a})`;O.beginPath();for(let k=0;k<8;k++){const r=k%2?5:28*a*s;const b=k/8*Math.PI*2;O.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r)}O.fill()}O.restore()}
function dW(dp,h,x,y){return[dp[0]+(x-384)/640*h,dp[1]-h*.06+(640-y)/640*h,dp[2]]}
function grainThrow(t,t0,to){const u=t-t0;if(u<0||u>1.4||!LVP)return;const q=toScr(LVP,to);O.save();for(let i=0;i<26;i++){const p=clamp((u-rnd(i)*.4)/.7);if(p<=0||p>=1)continue;
  const x=lerp(120+rnd(i*3)*80,q[0]+(rnd(i*5)-.5)*60,p),y=lerp(1150,q[1]+20,p)-Math.sin(p*Math.PI)*300;O.fillStyle='#f0c850';O.strokeStyle='#5a3a10';O.lineWidth=2;O.beginPath();O.ellipse(x,y,7,5,p*6+i,0,7);O.fill();O.stroke()}O.restore()}
function letter(t,t0){const u=t-t0;if(u<0)return;const p=eo(u/.4);const L=['Sans le canard','de Vaucanson,','vous n\'auriez rien','qui fît ressouvenir','de la gloire','de la France.'];
  O.save();O.translate(500,640);O.rotate(lerp(.6,.08,p));O.scale(lerp(.25,.72,p),lerp(.25,.72,p));O.globalAlpha=clamp(u/.15);O.shadowColor='rgba(0,0,0,.6)';O.shadowBlur=30;O.fillStyle='#f2e6c8';O.fillRect(-190,-230,380,460);O.shadowBlur=0;
  O.strokeStyle='rgba(120,90,50,.4)';O.lineWidth=2;O.strokeRect(-176,-216,352,432);O.fillStyle='#2a1a3a';O.font='30px CR';O.textAlign='left';const ch=Math.floor(u*22);let n=0,last=[-150,-160];
  for(let i=0;i<L.length;i++){const s=L[i].slice(0,Math.max(0,ch-n));n+=L[i].length;O.fillText(s,-155,-160+i*56);if(s.length)last=[-155+O.measureText(s).width,-160+i*56]}
  O.fillText('— Voltaire',20,190);
  O.save();O.translate(last[0]+10,last[1]-10);O.rotate(-.7+Math.sin(u*30)*.05);O.fillStyle='#f8f8f0';O.strokeStyle='#333';O.lineWidth=2;O.beginPath();O.moveTo(0,0);O.quadraticCurveTo(30,-90,10,-170);O.quadraticCurveTo(-20,-90,0,0);O.fill();O.stroke();O.restore();O.restore()}
function years(t,t0){const u=t-t0;if(u<0)return;const y=Math.round(1739+clamp(u/2.4)*105);O.save();O.translate(360,300);const p=eo(u/.3);O.scale(lerp(1.6,1,p),lerp(1.6,1,p));
  T2(String(y),0,0,150,'#ffe8b0',{stroke:16,sc:'#1a1208',glow:'#ffb040',gb:30});O.restore();
  O.save();O.globalAlpha=.6;O.strokeStyle='#ffd890';O.lineWidth=4;for(let i=0;i<3;i++){const a=u*2+i*2.1;O.beginPath();O.arc(360,300,150+i*16,a,a+1.2);O.stroke()}O.restore()}
function fleur(t,t0){const u=t-t0;if(u<0||u>3)return;for(let i=0;i<40;i++){const x=rnd(i)*720+Math.sin(u*2+i)*30,y=-60+u*(300+rnd(i*3)*260)-rnd(i*5)*300;O.save();O.translate(x,y);O.rotate(Math.sin(u*3+i)*.6);
  O.fillStyle=['#f0c030','#ffffff','#3a6ad0'][i%3];O.strokeStyle='#1a1208';O.lineWidth=2;O.beginPath();O.ellipse(0,-8,5,12,0,0,7);O.ellipse(-9,0,4,9,-.8,0,7);O.ellipse(9,0,4,9,.8,0,7);O.fill();O.stroke();O.fillRect(-9,6,18,4);O.restore()}}
function stamp(txt,t0,t,x,y,cols){const u=t-t0;if(u<0)return;const p=eo(u/.15);O.save();O.translate(x,y);O.rotate(-.18);O.scale(lerp(2.2,1,p),lerp(2.2,1,p));O.globalAlpha=clamp(u/.05)*.92;
  O.strokeStyle=cols[2];O.lineWidth=10;O.font='900 80px M';const wd=O.measureText(txt).width+60;O.strokeRect(-wd/2,-62,wd,124);O.fillStyle=cols[1];O.textAlign='center';O.textBaseline='middle';O.fillText(txt,0,4);O.restore()}
function bigX(t0,t,x=360,y=560,s=1){const u=t-t0;if(u<0)return;const p=eo(u/.18);O.save();O.translate(x,y);O.scale(s*lerp(1.8,1,p),s*lerp(1.8,1,p));O.globalAlpha=clamp(u/.06);O.lineCap='round';
  for(const [lw,c] of[[56,'#1a0808'],[38,'#e8302a']]){O.strokeStyle=c;O.lineWidth=lw;O.beginPath();O.moveTo(-110,-110);O.lineTo(110,110);O.moveTo(110,-110);O.lineTo(-110,110);O.stroke()}O.restore()}
function clockIcon(t,t0){const u=t-t0;if(u<0)return;const p=eo(u/.25);O.save();O.translate(560,250);O.scale(p,p);O.fillStyle='#f4efe0';O.strokeStyle='#1a1a1a';O.lineWidth=8;O.beginPath();O.arc(0,0,70,0,7);O.fill();O.stroke();
  O.lineCap='round';O.lineWidth=7;O.beginPath();O.moveTo(0,0);O.lineTo(0,-50);O.stroke();O.save();O.rotate(u*6);O.lineWidth=5;O.strokeStyle='#c82a2a';O.beginPath();O.moveTo(0,0);O.lineTo(0,-60);O.stroke();O.restore();O.restore()}
function queue(t,o={}){const L=[['q1','p1'],['q2','p2'],['q3','p3'],['q4','p4'],['q5','p5'],['q6','p6'],['q7','sci2'],['q8','b3'],['q9','p3'],['q10','b6'],['q11','p1'],['q12','p4']];
  L.forEach(([id,ch],i)=>{const x=PX+1.6+i*1.05+rnd(i)*.2,z=-6.0+(i%2)*.35;spr(id,ch,Object.assign({mood:i%3?'neutral':'happy',t:t+i*.7,look:[-.7,0],bob:Math.sin(t*2+i)*2},o),[x,.03,z],1.75)})}
function crowd(t,o={}){const L=[['c1','p1',[HAX-2.6,0,-3.6]],['c2','p2',[HAX-1.4,0,-3.3]],['c3','p5',[HAX-.2,0,-3.7]],['c4','p3',[HAX+1.1,0,-3.4]],['c5','p4',[HAX+2.4,0,-3.6]],['c6','p6',[HAX-3.4,0,-2.5]],['c7','b1',[HAX+3.4,0,-2.6]],['c8','b3',[HAX-1.9,0,-2.2]],['c9','b5',[HAX+.9,0,-2.1]],['c10','p2',[HAX+2.2,0,-1.6]]];
  for(const [id,ch,p] of L){const ph=rnd(id.charCodeAt(1)+id.length);const st=Object.assign({mood:'neutral',t:t+ph*3,look:[(HAX-p[0])*.15,-.3]},typeof o==='function'?o(id,ph):o);spr(id,ch,st,[p[0],.03+(st.jump?Math.abs(Math.sin(t*7+ph*6))*.15:0),p[2]],1.78)}}
function scis(t,o={}){[['s1','sci1',[HAX-1.2,0,-4.4]],['s2','sci2',[HAX+0,0,-4.6]],['s3','sci3',[HAX+1.3,0,-4.4]]].forEach(([id,ch,p],i)=>spr(id,ch,Object.assign({mood:'neutral',t:t+i},o),p,1.8))}
const DP=[HAX-.1,1.96,-8],WDP=[WSX+.1,1.06,-3.2];
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;let groups=['ha'];let post={};
  const pa=(o={})=>{groups=['pa'];setEnv('paris',Object.assign({emis:1.1},o));ENV.sc=o.sc||[PX+3,1,-6];ENV.sr=o.sr||16};
  const ha=(o={})=>{groups=['ha'];setEnv('hall',Object.assign({emis:1.2,pt:[HAX+.5,3.6,-5.8],ptCol:[2.0,1.45,.8],ptR:9},o));ENV.sc=o.sc||[HAX,1,-6];ENV.sr=o.sr||10};
  const ws=(o={})=>{groups=['ws'];setEnv('shop',Object.assign({emis:1.2,pt:[WSX-1.3,2.0,-3.0],ptCol:[2.2,1.5,.8],ptR:7},o));ENV.sc=o.sc||[WSX,1,-3];ENV.sr=o.sr||6};
  const D=(s={},pos=DP,h=1.5)=>duck(Object.assign({t,look:[.3,0]},s),pos,h);
  const V=(s={},pos=[HAX+1.9,.53,-7.6])=>spr('va','vauc',Object.assign({mood:'smug',t,look:[-.6,0]},s),pos,1.8);
  const HD=(s={},pos=[WSX+1.9,.03,-2.2])=>spr('hd','houdin',Object.assign({mood:'neutral',t,look:[-.6,0]},s),pos,1.82);
  drawClock(t);updTex(TX.clk,CLK);
  if(id==='P0'){pa({sr:30});camMove([PX+17,10,17],[PX+8,3.4,8],[PX,4,-8],[PX+1.5,2.6,-7],U,50);queue(t);post.c=()=>{callout('ПАРИЖ',w(0),t,360,240,100,{cols:WHT});callout('1739',w(1),t,360,370,150,{cols:GLD})}}
  else if(id==='P1'){pa({sc:[PX+6,1,-6],sr:10});camMove([PX+14,1.9,-1.8],[PX+6.5,1.8,-2.4],[PX+4,1.5,-6.2],[PX+.5,1.6,-7.2],U,48);queue(t);
    post.c=()=>{callout('ВЕСЬ ГОРОД',w(3),t,360,250,80,{cols:WHT,dur:w(7)-w(3)});callout('В ОЧЕРЕДИ',w(7),t,360,250,90,{cols:GLD})}}
  else if(id==='P2'){pa({sc:[PX+3.4,1.5,-6.5],sr:4});camMove([PX+4.4,2.0,-2.6],[PX+3.9,1.9,-3.6],[PX+3.4,1.85,-6.5],[PX+3.4,1.85,-6.5],U,48);
    spr('lp','p2',{mood:t>w(12)?'laugh':'neutral',t,look:[-.6,0],pose:t>w(12)?'face':'down'},[PX+4.6,.03,-5.7],1.75);
    post.c=()=>{callout('КАК УТКА…',w(10),t,360,240,80,{cols:WHT,dur:w(12)-w(10)});callout('В ТУАЛЕТ?!',w(12),t,360,250,96,{cols:GLD,burst:'#fff'})}}
  else if(id==='P3'){ha({sr:12});camMove([HAX+3.2,3.4,2.2],[HAX+1,2.5,-3.4],[HAX,2.4,-8],[HAX-.1,2.5,-8],U,46);D({look:[.5,0]});crowd(t);V({mood:'happy'});
    post.c=()=>{sparkle(add(DP,[0,.8,0]),t,1.2);callout('МЕТАЛЛИЧЕСКАЯ',w(17),t,360,250,72,{cols:GLD})}}
  else if(id==='P4'){ha({sc:[HAX+1,1.5,-7.8],sr:5});camMove([HAX+3.6,2.25,-4.0],[HAX+2.9,2.15,-4.8],[HAX+1.1,1.9,-7.8],[HAX+1.0,1.9,-7.8],U,46);D({look:[.8,0]});V({mood:'smug',pose:'point',look:[-.8,0]});
    post.c=()=>{callout('МЕХАНИК',w(20),t,360,250,80,{cols:WHT,dur:w(21)-w(20)});tag('ЖАК ВОКАНСОН',[HAX+1.9,2.75,-7.6],w(21),t,54,{cols:GLD})}}
  else if(id==='P5'){ha({sc:DP,sr:4});const q=t>w(26)&&t<w(26)+.7;camMove([HAX+.4,2.65,-5.4],[HAX+.25,2.6,-6.1],[HAX,2.55,-8],[HAX,2.6,-8],U,46,q?.012:0,t);D({flap:1,beak:q?Math.abs(Math.sin(t*18)):0,look:[.8,-.2]});
    post.c=()=>{callout('МАШЕТ',w(24),t,230,280,80,{cols:WHT,dur:w(26)-w(24),rot:-.12});callout('КРЯ!',w(26),t,500,300,120,{cols:GLD,burst:'#fff',rot:.1})}}
  else if(id==='P6'){ha({sc:DP,sr:4});const dp=ease(clamp((t-w(27))/.5))*(t<w(29)-.3?1:0);camMove([HAX+2.0,2.2,-5.8],[HAX+1.6,2.1,-6.4],[HAX+.6,2.1,-7.8],[HAX+.6,2.05,-7.8],U,46);D({dip:dp,look:[.6,.5]});
    post.c=()=>callout('ПЬЁТ ВОДУ',w(27),t,360,270,90,{cols:BLU})}
  else if(id==='P7'){ha({sr:10});camMove([HAX-1.8,2.5,-2.4],[HAX-1.1,2.4,-3.5],[HAX,2.3,-8],[HAX,2.4,-8],U,48);D({look:[-.5,.5],beak:.3});crowd(t,{mood:'happy',look:[0,-.4]});scis(t,{look:[0,-.3]});
    spr('thr','p6',{mood:'happy',t,pose:t<w(30)+.4?'up':'down',look:[.3,-.3]},[HAX-1.0,.03,-4.9],1.8);post.c=()=>{grainThrow(t,w(30)-.1,add(DP,[.6,.9,0]));callout('ЗЕРНО',w(31),t,360,250,96,{cols:GLD})}}
  else if(id==='P8'){ha({sc:DP,sr:4});const pk=t<w(34)?1:0;camMove([HAX+1.6,3.0,-5.2],[HAX+1.3,2.95,-5.7],[HAX+.4,2.65,-8],[HAX+.4,2.7,-8],U,46);D({peck:pk,beak:pk?.4:0,look:[.6,.6]});
    post.c=()=>{callout('КЛЮЁТ',w(33),t,250,260,80,{cols:WHT,dur:w(34)-w(33)});callout('ГЛОТАЕТ',w(34),t,450,280,90,{cols:GLD,rot:.08});if(t>w(34))callout('ГЛЫК',w(34)+.3,t,520,620,50,{cols:WHT,rot:.2,dur:.8})}}
  else if(id==='P9'){ha({sc:DP,sr:4});const pp=clamp((t-w(40))/1.6);camMove([HAX-1.6,2.7,-3.6],[HAX-1.4,2.6,-4.1],[HAX-.5,2.3,-8],[HAX-.5,2.25,-8],U,46,pp>.5&&pp<.8?.008:0,t);D({poop:pp,look:[-.3,.4],brow:pp>.3?1:0});
    post.c=()=>{clockIcon(t,w(36));callout('ЧЕРЕЗ МИНУТУ',w(36),t,330,260,70,{cols:WHT,dur:w(41)-w(36)});callout('ПОМЁТ!',w(42),t,360,270,120,{cols:GRN,burst:'#fff'})}}
  else if(id==='P10'){ha({sc:[HAX,1,-4],sr:6});camMove([HAX+.5,2.1,-6.8],[HAX+.3,2.0,-6.1],[HAX,1.5,-2],[HAX,1.5,-2.2],U,50);scis(t,{mood:'scared',pose:'face',look:[0,-.4],sweat:1});crowd(t,(id2,ph)=>({mood:ph>.5?'scared':'laugh',pose:ph>.5?'face':'up',look:[0,-.4],jump:ph<.3}));
    post.c=()=>{callout('УЧЁНЫЕ В ШОКЕ',w(43),t,360,250,72,{cols:WHT,dur:w(46)-w(43)});callout('ПЕРЕВАРИВАЕТ',w(46),t,360,240,76,{cols:GLD});callout('ЕДУ!',w(48),t,360,340,100,{cols:GLD})}}
  else if(id==='P11'){ha({sc:[HAX-9.6,1,-.4],sr:5,pt:[HAX-10.5,3.4,-.5],ptCol:[1.8,1.3,.7],ptR:6});camMove([HAX-6.6,2.0,2.6],[HAX-7.2,1.95,1.9],[HAX-8.7,1.6,-.4],[HAX-8.8,1.65,-.4],U,48);
    spr('vt','volt',{mood:'smug',t,pose:'hold',obj:'paper',look:[.5,.3]},[HAX-9.6,.03,-.4],1.8);post.c=()=>{tag('ВОЛЬТЕР',[HAX-9.6,2.3,-.4],w(49),t,54,{cols:GLD});letter(t,w(50))}}
  else if(id==='P12'){ha({sr:12});const a=lerp(-.35,.25,U);camMove([HAX+Math.sin(a)*6,2.8,-8+Math.cos(a)*6],[HAX+Math.sin(a)*5,2.6,-8+Math.cos(a)*5],[HAX,2.3,-8],[HAX,2.4,-8],U,48);D({flap:1,look:[.5,-.2],beak:Math.abs(Math.sin(t*6))*.6});V({mood:'laugh',pose:'up'});
    crowd(t,{mood:'laugh',pose:'up',jump:1,look:[0,-.4]});post.c=()=>{fleur(t,w(55));callout('ГОРДОСТЬ',w(55),t,360,240,90,{cols:BLU,dur:3});callout('ФРАНЦИИ',w(56),t,360,350,100,{cols:GLD})}}
  else if(id==='P13'){ha({sc:DP,sr:5,emis:.35,sun:[.25,.22,.2],pt:[HAX+.5,3.6,-5.8],ptCol:[.5,.45,.4],ptR:7,tint:[.7,.72,.8]});camMove([HAX+.2,2.4,-4.6],[HAX+.1,2.5,-5.8],[HAX,2.4,-8],[HAX,2.5,-8],U,46);D({dusty:1,look:[0,.3]});
    post.dark=1;post.dust=1;post.c=()=>{years(t,w(60));callout('100 ЛЕТ',w(60)+.1,t,360,1080,80,{cols:WHT,dur:2.2});callout('НИКТО НЕ ПОНЯЛ',w(62),t,360,1080,62,{cols:RED})}}
  else if(id==='P14'){ws({sr:8});camMove([WSX+4.2,2.7,3.6],[WSX+2.6,2.2,1.4],[WSX,1.4,-3.2],[WSX+.3,1.5,-3.2],U,48);D({dusty:.6,look:[.4,0]},WDP,1.25);HD({mood:'smug',look:[-.7,0]});
    post.c=()=>{callout('1844',w(72),t,360,250,150,{cols:GLD});tag('ФОКУСНИК',[WSX+1.9,2.4,-2.2],w(73),t,46,{cols:WHT,dur:w(74)-w(73)});tag('РОБЕР-УДЕН',[WSX+1.9,2.4,-2.2],w(74),t,54,{cols:GLD})}}
  else if(id==='P15'){ws({sc:WDP,sr:4});const op=ease(clamp((t-w(75)-.2)/1.4));camMove([WSX+1.0,1.9,-.9],[WSX+.6,1.8,-1.4],[WSX+.1,1.6,-3.2],[WSX,1.55,-3.2],U,46,op>0&&op<1?.006:0,t);
    D({open:op,dusty:.4,look:[.6,.2],big:1},WDP,1.25);HD({mood:'worried',pose:'hold',look:[-.8,.3]},[WSX+1.5,.03,-2.4]);post.dust=1;post.c=()=>{callout('ВСКРЫВАЕТ',w(75),t,360,250,90,{cols:WHT})}}
  else if(id==='P16'){ws({sc:WDP,sr:4});camMove([WSX-.1,1.85,-.6],[WSX-.15,1.75,-1.1],[WSX-.1,1.4,-3.2],[WSX-.15,1.4,-3.2],U,44);const g=t>w(82)?3:0;D({open:1,glow:g,look:[.6,.2],big:1},WDP,1.25);
    post.c=()=>{callout('ВНУТРИ…',w(80),t,360,250,80,{cols:WHT,dur:w(82)-w(80)});callout('ДВА ТАЙНИКА',w(82),t,360,250,86,{cols:GLD,burst:'#fff'});
      if(t>w(82)+.2){tag('1',dW(WDP,1.25,438,330),w(82)+.2,t,70,{cols:GLD});tag('2',dW(WDP,1.25,280,330),w(82)+.35,t,70,{cols:GRN})}}}
  else if(id==='P17'){ws({sc:WDP,sr:4});camMove([WSX+.5,1.6,-1.2],[WSX+.42,1.55,-1.6],[WSX+.25,1.4,-3.2],[WSX+.3,1.4,-3.2],U,42);D({open:1,glow:1,fall:1,look:[.6,.2],big:1},WDP,1.25);
    post.c=()=>{callout('1 · ЗЕРНО',w(84),t,360,250,72,{cols:GLD})}}
  else if(id==='P18'){ws({sc:WDP,sr:4});camMove([WSX-.5,1.6,-1.2],[WSX-.4,1.55,-1.6],[WSX-.3,1.4,-3.2],[WSX-.25,1.4,-3.2],U,42);D({open:1,glow:2,look:[.6,.2],big:1},WDP,1.25);
    post.c=()=>{callout('2 · ЗАРАНЕЕ',w(88),t,360,250,64,{cols:WHT,dur:w(93)-w(88)});callout('ЗЕЛЁНЫЕ КРОШКИ',w(93),t,360,260,70,{cols:GRN,burst:'#fff'})}}
  else if(id==='P19'){ws({sc:[WSX+1,1,-2.6],sr:6});camMove([WSX+3.6,2.1,.6],[WSX+3.0,2.0,0],[WSX+1.0,1.5,-2.8],[WSX+1.1,1.6,-2.6],U,48);D({open:1,look:[.6,.2]},WDP,1.25);HD({mood:'laugh',pose:'shrug',look:[-.4,0]});
    post.c=()=>{callout('ПЕРЕВАРИВАЕТ?',w(97),t,360,260,56,{cols:WHT});if(t>w(98))bigX(w(98),t,360,262,.5);stamp('ОБМАН',w(100),t,360,470,RED)}}
  else if(id==='P20'){ha({sc:DP,sr:5,emis:.6,tint:[.9,.75,.6],sun:[.4,.3,.2]});camMove([HAX-5.8,2.8,-5.4],[HAX-5.2,2.7,-5.8],[HAX-1.1,1.9,-8.0],[HAX-1.0,1.95,-8.0],U,46);D({open:.7,look:[-.6,-.2]});
    V({mood:'smug',pose:'hold',look:[-.6,.4]},[HAX-1.75,.53,-8.0]);post.dark=1;post.c=()=>{callout('ЕЁ ЗАРЯЖАЛИ',w(103),t,360,250,80,{cols:GRN,dur:w(104)-w(103)});callout('ПЕРЕД КАЖДЫМ',w(104),t,360,230,74,{cols:WHT});callout('ШОУ',w(106),t,360,340,120,{cols:GLD})}}
  else{ha({sr:10});const a=lerp(.5,-.1,U);camMove([HAX+Math.sin(a)*4.4,2.6,-8+Math.cos(a)*4.4],[HAX+Math.sin(a)*3.6,2.5,-8+Math.cos(a)*3.6],[HAX,2.3,-8],[HAX,2.35,-8],U,48);D({flap:.6,look:[.4,0]});V({mood:'smug'});post.end=1}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  sky(VP);O.drawImage(glc,0,0,720,1280);
  if(post.dust)dust(t);
  bloom(groups[0]==='pa'?.35:.3);grade();
  if(post.dark){O.save();O.globalCompositeOperation='multiply';O.fillStyle='rgba(170,150,130,.5)';O.fillRect(0,0,720,1280);O.restore()}
  if(u<.16&&t>.2)punch(u/.16);
  vignette(post.dark?.75:.45);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){const p=eo((t-w(107)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.55*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,600);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('А ТЫ БЫ',0,-110,78,'#fff',{stroke:12});T2('ПОВЕРИЛ',0,-20,84,'#fff',{stroke:12});T2('В ТАКУЮ УТКУ?',0,80,76,'#ffd83a',{stroke:14});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
