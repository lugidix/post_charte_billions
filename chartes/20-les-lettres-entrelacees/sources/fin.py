from drape import drape
import multiprocessing as mp
from lace import *
def job(a): drape(*a)
if __name__=='__main__':
    0 and ([(1080,1350,'a1.png',36,.62,.5,.42,1.05),(1600,900,'a2.png',52,.80,.68,.22,.7),(1080,1080,'a3.png',31,.55,.5,.7,1.7)])
    F=load('AbrilFatface-Regular.ttf')
    def svg(n,rows,W,ov=.13,rv=.05,gap=5.5,ink='#0b0b0c'):
        L,h=word(F,rows,W,ov,rv);L=lace(L,gap)
        x0=min(g.bounds[0] for g in L);y0=min(g.bounds[1] for g in L);x1=max(g.bounds[2] for g in L);y1=max(g.bounds[3] for g in L)
        open(n,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.1f} {y0:.1f} {x1-x0:.1f} {y1-y0:.1f}"><path fill="{ink}" fill-rule="evenodd" d="{"".join(path(g) for g in L)}"/></svg>')
    svg('c1.svg',['SITES','PLANS 3D','VISUELS','RAPPORTS'],1000,ov=.105)
    svg('c2.svg',['ENTRE','LACER'],1000,gap=5);svg('c3.svg',['CENTS'],1000,ov=.085,ink='#fff',gap=5);svg('c4.svg',['LES','CENTS','BILLIONS'],1000,ov=.075,ink='#0b0b0c')
