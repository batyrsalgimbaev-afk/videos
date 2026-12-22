// Собирает лёгкие модели машин: сливает меши по типу материала, упрощает (2 уровня детализации), ставит на землю носом в +Z.
// node build-cars.mjs <папка с a.glb,b.glb,c.glb,cw.glb> <папка вывода>
import {writeFileSync} from 'node:fs';import {NodeIO,Document} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {quantize,weld,dequantize} from '@gltf-transform/functions';import draco from 'draco3dgltf';import {MeshoptSimplifier as MS} from 'meshoptimizer';
const [,,IN,OUT]=process.argv;await MS.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'draco3d.decoder':await draco.createDecoderModule()});
const A={Leather_red:'inner',Taillight_Glass:'tail',plastic_gray:'dark',metal_gray:'chrome',Projector_Glass:'head',Turn_Signal_LED:'head',Leather:'inner',Interior_dark:'dark',Tires:'dark',Glass_Gray:'glass',metal_chrome:'chrome',Carpet:'dark',Carbon_Fiber:'accent',Interior_light:'dark',Body_Color:'paint',_0098_DodgerBlue:'dark',Ferrari_Yellow:'dark'};
const B=(m,n)=>/Glass/.test(m)?'glass':/Paint 1/.test(m)?'paint':/Paint 2/.test(m)?'accent':/Headlight/.test(m)?'head':/Brakelight/.test(m)?'tail':/Signall/.test(m)?'turn':/Interior 3/.test(m)?'inner':/Hardware|Mirror/.test(m)?'chrome':'dark';
const C={BodyPaint:'paint',BodyPaint_Accent:'accent',Glass:'glass',BrakeLight:'tail',HeadLight:'head',Black:'dark',Undercarriage:'dark',TurnSignal:'turn',Chrome:'chrome',License:'plate','BrakeLight.001':'dark'};
const cars={
 italia:{src:'a.glb',flip:true,y:0,cls:m=>A[m]||'dark',wheel:n=>/^wheel_/.test(n),one:'wheel_rl',wcls:(m,n)=>/^tire/.test(n)?'tire':/centre/.test(n)?'accent':/^brake/.test(n)?'dark':'rim',r:.36},
 vector:{src:'b.glb',y:0,cls:B,wheel:n=>/^Wheel(Front|Rear)[LR]$/.test(n),one:'WheelRearL',wcls:(m)=>/Tire/.test(m)?'tire':/Brake|Disc/.test(m)?'dark':'rim',r:.38},
 mustang:{src:'c.glb',y:.40,cls:m=>C[m]||'dark',r:.36,ext:'cw.glb',wcls:m=>/002/.test(m)?'tire':'rim'}};
const mul=(m,v,w)=>[m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12]*w,m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13]*w,m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]*w];
function collect(node,cls,skip,bag){if(skip&&skip(node.getName()))return;const me=node.getMesh(),M=node.getWorldMatrix();
 if(me)for(const p of me.listPrimitives()){const c=cls(p.getMaterial()?.getName()||'',node.getName());const g=bag[c]??={p:[],n:[],i:[]};const P=p.getAttribute('POSITION'),N=p.getAttribute('NORMAL'),I=p.getIndices(),b=g.p.length/3,t=[];
  for(let k=0;k<P.getCount();k++){g.p.push(...mul(M,P.getElement(k,t),1));const n=mul(M,N.getElement(k,t),0),l=Math.hypot(...n)||1;g.n.push(n[0]/l,n[1]/l,n[2]/l)}
  if(I)for(let k=0;k<I.getCount();k++)g.i.push(b+I.getScalar(k));else for(let k=0;k<P.getCount();k++)g.i.push(b+k)}
 node.listChildren().forEach(c=>collect(c,cls,skip,bag))}
function simp(g,target,err){let P=new Float32Array(g.p),N=new Float32Array(g.n);
 // сварка по позиции+грубой нормали
 const map=new Map(),re=new Uint32Array(P.length/3),np=[],nn=[];for(let i=0;i<re.length;i++){const k=[0,1,2].map(a=>Math.round(P[i*3+a]*2500)).join()+'|'+[0,1,2].map(a=>Math.round(N[i*3+a]*2)).join();let j=map.get(k);if(j===undefined){j=np.length/3;map.set(k,j);np.push(P[i*3],P[i*3+1],P[i*3+2]);nn.push(N[i*3],N[i*3+1],N[i*3+2])}re[i]=j}
 P=new Float32Array(np);N=new Float32Array(nn);let I=new Uint32Array(g.i.map(i=>re[i]));const u=[];for(let k=0;k<I.length;k+=3)if(I[k]!=I[k+1]&&I[k]!=I[k+2]&&I[k+1]!=I[k+2])u.push(I[k],I[k+1],I[k+2]);I=new Uint32Array(u);
 if(I.length>target*3){[I]=MS.simplifyWithAttributes(I,P,3,N,3,[.4,.4,.4],null,Math.floor(target)*3,err,['Prune','Permissive'])}
 const m2=new Map(),op=[],on=[],oi=[];for(const i of I){let j=m2.get(i);if(j===undefined){j=op.length/3;m2.set(i,j);op.push(P[i*3],P[i*3+1],P[i*3+2]);on.push(N[i*3],N[i*3+1],N[i*3+2])}oi.push(j)}return{p:op,n:on,i:oi}}
