// Moteur de pliage : une vraie feuille, de vrais plis. y vers le haut.
const Pli=(()=>{
const cote=(p,a,b)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
const coupe=(p,a,b,g)=>{const o=[];for(let i=0;i<p.length;i++){const P=p[i],Q=p[(i+1)%p.length],u=cote(P,a,b)*g,v=cote(Q,a,b)*g;if(u>=-1e-9)o.push(P);if(u*v<0&&Math.abs(u)>1e-9&&Math.abs(v)>1e-9){const t=u/(u-v);o.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t])}}
 let A=0;for(let i=0;i<o.length;i++){const P=o[i],Q=o[(i+1)%o.length];A+=P[0]*Q[1]-P[1]*Q[0]}return Math.abs(A)>1e-6?o:null};
const tourne=(p,a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L,f=[a[0]+t*dx,a[1]+t*dy];return[f[0]+(p[0]-f[0])*k,f[1]+(p[1]-f[1])*k]};
// un pli : ligne a-b, la partie à gauche bouge ; dos = passe derrière ; bout = seul le bout de la bande bouge
const separe=(C,f)=>{const reste=[],bouge=[];for(const c of C){if(f.bout&&!c.bout){reste.push(c);continue}const m=coupe(c.p,f.a,f.b,1),r=coupe(c.p,f.a,f.b,-1);if(r)reste.push({...c,p:r,bout:false});if(m)bouge.push({...c,p:m})}return[reste,bouge]};
const ton=f=>{const x=f.b[0]-f.a[0],y=f.b[1]-f.a[1],l=Math.hypot(x,y);return(-y/l*.5+x/l*.85)};
const plie=(C,f)=>{const[r,m]=separe(C,f),n=m.map(c=>({...c,p:c.p.map(p=>tourne(p,f.a,f.b,-1)),s:-c.s,k:ton(f)})).reverse();return f.dos?[...n,...r]:[...r,...n]};
const feuille=(l,h)=>[{p:[[-l,-h],[l,-h],[l,h],[-l,h]],s:1,k:0,bout:true}];
const bande=(pts,w)=>{const L=[];let t=0;for(let i=1;i<pts.length;i++)t+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);const u=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/d,(b[1]-a[1])/d]},v=u(pts[0],pts[1]),n=[-v[1]*w,v[0]*w],A=pts[0],B=[A[0]+v[0]*t,A[1]+v[1]*t];
 for(let i=1;i<pts.length-1;i++){const x=u(pts[i-1],pts[i]),y=u(pts[i],pts[i+1]),m=[x[0]+y[0],x[1]+y[1]],P=pts[i],g=m[0]*x[1]-m[1]*x[0]>0;L.push({a:P,b:g?[P[0]+m[0],P[1]+m[1]]:[P[0]-m[0],P[1]-m[1]],bout:true})}
 return{f:[{p:[[A[0]-n[0],A[1]-n[1]],[B[0]-n[0],B[1]-n[1]],[B[0]+n[0],B[1]+n[1]],[A[0]+n[0],A[1]+n[1]]],s:1,k:0,bout:true}],plis:L}};
