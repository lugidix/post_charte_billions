/* Les étoffes de l'identité, dessinées fibre par fibre : la toile, la tresse, la soie.
   Dans la page : <canvas data-etoffe="nom"></canvas>
   Puis : Etoffe.poser({nom:(l,h)=>Etoffe.toile({W:l,H:h,cols:5,...Etoffe.rangs(h,h/4)})})
   Avec class="metier" sur le canvas, les rangs se tissent une fois, à l'arrivée du lecteur.
   charte.html contient le même moteur, pour rester lisible seule. */
const Etoffe=(()=>{
const CALME=matchMedia('(prefers-reduced-motion:reduce)'),borne=v=>Math.min(1,Math.max(0,v));
/* Chaque fibre prend sa clarté selon sa pente, sa place et le relief, pour une lumière venue de la gauche */
const NIV=26,alea=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)},mele=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f);
const TON={nuit:[10,23,48],claire:[25,44,84],ardoise:[63,85,127],brume:[143,160,191],voile:[203,213,231],givre:[230,235,245]};
const gamme=s=>[...Array(NIV+1)].map((_,i)=>{const t=i/NIV;let k=1;while(s[k][0]<t)k++;const a=s[k-1],b=s[k],f=(t-a[0])/(b[0]-a[0]);return`rgb(${mele(a.slice(1),b.slice(1),f).map(Math.round)})`});
const SOIE=gamme([[0,...TON.nuit],[.18,...TON.claire],[.42,...TON.ardoise],[.68,...TON.brume],[.88,...TON.voile],[1,...TON.givre]]);
const LIN=gamme([[0,...TON.brume],[.3,...mele(TON.brume,TON.voile,.7)],[.55,...TON.voile],[.85,...TON.givre],[1,...TON.givre]]);
const RELIEF=gamme([[0,...mele(TON.nuit,[0,0,0],.35)],[.35,...TON.nuit],[1,...mele(TON.claire,TON.ardoise,.3)]]);
const teinte=c=>gamme([[0,...mele(TON.nuit,c,.25)],[.5,...c],[1,...mele(c,TON.givre,.35)]]);
const NUIT='#0A1730',GIVRE='#E6EBF5',LUM=[-.55,-.5,.67],DEMI=[-.301,-.274];

