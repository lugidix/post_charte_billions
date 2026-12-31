import numpy as np
from PIL import Image,ImageDraw
import sys
def drape(W,H,out,seed,cx0,cx1,w0,w1,ink=(236,238,240),bg=(8,9,11),ss=2,knot=.0,amp=1.0,hot=62,hotc=(110,139,255)):
    rng=np.random.default_rng(seed);n=100;m=900
    s=np.linspace(0,1,n);t=np.linspace(-.05,1.05,m)
    ph=rng.uniform(0,6.28,6);T=np.clip(t,0,1)
    e=T**1.5*(3-2*T)/1.0
    cx=cx0+(cx1-cx0)*e+.05*np.sin(3.1*T+ph[0]);w=w0+(w1-w0)*e
    S=s[:,None];TT=T[None]
    # plis : la position le long du tissu se replie sur elle-meme
    f=np.zeros((n,m));z=np.zeros((n,m))
    for k,a in ((2,.10),(3.6,.075),(6.1,.03)):
        i=int(k);p=2*np.pi*k*S+ph[i%6]+1.7*np.sin(1.9*TT+ph[(i+1)%6])+1.1*TT
        g=a*amp*(.35+1.0*TT);f+=g*np.sin(p);z+=g*np.cos(p)
    X=(cx[None]+w[None]*(S-.5+f))*W;Y=np.repeat(t[None],n,0)*H
    dx=np.gradient(S-.5+f,axis=0)*n
    face=np.clip(np.abs(dx)/1.5,0,1);dep=(z-z.min())/(z.max()-z.min())
    B=(.16+.84*dep**1.3)*(.45+.55*face)
    img=Image.new('RGB',(W*ss,H*ss),bg);d=ImageDraw.Draw(img)
    # peindre de l'arriere vers l'avant, avec le corps du tissu entre deux fils
    segs=[]
    st=6
    for j in range(0,m-st,st):
        o=np.argsort(z[:-1,j]+z[1:,j])
        for i in o: segs.append((i,j))
    ink=np.array(ink);bg=np.array(bg)
    for i,j in segs:
        a=[(X[i,j]*ss,Y[i,j]*ss),(X[i+1,j]*ss,Y[i+1,j]*ss),(X[i+1,j+st]*ss,Y[i+1,j+st]*ss),(X[i,j+st]*ss,Y[i,j+st]*ss)]
        b=B[i,j];d.polygon(a,fill=tuple(int(v) for v in bg+(ink-bg)*.16*b*b))
        for h in (i,i+1):
            b=B[h,j];pts=[(X[h,q]*ss,Y[h,q]*ss) for q in range(j,j+st+1,2)]
            d.line(pts,fill=hotc if h==hot else tuple(int(v) for v in bg+(ink-bg)*min(1,b*1.25)),width=max(1,int(round(ss*W/1080*((.9+1.7*b) if h!=hot else 3.4)))))
    img.resize((W,H),Image.LANCZOS).save(out)

