import numpy as np
from PIL import Image
# Scènes 3D calculées (champs de distance), puis gravées en lignes
def box(p,b,r=0):
    q=np.abs(p)-np.array(b)+r;return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-r
def cyl(p,h,r):
    a=np.hypot(p[...,0],p[...,2])-r;b=np.abs(p[...,1])-h;return np.minimum(np.maximum(a,b),0)+np.hypot(np.maximum(a,0),np.maximum(b,0))
CUR=np.array([(0,0),(0,-1.62),(.37,-1.27),(.62,-1.86),(.88,-1.75),(.63,-1.17),(1.14,-1.15)])
def poly2(px,py,v):
    d=(px-v[0,0])**2+(py-v[0,1])**2;s=np.ones_like(px);j=len(v)-1
    for i in range(len(v)):
        e=v[j]-v[i];wx=px-v[i,0];wy=py-v[i,1];k=np.clip((wx*e[0]+wy*e[1])/(e@e),0,1)
        d=np.minimum(d,(wx-e[0]*k)**2+(wy-e[1]*k)**2)
        c=np.stack([py>=v[i,1],py<v[j,1],e[0]*wy>e[1]*wx]);s=np.where(c.all(0)|(~c).all(0),-s,s);j=i
    return s*np.sqrt(d)
def ext(d2,z,h,r=.03):
    a=d2+r;b=np.abs(z)-h+r;return np.minimum(np.maximum(a,b),0)+np.hypot(np.maximum(a,0),np.maximum(b,0))-r
def ry(p,a):
    c,s=np.cos(a),np.sin(a);x=p[...,0]*c-p[...,2]*s;z=p[...,0]*s+p[...,2]*c;return np.stack([x,p[...,1],z],-1)
def steps(p,n=5,w=1.5,h=.13,y0=-1.0,dw=.24):
    d=1e9
    for i in range(n): d=np.minimum(d,box(p-np.array([0,y0-h*(2*i+1),0]),(w+dw*i,h,w+dw*i)))
    return d
def cursor(p):
    q=ry(p,-.42);c=ext(poly2(q[...,0]+.72,q[...,1]-1.62,CUR*1.44),q[...,2],.30)
    return np.minimum(np.minimum(c,steps(p,4,.95,.12,-1.0,.22)),p[...,1]+1.96)
def window(p):
    q=ry(p,-.5);fr=np.maximum(box(q-np.array([0,.35,0]),(1.55,1.2,.22)),-box(q-np.array([0,.17,0]),(1.36,.86,.5)))
    for x in(-1.36,-1.14,-.92): fr=np.minimum(fr,np.linalg.norm(q-np.array([x,1.31,.22]),axis=-1)-.075)
    # colonnes dans la fenetre
    for i in range(5):
        c=q-np.array([-1.08+.54*i,.17,0]);an=np.arctan2(c[...,2],c[...,0]);fr=np.minimum(fr,cyl(c,.88,.125+.012*np.cos(12*an))*.8)
    return np.minimum(np.minimum(fr,steps(p,4,1.75,.12,-.86,.2)),p[...,1]+1.82)
def tower(p):
    d=p[...,1]+1.96;q=ry(p,.6);y=-1.96
    for i,(w,h) in enumerate(((1.25,.55),(1.0,.5),(.76,.45),(.54,.4),(.33,.42))):
        c=q-np.array([0,y+h/2,0]);b=box(c,(w,h/2,w));b=np.minimum(b,box(c-np.array([0,h/2,0]),(w+.06,.035,w+.06)))
        k=max(1,int(round(w/.2)));sp=2*w/(k)
        for ax in(0,2):
            u=c[...,ax];g=u-sp*(np.clip(np.floor((u+w)/sp),0,k-1)+.5)+w
            ah=np.maximum(np.abs(g)-sp*.27,np.abs(c[...,1]+h*.12)-h*.2);ar=np.hypot(g,np.maximum(c[...,1]-h*.08,0))-sp*.27
            hole=np.maximum(np.minimum(ah,np.maximum(ar,-(c[...,1]-h*.08))),w-.16-np.abs(c[...,2-ax]));b=np.maximum(b,-hole)
        d=np.minimum(d,b);y+=h
    return d
