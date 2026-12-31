import glob
f=lambda n:'file://'+glob.glob(f'/tmp/f/*/package/files/{n}')[0]
css=f'''@font-face{{font-family:Bod;src:url({f('bodoni-moda-latin-800-normal.woff2')})}}@font-face{{font-family:Pir;src:url({f('pirata-one-latin-400-normal.woff2')})}}
@font-face{{font-family:Del;src:url({f('dela-gothic-one-latin-400-normal.woff2')})}}@font-face{{font-family:Unb;src:url({f('unbounded-latin-800-normal.woff2')})}}
*{{margin:0;box-sizing:border-box}}body{{width:1080px;font-family:Inter}}.r{{height:480px;position:relative;overflow:hidden}}
.n{{position:absolute;left:48px;top:32px;font-size:40px;font-weight:700}}svg.m{{position:absolute;left:48px;top:80px}}
.i{{position:absolute;right:56px;top:120px;width:250px;height:250px;border-radius:56px;display:flex;align-items:center;justify-content:center}}'''
T=lambda x,y,s,fam,t,e='':f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{s}" {e}>{t}</text>'
def rr(x,c,w): return f'<rect x="{x}" y="74" width="150" height="150" rx="75" fill="none" stroke="{c}" stroke-width="{w}"/>'
def A(c,bg): return T(10,240,270,'Bod','1',f'fill="{c}"')+T(132,240,270,'Bod','0',f'fill="{c}"')+T(290,240,270,'Bod','0',f'fill="{c}"')+T(452,240,270,'Bod','B',f'fill="{c}"')
def B(c,bg): return f'<g transform="translate(50 0) skewX(-12)">'+T(20,232,215,'Del','100B',f'fill="{c}" letter-spacing="-6"')+f'</g><path d="M-10 198L820 92L820 105L-10 211Z" fill="{bg}"/>'
def C(c,bg):
    k=c[1:]
    return f'<path d="M24 53H92V245H48V97H24Z" fill="{c}"/>'+rr(130,c,42)+rr(215,bg,58)+rr(215,c,42)+f'<g clip-path="url(#a{k})">{rr(130,bg,58)}</g><g clip-path="url(#b{k})">{rr(130,c,42)}</g>'+T(392,245,264,'Unb','B',f'fill="{c}"')+f'<defs><clipPath id="a{k}"><rect x="212" y="152" width="120" height="110"/></clipPath><clipPath id="b{k}"><rect x="200" y="150" width="130" height="110"/></clipPath></defs>'
def D(c,bg): return T(20,240,270,'Pir','100B',f'fill="{c}"')
R=[('1. Prestige',A,'#16352b','#f0e9d8','Bod','Les cents billions',42,(4,30,660)),('2. Rue et manhwa',B,'#111111','#ff4a1c','Del','LES CENTS BILLIONS',34,(10,30,800)),
('3. Tech',C,'#1f3bff','#fffffe','Unb','les cents billions',34,(18,30,610)),('4. Gothique',D,'#e9e7e2','#121212','Pir','Les cents billions',58,(20,20,450))]
o=''
for n,fn,bg,c,fam,name,fs,(x,y,w) in R:
    W=600 if n[0]!='4' else 480
    o+=f'<div class=r style="background:{bg};color:{c}"><div class=n>{n}</div><svg class=m style="top:92px" width="{W}" height="{W*235/w:.0f}" viewBox="{x} {y} {w} 235">{fn(c,bg)}</svg><div style="position:absolute;left:52px;bottom:46px;font:{fs}px {fam}">{name}</div><div class=i style="background:{c}"><svg width="190" viewBox="{x} {y} {w} 235">{fn(bg,c)}</svg></div></div>'
open('p2.html','w').write('<meta charset=utf-8><style>'+css+'</style>'+o)
