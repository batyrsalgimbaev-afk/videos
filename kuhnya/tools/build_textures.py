"""Текстуры комнаты из фотографий: python3 build_textures.py <папка с фото> <папка вывода>"""
import sys,cv2,numpy as np,glob
from scipy.optimize import minimize
U,O=sys.argv[1],sys.argv[2]
P={k:cv2.imread(glob.glob(f'{U}/{f}*')[0]) for k,f in dict(a='99265c58',b='343e5e38',c='31f7b5cf',d='af5e300e',f='f452e389').items()}
s=2212/2000
def warp(k,q,w,h): return cv2.warpPerspective(P[k],cv2.getPerspectiveTransform(np.float32(q)*s,np.float32([[0,0],[w,0],[w,h],[0,h]])),(w,h),flags=cv2.INTER_CUBIC)
def delight(im,sig,mean=None):
    f=im.astype(np.float32); lo=cv2.GaussianBlur(f,(0,0),sig,borderType=cv2.BORDER_REFLECT); r=f/(lo+1)
    return r*(np.float32(mean) if mean is not None else lo.mean((0,1)))
def seamless(im,b):
    h,w=im.shape[:2]
    for ax,n in((0,h),(1,w)):
        im=np.moveaxis(im,ax,0); a=np.linspace(0,1,b)[:,None,None]; m=im[:n-b].copy(); m[:b]=im[:b]*a+im[n-b:]*(1-a); im=np.moveaxis(m,0,ax); 
    return im
save=lambda n,i,q=88:cv2.imwrite(f'{O}/{n}.jpg',np.clip(i,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,q])
# --- кирпич: доводим углы, чтобы швы стали строго горизонтальными
q0=np.float32([(1130,140),(1672,45),(1640,665),(1118,625)])
def score(d):
    im=cv2.cvtColor(warp('a',q0+np.float32([[0,0],[0,d[0]],[0,d[1]],[0,d[2]]]),300,340),cv2.COLOR_BGR2GRAY).astype(np.float32)
    im-=cv2.GaussianBlur(im,(0,0),8); g=0
    for c in range(3): g=g+im[:,c*100:(c+1)*100].mean(1)/3
    return -float((g**2).mean())
best=min((minimize(score,x0,method='Nelder-Mead',options=dict(initial_simplex=np.array([x0,np.add(x0,[25,0,0]),np.add(x0,[0,25,0]),np.add(x0,[0,0,25])]),maxiter=150)) for x0 in([0,0,0],[20,10,0],[-20,-10,0],[0,25,0],[0,-25,0],[25,40,0])),key=lambda r:r.fun)
print('кирпич',best.x,best.fun,score([0,0,0]))
br=warp('a',q0+np.float32([[0,0],[0,best.x[0]],[0,best.x[1]],[0,best.x[2]]]),1024,1160)
br=br[24:1160-36]; f0=br.astype(np.float32); a0=np.zeros(br.shape[:2],np.float32); a0[480:,380:500]=1; a0=cv2.GaussianBlur(a0,(0,0),22)[...,None]; loc=cv2.GaussianBlur(f0,(0,0),14); far=cv2.GaussianBlur(f0,(0,0),70); br=f0*(1-a0+a0*far/(loc+1)); br=delight(br,45,(222,228,230)); br=np.clip(228+(br-228)*1.5,0,255)
save('brick',br)
g=cv2.GaussianBlur(cv2.cvtColor(np.clip(br,0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),1.6)
def nrm(g,k):
    dx=cv2.Sobel(g,cv2.CV_32F,1,0)*k; dy=cv2.Sobel(g,cv2.CV_32F,0,1)*k; n=np.dstack([np.ones_like(g),dy,-dx]); n/=np.linalg.norm(n,axis=2,keepdims=True); return n*127.5+127.5
save('brick_n',nrm(g,.02))
# --- обои
wa=P['a'][int(570*s):int(1000*s),int(1720*s):int(1990*s)]; wa=delight(cv2.resize(wa,(700,1000)),60,(188,196,206)); wa=seamless(np.float32(wa),120); m=wa.mean((0,1)); save('wall',m+(wa-m)*1.25)
# --- подушки (зигзаг)
save('cush',delight(warp('f',[(1405,965),(1755,1030),(1735,1110),(1420,1060)],512,400),90,(165,170,178))*1.0)
# --- клеёнка: коллаж из настоящих фрагментов клеёнки с фото
W,H=1500,1000; rng=np.random.default_rng(3)
def lin(w,h,c,a):
    n=cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),sigmaX=14,sigmaY=.7)*6+cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),sigmaX=.7,sigmaY=14)*3
    return np.float32(c)+n[...,None]*a
