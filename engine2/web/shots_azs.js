/* «Белая Волга» — ночная заправка в степи (2003) */
const KEY=new Set(['2003','балхашом','правило','3','3:00','ночи','погаси','свет','белая','волга','подходи','ерлан','тихо','третью','задремал','гудок','ровно','номеров','фары','горят','водителя','нет','трое','красных','него','головы','место','пустой','новая','куда']);
function caption(t){if(t>VEND+.2||t>w(109)-.15)return;let cur=null;for(const x of WORDS)if(x[1]<=t+.02)cur=x;if(!cur||t>cur[2]+.6)return;
  const s=cur[0].replace(/[.,?!«»…]/g,'').replace(/:$/,'').toUpperCase();const k=KEY.has(s.toLowerCase());const u=t-cur[1];const sc=1+.12*clamp(1-u/.12);
  O.save();O.translate(360,905);O.scale(sc,sc);let size=58;O.font=`900 ${size}px M`;while(O.measureText(s).width>640){size-=4;O.font=`900 ${size}px M`}
  O.textAlign='center';O.textBaseline='middle';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#111';O.strokeText(s,0,0);O.fillStyle=k?'#ffd83a':'#fff';O.fillText(s,0,0);O.restore()}
const RED=['#ffd0d0','#ff4a4a','#b81414'],NEON=['#ffffff','#c8b0ff','#7a4ae8'],GLD=['#fff6b0','#ffcf3a','#f29a14'];
PRE.night.sky2=['#03040c','#0a0c22','#1c1840','#2a2048'];PRE.night.water=0;
PRE.dawn.water=0;
CH.erlanp=Object.assign({},CH.erlan,{skin:'#cdd6d8'});
let SHOTS=null,LVP=null;
function mkShots(){const S=[];const add=(t,f)=>S.push([t,f]);add(0,'G0');
 for(const [i,f] of[[2,'G1'],[7,'G2'],[13,'G3'],[19,'G4'],[25,'G5'],[29,'G6'],[32,'G7'],[34,'G8'],[44,'G9'],[47,'G10'],[50,'G11'],[55,'G12'],[57,'G13'],[62,'G14'],[64,'G15'],[68,'G16'],[73,'G17'],[77,'G17b'],[80,'G18'],[84,'G19'],[89,'G20'],[94,'G21'],[104,'G22'],[105,'G23']])add(w(i)-.1,f);
 add(w(109)-.1,'END');return S}
function shotAt(t){let r=SHOTS[0];for(const s of SHOTS)if(t>=s[0])r=s;return r}
function camMove(e0,e1,a0,a1,u,fov=50,shake=0,t=0){const k=ease(u);CAM.eye=V3lerp(e0,e1,k);CAM.at=V3lerp(a0,a1,k);CAM.fov=fov;const tt=ENV.time,dd=Math.hypot(...sub(CAM.at,CAM.eye))*.004;CAM.at=add(CAM.at,[Math.sin(tt*.9)*dd,Math.sin(tt*1.3+1)*dd*.7,Math.cos(tt*.7)*dd]);
  if(shake){CAM.eye=add(CAM.eye,[Math.sin(t*7.3)*shake,Math.sin(t*9.1)*shake*.7,Math.cos(t*6.2)*shake]);CAM.at=add(CAM.at,[Math.sin(t*5.1)*shake*.5,Math.cos(t*8.3)*shake*.5,0])}}
function tag(txt,p,t0,t,size=40,o={}){if(!LVP)return;const q=toScr(LVP,p);if(q[2]<.1)return;callout(txt,t0,t,clamp(q[0],130,590),clamp(q[1],120,1100),size,Object.assign({rot:0},o))}
function moths(VP,t){const q=toScr(VP,[GX+2,4.8,0]);if(q[2]<1)return;const sc=focal()/q[2];O.save();O.fillStyle='rgba(255,250,220,.8)';for(let i=0;i<14;i++){const a=t*(2+rnd(i)*3)+i;O.beginPath();O.arc(q[0]+Math.sin(a)*sc*(1+rnd(i*3)*2),q[1]+Math.cos(a*1.3)*sc*.5+sc*.4,Math.max(1,sc*.04),0,7);O.fill()}O.restore()}
function grain(a=.06){O.save();for(let i=0;i<300;i++){O.fillStyle=`rgba(255,255,255,${a*rnd(i+Math.floor(ENV.time*24)*7)})`;O.fillRect(rnd(i*3+Math.floor(ENV.time*24))*720,rnd(i*7+Math.floor(ENV.time*24))*1280,2,2)}O.restore()}
const CX=GX+3.8,CZ=-2.2;
function seat(k,dx){return[CX+dx,.22,CZ-.95]}
function scene(t){
  SPRITES=[];const [t0,id]=shotAt(t);const u=t-t0;const nxt=SHOTS[SHOTS.findIndex(s=>s[1]===id)+1];const Dd=(nxt?nxt[0]:DUR)-t0;const U=u/Dd;ENV.time=t;
  for(const m of MESHES)m.visible=true;let groups=['gs'];let post={};
  const lights=id<'G20'||id.length>3&&id<'G20';const lit=!['G20','G21','G22','G23','END'].includes(id);
  W.canOn.visible=W.canGlow0.visible=W.kwinOn.visible=W.pscr.visible=lit;W.kwinOff.visible=!lit;W.tubeOn.visible=lit;
  const carHere=t>=w(44)-.3&&t<w(89)-.1;placeCar(CX,CZ,0,1,1);W.volga.visible=W.glass.visible=carHere;if(!carHere)W.hl.visible=W.tl.visible=W.beams.visible=false;
  drawScr((t*7.13%99).toFixed(2));updTex(TX.scr,SCR);
  const gs=(p,o={})=>{groups=['gs'];setEnv(p,Object.assign({fogD:.012,emis:1.2},o));if(lit&&p==='night'){ENV.pt=[GX+2,4.2,0];ENV.ptCol=[1.05,1.0,.92];ENV.ptR=15;ENV.glowA=carHere?.3:0}ENV.sc=o.sc||[GX+1,1,0];ENV.sr=o.sr||14;post.gs=1};
  const ki=(o={})=>{groups=['ki'];const fl=lit?.95+.05*Math.sin(t*50):0;setEnv('night',Object.assign({ld:norm([.3,.9,.4]),sun:[.25,.28,.3],sky:lit?[.42,.48,.46]:[.35,.36,.42],gnd:[.15,.16,.16],fogD:0,ptCol:lit?[1.2*fl,1.35*fl,1.25*fl]:[0,0,0],pt:[KX,2.6,0],ptR:8},o));ENV.sc=[KX,1.2,0];ENV.sr=5;
    drawClk3(t,1);updTex(TX.clk3,CLK3);drawKwin(t>w(44)-.3&&t<w(89),t);updTex(TX.kwin,KWV);post.ki=1};
  const pale=(look,hollow,shift=0)=>{const xs=[-.55,-.05,.45-shift*.5];['pale1','pale2','pale3'].forEach((c,k)=>spr('p'+k,c,{mood:'neutral',t:t+k*.7,look,hollow,blink:0},[CX+xs[k]+(k===1?-shift*.25:0),.42,CZ-.95],1.15,{noShadow:true}))};
  if(id==='G0'){gs('night',{sr:30});camMove([GX+62,34,64],[GX+30,13,30],[GX,1,0],[GX+1,1.5,0],U,46);post.c=()=>callout('2003',w(0),t,360,290,160,{dur:2,cols:NEON})}
  else if(id==='G1'){gs('night');camMove([GX+13.5,1.0,62],[GX+13,1.3,30],[GX+5,1.8,0],[GX+3,2,0],U,46);post.c=()=>callout('СТЕПЬ · БАЛХАШ',w(4),t,360,280,64,{cols:NEON})}
  else if(id==='G2'){gs('night',{sc:[GX-3,1,-1],sr:7});camMove([GX+1.5,2.1,-.6],[GX-1.6,1.55,-1.7],[GX-3.44,1.4,-1.8],[GX-3.44,1.42,-1.8],U,48);
    spr('e','erlan',{mood:'neutral',t,look:[-.6,0]},[GX-1.0,.03,.8],1.85);post.c=()=>callout('ПРАВИЛО',w(12),t,360,270,96,{cols:RED})}
  else if(id==='G3'){gs('night',{sc:[GX-3,1,-1],sr:4});const p=t<w(19)?23/62*clamp((t-w(13))/(w(18)-w(13)+.2)):(23+39*clamp((t-w(19))/(w(24)-w(19))))/62;drawNote(p);updTex(TX.note,NOTE);
    camMove([GX-1.45,1.43,-1.8],[GX-1.65,1.42,-1.8],[GX-3.44,1.42,-1.8],[GX-3.44,1.42,-1.8],U,44);post.c=()=>callout('3:00',w(14),t,360,1080,120,{cols:RED})}
  else if(id==='G4'){gs('night',{sc:[GX+13,1,20],sr:10});placeCar(GX+11,lerp(40,26,U),Math.PI,1,1);W.volga.visible=W.glass.visible=W.hl.visible=W.beams.visible=true;ENV.glowA=.6;
    camMove([GX+12.4,.6,14],[GX+12.2,.7,15],[GX+11,.9,30],[GX+11,.9,28],U,46);post.grain=1;
    post.c=()=>{callout('БЕЛАЯ «ВОЛГА»',w(21),t,360,260,66,{cols:['#ffffff','#e8e8e8','#a0a0a8'],dur:w(23)-w(21)});callout('НЕ ПОДХОДИ!',w(23),t,360,260,84,{cols:RED})}}
  else if(id==='G5'){ki();camMove([KX+.6,1.65,2.6],[KX+.4,1.55,2.0],[KX+.3,1.25,-1.3],[KX+.3,1.3,-1.3],U,50);
    spr('e','erlan',{mood:'laugh',pose:'hold',obj:'mug',t,tilt:Math.sin(t*14)*.05},[KX+.2,0,-1.45],1.85);
    post.c=()=>{tag('ЕРЛАН',[KX+.2,2.25,-1.45],w(26),t,44);callout('ХА-ХА',w(28)-.1,t,520,330,80,{burst:'#fff',cols:['#fff','#ffe680','#ffb020'],dur:1.3})}}
  else if(id==='G6'){gs('night',{sr:20});camMove([GX+26,3,-15],[GX+23,3.4,-7],[GX,2.5,0],[GX,2.5,0],U,48);spr('e','erlan',{mood:'happy',t,look:[.4,0]},[GX+3.6,.03,1.2],1.85);post.moth=1;
    post.c=()=>callout('НОЧЬ 1',w(29),t,360,270,90,{cols:GLD})}
  else if(id==='G7'){gs('night',{sr:20});camMove([GX-15,7,13],[GX-10,6,15],[GX+2,2,0],[GX+3,2,0],U,48);spr('e','erlan',{mood:'tired',t,pose:'hold',obj:'mug'},[GX-1.8,.03,1.6],1.85);post.moth=1;
    post.c=()=>callout('НОЧЬ 2',w(32),t,360,270,90,{cols:GLD})}
  else if(id==='G8'){ki();camMove([KX+1.4,1.9,2.2],[KX+.9,1.6,1.2],[KX+.2,1.1,-1.2],[KX+.2,1.05,-1.2],U,50);spr('e','erlan',{mood:'sleep',pose:'table',t,zzz:1,tilt:.25},[KX+.2,-.15,-1.35],1.85);
    post.c=()=>{callout('НОЧЬ 3',w(35),t,360,250,90,{cols:RED,dur:w(41)-w(35)});callout('СВЕТ ГОРИТ!',w(41),t,360,250,76,{cols:GLD})}}
  else if(id==='G9'){ki({ptCol:[1.4,1.2,1.0]});camMove([KX-1.2,1.7,1.4],[KX-1.5,1.65,1.0],[KX+2.9,1.5,.75],[KX+2.9,1.5,.75],U,50,.06,t);
    spr('e','erlan',{mood:'scared',pose:'up',t,sweat:1,look:[.9,0]},[KX+.4,-.05,-1.3],1.85);post.flash=1;
    post.c=()=>callout('БИП-БИП!',w(44)-.15,t,420,300,84,{burst:'#fff',cols:['#fff','#ffe0a0','#ff9a40'],dur:1.4})}
  else if(id==='G10'){ki();camMove([KX+.7,2.67,-.1],[KX+.7,2.67,-.4],[KX+.7,2.67,-2.4],[KX+.7,2.67,-2.4],U,44)}
  else if(id==='G11'){gs('night',{sc:[CX,1,CZ],sr:10});const a=lerp(.9,.55,U);CAM.fov=48;camMove([CX+Math.sin(a)*11,2.4,CZ+Math.cos(a)*11],[CX+Math.sin(a)*9,2.2,CZ+Math.cos(a)*9],[CX,1,CZ],[CX,1,CZ],U,48);post.moth=1;
    post.c=()=>callout('БЕЛАЯ «ВОЛГА»',w(53),t,360,260,70,{cols:['#ffffff','#e8e8e8','#a0a0a8']})}
  else if(id==='G12'){gs('night',{sc:[CX,1,CZ],sr:5});ENV.glowA=.1;camMove([CX+1.1,.8,1.9],[CX+.5,.58,1.35],[CX,.38,.3],[CX,.36,.3],U,46);post.c=()=>callout('БЕЗ НОМЕРОВ',w(55),t,360,260,80,{cols:RED})}
  else if(id==='G13'){gs('night',{sc:[CX,1,CZ],sr:7});camMove([CX+3.2,.7,-4.5],[CX+3.0,.85,-2.4],[CX,.7,.6],[CX,.7,1.2],U,48);
    post.c=()=>{callout('МОТОР МОЛЧИТ',w(57),t,360,250,64,{cols:['#fff','#ddd','#999'],dur:w(59)-w(57)});callout('ФАРЫ ГОРЯТ',w(60),t,360,250,72,{cols:GLD})}}
  else if(id==='G14'){gs('night',{sc:[CX,1,CZ],sr:5});W.glass.visible=false;camMove([CX-.4,1.75,1.4],[CX-.38,1.55,.75],[CX-.4,.85,-1.9],[CX-.4,.8,-1.9],U,48);
    post.c=()=>callout('ПУСТО',w(63),t,360,260,110,{cols:RED})}
  else if(id==='G15'){gs('night',{sc:[CX+1,1,CZ],sr:8});const ep=V3lerp([GX+7.4,.03,2.2],[GX+5.5,.03,-2.6],ease(U));spr('e','erlan',{mood:'worried',t,walk:t*1.2,sweat:1,look:[-.6,0]},ep,1.85);
    camMove([GX+9.5,2.0,4.6],[GX+7.6,1.9,1.0],add(ep,[-1,1.2,-1.5]),add(ep,[-1.4,1.1,-1]),U,50)}
  else if(id==='G16'){gs('night',{sc:[CX,1,CZ],sr:5});W.glass.visible=false;pale([0,0],0);camMove([CX+.75,1.55,.7],[CX+.55,1.5,.15],[CX,1.05,CZ-.95],[CX,1.05,CZ-.95],U,48,.01,t);
    post.c=()=>callout('ТРОЕ',w(72),t,360,260,110,{cols:RED})}
  else if(id==='G17'){gs('night',{sc:[CX,1,CZ],sr:5});W.glass.visible=false;pale([0,0],0);camMove([CX+.45,1.42,-.85],[CX+.35,1.38,-1.2],[CX,1.0,CZ-.95],[CX,.95,CZ-.95],U,46);
    post.c=()=>callout('КРАСНЫЕ КУРТКИ',w(74),t,360,250,64,{cols:RED})}
  else if(id==='G17b'){gs('night',{sc:[CX+1.5,1,CZ],sr:6});camMove([GX+7.6,1.6,-1.0],[GX+7.2,1.55,-1.6],[GX+5.5,1.3,-2.6],[GX+5.5,1.2,-2.6],U,48);
    spr('e','erlan',{mood:'scared',pose:'hold',t,look:[0,.7],sweat:1},[GX+5.5,.03,-2.6],1.85);post.c=()=>callout('КАК У НЕГО',w(77),t,360,250,76,{cols:RED})}
  else if(id==='G18'||id==='G19'){gs('night',{sc:[CX,1,CZ],sr:5,ptCol:[1.4,.5,.4]});ENV.ptCol=[1.5,.55,.45];W.glass.visible=false;
    const lk=id==='G18'?clamp((t-w(81))/1.4):1;const sh=id==='G19'?ease(clamp((t-w(86))/.9)):0;pale([lk*.9,0],id==='G19'||t>w(83)-.1?1:0,sh);
    if(id==='G18')camMove([CX+.6,1.5,.2],[CX+.4,1.45,-.6],[CX,1.05,CZ-.95],[CX,1.05,CZ-.95],U,48,.012,t);else camMove([CX+.75,1.5,.3],[CX+.65,1.45,-.1],[CX+.15,1.05,CZ-.95],[CX+.25,1.05,CZ-.95],U,48,.01,t);
    post.red=1;post.c=()=>{if(id==='G19')callout('МЕСТО СВОБОДНО',w(87),t,360,250,62,{cols:RED})}}
  else if(id==='G20'){gs('dawn',{fogD:.008,sr:20});camMove([GX+17,2,9],[GX+13,2.5,5],[GX,1.5,0],[GX+1,1.5,0],U,48);spr('sm','smen',{mood:'worried',t,walk:t*1.1,look:[-.6,0]},[lerp(GX+10,GX+7,U),.03,lerp(4,2.5,U)],1.85);
    post.c=()=>callout('УТРО',w(89),t,360,270,100,{cols:['#fff','#ffd8c0','#f09a7a']})}
  else if(id==='G21'||id==='G22'){ki({sky:[.5,.45,.45],ptCol:[0,0,0]});drawBoard(id==='G22'?1:clamp((t-w(101))/1.2),id==='G22'?1:0);updTex(TX.board,BOARD);
    if(id==='G21')camMove([KX+.0,1.6,.8],[KX-.3,1.6,.8],[KX-2.92,1.6,.8],[KX-2.92,1.6,.8],U,48);else camMove([KX-1.5,1.4,.6],[KX-1.65,1.38,.6],[KX-2.92,1.36,.55],[KX-2.92,1.36,.55],U,46,0,t);
    post.c=()=>{if(id==='G22')callout('ЕРЛАН',w(104),t,360,250,110,{cols:RED})}}
  else{gs('night',{sc:[GX+11,1,30],sr:16});const z=id==='END'?lerp(21,24,U):10+(t-w(105)+.1)*7;placeCar(GX+11,z,0,1,1);W.volga.visible=W.tl.visible=W.beams.visible=W.hl.visible=true;W.glass.visible=false;ENV.glowA=.6;
    ['pale1','pale2','erlanp','pale3'].forEach((c,k)=>spr('q'+k,c,{mood:'neutral',t,hollow:1,blink:0},[GX+11-.6+k*.4,.4,z-.95],1.15,{noShadow:true}));
    if(id==='G23')camMove([GX+11.3,1.55,z-6.5],[GX+11.2,1.6,z-5.0],[GX+11,1.0,z],[GX+11,1.0,z],U,48);else{camMove([GX+11.6,1.8,13],[GX+11.6,2.4,11],[GX+11,1,z],[GX+11,1,z],U,48)}
    post.end=id==='END'}
  const VP=drawScene(groups);LVP=VP;
  O.setTransform(1.5,0,0,1.5,0,0);O.globalAlpha=1;O.globalCompositeOperation='source-over';
  if(groups[0]==='gs')sky(VP);else{O.fillStyle='#000';O.fillRect(0,0,720,1280)}
  O.drawImage(glc,0,0,720,1280);
  if(post.moth)moths(VP,t);
  if(post.ki)dust(t);
  bloom(ENV.preset==='night'?.55:.3);grade();
  if(post.red){O.save();O.globalCompositeOperation='multiply';O.fillStyle='rgba(255,120,120,.35)';O.fillRect(0,0,720,1280);O.restore()}
  if(post.flash){const a=flashA(t,[w(44)-.15,w(44)+.25]);if(a>0){O.fillStyle=`rgba(255,250,230,${a*.5})`;O.fillRect(0,0,720,1280)}}
  if(u<.16&&t>.2)punch(u/.16);
  if(post.grain)grain();
  vignette(ENV.preset==='night'?.6:.45);
  if(u<.1&&t>.2){O.fillStyle=`rgba(0,0,0,${.6*(1-u/.1)})`;O.fillRect(0,0,GLW,GLH)}
  if(post.c)post.c();
  if(post.end){const p=eo((t-w(109)+.1)/.4);O.fillStyle=`rgba(0,0,0,${.6*p})`;O.fillRect(0,0,GLW,GLH);
    O.save();O.translate(360,640);O.scale(lerp(1.4,1,p),lerp(1.4,1,p));O.globalAlpha=p;T2('КУДА ЕДЕТ',0,-50,70,'#fff',{stroke:12});T2('«ВОЛГА»?',0,40,100,'#ffd83a',{stroke:16});O.restore();
    T2('пиши в комментариях 👇',360,800,34,'#ffd83a',{w:800,stroke:7})}
  else caption(t);
  return id}
