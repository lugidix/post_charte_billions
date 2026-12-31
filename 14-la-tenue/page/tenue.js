// Moteur « La tenue » : un drap, une doublure, une chemise. Tout est polygone, rien n'est arrondi.
const T=(()=>{
let n=0;
const s=(p,f,x='')=>`<polygon points="${p.map(a=>a.map(v=>+v.toFixed(2)).join()).join(' ')}" fill="${f}" ${x}/>`;
const M=(p,k,x,y,m=1)=>p.map(([a,b])=>[x+a*k*m,y+b*k]);
// couleurs : drap, drap éclairé, drap à l'ombre, doublure, chemise
const C='var(--c)',L='var(--l)',O='var(--o)',D='var(--d)',S='var(--s)';
// sergé + ombre portée du pli
const defs=(id,k=1)=>`<defs><pattern id="g${id}" width="${5*k}" height="${5*k}" patternUnits="userSpaceOnUse" patternTransform="rotate(63)"><rect width="${1.3*k}" height="${5*k}" fill="#fff" opacity=".055"/></pattern><filter id="h${id}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="${5*k}" stdDeviation="${7*k}" flood-color="#000" flood-opacity=".42"/></filter></defs>`;
const drap=(p,f,id,sh)=>`<g ${sh?`filter="url(#h${id})"`:''}>${s(p,f)}${s(p,`url(#g${id})`)}</g>`;
// un buste : cx, y du col, échelle ; accent = revers en doublure ; o = ouverture 0..1 des revers
const COL=[[-.36,-.03],[-.27,-.03],[-.155,.44],[-.45,.46],[-.56,.25]],REV=[[-.155,.44],[.03,1.36],[-.72,.40],[-.45,.46]];
const buste=(x,y,k,id,o={})=>{const f=o.f||C,l=o.l||L;return drap(M([[-.36,-.03],[-1.02,.26],[-1.2,3.6],[1.2,3.6],[1.02,.26],[.36,-.03]],k,x,y),f,id,1)
 +s(M([[-.27,-.03],[.27,-.03],[.03,1.36]],k,x,y),o.s||S)
 +drap(M(COL,k,x,y,-1),o.o||O,id,1)+drap(M(REV.map(([a,b],i)=>i==1?[-.03,1.36]:[a,b]),k,x,y,-1),l,id,1)
 +drap(M([[.03,1.36],[.2,3.6],[-.1,3.6]],k,x,y),o.o||O,id)
 +drap(M(COL,k,x,y),o.o||O,id,1)+drap(M(REV,k,x,y),o.a?D:l,id,1)};
// le rang : le chef devant, les autres serrés derrière lui
const rang=(x,y,k,id,nb=7,dx=.74,dy=.30)=>{let r='',h=(nb-1)/2;for(let i=h;i>=0;i--)for(const m of i?[-1,1]:[0])r+=buste(x+m*i*dx*k,y+i*dy*k,k,id,{a:!i});return r};
// un seul grand revers en travers du cadre
const pan=(w,h,id,o={})=>{const a=o.a??.62,b=o.b??.30;const A=[w*a,0],B=[w*b,h];const X=[w*(a+.30),h*.34],N=[w*(a+.13),h*.30],Q=[w*(a+.19),h*.17];
 return s([[0,0],[w,0],[w,h],[0,h]],o.s||S)+drap([A,[w,0],[w,h],B],C,id)+drap([[w*(a+.0),0],[w*(a+.12),0],Q,N,[A[0]+(B[0]-A[0])*.27,h*.27]],O,id,1)+drap([[A[0]+(B[0]-A[0])*.27,h*.27],N,X,B],o.d||D,id,1)};
const svg=(w,h,f,lab)=>{const id=++n;return `<svg viewBox="0 0 ${w} ${h}" ${lab?`role="img" aria-label="${lab}"`:'aria-hidden="true"'} preserveAspectRatio="xMidYMid slice">${defs(id,Math.max(w,h)/1000)}${f(id)}</svg>`};
const txt=(x,y,z,l,f,c='t',lh=1.02)=>`<text class="${c}" x="${x}" y="${y}" font-size="${z}" fill="${f}">${l.map((a,i)=>`<tspan x="${x}" dy="${i?z*lh:0}">${a}</tspan>`).join('')}</text>`;
// deux pans : a = demi-ouverture en haut, b = en bas, yb = hauteur du bouton, g = côté doublé
const deux=(w,h,id,a,b,yb,k=1,g=0,lite)=>{const cx=w/2,u=Math.min(w,h*1.1);const cote=m=>{const X=v=>cx+m*v,A=[-a,0],B=[-b,yb],dx=B[0]-A[0],dy=B[1],L0=Math.hypot(dx,dy),nx=-dy/L0,ny=dx/L0;
 const p=(t,e)=>{const q=[A[0]+dx*t+nx*e*u*k,A[1]+dy*t+ny*e*u*k];return[X(q[0]),q[1]]};const f=lite?((q,c)=>s(q,c)):((q,c,z)=>drap(q,c,id,z));
 const op=(m>0?0:1)==g;const N=p(.31,.13);
 return f([[X(-w),-9],[X(-a),-9],p(0,0),p(1,0),[X(-b+(b>1?0:m>0?u*.02:0)),h+9],[X(-w),h+9]],C,1)+f([p(-.05,0),p(.31,0),N,p(.15,.20),p(-.05,.12)],O,1)+f([p(.31,0),N,p(.24,.30),p(1,0)],op?D:LL,1)};
 const LL=L;return cote(-1)+cote(1)};
const refl=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[2*(a[0]+t*dx)-p[0],2*(a[1]+t*dy)-p[1]]};
const DD='var(--dd)';
const plis=(x,y,w,hs,id,last=1)=>{const p=w/hs.length;return hs.map((h,i)=>{const a=x+i*p,g=p*.06,e=last&&i==hs.length-1;return drap([[a+g,y],[a+g,y-h+p*.28],[a+p/2,y-h],[a+p/2,y]],e?D:L,id)+drap([[a+p/2,y],[a+p/2,y-h],[a+p-g,y-h+p*.28],[a+p-g,y]],e?DD:O,id)}).join('')};
const SI={
 site:i=>{const a=[104,58],b=[172,150],c=[172,58];return drap([[16,34],[184,34],[184,166],[16,166]],C,i,1)+s([[28,58],[172,58],[172,154],[28,154]],S)+s([a,c,b],O)+drap([a,b,refl(c,a,b)],D,i,1)},
 plan:i=>drap([[20,95],[60,50],[100,125],[100,185],[20,155]],C,i,1)+drap([[100,125],[180,95],[180,155],[100,185]],O,i)+drap([[52,42],[136,10],[188,94],[102,128]],D,i,1),
 visuel:i=>drap([[42,14],[158,14],[158,186],[42,186]],C,i,1)+s([[42,14],[112,14],[70,186],[42,186]],S)+drap([[112,14],[132,14],[146,40],[134,64],[100,60]],O,i,1)+drap([[100,60],[134,64],[152,76],[70,186]],D,i,1),
 chiffres:i=>plis(18,176,164,[52,84,116,152],i),
 suite:i=>[0,1,2].map(k=>{const x=14+k*50,e=k==2;return drap([[x,30],[x+34,30],[x+72,100],[x+38,100]],e?D:L,i,1)+drap([[x+38,100],[x+72,100],[x+34,170],[x,170]],e?DD:O,i)}).join(''),
 tenu:i=>drap([[14,104],[48,86],[88,136],[78,178]],C,i,1)+drap([[62,150],[160,18],[188,46],[78,178]],D,i,1)};
return{deux,plis,SI,DD,refl,s,M,drap,buste,rang,pan,svg,txt,C,L,O,D,S}})();
