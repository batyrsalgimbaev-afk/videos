# builds web/data.js from timing.json + story.py (run inside story folder)
import json,sys,numpy as np
sys.path.insert(0,'.')
from story import SEG,WH
TM=json.load(open('timing.json'));S=TM['starts'];AC=TM['act']
WT=[]
for i,(txt,_) in enumerate(SEG):
    ws=txt.split(); wt=[len(w)+3+(8 if w.endswith('...') else 0)+(5 if w[-1] in '.,:?' else 0) for w in ws]
    a,b=AC[i]; c=np.cumsum([0]+wt[:-1])/sum(wt); st=[S[i]+a+x*(b-a) for x in c]
    ch=[];cur=[]
    for w,s in zip(ws,st):
        if w in('—',):  # glue dash to previous word
            if cur: cur[-1]=(cur[-1][0]+' —',cur[-1][1]); continue
        cur.append((w,float(s)))
        if len(cur)>=3 or w[-1] in '.:?' or (w.endswith(',') and len(cur)>=2): ch.append(cur);cur=[]
    if cur: ch.append(cur)
    WT.append([[list(x) for x in c] for c in ch])
data={'S':S,'LN':TM['lens'],'DUR':TM['dur'],'WT':WT,'WH':WH}
open('web/data.js','w').write('const D='+json.dumps(data,ensure_ascii=False)+';')
for i,seg in enumerate(WT): print(i,[[w for w,_ in c] for c in seg])