/* Un écheveau : n fibres autour d'un axe. Renvoie de quoi le peindre entre deux points de l'axe */
function echeveau(c,{larg,n,ton=1,g=0,ombre,vide,fond,encres,relief}){
  const T=c.map((_,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);return[x/l,y/l]}),F=[];
  for(let i=0;i<n;i++){
    const r=.7+.46*alea(g+i*1.7),ph=6.28*alea(g+i+.5),fr=.02+.05*alea(g+i*3.1),u0=(i+.5)/n*2-1,flou=alea(g+i*7.3)-.5;
    F.push(c.map(([x,y],k)=>{
      const [tx,ty]=T[k],u=Math.max(-1,Math.min(1,u0+.07*Math.sin(k*fr+ph))),nz=Math.sqrt(1-u*u*.97);
      const jour=Math.max(0,-ty*u*LUM[0]+tx*u*LUM[1]+nz*LUM[2]),h=tx*DEMI[0]+ty*DEMI[1],eclat=(1-h*h)**12;
      return[x-ty*u*larg/2,y+tx*u*larg/2,Math.max(1,Math.min(NIV,Math.round(ton*r*(.05+.4*jour+.66*jour*eclat)*ombre(x,y)*(relief?relief[k]:1)*NIV+flou)))];
    }));
  }
  return(x,a,b,dessus)=>{
    const a1=Math.max(0,a-1),b1=Math.min(c.length-1,b+1),m=[];x.lineJoin='round';
    if(dessus&&b>a){x.lineCap='butt';x.beginPath();for(let k=a;k<=b;k++)x[k>a?'lineTo':'moveTo'](...c[k]);x.strokeStyle=fond;x.lineWidth=larg+2*vide;x.stroke()}
    for(const p of F){let q=-1;for(let k=a1+1;k<=b1;k++){const o=m[p[k][2]]??=new Path2D;if(p[k][2]!==q){o.moveTo(p[k-1][0],p[k-1][1]);q=p[k][2]}o.lineTo(p[k][0],p[k][1])}}
    x.lineCap='square';x.lineWidth=larg/n*1.2;m.forEach((o,i)=>{x.strokeStyle=encres[i];x.stroke(o)});
  };
}
const troncons=(x,b,quoi)=>{let a=0;for(let k=1;k<=b.etat.length;k++)if(k===b.etat.length||b.etat[k]!==b.etat[a]){if(b.etat[a]===quoi)b.trace(x,a,Math.min(k,b.etat.length-1),quoi);a=k}};
/* Des rangs égaux, avec au besoin un rang uni [haut, bas] pour poser une phrase */
function rangs(H,pas,uni){
  if(!uni){const n=Math.max(1,Math.round(H/pas));return{l:[...Array(n+1)].map((_,i)=>i*H/n)}}
  const[h,b]=uni,p=Math.max(1,Math.round(h/pas)),q=Math.max(1,Math.round((H-b)/pas));
  return{l:[...[...Array(p)].map((_,i)=>i*h/p),h,...[...Array(q+1)].map((_,i)=>b+i*(H-b)/q)],nu:p};
}
/* La toile. l : bords des rangs. nu : rang uni, qui passe sous les écheveaux « devant ». trames : une gamme, ou une par rang. filet : { y, de, a, sous } */
function toile({W,H,cols,l,nu=-1,devant=[],bande,lc=.74,lr=.74,fin=1.55,encres=SOIE,trames,fond=NUIT,ombre=x=>1.2-.55*x/W,filet,parite=0}){
  const pc=W/cols,n=l.length-1,pr=H/n,pas=Math.max(4,Math.min(8,pc/14)),multi=Array.isArray(encres[0]),v=Math.max(2.5,Math.min(pc*(1-lc),pr*(1-lr))*.36);
  const rang=y=>{let i=0;while(i<n-1&&y>=l[i+1])i++;return i},sur=(i,j)=>((i+j+parite)&1)===0;
  const chaine=[...Array(cols)].map((_,j)=>{const c=[],rel=[];for(let y=-24;y<=H+24;y+=pas){const i=rang(y),u=borne((y-l[i])/(l[i+1]-l[i]));c.push([(j+.5)*pc+pc*.03*Math.sin(y/70+j*2),y]);rel.push(i===nu||sur(i,j)?.72+.42*Math.sin(Math.PI*u)+.1*Math.cos(Math.PI*u):.55)}
    return{trace:echeveau(c,{larg:pc*lc,n:Math.max(8,Math.round(pc*lc/fin)),g:j*90,ombre,vide:v,fond,encres:multi?encres[j%encres.length]:encres,relief:rel}),fin:c.length-1}});
  const trame=[...Array(n)].map((_,i)=>{if(i===nu)return null;const h=l[i+1]-l[i],c=[],etat=[],rel=[];for(let x=-24;x<=W+24;x+=pas){const j=Math.max(0,Math.min(cols-1,Math.floor(x/pc))),u=borne(x/pc-j),s=!sur(i,j);c.push([x,l[i]+h/2+h*.02*Math.sin(x/90+i*2.4)]);etat.push(s);rel.push(s?.72+.4*Math.sin(Math.PI*u)+.24*Math.cos(Math.PI*u):.5)}
    const encre=trames?Array.isArray(trames[0])?trames[i%trames.length]:trames:multi?encres[(i*2+1)%encres.length]:encres;
    return{etat,trace:echeveau(c,{larg:h*lr,n:Math.max(8,Math.round(h*lr/fin)),ton:.92,g:400+i*90,ombre,vide:v,fond,encres:encre,relief:rel})}});
  return{n,l,nu,fond,bas:(x,i)=>trame[i]&&troncons(x,trame[i],false),chaine:x=>chaine.forEach(b=>b.trace(x,0,b.fin,true)),
    haut(x,i){if(trame[i])return troncons(x,trame[i],true);let a=0;x.fillStyle=bande||fond;for(const j of[...devant,null]){const b=j===null?W:(j+.5-lc/2)*pc-v*1.6;if(b>a)x.fillRect(a,l[i]+v,b-a,l[i+1]-l[i]-2*v);if(j!==null)a=(j+.5+lc/2)*pc+v*1.6}},
    filet(x){if(!filet)return;const e=filet.e??1,trait=(a,b,c,w)=>{x.lineCap='butt';x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(a,filet.y);x.lineTo(b,filet.y);x.stroke()};
      let a=filet.de;for(const j of[...filet.sous,null]){const b=j===null?filet.a:(j+.5-lc/2)*pc-v;if(b>a){trait(a,b,fond,e+2*Math.max(4,v*.8));trait(a,b,'#D48257',e)}if(j!==null)a=(j+.5+lc/2)*pc+v}}};
}
/* Quatre brins arrivent séparés, puis se tressent : chacun passe tour à tour dessus et dessous. debout : la tresse descend */
function tresse({W,H,debout,x0,xs=x0>0?0:x0-1,A,P,larg,cy,fin=1.6,vide=9,encres=SOIE,fond=NUIT,ombre=x=>1.27-.6*x/W}){
  const L=debout?H:W,t=debout?W:H,PI=Math.PI,w=2*PI/P,rang=[.13,.38,.63,.87],tons=[1,.84,.94,.74],DEL=.86,pas=Math.max(3,Math.min(6,P/90));cy??=t/2;
  const dessus=a=>{const m=((a%(2*PI))+2*PI)%(2*PI)/PI*8;return m<1||m>15||(m>4&&m<7)||(m>9&&m<12)};
  const tour=x=>x>=x0?DEL+(x-x0)*w:DEL*Math.exp((x-x0)*w/DEL);
  const brins=[13,9,1,5].map((k,i)=>{const ph=k*PI/8,Y=x=>{const s=borne((x-xs)/(x0-xs||1)),q=s*s*(3-2*s);return(1-q)*(rang[i]*t+12*Math.sin(x/140+i*1.7)*(1-s))+q*(cy+A*Math.sin(ph+tour(x)))},c=[],etat=[];
    for(let x=-60;x<=L+60;x+=pas){c.push(debout?[Y(x),x]:[x,Y(x)]);etat.push(dessus(ph+tour(x)+1e-6))}
    return{etat,trace:echeveau(c,{larg,n:Math.max(10,Math.round(larg/fin)),ton:tons[i],g:i*40,ombre,vide,fond,encres})}});
  return{n:0,fond,chaine:x=>{brins.forEach(b=>troncons(x,b,false));brins.forEach(b=>troncons(x,b,true))}};
}
/* La soie : cent soixante-huit fibres qui ondulent */
function soie(W,H,encres=SOIE){
  return{n:0,fond:NUIT,chaine(x){const N=168,K=120,m=[];
    for(let i=0;i<N;i++){const v=i/(N-1),r=.74+.4*alea(i*1.9),d=11*alea(i*5.3);let av=null,q=-1;
      for(let X=-24+d;X<=W+12;X+=11){const a=X/330+v*3.4,b=X/205-v*3+1,y=(v*1.2-.1)*H+34*Math.sin(a)+15*Math.sin(b),dy=34/330*Math.cos(a)+15/205*Math.cos(b);
        const hx=(Math.cos(a)/330+.45*Math.cos(b)/205)*K,hy=(3.4*Math.cos(a)-1.35*Math.cos(b))/H*K*.7,l=Math.hypot(hx,hy,1),t=Math.hypot(1,dy,hx);
        const jour=Math.max(0,(-hx*LUM[0]-hy*LUM[1]+LUM[2])/l),h=(DEMI[0]+dy*DEMI[1]+hx*.914)/t,eclat=(1-h*h)**6,n=Math.max(1,Math.min(NIV,Math.round((r*(.09+.34*jour+.7*jour*eclat)*(1.14-.78*X/W)+(alea(i*3.7)-.5)/NIV)*NIV)));
        if(av){const o=m[n]??=new Path2D;if(n!==q){o.moveTo(...av);q=n}o.lineTo(X,y)}av=[X,y]}}
    x.lineWidth=2.3*H/560;x.lineCap='square';x.lineJoin='round';m.forEach((o,i)=>{x.strokeStyle=encres[i];x.stroke(o)})}};
}
/* Dessiner à une taille fixe, puis remplir le canvas comme une photo recadrée */
const vue=(w,h,f)=>Object.assign(f,{vue:[w,h]});

