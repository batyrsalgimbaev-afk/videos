"""Собирает персонажей из данных MakeHuman (CC0, npm-пакет ara3d-data) в компактный формат игры.
   python3 build_people.py <папка assets пакета ara3d-data> <папка вывода>"""
import sys,json,os,numpy as np,cv2
from packlib import load
A,OUT=sys.argv[1],sys.argv[2]
base,ba=load(f'{A}/base.pack'); tm,ta=load(f'{A}/targets.pack'); tm=tm['targets']; cat=json.load(open(f'{A}/catalog.json'))
def target(n):
    o,c,s=tm[n]; sl=slice(o,o+c)
    idx=np.cumsum(ta['idx'][sl].astype(np.int64))%65536
    f=lambda k:np.cumsum((ta[k+'lo'][sl].astype(np.int64)|(ta[k+'hi'][sl].astype(np.int64)<<8)).astype(np.uint16).astype(np.int16).astype(np.int64)).astype(np.int64)
    w=lambda v:((v+32768)%65536-32768)*s
    d=np.zeros((base['vertexCount'],3)); d[idx]=np.stack([w(f('x')),w(f('y')),w(f('z'))],1); return d
P0=ba['positions'].reshape(-1,3).astype(float)
# ---- уменьшенный скелет
SIDES='LR'; bones=[('pelvis',None,None),('waist','pelvis','spine04____head'),('chest','waist','spine02____head'),('neck','chest','neck01____head'),('head','neck','head____head')]
for s in SIDES:
    bones+=[(f'clav{s}','chest',f'clavicle.{s}____head'),(f'uarm{s}',f'clav{s}',f'upperarm01.{s}____head'),(f'farm{s}',f'uarm{s}',f'lowerarm01.{s}____head'),(f'hand{s}',f'farm{s}',f'wrist.{s}____head')]
    for f in range(1,6):
        for k in range(1,4): bones.append((f'f{f}{k}{s}',f'hand{s}' if k==1 else f'f{f}{k-1}{s}',f'finger{f}-{k}.{s}____head'))
    bones+=[(f'thigh{s}','pelvis',f'upperleg01.{s}____head'),(f'shin{s}',f'thigh{s}',f'lowerleg01.{s}____head'),(f'foot{s}',f'shin{s}',f'foot.{s}____head'),(f'toe{s}',f'foot{s}',f'toe1-1.{s}____head')]
bi={b[0]:i for i,b in enumerate(bones)}
def reduce(n):
    s=n[-1] if n[-2:] in('.L','.R') else ''
    r=n[:-2] if s else n
    if r in('root','pelvis','spine05'): return 'pelvis'
    if r in('spine04','spine03'): return 'waist'
    if r in('spine02','spine01','breast'): return 'chest'
    if r in('neck01','neck02'): return 'neck'
    if r=='clavicle' or r=='shoulder01': return 'clav'+s
    if r.startswith('upperarm'): return 'uarm'+s
    if r.startswith('lowerarm'): return 'farm'+s
    if r.startswith('wrist') or r.startswith('metacarpal'): return 'hand'+s
    if r.startswith('finger'): return f'f{r[6]}{r[8]}'+s
    if r.startswith('upperleg'): return 'thigh'+s
    if r.startswith('lowerleg'): return 'shin'+s
    if r.startswith('foot'): return 'foot'+s
    if r.startswith('toe'): return 'toe'+s
    return 'head'
remap=np.array([bi[reduce(b['name'])] for b in base['bones']]); NB=len(bones)
V=base['vertexCount']; W=np.zeros((V,NB)); own=np.repeat(np.arange(V),np.diff(ba['wOff'])); np.add.at(W,(own,remap[ba['wBone']]),ba['wVal'])
def expr(eth,mix):
    d=np.zeros((V,3))
    for k,w in mix.items():
        for n in ([k.replace('*','left'),k.replace('*','right')] if '*' in k else [k]): d+=w*target(f'expression/units/{eth}/{n}')
    return d
MORPH={'pain':{'eye-*-slit':.8,'eye-*-closure':.35,'eyebrows-*-down':.9,'eyebrows-*-inner-up':.5,'nose-*-elevation':.8,'nose-compression':.5,'mouth-upward-retraction':.55,'mouth-retraction':.6,'mouth-open':.25,'neck-platysma':.7},
 'open':{'mouth-open':1.0,'mouth-depression':.35},
 'closed':{'eye-*-closure':1.0},
 'fear':{'eye-*-opened-up':.9,'eyebrows-*-up':.7,'eyebrows-*-inner-up':.9,'mouth-part-later':.6,'mouth-retraction':.35},
 'slack':{'eye-*-closure':.45,'mouth-open':.35}}
def quads(sz,fv,fu):
    o=np.concatenate([[0],np.cumsum(sz)[:-1]]).astype(int); q=sz==4; a=[]
    for i,j,k in((0,1,2),(0,2,3)):
        m=(sz>=3) if k==2 else q; oo=o[m]; a.append(np.stack([np.stack([fv[oo+x],fu[oo+x]],1) for x in(i,j,k)],1))
    return np.concatenate(a).astype(np.int64)  # tri,3,(v,uv)
