# voice re-timing (dramatic pauses) + music bed + sfx  -> mix.wav, web/words.js
import json,wave,numpy as np
SR=48000
W=json.load(open('words_raw.json'))
PAUSE={22:.3,57:.45,86:.7,91:.5,100:.3,121:1.0,123:.45,127:.7,131:.9,144:.7}
def rd(f):
    w=wave.open(f);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
    x=x[::w.getnchannels()];t=np.arange(0,len(x)*SR//sr)/SR;return np.interp(t,np.arange(len(x))/sr,x)
v=rd('voice_raw.wav')
LEAD=0.35
cuts=[];  # (cut_time_in_raw, extra)
for i,e in sorted(PAUSE.items()):
    a=W[i-1][2]/1000;b=W[i][1]/1000;cuts.append(((a+b)/2,e))
def shift(t):
    return LEAD+t+sum(e for c,e in cuts if c<=t)
parts=[];prev=0
for c,e in cuts:
    j=int(c*SR);parts.append(v[int(prev*SR):j]);parts.append(np.zeros(int(e*SR)));prev=c
parts.append(v[int(prev*SR):])
voice=np.concatenate([np.zeros(int(LEAD*SR))]+parts)
words=[[w[0],round(shift(w[1]/1000),3),round(shift(w[2]/1000),3)] for w in W]
words[113][0]='лежал'
VEND=len(voice)/SR
DUR=VEND+3.6
N=int(DUR*SR);t=np.arange(N)/SR
L=np.zeros(N);R=np.zeros(N)
voice=voice/np.abs(voice).max()*.8
L[:len(voice)]+=voice;R[:len(voice)]+=voice
rng=np.random.default_rng(3)
def wt(i):return words[i][1]
def put(at,x,g=1.,pan=0.):
    j=int(at*SR);n=min(len(x),N-j)
    if n<=0:return
    L[j:j+n]+=x[:n]*g*min(1,1-pan);R[j:j+n]+=x[:n]*g*min(1,1+pan)
def env(n,a,d):
    k=np.arange(n)/SR;return np.minimum(1,k/a)*np.exp(-k*d)
def lp(x,k):return np.convolve(x,np.ones(k)/k,'same')
# ---- music: soft mysterious piano arpeggio + pad (A minor) ----
def note(f,dur,g=.08):
    n=int(dur*SR);k=np.arange(n)/SR
    x=(np.sin(2*np.pi*f*k)+.4*np.sin(2*np.pi*2*f*k)*np.exp(-k*3)+.15*np.sin(2*np.pi*3*f*k)*np.exp(-k*5))*env(n,.005,2.2)*g
    return x
chords=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,207.7,246.9]]  # Am F G E
mus=np.zeros(N)
storm0,storm1=wt(57)-.3,wt(91)-.2
creep0=wt(121)-.4
bt=.42;k=0;tt=.2
while tt<VEND+2:
    c=chords[(k//8)%4];f=[c[0],c[1],c[2],c[1]*2,c[2],c[1],c[0]*2,c[2]][k%8]
    g=.07
    if storm0<tt<storm1:g=.03
    if tt>creep0:g=0
    if g>0:
        x=note(f,2.0,g);j=int(tt*SR);n=min(len(x),N-j);mus[j:j+n]+=x[:n]
    tt+=bt;k+=1
pad=np.zeros(N)
for k2 in range(int(VEND/3.36)+2):
    c=chords[k2%4];a=k2*3.36;n=int(3.6*SR);kk=np.arange(n)/SR
    x=sum(np.sin(2*np.pi*f/2*kk+i) for i,f in enumerate(c))*np.minimum(1,kk/.8)*np.minimum(1,(3.6-kk)/.8)*.025
    j=int(a*SR);m=min(n,N-j)
    if m>0:pad[j:j+m]+=x[:m]
pad*=np.where(t>creep0,0,1)
mus+=pad
put(0,lp(mus,3),1)
# ---- sea ambience ----
sea=lp(rng.standard_normal(N),60)*(.5+.5*np.sin(t*.9))*0.18
seamask=np.ones(N);seamask[(t>wt(47)-.3)&(t<storm0)]=.35
put(0,sea*seamask)
# ---- storm: rain + wind + thunder ----
sm=np.clip((t-storm0)/.6,0,1)*np.clip((storm1-t)/.8,0,1)
rain=(rng.standard_normal(N)-lp(rng.standard_normal(N),4))*.09*sm
wind=lp(rng.standard_normal(N),300)*6*(.6+.4*np.sin(t*1.7))*sm*.35
L+=rain+wind;R+=np.roll(rain,240)+wind
def thunder(at,g=.6):
    n=int(3*SR);k=np.arange(n)/SR;x=lp(rng.standard_normal(n),30)*7*env(n,.02,1.3)*g;x+=np.sin(2*np.pi*40*k)*env(n,.01,2)*g*.5;put(at,x)
for a in[storm0+.15,wt(61)-.05,wt(71)+.4,wt(82)]:thunder(a)
# ---- sfx ----
def boom(at,g=.45):
    n=int(1.5*SR);k=np.arange(n)/SR;f=60*np.exp(-k*1.5)+32;put(at,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k*2.4)*g)
def whoosh(at,g=.12):
    n=int(.6*SR);k=np.arange(n)/SR;x=lp(rng.standard_normal(n),12)*np.sin(np.pi*k/.6)**2*g*3;put(at-.3,x)
def pop(at,g=.2):
    n=int(.15*SR);k=np.arange(n)/SR;put(at,np.sin(2*np.pi*(600+2000*k)*k)*np.exp(-k*30)*g)
def knock(at):
    for d in(0,.28,.5):
        n=int(.12*SR);k=np.arange(n)/SR;put(at+d,(np.sin(2*np.pi*120*k)+lp(rng.standard_normal(n),3))*np.exp(-k*40)*.5)
def step(at,g=.35):
    n=int(.25*SR);k=np.arange(n)/SR;x=(np.sin(2*np.pi*70*k)+.5*lp(rng.standard_normal(n),6))*np.exp(-k*25)*g
    put(at,x);c=np.sin(2*np.pi*(380+90*np.sin(k*30))*k)*np.exp(-k*9)*.04;put(at+.05,c)
def horn(at):
    n=int(2.2*SR);k=np.arange(n)/SR;x=(np.sign(np.sin(2*np.pi*98*k))*.3+np.sin(2*np.pi*98*k))*np.minimum(1,k/.1)*np.minimum(1,(2.2-k)/.3)*.06;put(at,lp(x,8))
def heart(a,b,g=.4):
    x0=a
    while x0<b:
        for d,gg in((0,1),(.22,.7)):
            n=int(.25*SR);k=np.arange(n)/SR;put(x0+d,np.sin(2*np.pi*48*k)*np.exp(-k*22)*g*gg)
        x0+=.85
def sting(at,g=.16):
    n=int(2.5*SR);k=np.arange(n)/SR;x=sum(np.sin(2*np.pi*f*k*(1+.004*np.sin(k*30+f))) for f in[311,330,466,494])/4*np.minimum(1,k*20)*np.exp(-k*1.2)*g;put(at,x,1,-.3);put(at+.02,x,1,.3)
boom(.05,.5);pop(wt(1));pop(wt(12));boom(wt(21),.35);pop(wt(28));pop(wt(31))
whoosh(wt(11));whoosh(wt(22));whoosh(wt(32));whoosh(wt(42));whoosh(wt(71));whoosh(wt(91));whoosh(wt(111));whoosh(wt(131))
pop(wt(61));horn(wt(96)-.2);knock(wt(103)-.05);boom(wt(110),.45);sting(wt(110)+.1,.12)
boom(wt(121)-.1,.5);heart(wt(121),VEND+2)
for k in range(6):step(wt(123)+k*.42,.3+.05*k)
sting(wt(129),.2);boom(wt(130),.5);sting(wt(146),.2);boom(wt(148)+.3,.65)
# drone creepy end
dr=(np.sin(2*np.pi*43.6*t)+np.sin(2*np.pi*44.1*t+1)+np.sin(2*np.pi*65.4*t+2))/3*.06*np.clip((t-creep0)/1.5,0,1)
L+=dr;R+=dr
m=np.stack([L,R],1);m/=np.abs(m).max()/.95;m=np.tanh(m*1.3)/np.tanh(1.3)
with wave.open('mix.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
open('web/words.js','w').write('const WORDS='+json.dumps(words,ensure_ascii=False)+';const DUR='+str(round(DUR,3))+';const VEND='+str(round(VEND,3))+';')
print('dur',round(DUR,2),'vend',round(VEND,2))
