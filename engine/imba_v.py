import sys,math,json,subprocess as sp
import numpy as np
from PIL import Image,ImageDraw,ImageFont
W,H,F=1080,1920,30
D='/usr/share/fonts/truetype/google-fonts/ofl/firasans/'
fc={}
def font(s,it=False): return fc.setdefault((s,it),ImageFont.truetype(D+('FiraSans-BlackItalic.ttf' if it else 'FiraSans-Black.ttf'),s))
def T(d,x,y,t,s,c=(255,255,255),sw=0,it=False,a='mm'): d.text((x,y),t,font=font(s,it),fill=c,anchor=a,stroke_width=sw,stroke_fill=(8,8,12))
TM=json.load(open('timing.json')); S=TM['starts']; LN=TM['lens']; AC=TM['act']; DUR=TM['dur']
TXT=['Ты засыпаешь в последнем автобусе.','Просыпаешься в два часа ночи. За окном... ни одного фонаря.','Телефон вибрирует. Неизвестный номер.','Если ты это читаешь... не смотри на водителя.','Правило первое. В салоне двадцать мест. Пассажиров должно быть... девятнадцать.','Ты считаешь. Один... пять... двенадцать... двадцать.','Без тебя.','Правило второе. Лишний... всегда улыбается.','Ты медленно поднимаешь глаза. Все спят.','Все... кроме женщины в красном шарфе. Она смотрит прямо на тебя. И улыбается.','Автобус резко останавливается. Двери открываются.','Правило третье. Не выходи, пока не выйдет она.','Но она не выходит. Она встаёт... и идёт к тебе.','Садится рядом. И шепчет на ухо: это я тебе написала. Лишний здесь... не я.','Телефон вибрирует снова. Фотография. На ней твоё место.','И ты на ней... улыбаешься.']
WH={3,6,9,13,15}
# word timings: proportional to length incl. pause weight for '...'
WT=[]
for i,txt in enumerate(TXT):
    ws=txt.split(); wt=[len(w)+3+(8 if w.endswith('...') else 0)+(5 if w[-1] in '.,:' else 0) for w in ws]
    a,b=AC[i]; c=np.cumsum([0]+wt[:-1])/sum(wt); st=[S[i]+a+x*(b-a) for x in c]
    ch=[];cur=[]
    for w,s in zip(ws,st):
        cur.append((w,s))
        if len(cur)>=3 or w[-1] in '.:' or (w.endswith(',') and len(cur)>=2): ch.append(cur);cur=[]
    if cur: ch.append(cur)
    WT.append(ch)
def word_t(i,k):  # start time of k-th word of segment i
    return [s for c in WT[i] for _,s in c][k]
SKIN=(236,196,168);INK=(12,10,18);RED=(225,25,50)
def person(d,x,y,s,mood='sleep',hair=(60,42,36),body=(100,106,128),scarf=False):
    lw=max(2,int(9*s))
    d.rounded_rectangle([x-150*s,y+120*s,x+150*s,y+520*s],90*s,fill=body,outline=INK,width=lw)
    if scarf: d.ellipse([x-195*s,y-195*s,x+195*s,y+195*s],fill=(28,16,22))
    d.ellipse([x-150*s,y-150*s,x+150*s,y+150*s],fill=SKIN if not scarf else (218,205,205),outline=INK,width=lw)
    d.chord([x-155*s,y-165*s,x+155*s,y+80*s],185,355,fill=hair)
    for k in(-1,1):
        ex,ey=x+k*60*s,y+2*s
        if mood=='sleep': d.arc([ex-34*s,ey-24*s,ex+34*s,ey+18*s],10,170,fill=INK,width=lw)
        elif mood=='creepy':
            d.ellipse([ex-42*s,ey-46*s,ex+42*s,ey+46*s],fill=(5,3,6)); d.ellipse([ex-9*s,ey-9*s,ex+9*s,ey+9*s],fill=(255,240,240))
        else:
            d.ellipse([ex-38*s,ey-42*s,ex+38*s,ey+42*s],fill='white',outline=INK,width=max(2,int(6*s)))
            r=8 if mood in('grin','fear') else 18; d.ellipse([ex-r*s,ey-r*s,ex+r*s,ey+r*s],fill=INK)
        if mood=='fear': d.line([ex-34*s,ey-70*s+k*-10*s,ex+34*s,ey-70*s-k*-10*s],fill=INK,width=lw)
    my=y+80*s
    if mood in('grin','creepy'):
        wdt=120 if mood=='creepy' else 105
        d.chord([x-wdt*s,my-80*s,x+wdt*s,my+60*s],8,172,fill=(250,248,235),outline=INK,width=max(2,int(7*s)))
        for i in range(-5,6): d.line([x+i*20*s,my,x+i*20*s,my+52*s],fill=INK,width=max(1,int(4*s)))
    elif mood=='fear': d.ellipse([x-24*s,my-5*s,x+24*s,my+40*s],fill=INK)
    else: d.line([x-28*s,my+15*s,x+28*s,my+15*s],fill=INK,width=lw)
    if mood=='fear':
        d.ellipse([x+120*s,y-60*s,x+150*s,y-10*s],fill=(150,210,255))
    if scarf:
        d.rounded_rectangle([x-125*s,y+135*s,x+125*s,y+205*s],30*s,fill=RED)
        d.polygon([(x+40*s,y+190*s),(x+115*s,y+190*s),(x+135*s,y+420*s),(x+60*s,y+420*s)],fill=(190,20,42))