texdone={}
def tex(name,size,alpha=False,mul=None):
    key=(name,size,str(mul))
    if key in texdone: return texdone[key]
    im=cv2.imread(f'{A}/textures/{name}',cv2.IMREAD_UNCHANGED); h,w=im.shape[:2]; s=min(1,size/max(h,w)); im=cv2.resize(im,(int(w*s),int(h*s)),interpolation=cv2.INTER_AREA)
    if im.ndim==2: im=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR)
    if mul:
        hsv=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2HSV); H,W_=im.shape[:2]; yy,xx=np.mgrid[0:H,0:W_]/H
        for cx,cy,rx,ry in mul.get('logo',[]):
            m=((xx-cx)/rx)**2+((yy-cy)/ry)**2<1; dy=int(mul['from'][1]*H); dx=int(mul['from'][0]*W_); src=np.roll(im,(-dy,-dx),(0,1)); a=cv2.GaussianBlur(m.astype(np.float32),(0,0),3)[...,None]; im=(im*(1-a)+src*a).astype(np.uint8)
        if 'shirt' in mul:
            m=((yy<mul['cut'])|(xx>.735)).astype(np.float32)[...,None]; g_=im.astype(np.float32).mean(2); g_=np.clip(g_,60,150); g_=cv2.GaussianBlur(g_,(0,0),.8); n_=.55+.45*g_/np.median(g_[(yy<mul['cut'])]); im=(im*(1-m)+np.clip(n_[...,None]*np.float32(mul['shirt'])[::-1],0,255)*m).astype(np.uint8)
        if 'pants' in mul:
            m=((yy>=mul['cut'])&(xx<=.735)).astype(np.float32)[...,None]; g_=im.mean(2,keepdims=True); im=(im*(1-m)+np.clip((g_*.7+im*.3)*np.float32(mul['pants'])[::-1],0,255)*m).astype(np.uint8)
        name=mul['as']
    out=os.path.splitext(name)[0]+('.webp' if alpha else '.jpg')
    cv2.imwrite(f'{OUT}/{out}',im,[cv2.IMWRITE_WEBP_QUALITY,88] if alpha else [cv2.IMWRITE_JPEG_QUALITY,86]); texdone[key]=out; return out
