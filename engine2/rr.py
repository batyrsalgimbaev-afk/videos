import sys,base64,subprocess as sp,os,time
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1080,'height':1920})
    errs=[];pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+HERE+'/web/index.html');pg.evaluate('window.READY')
    if errs:print(errs);sys.exit(1)
    if mode=='check':
        from PIL import Image;import io
        ts=[float(x) for x in sys.argv[2:]];cols=5;sheet=Image.new('RGB',(270*cols,480*((len(ts)+cols-1)//cols)))
        t0=time.time()
        for k,t in enumerate(ts):
            d=pg.evaluate(f'render({int(t*30)})');im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])))
            if len(ts)==1: im.save(HERE+'/one.png')
            sheet.paste(im.resize((270,480)),((k%cols)*270,(k//cols)*480))
        print('sec/frame',round((time.time()-t0)/len(ts),2))
        if errs:print(errs[:5])
        sheet.save(HERE+'/check.png');sys.exit()
    a,bb,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
    f=sp.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',out+'.tmp.mp4'],stdin=sp.PIPE)
    for n in range(a,bb):
        d=pg.evaluate(f'render({n})');f.stdin.write(base64.b64decode(d.split(',')[1]))
    f.stdin.close();r=f.wait()
    if errs:print(errs[:5])
    if r==0:os.rename(out+'.tmp.mp4',out)
    sys.exit(r)