/* Peindre d'un trait, ou rang après rang : chaque rang part 140 ms après le précédent */
const DESSINS=new WeakMap,ENCOURS=new WeakMap;let ETOFFES={};
function toucher(c){
  const W=c.clientWidth,H=c.clientHeight;if(!W||!H)return null;
  const r=Math.min(2,devicePixelRatio||1),d=ETOFFES[c.dataset.etoffe](W,H,c);c.width=W*r;c.height=H*r;
  const cadre=x=>{x.setTransform(r,0,0,r,0,0);if(d.vue){const[w,h]=d.vue,s=Math.max(W/w,H/h);x.translate((W-w*s)/2,(H-h*s)/2);x.scale(s,s)}return x};
  return{c,d,r,cadre};
}
const vider=(t,x)=>{x.setTransform(1,0,0,1,0,0);x.fillStyle=t.d.fond;x.fillRect(0,0,t.c.width,t.c.height)};
function plein(t,x){const{d}=t;vider(t,x);t.cadre(x);for(let i=0;i<d.n;i++)d.bas(x,i);d.chaine(x);for(let i=0;i<d.n;i++)d.haut(x,i);d.filet?.(x)}
function peindre(c){cancelAnimationFrame(ENCOURS.get(c));const t=toucher(c);if(!t)return;DESSINS.set(c,t);plein(t,c.getContext('2d'))}
const courbe=(()=>{const f=(a,b)=>t=>3*a*t*(1-t)**2+3*b*t*t*(1-t)+t**3,X=f(.62,.24),Y=f(.04,1);return p=>{if(p<=0)return 0;if(p>=1)return 1;let a=0,b=1;for(let i=0;i<22;i++){const m=(a+b)/2;X(m)<p?a=m:b=m}return Y((a+b)/2)}})();
function tisser(c){
  if(!DESSINS.has(c))peindre(c);const t=DESSINS.get(c);if(!t||!t.d.n||CALME.matches)return;cancelAnimationFrame(ENCOURS.get(c));
  const{d,r,cadre}=t,calque=f=>{const k=document.createElement('canvas');k.width=c.width;k.height=c.height;f(cadre(k.getContext('2d')));return k},tous=f=>x=>{for(let i=0;i<d.n;i++)f(x,i)};
  const bas=calque(tous(d.bas)),chaine=calque(d.chaine),haut=calque(tous(d.haut)),fin=calque(x=>d.filet?.(x)),x=c.getContext('2d'),duree=1400-140*Math.min(4,d.n-1);
  const rang=(s,i,p)=>{const y=Math.max(0,Math.round((d.l[i]-2)*r)),h=Math.min(c.height-y,Math.round((d.l[i+1]-d.l[i]+4)*r)),w=Math.round(p*c.width);if(w>0&&h>0)x.drawImage(s,0,y,w,h,0,y,w,h)};
  let t0=0;const pas=m=>{t0||=m;const p=[...Array(d.n)].map((_,i)=>i===d.nu?1:courbe((m-t0-140*i)/duree));vider(t,x);
    p.forEach((v,i)=>rang(bas,i,v));x.drawImage(chaine,0,0);p.forEach((v,i)=>rang(haut,i,v));const f=courbe((m-t0-140*d.n)/duree);if(d.filet&&f>0){const w=Math.max(1,Math.round(f*c.width));x.drawImage(fin,0,0,w,c.height,0,0,w,c.height)}
    if(f<1)ENCOURS.set(c,requestAnimationFrame(pas));else plein(t,x)};
  ENCOURS.set(c,requestAnimationFrame(pas));
}
/* Avant l'arrivée du lecteur : la chaîne attend, le rang uni de la phrase est déjà posé */
function attendre(c){const t=DESSINS.get(c);if(!t||!t.d.n)return;const x=c.getContext('2d');vider(t,x);t.cadre(x);t.d.chaine(x);if(t.d.nu>=0)t.d.haut(x,t.d.nu)}

/* Une étoffe se dessine à l'approche du lecteur ; celles de classe « metier » se tissent alors sous ses yeux */
const vus=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){vus.unobserve(e.target);tisser(e.target)}},{threshold:.3});
const proches=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){const c=e.target,r=c.getBoundingClientRect();proches.unobserve(c);peindre(c);
  if(!CALME.matches&&c.classList.contains('metier')){if(r.top>innerHeight||r.bottom<0)attendre(c);vus.observe(c)}}},{rootMargin:'900px 0px'});
function poser(dessins){
  ETOFFES=dessins;const tous=()=>document.querySelectorAll('[data-etoffe]').forEach(c=>DESSINS.has(c)?peindre(c):proches.observe(c));
  document.fonts.ready.then(tous);
  let att,larg=innerWidth;addEventListener('resize',()=>{if(innerWidth===larg)return;larg=innerWidth;clearTimeout(att);att=setTimeout(tous,150)});
  addEventListener('beforeprint',()=>document.querySelectorAll('[data-etoffe]').forEach(peindre));
}
return{poser,tisser,toile,tresse,soie,rangs,vue,gamme,teinte,mele,TON,SOIE,LIN,RELIEF,NUIT,GIVRE};
})();
