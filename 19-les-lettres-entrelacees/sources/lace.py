# Lettres entrelacées : à chaque croisement, une lettre passe dessus puis dessous
import uharfbuzz as hb
from fontTools.pens.recordingPen import DecomposingRecordingPen,RecordingPen
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
from shapely import affinity
def load(p,var=None):
    face=hb.Face(hb.Blob.from_file_path(p));f=hb.Font(face)
    if var:f.set_variations(var)
    return f,face.upem
def glyph(F,ch):
    f,u=F;b=hb.Buffer();b.add_str(ch);b.guess_segment_properties();hb.shape(f,b);r=RecordingPen();g=b.glyph_infos[0].codepoint;f.draw_glyph_with_pen(g,r)
    cs=[];c=[]
    for op,a in r.value:
        if op=='moveTo':c=[a[0]]
        elif op=='lineTo':c.append(a[0])
        elif op in('qCurveTo','curveTo'):
            p0=c[-1];P=[p0,*a]
            for i in range(1,17):
                t=i/16;Q=P
                while len(Q)>1:Q=[((1-t)*q[0]+t*w[0],(1-t)*q[1]+t*w[1]) for q,w in zip(Q,Q[1:])]
                c.append(Q[0])
        else: cs.append(c)
    g=Polygon()
    for c in cs:
        if len(c)>2:g=g.symmetric_difference(Polygon(c).buffer(0))
    return affinity.scale(g,1/u,-1/u,origin=(0,0)),b.glyph_positions[0].x_advance/u
def lace(placed,gap):
    L=list(placed);k=0
    for i in range(len(L)):
        for j in range(i+1,len(L)):
            x=L[i].intersection(L[j])
            parts=[p for p in getattr(x,'geoms',[x]) if p.area>1e-9]
            for p in sorted(parts,key=lambda p:(p.centroid.y,p.centroid.x)):
                a,b=(i,j) if k%2 else (j,i);k+=1   # a dessous, b dessus
                zone=p.buffer(gap*2.2,join_style=2)
                L[a]=L[a].difference(L[b].intersection(zone).buffer(gap,join_style=2))
    return L
def path(g):
    return ''.join('M'+'L'.join(f'{x:.2f} {y:.2f}' for x,y in r.coords)+'Z' for q in getattr(g,'geoms',[g]) if q.geom_type=='Polygon' for r in [q.exterior,*q.interiors])
def word(F,rows,W,over,rowov,sx=1,gap=.006,fit=True):
    "rows: lignes de texte ; over: recouvrement horizontal ; rowov: recouvrement vertical"
    out=[];y=0
    for r in rows:
        x=0;R=[]
        for ch in r:
            if ch==' ':x+=.22;continue
            g,a=glyph(F,ch);b=g.bounds;g=affinity.translate(g,x-b[0],0);R.append(g);x+=(b[2]-b[0])-over
        x+=over;k=W/x if fit else 1
        R=[affinity.scale(g,k,k,origin=(0,0)) for g in R]
        top=min(g.bounds[1] for g in R);h=-top
        y+=h-(rowov*k if out else 0);out+= [affinity.translate(g,0,y) for g in R]
    return out,y
