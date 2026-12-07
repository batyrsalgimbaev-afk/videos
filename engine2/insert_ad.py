"""Вставка рекламного ролика (RubUP) в середину истории: видео замирает на кадре, поверх играет вставка со своим звуком, потом история продолжается.
usage: python3 insert_ad.py in.mp4 out.mp4 [--words web/words.js] [--at SECONDS] [--ad inserts/rubup.mp4]
Без --at точка выбирается автоматически: пауза после конца предложения (. ! ?) ближе всего к середине озвучки (из words.js)."""
import sys,json,re,subprocess as sp,os,argparse,tempfile
HERE=os.path.dirname(os.path.abspath(__file__))
ap=argparse.ArgumentParser();ap.add_argument('inp');ap.add_argument('out');ap.add_argument('--words',default='web/words.js');ap.add_argument('--at',type=float);ap.add_argument('--ad',default=os.path.join(HERE,'inserts','rubup.mp4'))
a=ap.parse_args()
def dur(f):return float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
T=a.at
if T is None:
    s=open(a.words).read();W=json.loads(re.search(r'WORDS=(\[.*?\]);',s).group(1));vend=float(re.search(r'VEND=([\d.]+)',s).group(1))
    best=None
    for i,w in enumerate(W[:-1]):
        if re.search(r'[.!?…»]$',w[0]):
            gap=W[i+1][1]-w[2];t=(w[2]+W[i+1][1])/2
            if gap<.25:continue
            sc=abs(t-vend/2)
            if 0.35*vend<t<0.65*vend and (best is None or sc<best[0]):best=(sc,t)
    T=best[1] if best else vend/2
D=dur(a.ad)
tmp=tempfile.mkdtemp();fr=os.path.join(tmp,'freeze.png')
sp.check_call(['ffmpeg','-v','error','-y','-ss',f'{T:.3f}','-i',a.inp,'-frames:v','1',fr])
fc=(f"[0:v]trim=0:{T:.3f},setpts=PTS-STARTPTS[va];[0:v]trim=start={T:.3f},setpts=PTS-STARTPTS[vb];"
    f"[2:v]fps=30,eq=brightness=-0.08:saturation=0.75,format=yuv420p[bg];"
    f"[1:v]fps=30,scale=1000:-2,setsar=1,pad=iw+16:ih+16:8:8:color=0xffd83a,format=yuva420p,fade=in:st=0:d=0.15:alpha=1,fade=out:st={D-0.15:.3f}:d=0.15:alpha=1[ad];"
    f"[bg][ad]overlay=(W-w)/2:(H-h)/2-60:shortest=1,format=yuv420p,setsar=1[vm];"
    f"[0:a]atrim=0:{T:.3f},asetpts=PTS-STARTPTS,afade=out:st={T-0.04:.3f}:d=0.04[aa];[0:a]atrim=start={T:.3f},asetpts=PTS-STARTPTS,afade=in:d=0.05[ab];"
    f"[1:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{D:.3f},asetpts=PTS-STARTPTS[am];"
    f"[va][aa][vm][am][vb][ab]concat=n=3:v=1:a=1[v][a]")
sp.check_call(['ffmpeg','-v','error','-y','-i',a.inp,'-i',a.ad,'-loop','1','-framerate','30','-t',f'{D:.3f}','-i',fr,'-filter_complex',fc,'-map','[v]','-map','[a]',
  '-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',a.out])
print(f'insert at {T:.2f}s, ad {D:.2f}s -> {a.out} ({dur(a.out):.2f}s)')
