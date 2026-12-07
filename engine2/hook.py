"""Крючок в начало ролика: первые ~2 с — самый жуткий момент истории (видео+звук) с крупной надписью сверху, затем белая вспышка и история с начала.
usage: python3 hook.py in.mp4 out.mp4 --from SEC [--dur 2.2] --text "НЕ ОТКРЫВАЙ|ЭТУ ДВЕРЬ"   (| = перенос строки)
Выбирай момент без своих выносок (их закроет тёмная плашка), обычно — поворот/жуткий кадр из второй половины."""
import subprocess as sp,argparse,os,tempfile
from PIL import Image,ImageDraw,ImageFont
HERE=os.path.dirname(os.path.abspath(__file__));FONT=os.path.join(HERE,'web','M.ttf')
ap=argparse.ArgumentParser();ap.add_argument('inp');ap.add_argument('out');ap.add_argument('--from',dest='t0',type=float,required=True);ap.add_argument('--dur',type=float,default=2.2);ap.add_argument('--text',default='')
a=ap.parse_args();T,D=a.t0,a.dur
im=Image.new('RGBA',(1080,1920),(0,0,0,0));g=ImageDraw.Draw(im)
for y in range(0,720):g.line([(0,y),(1080,y)],fill=(0,0,0,int(235*min(1,(720-y)/260))))
lines=[l for l in a.text.split('|') if l]
for i,l in enumerate(lines):
    size=130
    while True:
        f=ImageFont.truetype(FONT,size)
        try:f.set_variation_by_axes([900])
        except Exception:pass
        w=g.textlength(l,font=f)
        if w<980 or size<60:break
        size-=6
    y=170+i*(size+30)
    g.text((540,y),l,font=f,anchor='mt',fill=(255,216,58,255) if i==len(lines)-1 else (255,255,255,255),stroke_width=12,stroke_fill=(17,17,17,255))
tmp=tempfile.mkdtemp();ov=os.path.join(tmp,'ov.png');im.save(ov)
fc=(f"[1:v]setpts=PTS-STARTPTS,eq=contrast=1.12:saturation=1.1[hv];[hv][2:v]overlay=0:0,fade=out:st={D-0.12}:d=0.12:color=white[vh];"
    f"[1:a]asetpts=PTS-STARTPTS,afade=out:st={D-0.1}:d=0.1[ah];"
    f"[0:v]setpts=PTS-STARTPTS[v1];[0:a]asetpts=PTS-STARTPTS[a1];[vh][ah][v1][a1]concat=n=2:v=1:a=1[v][a]")
sp.check_call(['ffmpeg','-v','error','-y','-i',a.inp,'-ss',str(T),'-t',str(D),'-i',a.inp,'-loop','1','-t',str(D),'-framerate','30','-i',ov,'-filter_complex',fc,'-map','[v]','-map','[a]',
  '-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',a.out])
print('hook ok ->',a.out)
