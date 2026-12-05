import sys,math,wave,json,subprocess as sp
import numpy as np
from whisp import whisper
from PIL import Image,ImageDraw,ImageFont
SR=48000;W,H,F=1080,1920,30
SEG=[('Ты засыпаешь в последнем автобусе.','n'),('Просыпаешься в два часа ночи. За окном... ни одного фонаря.','n'),
('Телефон вибрирует. Неизвестный номер.','n'),('Если ты это читаешь... не смотри на водителя.','w'),
('Правило первое. В салоне двадцать мест. Пассажиров должно быть... девятнадцать.','n'),('Ты считаешь. Один... пять... двенадцать... двадцать.','n'),
('Без тебя.','w'),('Правило второе. Лишний... всегда улыбается.','n'),('Ты медленно поднимаешь глаза. Все спят.','n'),
('Все... кроме женщины в красном шарфе. Она смотрит прямо на тебя. И улыбается.','w'),('Автобус резко останавливается. Двери открываются.','n'),
('Правило третье. Не выходи, пока не выйдет она.','n'),('Но она не выходит. Она встаёт... и идёт к тебе.','n'),
('Садится рядом. И шепчет на ухо: это я тебе написала. Лишний здесь... не я.','w'),('Телефон вибрирует снова. Фотография. На ней твоё место.','n'),
('И ты на ней... улыбаешься.','w')]
GAP=[.7,.7,.5,.9,.7,.8,.7,.7,1.1,.8,.7,.7,.8,.8,1.0,.4]
def rd(f):
    w=wave.open(f);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
    x=x[::w.getnchannels()]; t=np.arange(0,len(x)*SR//sr)/SR
    return np.interp(t,np.arange(len(x))/sr,x)
rng=np.random.default_rng(1)
def ir(dur,dec): n=int(dur*SR); return rng.standard_normal(n)*np.exp(-np.arange(n)/SR*dec)*.02
IR=ir(1.6,4.5)
def conv(x,h): n=len(x)+len(h); N=1<<(n-1).bit_length(); return np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(h,N),N)[:n]
def active(x,th=.02):
    e=np.convolve(np.abs(x),np.ones(480)/480,'same'); i=np.where(e>th)[0]; return (i[0],i[-1]) if len(i) else (0,len(x))
def voiced(x):
    y=x[np.abs(x)>.01];v=[];N=int(.04*SR)
    for j in range(0,len(y)-N,N):
        a=y[j:j+N]-y[j:j+N].mean();c=np.correlate(a,a,'full')[N-1:];c/=c[0]+1e-9;v.append(c[int(SR/400):int(SR/70)].max())
    r=float(np.median(v)) if v else 0;print('voicing',round(r,2));return r
voc=[];meta=[]
for i,(txt,k) in enumerate(SEG):
    x=rd(f'seg/{i:02d}.wav'); a,b=active(x,.008); x=x[max(0,a-1200):b+2400]
    if k=='w' and voiced(x)>.3: x=whisper(x,SR,32)
    x=x/ (np.sqrt(np.mean(x[np.abs(x)>.01]**2))+1e-9)*(.16 if k=='n' else .15)
    act=[(s/SR,e/SR) for s,e in [active(x,.03)]][0]
    voc.append(x); meta.append(act)
starts=[];t=.9
for i,x in enumerate(voc): starts.append(t); t+=len(x)/SR+GAP[i]
END=t+3.2; DUR=END
N=int(DUR*SR); L=np.zeros(N); Rt=np.zeros(N)
def put(at,x,pan=0.,g=1.):
    j=int(at*SR); n=min(len(x),N-j); L[j:j+n]+=x[:n]*g*min(1,1-pan); Rt[j:j+n]+=x[:n]*g*min(1,1+pan)
dry=np.zeros(N)
for i,x in enumerate(voc):
    k=SEG[i][1]; pan=-.55 if i==13 else (.25 if k=='w' else 0)
    put(starts[i],x,pan); j=int(starts[i]*SR)
    if k=='w': put(starts[i]+.015,x,-pan,.25)
    dry[j:j+len(x)]+=x*(.18 if k=='n' else .3)
wet=conv(dry,IR)[:N]; L+=wet; Rt+=wet
tt=np.arange(N)/SR
# drone
dr=sum(np.sin(2*np.pi*f*tt+p) for f,p in[(43.65,0),(44.1,1),(65.4,2),(92.5,.5)])/4
swell=.5+.5*np.clip(tt/DUR,0,1)
noise=np.convolve(rng.standard_normal(N),np.ones(200)/200,'same')*3
drone=(dr*.05+noise*.02*(1+.6*np.sin(tt*.7)))*swell
for s in starts[6],starts[9],starts[13],starts[15]:
    drone*=1-.6*np.exp(-((tt-s+.25)/.25)**2)  # ducking silence before scare
L+=drone; Rt+=drone*.97
def boom(at,g=.5):
    n=np.arange(int(1.6*SR))/SR; f=55*np.exp(-n*1.5)+30; x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-n*2.2)*g
    x+=rng.standard_normal(len(n))*np.exp(-n*12)*g*.3; put(at,x)
def sting(at,g=.18):
    n=np.arange(int(2.5*SR))/SR; x=sum(np.sin(2*np.pi*f*n*(1+.004*np.sin(n*30+f))) for f in[311,330,349,466,494])/5
    x*=np.minimum(1,n*20)*np.exp(-n*1.3)*g; put(at,x,-.3); put(at+.02,x,.3)
def heart(a,b,g=.35):
    t0=a
    while t0<b:
        for d,gg in[(0,1),(.22,.7)]:
            n=np.arange(int(.25*SR))/SR; put(t0+d,np.sin(2*np.pi*48*n)*np.exp(-n*22)*g*gg)
        t0+=.9
def buzz(at,dur=1.2):
    n=np.arange(int(dur*SR))/SR; x=np.sign(np.sin(2*np.pi*170*n))*((n%.45)<.3)*.06; put(at,x)
def hiss(at):
    n=np.arange(int(1.3*SR))/SR; x=rng.standard_normal(len(n))*np.exp(-n*2.5)*.09*np.minimum(1,n*30); put(at,np.convolve(x,np.ones(6)/6,'same'))
boom(.05,.55); boom(starts[4]-.1,.35); boom(starts[7]-.1,.35); boom(starts[11]-.1,.35)
sting(starts[6]); boom(starts[6],.6); sting(starts[9]+.05); boom(starts[9]+1.0,.45); sting(starts[15],.22); boom(starts[15]+1.4,.7)
buzz(starts[2]); buzz(starts[14]); hiss(starts[10]+1.6)
for i in(3,6,9,13,15): heart(starts[i],starts[i]+len(voc[i])/SR+GAP[i])
m=np.stack([L,Rt],1); m/=np.abs(m).max()/.95
m=np.tanh(m*1.4)/np.tanh(1.4)
with wave.open('imba.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
json.dump({'starts':starts,'lens':[len(x)/SR for x in voc],'act':meta,'dur':DUR},open('timing.json','w'))
print('dur',round(DUR,1),[round(s,1) for s in starts])