def render(f,W,H,cam=(0,.55,7.6),tgt=(0,-.12,0),fov=.36,sun=(-.62,.62,.55),shift=0):
    x=(np.arange(W)+.5-W/2)/H*2-shift;y=(H/2-np.arange(H)-.5)/H*2;X,Y=np.meshgrid(x,y)
    o=np.array(cam,float);w=np.array(tgt)-o;w/=np.linalg.norm(w);u=np.cross(w,[0,1,0]);u/=np.linalg.norm(u);v=np.cross(u,w)
    D=w+fov*(X[...,None]*u+Y[...,None]*v);D/=np.linalg.norm(D,axis=-1,keepdims=True)
    t=np.full((H,W),4.0);act=np.ones((H,W),bool)
    for _ in range(110):
        idx=np.where(act)
        if not len(idx[0]):break
        d=f(o+D[idx]*t[idx][:,None]);t[idx]+=d*.85;act[idx]=(d>.0012)&(t[idx]<22)
    hit=t<13;P=o+D*t[...,None];N=np.zeros_like(P);ph=P[hit];e=.0025
    g=np.stack([f(ph+e*np.eye(3)[i])-f(ph-e*np.eye(3)[i]) for i in range(3)],-1);N[hit]=g/(np.linalg.norm(g,axis=-1,keepdims=True)+1e-9)
    L=np.array(sun)/np.linalg.norm(sun);dif=np.clip((N[hit]@L),0,1)
    sh=np.ones(len(ph));ts=np.full(len(ph),.03)
    for _ in range(45):
        d=f(ph+N[hit]*.01+L*ts[:,None]);sh=np.minimum(sh,np.clip(14*d/ts,0,1));ts+=np.clip(d,.02,.4)
    ao=np.clip(f(ph+N[hit]*.22)/.22,0,1)
    lum=np.ones((H,W));lum[hit]=.10+.78*dif*sh+.24*ao*(.5+.5*N[hit][:,1])
    far=np.clip((t-7.6)/3.5,0,1)*(N[...,1]>.9)*(P[...,1]<-1.7);lum=lum+(.97-lum)*far
    return lum,t,N,P,hit
def engrave(R,period,out,ink=(18,58,52),paper=(226,233,224),sky=True):
    lum,t,N,P,hit=R;H,W=lum.shape;yy,xx=np.mgrid[:H,:W].astype(float)
    # la phase des lignes suit la forme : verticales courbes sur les parois, horizontales au sol
    s=H/(2*.36*7.4)
    up=np.abs(N[...,1])>.7
    c=np.where(up,P[...,2]*.55+P[...,0]*.12,P[...,1]+.32*np.where(np.abs(N[...,0])>np.abs(N[...,2]),P[...,2],P[...,0]))
    ph=np.where(hit,c*s,yy+ .035*H*np.sin(xx/W*5+yy/H*3)+.012*H*np.sin(xx/W*13-yy/H*7))/period
    def ln(ph,cov):
        gy,gx=np.gradient(ph);w=np.clip(np.hypot(gx,gy),1e-4,.9);w=np.where(w>.45,1/period,w)
        d=np.abs((ph%1)-.5)*2;return np.clip((cov-d)/(2*w)+.5,0,1)*(cov>.02)
    dark=np.clip(1-lum,0,1)
    if sky:
        g=yy/H;cl=np.clip(.20-.24*g+.09*np.sin(xx/W*4+3*g+1)*np.sin(g*9+1),.0,.4);dark=np.where(hit,dark,cl)
    a=ln(ph,np.clip(dark*.98,0,.86))
    ph2=np.where(hit,(xx*.77+yy*.64)/(period*1.05),0);b=ln(ph2,np.clip((dark-.52)*1.25,0,.7))*hit
    ed=np.zeros((H,W));dt=np.abs(np.gradient(np.where(hit,t,12))[0])+np.abs(np.gradient(np.where(hit,t,12))[1])
    dn=sum(np.abs(np.gradient(N[...,i])[0])+np.abs(np.gradient(N[...,i])[1]) for i in range(3));ed=np.clip(((dt>.10)*1.+(dn>.55)*1.)*((t<9)&hit|(np.roll(t,1,0)<9)|(np.roll(t,1,1)<9)),0,1)
    A=np.clip(1-(1-a)*(1-b)*(1-ed),0,1)[...,None]
    Image.fromarray((np.array(paper)*(1-A)+np.array(ink)*A).astype('uint8')).resize((W//2,H//2),Image.LANCZOS).save(out)
if __name__=='__main__':
    import sys
    n=int(sys.argv[2]);R={'c':(cursor,{'cam':(0,.4,7.2),'tgt':(0,-.05,0)}),'w':(window,{}),'t':(tower,{'tgt':(0,-.62,0),'cam':(0,.2,7),'fov':.32})}[sys.argv[1]]
    engrave(render(R[0],n,n,**R[1]),float(sys.argv[3]),f'b_{sys.argv[1]}_{n}.png')