WOMAN=dict(hair=(30,18,24),body=(44,28,38),scarf=True)
def bus(open_=0,dark=0):
    im=Image.new('RGB',(W,H),(34,46,60)); d=ImageDraw.Draw(im)
    d.polygon([(0,0),(W,0),(680,640),(400,640)],fill=(62,78,92))
    d.polygon([(0,H),(W,H),(680,1120),(400,1120)],fill=(42,42,52))
    for i in range(8):
        y=1120+i*i*14; d.line([(400-i*i*9,y),(680+i*i*9,y)],fill=(50,50,62),width=3)
    d.rectangle([400,640,680,1120],fill=(16,20,30))
    if open_: d.rectangle([540-110*open_,680,540+110*open_,1120],fill=(200,222,212))
    for k in(-1,1):
        P=lambda u,v:(540+k*(140+400*u),880+v*(240+700*u))
        for a in(.04,.36,.7): d.polygon([P(a,-.8),P(a+.26,-.8),P(a+.26,-.12),P(a,-.12)],fill=(5,7,14),outline=(100,118,130),width=8)
        d.line([(540+k*60,300),(540+k*430,0)],fill=(205,228,218),width=16)
    return im
def seats(d,sleepers,t,skip=None):
    for i,(y,s) in enumerate([(930,.28),(1060,.42),(1270,.65)]):
        for k in(-1,1):
            x=540+k*(105+i*125+i*i*20)
            if sleepers and (i,k)!=skip: person(d,x,y-60*s+math.sin(t*1.3+i+k)*5,s,hair=[(60,42,36),(150,110,60),(30,30,36)][(i+k)%3],body=(76,84,98))
            d.rounded_rectangle([x-155*s,y+80*s,x+155*s,y+600*s],60*s,fill=(48,66,120),outline=INK,width=7)
            d.rounded_rectangle([x-110*s,y+95*s,x+110*s,y+170*s],25*s,fill=(180,190,205))
def phone(d):
    d.rounded_rectangle([170,330,910,1760],80,fill=(18,22,34),outline=(96,104,128),width=10)
    d.rounded_rectangle([440,352,640,392],20,fill=(4,4,8))
    for i in range(4): d.rounded_rectangle([90,1230+i*125,215,1325+i*125],45,fill=SKIN,outline=INK,width=7)
    d.rounded_rectangle([880,1300,1010,1720],60,fill=SKIN,outline=INK,width=7)
def card(d,n,title):
    d.rounded_rectangle([80,330,1000,430],50,fill=(40,30,10),outline=(250,200,60),width=5)
    T(d,540,380,f'ПРАВИЛО {n} · {title}',46,(250,205,70))
    d.rounded_rectangle([110,500,970,1380],40,fill=(232,228,216),outline=RED,width=12)