CH=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'people_src.json')))
def item(kind,i): return next(x for x in cat[kind] if x['id']==i)
meta={'bones':[{'n':b[0],'p':-1 if b[1] is None else bi[b[1]]} for b in bones],'morphs':list(MORPH),'people':[]}
for c in CH:
    g,e=c['g'],c['eth']; D=target(f'macrodetails/{e}-{g}-young')+0
    for mu,wm in c['muscle'].items():
        for we,ww in c['weight'].items(): D+=wm*ww*target(f'macrodetails/universal-{g}-young-{mu}muscle-{we}weight')
    if c.get('h'): D+=abs(c['h'])*target(f"macrodetails/height/{g}-young-averagemuscle-averageweight-{'max' if c['h']>0 else 'min'}height")
    D+=.6*target(f'macrodetails/proportions/{g}-young-averagemuscle-averageweight-idealproportions')
    for k,w in c.get('face',{}).items(): D+=w*target(k)
    P=P0+D; M=[expr(e,m) for m in MORPH.values()]
    J=np.zeros((NB,3))
    def jp(n): return P[base['joints'][n]].mean(0)
    for i,b in enumerate(bones): J[i]=jp(b[2]) if b[2] else (jp('upperleg01.L____head')+jp('upperleg01.R____head'))/2
    ex={'headTop':P[:13380][:,1].max(),'nose':None}
    dele=np.zeros(V,bool); parts=[]
    def proxy(file,mat,morph=True):
        m,a=load(f'{A}/{file}'); r=a['refs'].reshape(-1,3).astype(int); w=a['weights'].reshape(-1,3); of=a['offsets'].reshape(-1,3).astype(float)
        sc=np.ones(3)
        for ax,s in enumerate(m['scale']):
            if s: sc[ax]=abs(P[int(s[0]),ax]-P[int(s[1]),ax])/s[2]
        p=(P[r]*w[...,None]).sum(1)+of*sc; dd=[(x[r]*w[...,None]).sum(1) for x in M]; ww=(W[r]*w[...,None]).sum(1)
        parts.append((p,dd,ww,a['uvs'].reshape(-1,2),quads(a['faceSizes'],a['faceVerts'].astype(int),a['faceUVs'].astype(int)),mat)); return a['deleteVerts'].astype(int)
    o=item('outfits',c['outfit']); s=item('shoes',c['shoes']) if c.get('shoes') else None; h=item('hair',c['hair'])
    def matd(x,size,kind,alpha=False,mul=None):
        mm=x['material']; r={'k':kind,'map':tex(mm['diffuse'],size,alpha,mul)}
        if mm.get('normal') and kind=='cloth': r['nrm']=tex(mm['normal'],1024)
        return r
    dele[proxy(o['file'],matd(o,1024,'cloth',False,c.get('dye')))]=1; 
    if s: dele[proxy(s['file'],matd(s,512,'shoe'))]=1
    proxy(h['file'],dict(matd(h,1024,'hair',True),tint=c.get('hairTint','#ffffff')))
    proxy('proxies/eyes_high-poly.pack',{'k':'eye','map':tex(item('eyes',c['eyes'])['material']['diffuse'],512,True)})
    proxy(item('eyebrows',c['brows'])['file'],{'k':'brow','map':tex(item('eyebrows',c['brows'])['material']['diffuse'],256,True)})
    proxy('proxies/eyelashes_eyelashes02.pack',{'k':'lash','map':tex('eyelashes_eyelashes02.png',256,True)})
    proxy('proxies/teeth_teeth_base.pack',{'k':'teeth','map':tex('teeth_teeth_base.png',256)}); proxy('proxies/tongue_tongue01.pack',{'k':'tongue','map':tex('tongue_tongue01.jpg',128)})
    fv=ba['faceVerts'].astype(int).reshape(-1,4); keep=(fv.max(1)<13380)&~dele[fv].all(1); q=np.flatnonzero(keep)
    sz=np.full(len(fv),4); sz[fv[:,2]==fv[:,3]]=3; sz[~keep]=0
    fo=np.arange(len(fv))*4; fu=ba['faceUVs'].astype(int); T=[]
    for i,j,k in((0,1,2),(0,2,3)):
        oo=fo[sz>=(3 if k==2 else 4)]; T.append(np.stack([np.stack([ba['faceVerts'].astype(int)[oo+x],fu[oo+x]],1) for x in(i,j,k)],1))
    parts.insert(0,(P,M,W,ba['uvs'].reshape(-1,2),np.concatenate(T),{'k':'skin','map':tex(item('skins',c['skin'])['material']['diffuse'],2048 if 0 else 1536)}))
    pos=[];nor=[];uv=[];si=[];sw=[];idx=[];mo=[];gr=[];n=0;ni=0
    for p,dd,ww,u,t,mat in parts:
        N=np.zeros_like(p); tv=t[...,0]; fn=np.cross(p[tv[:,1]]-p[tv[:,0]],p[tv[:,2]]-p[tv[:,0]])
        for k in range(3): np.add.at(N,tv[:,k],fn)
        N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12
        key=t.reshape(-1,2); un,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); vi,ui=un[:,0],un[:,1]
        pos.append(p[vi]);nor.append(N[vi]);uv.append(u[ui]); w4=np.argsort(-ww[vi],1)[:,:4]; x=np.take_along_axis(ww[vi],w4,1); x=np.maximum(x,0); x/=x.sum(1,keepdims=True)+1e-9; si.append(w4);sw.append(x)
        mo.append(np.stack([d[vi] for d in dd])); idx.append(inv+n); gr.append(dict(mat,s=ni,c=len(inv))); n+=len(un); ni+=len(inv)
    pos=np.concatenate(pos);nor=np.concatenate(nor);uv=np.concatenate(uv);si=np.concatenate(si);sw=np.concatenate(sw);idx=np.concatenate(idx);mo=np.concatenate(mo,1)
    y0=pos[:,1].min(); off=np.array([0,-y0,0]); pos=(pos+off)/10; J=(J+off)/10; mo/=10
    uv[:,1]=uv[:,1]
    aff=np.flatnonzero(np.abs(mo).max((0,2))>5e-5)
    skinhead=P[:13380]; nose=skinhead[np.argmax(np.where(np.abs(skinhead[:,1]-jp('head____head')[1])<2.2,skinhead[:,2],-9))]
    foot={s_:((P[base['joints'][f'toe1-1.{s_}____head']].mean(0)+off)/10).tolist() for s_ in 'LR'}
    buf=b''; lay={}
    def put(k,a):
        global buf
    chunks=[]; ofs=0
    for k,a in dict(pos=pos.astype('<f4'),nor=np.round(nor*32767).astype('<i2'),uv=uv.astype('<f4'),si=si.astype('u1'),sw=np.round(sw*65535).astype('<u2'),idx=idx.astype('<u4'),mi=aff.astype('<u4'),md=np.clip(np.round(mo[:,aff]*2e5),-32767,32767).astype('<i2')).items():
        b=a.tobytes(); b+=b'\0'*(-len(b)%4); lay[k]=[ofs,a.size]; chunks.append(b); ofs+=len(b)
    open(f"{OUT}/{c['id']}.bin",'wb').write(b''.join(chunks))
    meta['people'].append({'id':c['id'],'g':g,'nv':n,'lay':lay,'groups':gr,'J':np.round(J,4).tolist(),'top':(ex['headTop']+off[1])/10,'nose':((nose+off)/10).tolist(),'fing':{s_:((jp(f'finger3-3.{s_}____tail')+off)/10).tolist() for s_ in 'LR'},'toe':{s_:((jp(f'toe1-2.{s_}____tail')+off)/10).tolist() for s_ in 'LR'}})
    print(c['id'],'verts',n,'tris',len(idx)//3,'рост',round((ex['headTop']+off[1])/10,2),'KB',ofs//1024)
json.dump(meta,open(f'{OUT}/people.json','w'))
