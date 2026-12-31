/* Le fil : les animations du logo, sans vidéo ni bibliothèque.
   Usage : <link rel="stylesheet" href="fil.css"> puis <script src="fil.js"></script>
   Fil.entree(element)            joue l’entrée du logo (2 600 ms)
   Fil.attente(element)           affiche le signe d’attente (durée inconnue)
   const p = Fil.progression(el)  puis p.poser(42) : une boucle vaut dix pour cent
   Fil.passage(changerDePage)     recouvre l’écran, appelle la fonction, puis découvre (1 300 ms) */
const Fil=(()=>{
  const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ENTREE="<defs><mask id=\"m-fil\" maskUnits=\"userSpaceOnUse\" x=\"-20\" y=\"-20\" width=\"210\" height=\"321\"><path class=\"t encre-fil\" stroke=\"#fff\" stroke-width=\"22\" d=\"M170 65.57L164.66 60.3C148.08 43.95 126.11 34 102 34C50.36 34 8.5 79.67 8.5 136C8.5 192.33 50.36 238 102 238C130.73 238 161.5 223.87 161.5 197.63C161.5 177.69 143.74 157.25 114.75 157.25H63.75C54.36 157.25 46.75 149.64 46.75 140.25C46.75 130.86 54.36 123.25 63.75 123.25H114.75C133.88 123.25 146.63 112.2 146.63 95.63C146.63 77.81 131.9 68 110.5 68H85\"/></mask><mask id=\"m-barre\" maskUnits=\"userSpaceOnUse\" x=\"-20\" y=\"-20\" width=\"210\" height=\"321\"><path class=\"t encre-barre\" stroke=\"#fff\" stroke-width=\"22\" d=\"M85 76.2V0V280.5\"/></mask><mask id=\"m-passage\" maskUnits=\"userSpaceOnUse\" x=\"-20\" y=\"-20\" width=\"210\" height=\"321\"><path fill=\"#fff\" d=\"M-20-20H190V301H-20Z\"/><path class=\"t passage\" stroke=\"#000\" stroke-width=\"36\" d=\"M85 68V0V280.5\"/></mask><clipPath id=\"m-dessous\"><path d=\"M70-9H100V106.55H70ZM70 139.95H100V218.8H70ZM70 253H100V290H70Z\"/></clipPath></defs><path class=\"t main main-fil\" d=\"M164.66 60.3C148.08 43.95 126.11 34 102 34C50.36 34 8.5 79.67 8.5 136C8.5 192.33 50.36 238 102 238C130.73 238 161.5 223.87 161.5 197.63C161.5 177.69 143.74 157.25 114.75 157.25H63.75C54.36 157.25 46.75 149.64 46.75 140.25C46.75 130.86 54.36 123.25 63.75 123.25H114.75C133.88 123.25 146.63 112.2 146.63 95.63C146.63 77.81 131.9 68 110.5 68H85\"/><g clip-path=\"url(#m-dessous)\"><path class=\"t main main-barre\" d=\"M85 68V0V280.5\"/></g><g mask=\"url(#m-fil)\"><path d=\"M102 25.8C128.13 25.8 151.96 36.41 170 53.85L159.32 66.76C144.2 51.51 124.08 42.2 102 42.2Z\"/><path d=\"M68 32.07C28.37 47.19 0 88.01 0 136C0 196.86 45.63 246.2 102 246.2C136.1 246.2 170 228.48 170 197.63C170 173.17 148.41 149.05 114.75 149.05L102 149.05L102 165.45L114.75 165.45C138.99 165.45 153 182.18 153 197.63C153 218.83 125.64 229.8 102 229.8C55.09 229.8 17 187.77 17 136C17 97.57 37.99 64.5 68 50.02Z\"/><path d=\"M68 149.05L63.75 149.05C59.06 149.05 55.25 145.13 55.25 140.25C55.25 135.37 59.06 131.45 63.75 131.45L114.75 131.45C138.91 131.45 155.13 116.44 155.13 95.63C155.13 74.39 138.19 59.8 110.5 59.8L102 59.8L102 76.2L110.5 76.2C118.16 76.2 138.13 77.75 138.13 95.63C138.13 108.81 127.66 115.05 114.75 115.05L63.75 115.05C49.67 115.05 38.25 126.33 38.25 140.25C38.25 154.17 49.67 165.45 63.75 165.45L68 165.45Z\"/><g mask=\"url(#m-passage)\"><path d=\"M102.5 25.8H102Q84.41 25.8 68 32.07L67.5 32.27V50.25L68 50.02Q84.24 42.2 102 42.2H102.5Z\"/><path d=\"M67.5 149.05H102.5V165.45H67.5Z\"/></g></g><g mask=\"url(#m-barre)\"><path d=\"M76.5 0L93.5 0L93.5 106.55L76.5 106.55Z\"/><path d=\"M76.5 139.95L93.5 139.95L93.5 220.78C87.61 220.05 81.91 218.57 76.5 216.43Z\"/><path d=\"M76.5 251.53C82.02 252.93 87.7 253.88 93.5 254.35L93.5 280.5L76.5 280.5Z\"/></g>",ATTENTE="<rect x=\"-8.5\" y=\"-51.3\" width=\"17\" height=\"51.3\"/><path class=\"tour halo\" d=\"M-21.25-17H21.25A17 17 0 0 1 21.25 17H-21.25A17 17 0 0 1-21.25-17Z\"/><path class=\"tour fil\" d=\"M-21.25-17H21.25A17 17 0 0 1 21.25 17H-21.25A17 17 0 0 1-21.25-17Z\"/><rect class=\"vide\" x=\"-17\" y=\"8\" width=\"34\" height=\"18\"/><rect x=\"-8.5\" y=\"-.3\" width=\"17\" height=\"51.6\"/>";
  let n=0;
  const entree=e=>{const id='lcb'+ ++n+'-';
    e.innerHTML=`<svg class="lcb-entree" viewBox="0 0 170 280.5" overflow="visible" role="img" aria-label="Les cents billions" style="height:100%;width:auto">${ENTREE.replace(/m-(fil|barre|passage|dessous)/g,id+'$1')}</svg>`;
    return Promise.allSettled(e.firstChild.getAnimations({subtree:true}).map(a=>a.finished))};
  const attente=(e,phrase='nous préparons votre plan')=>{
    e.innerHTML=`<svg class="lcb-attente" viewBox="-46.75 -51.3 93.5 102.6" aria-hidden="true" style="height:100%;width:auto">${ATTENTE}</svg>`;
    e.setAttribute('role','status');e.setAttribute('aria-label',phrase);return()=>{e.innerHTML=''}};
  const progression=e=>{
    const X0=34.3,AV=68,cle='lcb'+ ++n+'-devant',dix=f=>[...Array(10)].map((_,i)=>f(X0+68*i)).join('');
    let d=`M${X0} -47.95`;
    for(let i=0;i<10;i++){const x=X0+68*i;d+=`V21.25A17 17 0 0 0 ${x+34} 21.25`+(i<9?`V-21.25A17 17 0 0 1 ${x+68}-21.25`:'V-47.95')}
    e.innerHTML=`<svg class="lcb-progression" viewBox="0 -48 714.6 96" role="progressbar" aria-valuemin="0" aria-valuemax="100" style="width:100%;height:auto"><defs><clipPath id="${cle}">${dix(x=>`<rect x="${x-16.4}" y="-48" width="33.4" height="96"/>`)}</clipPath></defs><rect x="0" y="-8.5" width="714.6" height="17"/><g clip-path="url(#${cle})"><path class="halo" d="${d}"/></g><path class="main" d="${d}"/><path class="fil" d="${d}"/>${dix(x=>`<rect class="vide" x="${x+25}" y="-17" width="18" height="34"/><rect x="${x+24}" y="-8.5" width="20" height="17"/>`)}</svg>`;
    const s=e.firstChild,q=c=>s.querySelector(c),L=q('.fil').getTotalLength();
    // Le bout fuchsine garde son épaisseur à l’écran : ses tirets se comptent donc en pixels
    const portion=(c,a,b)=>{const p=q(c),k=c==='.main'?s.getBoundingClientRect().width/714.6||1:1;p.style.strokeDasharray=`${Math.max(0,b-a)*k} ${2*L*k}`;p.style.strokeDashoffset=-a*k};
    const poser=v=>{v=Math.max(0,Math.min(100,v));const m=v<100&&!calme()?AV:0,t=v/100*L;
      portion('.fil',0,t);portion('.main',t-2,m?t+m:t-2);portion('.halo',0,t?t+m+8.5:m?m+8.5:0);s.setAttribute('aria-valuenow',Math.round(v))};
    poser(0);return{poser}};
  let enCours=false;
  const passage=async changer=>{
    if(enCours)return;if(calme()){await changer?.();return}
    enCours=true;
    const W=innerWidth,H=innerHeight,x=Math.round(W/2)+.25,y=Math.round(H/2)+.25,c=document.createElement('div');c.className='lcb-passage';
    const d=`M0 ${y-48}H${x+24}A24 24 0 0 1 ${x+24} ${y}H${x-24}A24 24 0 0 0 ${x-24} ${y+48}H${W}`;
    c.innerHTML=`<svg aria-hidden="true"><path d="M${x} 0V${y-54.75}M${x} ${y-41.25}V${y+41.25}M${x} ${y+54.75}V${H}"/><path class="vide" d="M${x-9} ${y}H${x-7}M${x+7} ${y}H${x+9}"/><path class="f" d="${d}"/><path class="main f" d="${d}"/><path class="vide" d="M${x} ${y-4}V${y+4}"/><path d="M${x} ${y-7}V${y+7}"/></svg>`;
    document.body.append(c);
    const[noir,vif]=c.querySelectorAll('.f'),L=noir.getTotalLength(),o={duration:1300,easing:'linear',fill:'both'},b=96;
    noir.animate([{strokeDasharray:`0 ${3*L}`},{strokeDasharray:`${L} ${3*L}`}],o);
    vif.animate([{strokeDasharray:`${b} ${3*L}`,strokeDashoffset:b},{strokeDasharray:`${b} ${3*L}`,strokeDashoffset:-L}],o);
    try{
      await c.animate([{transform:'translateX(100%)'},{transform:'translateX(0)'}],{...o,duration:650}).finished;
      await changer?.();
      await c.animate([{transform:'translateX(0)'},{transform:'translateX(-100%)'}],{...o,duration:650}).finished;
    }finally{c.remove();enCours=false}};
  return{entree,attente,progression,passage};
})();
