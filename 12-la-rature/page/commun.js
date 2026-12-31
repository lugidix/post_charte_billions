// Outils communs aux chartes : supports, palettes, lecture des animations.
const Q=(q,r=document)=>r.querySelector(q),QA=(q,r=document)=>[...r.querySelectorAll(q)],calme=matchMedia('(prefers-reduced-motion:reduce)').matches,bor=t=>Math.max(0,Math.min(1,t)),doux=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,sort=t=>1-(1-t)**3;
const NOM='Les cents billions',R=(x,y,w,h,c,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${a}/>`,P=(p,c,a='')=>`<polygon points="${p.map(q=>q.map(v=>v.toFixed(1)).join()).join(' ')}" fill="${c}" ${a}/>`;
const X=(x,y,z,l,c='var(--e)',k='t',lh=1.02,a='')=>`<text class="${k}" font-size="${z}" fill="${c}" ${a}>${[].concat(l).map((s,i)=>`<tspan x="${x}" y="${y+i*z*lh}">${s}</tspan>`).join('')}</text>`;
const S=(w,h,s,l)=>`<svg viewBox="0 0 ${w} ${h}" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}>${s}</svg>`;
const lignes=(x,y,w,c='var(--e)')=>[1,.93,.66].map((l,k)=>R(x,y+k*30,w*l,10,c,'opacity=".16"')).join('');
const JOUE={};function charte({pal,vars,apres,mouv,V}){
 const met=k=>{document.documentElement.style.cssText=vars(pal[k]);window.PK=k;QA('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==k));if(apres)apres(k);QA('[data-v]').forEach(d=>d.innerHTML=V[d.dataset.v]())};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)met(+b.dataset.p)});met(0);window.met=met;
 const en={};const joue=k=>{if(en[k])return;const[f,d,z=t=>t,fin]=mouv[k],t0=performance.now();en[k]=1;(function b(n){const t=bor((n-t0)/d);f(z(t));if(t<1)requestAnimationFrame(b);else{en[k]=0;fin&&fin()}})(t0)};
 for(const k in mouv)mouv[k][0](1);QA('[data-j]').forEach(b=>b.onclick=()=>joue(b.dataset.j));
 if(!calme){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);joue(e.target.dataset.m)}}),{threshold:.5});QA('[data-m]').forEach(x=>x.dataset.m!='tra'&&o.observe(x))}
}
// boucle partagée : ne tourne que pour ce qui est visible
const vus=new Map;function boucle(el,f,pause){const o=new IntersectionObserver(e=>vus.set(el,e[0].isIntersecting));o.observe(el);let te=0,av=performance.now(),pa=calme;const b=Q(pause||'#pause');if(b){const m=()=>{b.textContent=pa?'Relancer':'Mettre en pause';b.setAttribute('aria-pressed',pa)};b.onclick=()=>{pa=!pa;m()};m()}f(0);(function r(n){const d=n-av;av=n;if(!(b?pa:calme)&&vus.get(el)){te+=d;f(te)}requestAnimationFrame(r)})(av)}