for(const [name,c] of Object.entries(cars)){
 const src=await io.read(IN+'/'+c.src);await src.transform(dequantize());const root=src.getRoot().listScenes()[0];const body={},wheel={},W=[];
 for(const n of root.listChildren())collect(n,c.cls,c.wheel,body);
 const find=(n)=>{if(c.wheel&&c.wheel(n.getName()))W.push(n);n.listChildren().forEach(find)};root.listChildren().forEach(find);let pos;
 if(c.ext){const w=await io.read(IN+'/'+c.ext);await w.transform(dequantize());w.getRoot().listScenes()[0].listChildren().forEach(n=>collect(n,c.wcls,null,wheel))}
 else{const w=W.find(n=>n.getName()==c.one),t=w.getWorldTranslation();collect(w,c.wcls,null,wheel);for(const g of Object.values(wheel))for(let i=0;i<g.p.length;i+=3){g.p[i]-=t[0];g.p[i+1]-=t[1];g.p[i+2]-=t[2]}
  pos=W.map(n=>n.getWorldTranslation());if(c.one=='wheel_rl'||t[0]<0)for(const g of Object.values(wheel))for(let i=0;i<g.p.length;i+=3){g.p[i]*=-1;g.p[i+2]*=-1;g.n[i]*=-1;g.n[i+2]*=-1}}
 const tr=g=>{for(let i=0;i<g.p.length;i+=3){if(c.flip){g.p[i]*=-1;g.p[i+2]*=-1;g.n[i]*=-1;g.n[i+2]*=-1}g.p[i+1]+=c.y}};Object.values(body).forEach(tr);if(pos&&c.flip)pos=pos.map(p=>[-p[0],p[1],-p[2]]);
 const doc=new Document(),buf=doc.createBuffer(),sc=doc.createScene();const T={0:{b:60000,w:5200,e:.006},1:{b:30000,w:1400,e:.012}};let info=[];
 for(const L of [0,1])for(const [kind,bag] of [['b',body],['w',wheel]]){const tot=Object.values(bag).reduce((a,g)=>a+g.i.length/3,0);let sum=0;
  for(const [cl,g] of Object.entries(bag)){if(L&&cl=='inner')continue;const share=(cl=='paint'||cl=='accent')?1.6:cl=='dark'||cl=='inner'?.6:1;const r=simp(g,Math.min(g.i.length/3,g.i.length/3/tot*T[L][kind]*share+80),T[L].e);if(!r.i.length)continue;sum+=r.i.length/3;
   const pr=doc.createPrimitive().setAttribute('POSITION',doc.createAccessor().setType('VEC3').setArray(new Float32Array(r.p)).setBuffer(buf)).setAttribute('NORMAL',doc.createAccessor().setType('VEC3').setArray(new Float32Array(r.n)).setBuffer(buf)).setIndices(doc.createAccessor().setType('SCALAR').setArray(r.p.length/3<65536?new Uint16Array(r.i):new Uint32Array(r.i)).setBuffer(buf));
   sc.addChild(doc.createNode(`${kind}${L}_${cl}`).setMesh(doc.createMesh(`${kind}${L}_${cl}`).addPrimitive(pr)))}info.push(kind+L+':'+sum)}
 await doc.transform(quantize({quantizePosition:14,quantizeNormal:8}));writeFileSync(OUT+'/'+name+'.json',JSON.stringify([{name,glb:Buffer.from(await io.writeBinary(doc)).toString('base64')}]));
 let mn=[9,9,9],mx=[-9,-9,-9];for(const g of Object.values(body))for(let i=0;i<g.p.length;i++){const a=i%3;mn[a]=Math.min(mn[a],g.p[i]);mx[a]=Math.max(mx[a],g.p[i])}
 console.log(name,info.join(' '),'bbox',mn.map(x=>x.toFixed(2)),mx.map(x=>x.toFixed(2)),'wheels',JSON.stringify(pos?.map(p=>p.map(x=>+x.toFixed(3)))))}
