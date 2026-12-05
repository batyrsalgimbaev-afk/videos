import numpy as np
from scipy.signal import lfilter
def lpc(x,p):
    r=np.correlate(x,x,'full')[len(x)-1:len(x)+p]
    if r[0]<1e-9: return np.r_[1,np.zeros(p)],0
    a=np.zeros(p+1);a[0]=1;e=r[0]
    for i in range(1,p+1):
        k=-(r[i]+a[1:i]@r[i-1:0:-1])/e;a[1:i+1]=a[1:i+1]+k*np.r_[a[i-1:0:-1],1] if False else np.r_[a[1:i]+k*a[i-1:0:-1],k];e*=1-k*k
    return a,e
def whisper(x,sr,p=28):
    x=np.append(x[0],x[1:]-.9*x[:-1])
    N=int(.03*sr);hop=N//4;win=np.hanning(N);y=np.zeros(len(x)+N);rng=np.random.default_rng(0)
    for i in range(0,len(x)-N,hop):
        f=x[i:i+N]*win;a,e=lpc(f,p)
        g=np.sqrt(max(e,0)/N)
        y[i:i+N]+=lfilter([1],a,rng.standard_normal(N)*g)*win
    y=lfilter([1],[1,-.9],y)[:len(x)]
    return y/np.abs(y).max()*.8