def seatmap(d,count,red=False):
    for i in range(20):
        x=300+(i%4)*135+(60 if i%4>1 else 0); y=600+(i//4)*165
        on=i<count; col=RED if (i==19 and on) or red else ((80,200,130) if on else (80,90,120))
        d.rounded_rectangle([x-50,y-55,x+50,y+55],24,fill=col,outline=INK,width=6)
        if on: T(d,x,y,str(i+1),40)
BUS=bus()
def ease(x): x=min(max(x,0),1); return x*x*(3-2*x)
def scene(i,u,t):
    """returns image, zoom, center(y), shake"""
    z,cy,sh=1+.06*min(u,6)/6,960,1.5
    if i==0:
        im=BUS.copy(); d=ImageDraw.Draw(im); seats(d,False,t)
        d.rounded_rectangle([250,1000,830,1920],110,fill=(44,60,112),outline=INK,width=10)
        person(d,540+math.sin(t*1.2)*14,1230,1.3,'sleep'); z=1.15-.08*min(u,4)/4; cy=1250
    elif i==1:
        im=Image.new('RGB',(W,H),(30,40,54)); d=ImageDraw.Draw(im)
        d.rounded_rectangle([90,300,990,1250],70,fill=(2,3,8),outline=(130,146,156),width=26)
        for k in range(16):
            x=(k*173-t*1100)%880+100; d.line([x,360+k*55,x+60,360+k*55],fill=(44,52,80),width=4)
        person(d,540,1460,1.25,'sleep' if t<word_t(1,1) else 'fear')
    elif i==2:
        im=Image.new('RGB',(W,H),(12,14,22)); d=ImageDraw.Draw(im); phone(d)
        if u<1.6: sh=16*abs(math.sin(u*60))
        p=ease((u-.2)/.3)
        d.rounded_rectangle([210,420-(1-p)*150,870,600-(1-p)*150],36,fill=(40,46,66))
        T(d,270,470-(1-p)*150,'НЕИЗВЕСТНЫЙ НОМЕР',38,(250,205,70),a='lm'); T(d,270,540-(1-p)*150,'Новое сообщение · 02:00',32,(150,156,178),a='lm')
        z=1.0+.12*ease(u/3)
    elif i==3:
        im=Image.new('RGB',(W,H),(12,14,22)); d=ImageDraw.Draw(im); phone(d)
        T(d,540,470,'НЕИЗВЕСТНЫЙ НОМЕР',40,(250,205,70))
        full='Если ты это читаешь... НЕ СМОТРИ на водителя.'; n=int(len(full)*min(1,u/(LN[3]*.8)))
        lines=['Если ты это читаешь...','НЕ СМОТРИ','на водителя.'];shown=full[:n]; y=640;k0=0
        d.rounded_rectangle([210,560,870,960],40,fill=(38,44,66))
        for ln_ in lines:
            part=shown[k0:k0+len(ln_)]; k0+=len(ln_)+1
            T(d,540,y,part,64 if 'СМОТРИ' in ln_ else 50,RED if ln_!=lines[0] else (255,255,255)); y+=110
        if u>LN[3]*.75:
            a=ease((u-LN[3]*.75)/.6); d.rounded_rectangle([300,1050,780,1210],30,fill=(10,10,14),outline=(90,90,100),width=8)
            for k in(-1,1): d.ellipse([540+k*90-26,1130-12,540+k*90+26,1130+12],fill=(int(255*a),int(40*a),int(50*a)))
        z=1+.18*ease(u/LN[3]); cy=800
    elif i==4:
        im=Image.new('RGB',(W,H),(12,14,22)); d=ImageDraw.Draw(im); card(d,1,'СЧИТАЙ')
        T(d,540,640,'МЕСТ В САЛОНЕ',58,INK); T(d,540,800,'20',210,(40,60,130))
        if t>word_t(4,6): T(d,540,1030,'ПАССАЖИРОВ',58,INK); T(d,540,1200,'19',210,RED)
    elif i==5:
        im=Image.new('RGB',(W,H),(12,14,22)); d=ImageDraw.Draw(im)
        ts=[word_t(5,k) for k in(2,3,4,5)]
        n=int(np.interp(t,[ts[0]-.3]+ts,[0,1,5,12,20])); seatmap(d,n); z=1+.1*ease(u/6)
    elif i==6:
        im=Image.new('RGB',(W,H),(40,4,10)); d=ImageDraw.Draw(im)
        person(d,540,900,2.1,'fear'); sh=10*max(0,1-u*1.5)+3; z=1.05+.2*ease(u/1.5); cy=900
    elif i==7:
        im=Image.new('RGB',(W,H),(12,14,22)); d=ImageDraw.Draw(im); card(d,2,'УЛЫБКА')
        person(d,540,800,1.5,'grin',body=(40,40,52)); T(d,540,1300,'ЛИШНИЙ УЛЫБАЕТСЯ',62,RED)
    elif i==8:
        im=BUS.copy(); d=ImageDraw.Draw(im); seats(d,True,t); z=1.02+.1*ease(u/5); cy=1000
    elif i==9:
        im=BUS.copy(); d=ImageDraw.Draw(im); seats(d,True,t,skip=(0,1) if u<1 else None)
        if u>=1.0 and u<3.6: person(d,540,840,.5,'grin',**WOMAN)
        if u>=3.6:
            im=Image.new('RGB',(W,H),(20,8,14)); d=ImageDraw.Draw(im)
            person(d,540,860,1.9+(u-3.6)*.08,'creepy' if u>5.5 else 'grin',**WOMAN); cy=860
        else: z=1+.35*ease((u-1)/2.4); cy=840
    elif i==10:
        im=bus(open_=ease((u-1.2)/1.6)); d=ImageDraw.Draw(im); seats(d,True,t)
        sh=22*max(0,1-u*1.2)+2
    elif i==11:
        im=Image.new('RGB',(W,H),(12,14,22)); d=ImageDraw.Draw(im); card(d,3,'ДВЕРИ')
        d.rectangle([340,560,740,1180],fill=(20,24,34)); d.line([540,560,540,1180],fill=(120,130,150),width=10)
        d.ellipse([400,660,680,940],outline=RED,width=28); d.line([440,700,640,900],fill=RED,width=28)
        T(d,540,1290,'НЕ ВЫХОДИ ПЕРВЫМ',62,RED)
    elif i==12:
        im=BUS.copy(); d=ImageDraw.Draw(im); seats(d,True,t)
        v=ease((u-word_t(12,4)+S[12])/3.5); person(d,540,860+v*v*260+abs(math.sin(t*4))*16*(v>0),.45+v*v*1.45,'grin',**WOMAN)
    elif i==13:
        im=Image.new('RGB',(W,H),(24,28,42)); d=ImageDraw.Draw(im)
        d.rounded_rectangle([40,430,1040,H],130,fill=(42,56,106))
        lean=ease(u/2.5)
        person(d,330,1090,1.25,'fear'); person(d,820-lean*170,990+lean*40,1.4,'creepy' if u>LN[13]*.6 else 'grin',**WOMAN)
        z=1+.25*ease(u/LN[13]); cy=1000
    elif i==14:
        im=Image.new('RGB',(W,H),(12,14,22)); d=ImageDraw.Draw(im); phone(d)
        if u<1.4: sh=16*abs(math.sin(u*60))
        if t>word_t(14,2):
            d.rounded_rectangle([220,500,860,1380],30,fill=(50,64,76)); d.rounded_rectangle([320,800,760,1380],80,fill=(48,66,120))
            T(d,540,560,'ФОТО · 02:07',44,RED)
            if t>word_t(14,4): person(d,540,950,1.05,'sleep')
        z=1+.12*ease(u/4)
    elif i==15:
        im=Image.new('RGB',(W,H),(12,14,22)); d=ImageDraw.Draw(im); phone(d)
        d.rounded_rectangle([220,500,860,1380],30,fill=(50,64,76)); d.rounded_rectangle([320,800,760,1380],80,fill=(48,66,120))
        T(d,540,560,'ФОТО · 02:07',44,RED)
        person(d,540,950,1.05,'sleep' if u<1.4 else 'creepy')
        if u>=1.4: d.ellipse([290,650,790,1190],outline=RED,width=14)
        z=1+.55*ease((u-1.4)/2.5); cy=980
    else:
        im=BUS.copy(); d=ImageDraw.Draw(im); seats(d,True,t)
        person(d,540,1000,.7,'creepy',hair=(60,42,36),body=(100,106,128))
    return im,z,cy,sh
yy,xx=np.mgrid[0:H,0:W]
VIG=(1-.62*np.clip(((xx-540)/720)**2+((yy-960)/1100)**2-.12,0,1)).astype(np.float32)
REDV=np.clip(((xx-540)/600)**2+((yy-960)/950)**2-.5,0,1).astype(np.float32)
rng=np.random.default_rng(3); GR=[rng.normal(0,9,(H//2,W//2)).astype(np.float32).repeat(2,0).repeat(2,1) for _ in range(6)]
GL=[(S[6],.35),(S[9]+3.6,.3),(S[15]+1.4,.45),(S[13]+LN[13]*.6,.2)]
def seg_at(t):
    for i in range(len(S)-1,-1,-1):
        if t>=S[i]-.15: return i
    return 0
def frame(n):
    t=n/F; i=seg_at(t) if t<S[-1]+LN[-1]+.3 else 16
    st=S[i]-.15 if i<16 else S[-1]+LN[-1]+.3; u=t-st
    im,z,cy,sh=scene(i,max(u,0),t)
    z+=.12*max(0,1-u*5)
    hx=math.sin(t*1.7)*sh+math.sin(t*3.1)*sh*.5; hy=math.cos(t*1.3)*sh
    z=max(z,1.03); bw,bh=W/z,H/z; x0=min(max(540-540/z+hx,0),W-bw); y0=min(max(cy-cy/z+hy,0),H-bh)
    im=im.resize((W,H),Image.BILINEAR,box=(x0,y0,x0+bw,y0+bh))
    a=np.asarray(im,np.float32)
    fl=1.0
    if i in(8,9,12) and (int(t*7)%23==0 or (i==9 and .85<u<1.0)): fl=.35
    a*= (VIG*fl)[...,None]
    if i in WH or i==16:
        beat=.5+.5*math.cos((t%.9)/.9*2*math.pi); a[...,0]+=REDV*70*(.4+.6*beat); a[...,1:]*= (1-REDV*.3)[...,None]
    if u<.12 and i: a*=.25+6*u
    a+=GR[n%6][...,None]
    for g0,gd in GL:
        if g0<=t<g0+gd:
            k=int(30*(1-(t-g0)/gd)); a[...,0]=np.roll(a[...,0],k,1); a[...,2]=np.roll(a[...,2],-k,1)
            r=np.random.default_rng(n)
            for _ in range(5):
                y0=int(r.integers(0,H-120)); h=int(r.integers(20,120)); a[y0:y0+h]=np.roll(a[y0:y0+h],int(r.integers(-90,90)),1)
            a+=25
    im=Image.fromarray(np.clip(a,0,255).astype(np.uint8)); d=ImageDraw.Draw(im)
    if i<16:
        mins=min(9,int(t/11)); d.rounded_rectangle([60,150,250,232],22,fill=(10,10,16)); T(d,155,191,'02:%02d'%mins,48)
        if i>=4:
            bad=t>=S[6]; d.rounded_rectangle([270,150,690,232],22,fill=RED if bad else (28,32,48)); T(d,480,191,'ПАССАЖИРОВ: '+('20' if bad else '?'),38)
        if i>=7: d.rounded_rectangle([710,150,1020,232],22,fill=(40,30,10)); T(d,865,191,'ПРАВИЛ: %d'%(1+(i>=7)+(i>=11)),38,(250,205,70))
        ch=None
        for c in WT[i]:
            if c[0][1]<=t+.03: ch=c
        if ch and t<S[i]+LN[i]+GAP_TAIL:
            wh=i in WH; f=70 if not wh else 66
            ws=[w.upper() for w,_ in ch]
            while sum(d.textlength(w,font=font(f,wh)) for w in ws)+20*len(ws)>980: f-=3
            spw=d.textlength(' ',font=font(f,wh)); tot=sum(d.textlength(w,font=font(f,wh)) for w in ws)+spw*(len(ws)-1)
            x=540-tot/2; act=max(k for k,(_,s) in enumerate(ch) if k==0 or s<=t+.03)
            pop=1+.15*max(0,1-(t-ch[act][1])*8)
            for k,w in enumerate(ws):
                col=((255,70,90) if wh else (205,255,60)) if k==act else ((255,255,255) if k<act else (150,150,160))
                if wh and k!=act: col=(235,200,205) if k<act else (130,110,115)
                ff=font(int(f*(pop if k==act else 1)),wh)
                bw_=d.textlength(w,font=font(f,wh)); d.text((x+bw_/2,1500),w,font=ff,anchor='mm',fill=col,stroke_width=9,stroke_fill=INK); x+=bw_+spw
    else:
        d.rectangle([0,0,W,H],fill=None); im=Image.fromarray((np.asarray(im)*.35).astype(np.uint8)); d=ImageDraw.Draw(im)
        T(d,540,780,'ЧАСТЬ 2?',160,(205,255,60),10); T(d,540,960,'Пиши «+», если хочешь узнать,',50,(255,255,255),6); T(d,540,1030,'кто он такой',50,(255,255,255),6)
    return im
GAP_TAIL=.45
if __name__=='__main__':
    if sys.argv[1]=='check':
        ts=[float(x) for x in sys.argv[2:]]
        sheet=Image.new('RGB',(270*5,480*((len(ts)+4)//5)))
        for k,t in enumerate(ts): sheet.paste(frame(int(t*F)).resize((270,480)),((k%5)*270,(k//5)*480))
        sheet.save('check4.png'); sys.exit()
    a,b,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
    p=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(F),'-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',out+'.tmp.mp4'],stdin=sp.PIPE)
    for n in range(a,b): p.stdin.write(frame(n).tobytes())
    p.stdin.close(); r=p.wait()
    import os
    if r==0: os.rename(out+'.tmp.mp4',out)
    sys.exit(r)
