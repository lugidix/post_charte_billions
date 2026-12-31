import bpy,sys,math,json
from mathutils import Vector
A=json.loads(sys.argv[1])
def lin(h):
    f=lambda c:c/12.92 if c<=.04045 else((c+.055)/1.055)**2.4
    return tuple(f(int(h[i:i+2],16)/255) for i in(1,3,5))+(1,)
BM={'question':["..XXXXX...",".XX...XX..",".XX...XX..","......XX..",".....XX...","....XX....","....XX....","..........","....XX....","....XX...."],
'fleche':["..........",".X...X....",".XX..XX...",".XXX.XXX..","..XXX.XXX.","..XXX.XXX.",".XXX.XXX..",".XX..XX...",".X...X....",".........."],
'image':["XXXXXXXXXX","X........X","X.....XX.X","X.....XX.X","X..X.....X","X.XXX..X.X","XXXXXXXXXX","XXXXXXXXXX","XXXXXXXXXX","XXXXXXXXXX"],
'curseur':["..X.......","..XX......","..XXX.....","..XXXX....","..XXXXX...","..XXXXXX..","..XXXXX...","..XX.XX...","..X...XX..","......XX.."],
'cent':["..........",".X.XXX.XXX",".X.X.X.X.X",".X.X.X.X.X",".X.X.X.X.X",".X.X.X.X.X",".X.X.X.X.X",".X.XXX.XXX","..........",".........."],
'fenetre':["..........","XXXXXXXXXX","XXXXXXXXXX","X........X","X........X","X........X","X........X","X........X","XXXXXXXXXX",".........."],
'coche':["..........",".........X","........XX",".......XX.","X.....XX..","XX...XX...",".XX.XX....","..XXX.....","...X......",".........."]}
def H(k,r,c):
    x=(c-4.5)/4.5;y=(r-4.5)/4.5
    if k in BM:return 1.35 if BM[k][r][c]=='X' else .28
    if k=='barres':return [.35,.35,.9,.9,.6,.6,1.5,1.5,2.3,2.3][c] if 2<=r<=7 else .28
    if k=='maison':
        return .28 if abs(x)>.9 or abs(y)>.8 else (1.15+ .95*(1-abs(x)))
    if k=='vague':return 1.05+.75*math.sin(c*.62+r*.35)*math.cos(r*.42-c*.12)
    if k=='tour':return .3+.52*min(r,c,9-r,9-c)
    if k=='pente':return .3+(9-r+c)/18*2.2
    return .6
sc=bpy.context.scene;bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
sc.render.engine='CYCLES';sc.cycles.samples=A.get('spp',48);sc.cycles.use_denoising=True;sc.cycles.max_bounces=7;sc.cycles.use_adaptive_sampling=True
sc.render.resolution_x,sc.render.resolution_y=A['size'];sc.render.resolution_percentage=100
sc.view_settings.view_transform='AgX' if A.get('agx') else 'Standard'
sc.render.threads_mode='FIXED';sc.render.threads=A.get('th',4)
def mat(n,col,met,rough,an=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(col);b.inputs['Metallic'].default_value=met;b.inputs['Roughness'].default_value=rough;return m
bg=mat('fond',A['bg'],0,.55);st=mat('acier',A.get('pin','#E4E6E8'),A.get('met',1),A.get('rough',.16));cc=mat('client',A.get('ccap','#FFFFFF'),0,.3);sc_=mat('acierc',A.get('ccap','#FFFFFF'),.75,.3);cp=mat('tete',A.get('cap','#FFFFFF'),0,.3);pl=mat('plaque',A.get('plate',A['bg']),A.get('pmet',0),.35)
# fond de studio courbe
v=[];f=[];N=24
pr=[(-14,0)]+[(9+5*math.sin(i/N*math.pi/2),5-5*math.cos(i/N*math.pi/2)) for i in range(N+1)]+[(14,40)]
for y,z in pr:v+=[(-60,y,z),(60,y,z)]
for i in range(len(pr)-1):f.append((2*i,2*i+1,2*i+3,2*i+2))
me=bpy.data.meshes.new('c');me.from_pydata(v,[],f);[setattr(p,'use_smooth',True) for p in me.polygons];o=bpy.data.objects.new('c',me);sc.collection.objects.link(o);me.materials.append(bg)
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,.22));p=bpy.context.object;p.scale=(5.5,5.5,.44);bpy.ops.object.transform_apply(scale=True);m=p.modifiers.new('b','BEVEL');m.width=.09;m.segments=5;p.data.materials.append(pl);bpy.ops.object.shade_smooth()
# une tige : tour de revolution avec sommet arrondi
R=A.get('r',.2);S=48;prof=[(R,-.3),(R,-.055)]+[(R-.055+.055*math.cos(a),-.055+.055*math.sin(a)) for a in [i/6*math.pi/2 for i in range(1,7)]]+[(R*.55,0),(0,0)]
def pin(x,y,h,cl=False):
    vs=[];fs=[]
    for i,(r,z) in enumerate(prof):
        zz=z+h+.44 if i else .3
        vs+=[(x+r*math.cos(2*math.pi*k/S),y+r*math.sin(2*math.pi*k/S),zz) for k in range(S)]
    for i in range(len(prof)-1):
        for k in range(S):fs.append((i*S+k,i*S+(k+1)%S,(i+1)*S+(k+1)%S,(i+1)*S+k))
    me=bpy.data.meshes.new('t');me.from_pydata(vs,[],fs);[setattr(p,'use_smooth',True) for p in me.polygons];o=bpy.data.objects.new('t',me);sc.collection.objects.link(o);me.materials.append(sc_ if cl else st)
    if h>=A.get('capmin',.9):
        me.materials.append(cc if cl else cp)
        for q in me.polygons:
            if q.index//S>=len(prof)-4:q.material_index=1
n=0
for r in range(10):
    for c in range(10): pin((c-4.5)*.5,(4.5-r)*.5,H(A['f'],r,c)+(A.get('cup',.0) if [r,c]==A.get('cl') else 0),[r,c]==A.get('cl'));n+=1
assert n==100
def area(loc,tgt,size,e,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.shape='RECTANGLE';l.size=size;l.size_y=sy or size;l.color=col;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
area((-6,-2,8),(0,0,.5),4,A.get('key',900),sy=7);area((7,3,5),(0,0,1),1.2,A.get('rim',350),sy=7);area((0,-9,3),(0,0,1),8,A.get('fill',120),sy=2)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=lin(A.get('world',A['bg']));w.node_tree.nodes['Background'].inputs[1].default_value=A.get('wstr',.35)
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);sc.collection.objects.link(cam);sc.camera=cam
loc=Vector(A.get('cam',(3.6,-9.2,11.4)));tg=Vector(A.get('tgt',(0,0,.7)));cam.location=loc;cam.rotation_euler=(tg-loc).to_track_quat('-Z','Y').to_euler();cd.lens=A.get('lens',70);cd.shift_x=A.get('sx',0);cd.shift_y=A.get('sy',0)
if A.get('dof'):cd.dof.use_dof=True;cd.dof.focus_distance=(tg-loc).length;cd.dof.aperture_fstop=A['dof']
if A.get('sun'):
    l=bpy.data.lights.new('s','SUN');l.energy=A['sun'];l.angle=math.radians(A.get('soft',1.2));o=bpy.data.objects.new('s',l);o.rotation_euler=(Vector((0,0,0))-Vector(A.get('sdir',(-5,-1.5,6)))).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
if A.get('ortho'):cd.type='ORTHO';cd.ortho_scale=A['ortho']
sc.render.filepath=A['out'];bpy.ops.render.render(write_still=True)