const r=Math.SQRT1_2,T=Math.tan(Math.PI/8);
const SIGNES={
 maison:{f:feuille(1,1),plis:[{a:[-1,0],b:[0,1]},{a:[0,1],b:[1,0]}]},
 avion:{f:feuille(1,1),plis:[{a:[-1,0],b:[0,1]},{a:[0,1],b:[1,0]},{a:[-2*T,-1],b:[0,1]},{a:[0,1],b:[2*T,-1]}],rot:-.62},
 lettre:{f:[{p:[[-1.42,0],[0,-1.42],[1.42,0],[0,1.42]],s:1,k:0}],plis:[{a:[-.71,-1],b:[-.71,1]},{a:[.71,1],b:[.71,-1]},{a:[1,-.71],b:[-1,-.71]},{a:[-1,.71],b:[1,.71]}]},
 page:{f:feuille(.78,1),plis:[{a:[.1,1],b:[.78,.32]}]},
 fenetre:bande([[-.8,-.75],[1,-.75],[1,.75],[-1,.75],[-1,-.75],[.8,-.75]],.2),
 courbe:bande([[-1.3,-.75],[-.45,.35],[.05,-.3],[1.15,1]],.2),
 suite:bande([[-.6,1],[.45,0],[-.6,-1]],.27),
 coche:bande([[-1,.05],[-.3,-.65],[1.1,.75]],.27)};
{const z=[[-2,-.55]];for(let i=1;i<12;i++)z.push([-2+i*.36,i%2?.55:-.55]);SIGNES.dix=bande(z,.15)}SIGNES.attente={f:SIGNES.lettre.f,plis:SIGNES.lettre.plis,rot:Math.PI/4};
for(const n in SIGNES){const S=SIGNES[n];S.nom=n;S.e=[S.f];for(const f of S.plis)S.e.push(plie(S.e.at(-1),f))}
const boite=(C,rot=0)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;const x=Math.cos(rot),y=Math.sin(rot);for(const l of C)for(const p of l.p){const u=p[0]*x-p[1]*y,v=p[0]*y+p[1]*x;a=Math.min(a,u);b=Math.min(b,v);c=Math.max(c,u);d=Math.max(d,v)}return[a,b,c,d]};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),teinte=(h,k)=>{const c=rgb(h),t=k<0?[20,16,60]:[255,255,255],q=Math.abs(k);return`rgb(${c.map((v,i)=>Math.round(v+(t[i]-v)*q))})`};
let grain;const bruit=()=>{if(grain)return grain;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random();d.data[i]=d.data[i+1]=d.data[i+2]=v>.5?255:0;d.data[i+3]=v*17}g.putImageData(d,0,0);return grain=c};
const doux=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
// dessine le signe S au moment t (0 = à plat, 1 = plié) dans un cadre x,y,l,h
function dessine(g,S,t,pal,x,y,l,h,o={}){const n=S.plis.length,q=Math.min(n,Math.max(0,t)*n),i=Math.min(n-1,Math.floor(q)),v=doux(q-i),[recto,verso]=pal;
 const rot=(S.rot||0)*doux(Math.min(1,t)),z=q>=n?1:v,A=boite(S.e[i],S.rot?(S.rot*doux(i/n)):0),B=boite(S.e[i+1],S.rot?(S.rot*doux((i+1)/n)):0),F=b=>Math.min(l/(b[2]-b[0]),h/(b[3]-b[1])),e=F(A)+(F(B)-F(A))*z,cx=((A[0]+A[2])*(1-z)+(B[0]+B[2])*z)/2,cy=((A[1]+A[3])*(1-z)+(B[1]+B[3])*z)/2,co=Math.cos(rot),si=Math.sin(rot);
 const M=(p,w=1)=>{const u=(p[0]*co-p[1]*si-cx)*w,k=(p[0]*si+p[1]*co-cy)*w;return[x+l/2+u*e,y+h/2-k*e]};
 const trace=(pts,s,k)=>{g.beginPath();pts.forEach((p,j)=>j?g.lineTo(...p):g.moveTo(...p));g.closePath();const c=teinte(s>0?recto:verso,k);g.save();if(!o.plat){g.shadowColor='rgba(18,12,50,.30)';g.shadowBlur=e*.10;g.shadowOffsetX=e*.02;g.shadowOffsetY=e*.035}g.fillStyle=c;g.fill();g.restore();if(!o.plat){g.save();g.clip();g.fillStyle=g.createPattern(bruit(),'repeat');g.fill();g.restore()}};
 const couche=c=>trace(c.p.map(p=>M(p)),c.s,c.k*.13);
 if(q>=n)return S.e[n].forEach(couche);
 const f=S.plis[i],[reste,bouge]=separe(S.e[i],f),th=Math.PI*v,k=Math.cos(th);
 const mob=()=>{const m=k<0?[...bouge].reverse():bouge;for(const c of m){const pts=c.p.map(p=>{const d=Math.abs(cote(p,f.a,f.b))/Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1]),w=1+(f.dos?-1:1)*d*Math.sin(th)*.16;return M(tourne(p,f.a,f.b,k),w)});trace(pts,k<0?-c.s:c.s,(k<0?ton(f)*.13*v:c.k*.13*(1-v))-Math.sin(th)*.16)}};
 if(f.dos){mob();reste.forEach(couche)}else{reste.forEach(couche);mob()}}
return{SIGNES,dessine,plie,separe,boite,teinte,tourne,cote,coupe,doux,bande,bruit}})();
