// « La chaleur » : une carte thermique en paliers nets. Sources = points chauds, formes ou lettres.
const GLC=document.createElement('canvas'),GL=GLC.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});let PR,U={};
if(GL){const sh=(t,s)=>{const o=GL.createShader(t);GL.shaderSource(o,s);GL.compileShader(o);if(!GL.getShaderParameter(o,GL.COMPILE_STATUS))console.error(GL.getShaderInfoLog(o));return o};PR=GL.createProgram();
GL.attachShader(PR,sh(GL.VERTEX_SHADER,`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`));
GL.attachShader(PR,sh(GL.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform vec2 R;uniform float K,t,mk,add;uniform vec4 P[6];uniform sampler2D M;uniform vec3 C[7];out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;float s=max(R.x,R.y)/K;vec2 w=vec2(n(p/s*3.+t),n(p/s*3.+7.-t))-.5;vec2 q=p+w*s*.11;
float v=add+.05*n(p/s*2.+t*.5);for(int i=0;i<6;i++){float d=distance(q,P[i].xy)/max(P[i].z,1.);v+=P[i].w*exp(-d*d*1.5);}
vec2 g=p/(R/K);v+=mk*texture(M,g).r;v=clamp(v,0.,.999)*7.;float f=fwidth(v)*1.2,i=floor(v),a=smoothstep(1.-f,1.,fract(v));
int k=int(i);vec3 c=mix(C[k],C[min(k+1,6)],a);o=vec4(c,1);}`));
GL.linkProgram(PR);GL.useProgram(PR);const b=GL.createBuffer();GL.bindBuffer(GL.ARRAY_BUFFER,b);GL.bufferData(GL.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),GL.STATIC_DRAW);GL.enableVertexAttribArray(0);GL.bindAttribLocation(PR,0,'a');GL.vertexAttribPointer(GL.getAttribLocation(PR,'a'),2,GL.FLOAT,false,0,0);
for(const k of['R','K','t','mk','add','P','M','C'])U[k]=GL.getUniformLocation(PR,k);const tx=GL.createTexture();GL.bindTexture(GL.TEXTURE_2D,tx);for(const[a,c]of[[GL.TEXTURE_MIN_FILTER,GL.LINEAR],[GL.TEXTURE_MAG_FILTER,GL.LINEAR],[GL.TEXTURE_WRAP_S,GL.CLAMP_TO_EDGE],[GL.TEXTURE_WRAP_T,GL.CLAMP_TO_EDGE]])GL.texParameteri(GL.TEXTURE_2D,a,c);GL.pixelStorei(GL.UNPACK_ALIGNMENT,1)}
// masque : formes en blanc, floutées à la main (rayons en pixels du masque)
const flou=(a,w,h,r)=>{for(let k=0;k<3;k++){const b=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0,s=0;x<w+r;x++){if(x<w)s+=a[y*w+x];if(x>2*r)s-=a[y*w+x-2*r-1];if(x>=r)b[y*w+x-r]=s/(2*r+1)}const c=new Float32Array(w*h);for(let x=0;x<w;x++)for(let y=0,s=0;y<h+r;y++){if(y<h)s+=b[y*w+x];if(y>2*r)s-=b[(y-2*r-1)*w+x];if(y>=r)c[(y-r)*w+x]=s/(2*r+1)}a=c}return a};
const masque=(W,H,f)=>{const w=256,h=Math.round(256*H/W),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.scale(w/W,w/W);g.fillStyle='#fff';f(g);const d=g.getImageData(0,0,w,h).data,a=new Float32Array(w*h);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]/255;const p=flou(a,w,h,1),q=flou(a,w,h,7),z=flou(a,w,h,18),o=new Float32Array(w*h);for(let i=0;i<a.length;i++)o[i]=.42*p[i]+.42*q[i]+.5*z[i];return{w,h,o}};
let RAMPE=[];const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
// dessine dans le canvas de sortie ; pts = [x,y,rayon,force]
const chauffe=(out,W,H,pts,o={})=>{const k=out.width/W;if(!GL){out.getContext('2d').fillStyle=RAMPE[0];out.getContext('2d').fillRect(0,0,out.width,out.height);return}
 if(GLC.width!=out.width||GLC.height!=out.height){GLC.width=out.width;GLC.height=out.height}GL.viewport(0,0,out.width,out.height);const m=o.m||{w:1,h:1,o:new Float32Array(1)};GL.texImage2D(GL.TEXTURE_2D,0,GL.R16F,m.w,m.h,0,GL.RED,GL.FLOAT,m.o);
 const f=new Float32Array(24);pts.slice(0,6).forEach((p,i)=>f.set(p,i*4));GL.uniform2f(U.R,out.width,out.height);GL.uniform1f(U.K,k);GL.uniform1f(U.t,o.t||0);GL.uniform1f(U.mk,o.m?(o.f??1):0);GL.uniform1f(U.add,o.add||0);GL.uniform4fv(U.P,f);GL.uniform3fv(U.C,new Float32Array(RAMPE.flatMap(hx)));GL.drawArrays(GL.TRIANGLES,0,3);out.getContext('2d').drawImage(GLC,0,0)};
const TMP=document.createElement('canvas');const im=(W,H,pts,o,x=0,y=0)=>{const k=Math.min(1,1100/Math.max(W,H));TMP.width=W*k;TMP.height=H*k;chauffe(TMP,W,H,pts,o);return`<image href="${TMP.toDataURL('image/png')}" x="${x}" y="${y}" width="${W}" height="${H}"/>`};
// signes (repère 100x100)
const FO={site:g=>{g.fillRect(4,14,92,16);g.fillRect(4,38,56,48);g.fillRect(68,38,28,48)},plan:g=>{g.beginPath();g.moveTo(50,4);g.lineTo(98,44);g.lineTo(84,44);g.lineTo(84,94);g.lineTo(16,94);g.lineTo(16,44);g.lineTo(2,44);g.fill()},visuel:g=>{g.fillRect(14,6,72,88);g.clearRect(26,18,48,40)},chiffres:g=>{[24,44,66,92].forEach((h,i)=>g.fillRect(4+i*24,96-h,18,h))},suite:g=>{[8,42,76].forEach((x,i)=>{g.beginPath();g.moveTo(x-6,16);g.lineTo(x+10,16);g.lineTo(x+30,50);g.lineTo(x+10,84);g.lineTo(x-6,84);g.lineTo(x+14,50);g.fill()})},tenu:g=>{g.lineWidth=18;g.strokeStyle='#fff';g.beginPath();g.moveTo(8,54);g.lineTo(38,82);g.lineTo(92,18);g.stroke()}};
const forme=(W,H,k,x,y,s)=>masque(W,H,g=>{g.translate(x,y);g.scale(s,s);FO[k](g)});
const E='var(--e)',nom=(x,y,z,c=E)=>X(x,y,z,NOM,c,'n');
const JR=['Lun.','Mar.','Mer.','Jeu.','Ven.'],HR=['8 h','9 h','10 h','11 h','13 h','14 h','15 h','16 h'],TK=[[14,31,22,12,9,11,8,5],[6,12,10,7,5,6,8,4],[5,9,8,6,4,7,5,3],[7,11,9,8,6,5,7,4],[4,8,6,5,3,4,6,9]];
const lum=c=>{const[r,g,b]=hx(c).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b},lisible=i=>lum(RAMPE[i])>.18?'#0B0B14':'#fff';
const V={
v169:()=>S(1920,1080,im(1920,1080,[[1480,640,420,1.05],[1130,960,300,.5],[1800,190,260,.4]])+X(90,240,170,['On voit','où ça','chauffe.'])+nom(90,1000,36),'Format 16:9'),
v916:()=>S(1080,1920,im(1080,1920,[[700,1240,480,1.05],[180,1660,330,.5],[1000,700,260,.35]])+X(70,250,170,['On voit','où ça','chauffe.'])+nom(70,1840,38),'Format 9:16'),
v45:()=>S(1080,1350,im(1080,1350,[[540,900,700,.12]],{m:forme(1080,1350,'suite',210,520,6.6)})+X(70,190,128,['Une fois lancé,','ça tourne.'])+nom(70,1280,34),'Format 4:5'),
v11:()=>S(1080,1080,im(1080,1080,[],{m:forme(1080,1080,'tenu',240,330,6)})+X(66,170,128,['C’est réglé.'])+nom(66,1010,34),'Format 1:1'),
po1:()=>S(1080,1350,im(1080,1350,[],{m:forme(1080,1350,'chiffres',220,510,6.4)})+X(70,180,124,['Le chiffre','qui brûle.'])+nom(70,1280,34),'Publication Power BI'),
po2:()=>S(1080,1350,im(1080,1350,[],{m:forme(1080,1350,'plan',215,500,6.5)})+X(70,180,124,['La maison,','avant le mur.'])+nom(70,1280,34),'Publication 3D'),
po3:()=>S(1080,1350,im(1080,1350,[],{m:forme(1080,1350,'site',200,520,6.8)})+X(70,180,124,['Là où on','clique.'])+nom(70,1280,34),'Publication sites'),
site:()=>S(1600,1000,im(1600,1000,[[1240,560,360,1.05],[960,900,230,.45],[1540,140,220,.4]])+nom(70,84,30)+X(70,350,130,['Où est-ce','que ça','chauffe ?'])+X(70,690,30,['Sites, 3D, visuels, Power BI, automatisation.','Montrez-nous le point qui bloque.'],E,'x',1.45)+R(70,800,350,84,'var(--h)')+X(102,852,29,'Montrer le point','var(--oh)','n'),'Page d’accueil'),
bi:()=>{const c=v=>`var(--r${Math.min(6,Math.floor(v/31*6.99))})`;return S(1600,1000,R(0,0,1600,1000,'var(--r0)')+nom(70,84,28)+X(70,190,62,'Le lundi à 9 h, tout chauffe')+X(70,240,27,'Demandes d’aide par heure, données d’exemple',E,'x')+JR.map((j,y)=>X(70,372+y*116,28,j,E,'x')+TK[y].map((v,x)=>R(180+x*170,310+y*116,166,112,c(v),'stroke="var(--e)" stroke-opacity=".16"')+X(263+x*170,378+y*116,30,v,lisible(Math.min(6,Math.floor(v/31*6.99))),'n mi')).join('')).join('')+HR.map((h,x)=>X(263+x*170,930,26,h,E,'x mi')).join('')+X(70,975,26,'31 demandes le lundi à 9 h, contre 9 en moyenne le reste du lundi matin et après-midi.'.replace(', contre 9 en moyenne le reste du lundi matin et après-midi','')+' C’est le créneau à automatiser en premier.',E,'n'),'Rapport Power BI')},
ca1:()=>S(1050,600,im(1050,600,[[930,470,210,1.05],[700,620,160,.45]])+`<rect x="60" y="60" width="170" height="110" fill="none" stroke="var(--e)" stroke-width="3" stroke-dasharray="10 8"/>`+X(145,124,24,'Logo',E,'n mi')+X(60,410,66,'Prénom Nom')+X(60,464,30,['Son métier','adresse@exemple.com'],E,'x',1.45),'Carte, recto'),
ca2:()=>S(1050,600,im(1050,600,[[525,320,300,1.05]])+nom(60,545,30),'Carte, dos'),
de:()=>S(1000,1414,R(0,0,1000,1414,'#fff')+im(1000,360,[[800,120,190,1.05],[560,320,140,.4]])+nom(80,100,30)+X(80,280,110,'Devis')+[['Le point chaud',470],['Ce que nous faisons',680],['Ce que vous recevez',890]].map(([a,y])=>X(80,y,36,a,'#16161c','n')+lignes(80,y+32,820,'#16161c')).join('')+R(80,1110,840,100,'var(--h)')+X(116,1174,40,'Prix ferme, date de livraison','var(--oh)','n')+X(80,1310,26,'Votre responsable : prénom, nom, téléphone','#16161c','x'),'Devis')};