T=lin(W,H,(212,208,212),5)
def rect(x,y,w,h,c,a=4): T[y:y+h,x:x+w]=lin(w,h,c,a)[:T.shape[0]-y,:T.shape[1]-x]
pat={'gr':('d',[(610,1177),(900,1167),(886,1404),(527,1417)]),'gr2':('f',[(172,1305),(440,1240),(470,1338),(166,1458)]),'cup':('f',[(603,1155),(850,1088),(943,1190),(642,1283)]),'br':('f',[(660,1370),(925,1287),(1040,1425),(690,1497)]),'cb':('d',[(1247,1190),(1462,1187),(1507,1350),(1287,1368)]),'br2':('d',[(1140,915),(1238,912),(1276,1045),(1172,1048)])}
def paste(k,x,y,w,h):
    c,q=pat[k]; im=warp(c,q,w,h).astype(np.float32); lo=cv2.GaussianBlur(im,(0,0),w*.35); im=im/(lo+1)*lo.mean((0,1)); t={'cup':168,'cb':182}.get(k,138); im*=t/im.mean(); im=t+(im-t)*1.45
    im[...,0]*=1.0; gy=im.mean(2,keepdims=True); im=gy+(im-gy)*.45+np.float32([-3,0,4]); T[y:y+h,x:x+w]=np.clip(im,8,245)[:H-y,:W-x]
for x,y,w,h,c in[(0,0,360,220,(226,224,226)),(520,130,300,160,(232,230,232)),(900,300,260,150,(230,228,230)),(180,520,320,140,(231,229,231)),(1150,620,300,200,(226,224,226)),(620,820,340,150,(232,230,232)),(1200,40,220,180,(200,196,202)),(330,300,200,200,(198,194,200)),(780,560,240,190,(199,195,201))]: rect(x,y,w,h,c)
paste('gr',90,60,260,200);paste('cup',560,40,300,230);paste('br2',1010,110,250,190);paste('cb',330,300,250,190);paste('gr2',720,370,270,200);paste('cup',1120,380,300,230);paste('br2',60,480,240,180);paste('cb',900,690,250,190);paste('gr',400,700,270,200);paste('br2',1230,770,250,190);paste('cup',60,740,270,210)
save('cloth',cv2.GaussianBlur(np.clip(T,0,255),(0,0),.6),90)
# --- медальоны слева от окна
md=[P['b'][int(a*s):int(b*s),int(c*s):int(d*s)] for a,b,c,d in((25,140,15,115),(150,264,28,128),(265,385,38,140))]
save('medal',np.clip(np.vstack([cv2.resize(m,(256,290)) for m in md]).astype(np.float32)*1.5,0,255))
# --- фартук кухни, пол плиткой
t=lin(512,512,(196,192,188),6); 
for i in range(0,512,128):
    for j in range(-1,3):
        x=(j*256+(i//128)*64)%512; t[i:i+2,:]*=.86; t[i:i+128,x:x+2]*=.86; cv2.rectangle(t,(int(x)+4,i+4),(int(x)+26,i+26),(90,84,80),-1)
save('tile',t)
