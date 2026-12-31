# Trace le logo en vraies courbes, à partir des lettres d'Ortica Linear (OFL), redessinées et tressées.
import json,os
from pathops import Path,op,PathOp,LineCap,LineJoin
from fontTools.ttLib import TTFont
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
W={3:'f/OrticaLinear-Light.ttf',4:'f/OrticaLinear-Regular.ttf',7:'f/OrticaLinear-Bold.ttf'}
_f={k:TTFont(v) for k,v in W.items()}
def lettre(w,ch,fn=lambda x,y:(x,y)):
    f=_f[w];gs=f.getGlyphSet();r=DecomposingRecordingPen(gs);gs[f.getBestCmap()[ord(ch)]].draw(r);p=Path();pen=p.getPen()
    for o,a in r.value:getattr(pen,o)(*[fn(*q) if q else q for q in a])
    p.simplify(fix_winding=True,keep_starting_points=False);return p
def rect(a,b,c,d):
    p=Path();q=p.getPen();q.moveTo((a,b));q.lineTo((c,b));q.lineTo((c,d));q.lineTo((a,d));q.closePath();return p
def gros(p,g):
    s=Path(p);s.stroke(2*g,LineCap.BUTT_CAP,LineJoin.MITER_JOIN,4);return op(p,s,PathOp.UNION)
D=lambda a,b:op(a,b,PathOp.DIFFERENCE);I=lambda a,b:op(a,b,PathOp.INTERSECTION);UU=lambda a,b:op(a,b,PathOp.UNION)
def mono(wC,wL,wB,cx,sx,up,dn,gap,sB=None,by=356):
    a,b={3:(124,203),4:(126,229),7:(128,271)}[wL];w=b-a
    C=lettre(wC,'C',lambda x,y:(47+(x-47)*cx,y));tip=I(C,rect(400,-99,2000,351)).bounds[2]
    Lx=lettre(wL,'L').bounds[2];k=(tip-sx-w)/(Lx-b)
    def fl(x,y):
        X=x-a+sx
        if x>b and y<350:X=sx+w+(x-b)*k
        return X,(y+up if y>350 else y-dn)
    L=lettre(wL,'L',fl)
    haut,bas=rect(-999,351,2999,2999),rect(sx-1,-999,sx+w+1,351)
    C2=D(C,I(gros(L,gap),haut));L2=D(L,I(gros(C,gap),bas));P=[L2,C2]
    if sB:
        r={7:271,4:229}[wB];B=I(lettre(wB,'B',lambda x,y:(x-r+0.0,y)),rect(-1,-99,999,999)) if 0 else None
        import fontTools
        f=lettre(wB,'B');bx=I(f,rect(200,468,320,472)).bounds  # bord droit du montant
        xr=[v for v in(bx[2],)][0]
        xr={7:253,4:213}.get(wB,xr)
        # bord droit exact : première ligne verticale intérieure
        import re
        xs=sorted({round(q[0],1) for o,ar in f.segments for q in ar if q and 100<q[0]<330});xr=[x for x in xs if x>150][0]
        g=I(f,rect(xr-1,-99,2999,2999));B=Path();pen=B.getPen();g.draw(TransformPen(pen,(sB,0,0,sB,sx+w-xr*sB,by-351*sB)));P.append(B)
    return P
def d(p,s=1,dx=0,dy=0):
    q=SVGPathPen(None,ntos=lambda v:f'{v:.2f}'.rstrip('0').rstrip('.'));p.draw(TransformPen(q,(s,0,0,-s,dx,dy)));return q.getCommands()
def mot(t,w,size,tr):
    f=_f[w];hm=f['hmtx'];cm=f.getBestCmap();import uharfbuzz as hb
    face=hb.Face(hb.Blob.from_file_path(W[w]));fo=hb.Font(face);bf=hb.Buffer();bf.add_str(t);bf.guess_segment_properties();hb.shape(fo,bf,{'kern':True,'liga':False})
    k=size/1000;x=0;o='';gs=f.getGlyphSet();n=f.getGlyphOrder()
    for i,p in zip(bf.glyph_infos,bf.glyph_positions):
        q=SVGPathPen(gs,ntos=lambda v:f'{v:.2f}'.rstrip('0').rstrip('.'));gs[n[i.codepoint]].draw(TransformPen(q,(k,0,0,-k,(x+p.x_offset)*k,0)));o+=q.getCommands();x+=p.x_advance+tr*1000
    return o,(x-tr*1000)*k
G=mono(3,4,7,1.22,275,150,150,16,.64);S=mono(4,7,7,1.12,265,120,120,34)
def bb(P):
    b=[p.bounds for p in P];return min(q[0] for q in b),min(q[1] for q in b),max(q[2] for q in b),max(q[3] for q in b)
if __name__=='__main__':
    J={}
    for n,P in(('mono',G),('signe',S)):
        x0,y0,x1,y1=bb(P);J[n]=dict(w=round(x1-x0,2),h=round(y1-y0,2),p=[d(p,1,-x0,y1) for p in P]);print(n,J[n]['w'],J[n]['h'],[len(q) for q in J[n]['p']])
    for n,t,tr in(('ligne','LES CENTS BILLIONS',.13),('l1','LES CENTS',.13),('l2','BILLIONS',.13)):
        o,w=mot(t,4,100,tr);J[n]=dict(w=round(w,2),h=70.2,p=o)
    json.dump(J,open('logo.json','w'));open('logo.js','w').write('const LOGO='+json.dumps(J)+';')
