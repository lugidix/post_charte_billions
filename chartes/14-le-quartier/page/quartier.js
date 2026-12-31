// « Le quartier » : une ville en perspective isométrique, un bâtiment par service. x et y au sol, z vers le haut.
let CO={};const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),mel=(a,b,k)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const omb=(c,k)=>mel(c,CO.nuit,k),K3=Math.sqrt(3)/2;
const iso=(x,y,z)=>[(x-y)*K3*40,(x+y)*20-z*40];
const pg=(p,c,a='')=>P(p.map(q=>iso(...q)),c,a);
// trois tons : dessus clair, côté gauche moyen, côté droit sombre
const boite=(x,y,z,w,d,h,c)=>h<=0?'':pg([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],omb(c,.14))+pg([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],omb(c,.36))+pg([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],mel(c,'#FFFFFF',.14));
const fg=(x,y,z,w,h,c)=>pg([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],c),fd=(x,y,z,w,h,c)=>pg([[x,y,z],[x,y+w,z],[x,y+w,z+h],[x,y,z+h]],c);
const tour=(x,y,w,d,n,c,v,toit)=>{let s='';const H=n*.62+.25;s+=boite(x,y,0,w,d,H,c);for(let i=0;i+.95<=n;i++){const z=.28+i*.62;const a=Math.max(1,Math.round(w/.55)),b=Math.max(1,Math.round(d/.55));for(let j=0;j<a;j++)s+=fg(x+(j+.25)*w/a,y+d,z,w/a*.5,.34,v);for(let j=0;j<b;j++)s+=fd(x+w,y+(j+.25)*d/b,z,d/b*.5,.34,omb(v,.2))}if(toit&&n>.9)s+=boite(x+w*.25,y+d*.25,H,w*.4,d*.4,.28,toit);return s};
const arbre=(x,y,k=1)=>{const[a,b]=iso(x,y,0);return`<rect x="${a-2}" y="${b-16*k}" width="4" height="${16*k}" fill="${omb(CO.vert,.6)}"/><circle cx="${a}" cy="${b-26*k}" r="${15*k}" fill="${CO.vert}"/><path d="M${a} ${b-41*k}A${15*k} ${15*k} 0 0 1 ${a} ${b-11*k}A${20*k} ${20*k} 0 0 0 ${a} ${b-41*k}" fill="${omb(CO.vert,.3)}"/>`};
const maison=(x,y,w,d,h,c,t,k=1)=>{const m=x+w/2,H=h+w*.42*k;return boite(x,y,0,w,d,h,c)+pg([[x+w,y,h],[x+w,y+d,h],[m,y+d,H],[m,y,H]],omb(t,.3))+pg([[x,y,h],[x,y+d,h],[m,y+d,H],[m,y,H]],mel(t,'#FFFFFF',.1))+pg([[x,y+d,h],[x+w,y+d,h],[m,y+d,H]],omb(c,.14))};
const auto=(x,y,c,l)=>l?boite(x,y,.05,.42,.24,.15,c)+boite(x+.09,y+.03,.2,.22,.18,.11,CO.blanc):boite(x,y,.05,.24,.42,.15,c)+boite(x+.03,y+.09,.2,.18,.22,.11,CO.blanc);
// bâtiments des services, sur une parcelle 3 x 3, g de 0 à 1 = construction
const BAT={
site:g=>{const h=2.7*g;let s=boite(.35,.9,0,2.3,1.1,h,CO.blanc);if(g>.7)s+=fg(.35,2,h-.42,2.3,.42,CO.c1)+[0,1,2].map(i=>fg(.48+i*.2,2,h-.28,.11,.13,CO.blanc)).join('')+fg(.55,2,.95*g,1.05,.95,CO.c2)+fg(1.8,2,1.55*g,.62,.16,CO.c1)+fg(1.8,2,1.25*g,.62,.16,omb(CO.blanc,.3))+fg(1.8,2,.95*g,.4,.16,omb(CO.blanc,.3))+fg(.55,2,.3,.75,.34,CO.c3);return s},
plan:g=>maison(.5,.6,2,1.8,1.35*g,CO.blanc,CO.c2,g)+(g>.7?fg(1.25,2.4,0,.5,.85,CO.c1)+fg(.68,2.4,.55,.36,.42,CO.c3)+fg(1.95,2.4,.55,.36,.42,CO.c3)+fd(2.5,.9,.5,.5,.45,omb(CO.c3,.2))+fd(2.5,1.7,.5,.4,.45,omb(CO.c3,.2)):''),
visuel:g=>tour(.7,.7,1.6,1.4,2*g,CO.c1,CO.c3)+(g>.6?boite(.8,1.35,1.49,.1,.1,.45,CO.nuit)+boite(2.1,1.35,1.49,.1,.1,.45,CO.nuit)+boite(.4,1.35,1.9,2.2,.14,1.5*g,CO.blanc)+fg(.52,1.49,2.02,1.96,1.26*g,CO.c3)+pg([[.52,1.49,2.02],[1.35,1.49,2.95],[1.8,1.49,2.45],[2.05,1.49,2.7],[2.48,1.49,2.2],[2.48,1.49,2.02]],CO.c2):''),
chiffres:g=>[[.25,1,CO.c1],[.95,1.9,CO.c3],[1.65,2.6,CO.c1],[2.35,4,CO.c2]].map(([x,h,c],i)=>boite(x,1.1,0,.55,.8,h*sort(bor(g*1.6-i*.2)),c)).join(''),
suite:(g,t=0)=>{let s=boite(0,.7,0,1,1.5,1.5*g,CO.c2)+(g>.8?boite(.2,.9,1.5,.24,.24,.9,CO.blanc)+boite(.6,.9,1.5,.24,.24,.65,CO.blanc):'');s+=boite(1,1.2,0,1.3,.6,.4*g,CO.nuit);if(g>.8)for(let i=0;i<3;i++){const u=((i/3+t)%1);s+=boite(1+u*1.05,1.35,.4,.28,.28,.28,CO.c3)}return s+boite(2.2,.7,0,.8,1.5,1.05*g,CO.blanc)+(g>.8?fg(2.4,2.2,.2,.4,.5,CO.c1):'')},
tenu:g=>tour(.85,.85,1.3,1.3,5*g,CO.c1,CO.c3)+(g>.85?boite(1.47,1.47,3.35,.06,.06,1.5,CO.nuit)+pg([[1.53,1.5,4.85],[2.6,1.5,4.85],[2.6,1.5,4.15],[1.53,1.5,4.15]],CO.c2)+`<polyline points="${[[1.8,1.5,4.5],[2,1.5,4.3],[2.35,1.5,4.68]].map(q=>iso(...q).map(v=>v.toFixed(1)).join()).join(' ')}" fill="none" stroke="${CO.blanc}" stroke-width="6"/>`:'')};
const depl=(x,y,s,a='')=>{const[p,q]=iso(x,y,0);return`<g transform="translate(${p.toFixed(1)} ${q.toFixed(1)})" ${a}>${s}</g>`};
const socle=(w,d,c=CO.sol)=>boite(-.15,-.15,-.3,w+.3,d+.3,.3,c);
const signe=(k,g=1,t)=>socle(3,3,CO.sol)+BAT[k](g,t);
const alea=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5;return v-Math.floor(v)};
const KS=['site','plan','visuel','chiffres','suite','tenu'];
// ville n x m de parcelles ; plus[i,j] = étages ajoutés
const ville=(n,m,o={})=>{const g=o.g??1,pl=o.plus||{},pas=4;let s=boite(-.6,-.6,-.35,n*pas+.2,m*pas+.2,.35,CO.route),k=0;const f=[];
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)s+=pg([[i*pas,j*pas,0],[i*pas+3,j*pas,0],[i*pas+3,j*pas+3,0],[i*pas,j*pas+3,0]],CO.sol);
 for(let a=0;a<n+m-1;a++)for(let i=0;i<n;i++){const j=a-i;if(j<0||j>=m)continue;const r=alea(i+1+(o.s||0),j+1),q=sort(bor(g*2.1-(i+j)/(n+m)*1.1)),id=i+'_'+j;let b='';const sp=(o.sp||{})[id];
  if(sp)b=BAT[sp](q,o.t||0);else{const e=(pl[id]||0),c=[CO.c1,CO.blanc,CO.c2,CO.c3,CO.c1][Math.floor(r*5)],v=c==CO.c3||c==CO.blanc?CO.c1:CO.c3;if(r<.13)b=[arbre(.6,.7,q),arbre(1.9,.6,q),arbre(1.2,1.6,q),arbre(2.4,2,q),arbre(.7,2.4,q)].join('');else if(r<.3)b=maison(.3,.3,1.1,1,.7*q,CO.blanc,CO.c2,q)+maison(1.7,.4,1,1.1,.7*q,CO.blanc,CO.c1,q)+maison(.4,1.8,1.1,.9,.7*q,CO.c3,CO.c2,q)+arbre(2.2,2.3,q);else if(r<.62)b=tour(.3,.3,1.2,1.2,(2+Math.floor(r*9)+e)*q,c,v,CO.blanc)+tour(1.75,.6,1,1,(1.5+Math.floor(r*17)%4+e)*q,CO.blanc,CO.c1)+arbre(.6,2.4,q)+tour(1.3,1.9,1.3,.9,(1+e)*q,CO.c3,CO.c1);else b=tour(.5,.5,2,2,(2+Math.floor(r*31)%5+e)*q,c,v,CO.blanc)}
  s+=depl(i*pas,j*pas,b,`data-b="${id}"`);
  // une voiture par rue, dessinée après la parcelle qu'elle longe
  if(o.t!=null&&j%2==0&&j<m-1){const u=((o.t+j*.37)%1)*(n*pas-1.2)-.4;if(Math.min(n-1,Math.max(0,Math.floor(u/pas)))==i)s+=auto(u,j*pas+3.35,j%4?CO.c3:CO.c2,1)}}
 return s};
const pose=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const E='var(--e)',nom=(x,y,z,c=E)=>X(x,y,z,NOM,c,'n'),FO=(w,h,c='var(--f)')=>R(0,0,w,h,c);
const SPE={'1_1':'site','3_2':'chiffres','1_3':'plan','2_4':'visuel','4_1':'suite','4_4':'tenu'};
const V={
v169:()=>S(1920,1080,FO(1920,1080)+pose(1360,300,1.05,ville(5,5,{sp:{'0_1':'tenu','2_2':'chiffres','4_3':'site','3_4':'plan'}}))+X(90,250,150,['Tout se','construit','ici.'])+nom(90,1000,36),'Format 16:9'),
v916:()=>S(1080,1920,FO(1080,1920)+pose(540,960,1.5,ville(5,6,{s:2,sp:{'1_1':'tenu','2_3':'chiffres','0_0':'visuel'}}))+X(70,240,168,['Tout se','construit','ici.'])+R(0,1780,1080,140,'var(--f)')+nom(70,1862,38),'Format 9:16'),
v45:()=>S(1080,1350,FO(1080,1350,'var(--c1)')+pose(540,790,2.9,signe('plan'))+X(70,190,124,['Visitez avant','de bâtir.'],'var(--b)')+nom(70,1280,34,'var(--b)'),'Format 4:5'),
v11:()=>S(1080,1080,FO(1080,1080)+pose(540,700,2.2,signe('tenu'))+X(66,170,120,['C’est','réglé.'])+nom(66,1010,34),'Format 1:1'),
po1:()=>S(1080,1350,FO(1080,1350,'var(--c2p)')+pose(540,800,2.7,signe('chiffres'))+X(70,180,112,['Le trimestre,','vu du ciel.'],'var(--n)')+nom(70,1280,34,'var(--n)'),'Publication Power BI'),
po2:()=>S(1080,1350,FO(1080,1350)+pose(540,790,2.8,signe('site'))+X(70,180,112,['Votre adresse','en ligne.'])+nom(70,1280,34),'Publication sites'),
po3:()=>S(1080,1350,FO(1080,1350,'var(--c3)')+pose(540,780,2.8,signe('suite',1,.1))+X(70,180,112,['L’usine tourne','sans vous.'],'var(--n)')+nom(70,1280,34,'var(--n)'),'Publication automatisation'),
site:()=>S(1600,1000,FO(1600,1000)+pose(1190,330,.92,ville(5,5,{s:5,sp:{'1_0':'tenu','2_2':'site','4_2':'chiffres','2_4':'plan'}}))+nom(70,84,30)+X(70,300,116,['Quel bâtiment','vous manque ?'])+X(70,520,30,['Un site, une 3D, un visuel,','un rapport, une automatisation.'],E,'x',1.45)+R(70,620,350,84,'var(--c1)','rx="10"')+X(104,672,29,'Choisir un service','var(--b)','n'),'Page d’accueil'),
bi:()=>{const D=[['Sites',34,CO.c1],['3D',22,CO.c3],['Visuels',15,CO.blanc],['Automatisation',29,CO.c2]];return S(1600,1000,FO(1600,1000)+nom(70,84,28)+X(70,176,66,'Les sites portent la rue')+X(70,226,27,'Projets livrés par service, données d’exemple',E,'x')+D.map(([n,v,c],i)=>pose(260+i*370,800,1.25,boite(-1.35,-1.35,-.25,2.7,2.7,.25,CO.sol)+tour(-.8,-.8,1.6,1.6,(v*.145-.25)/.62,c,c==CO.c1||c==CO.c2?CO.c3:CO.c1))+X(260+i*370,908,27,n,E,'n mi')+X(260+i*370,962,50,v,E,'t mi')).join(''),'Rapport Power BI')},
ca1:()=>S(1050,600,FO(1050,600)+pose(800,300,1.45,signe('visuel'))+`<rect x="60" y="60" width="170" height="110" fill="none" stroke="var(--e)" stroke-width="3" stroke-dasharray="10 8"/>`+X(145,124,24,'Logo',E,'n mi')+X(60,410,62,'Prénom Nom')+X(60,464,30,['Son métier','adresse@exemple.com'],E,'x',1.45),'Carte, recto'),
ca2:()=>S(1050,600,FO(1050,600,'var(--c1)')+pose(525,-60,1.35,ville(5,5,{s:3})),'Carte, dos'),
de:()=>S(1000,1414,R(0,0,1000,1414,'#fff')+FO(1000,400)+pose(730,200,.95,signe('plan'))+X(80,110,30,NOM,E,'n')+X(80,300,120,'Devis')+[['Le terrain',500],['Ce que nous construisons',700],['La remise des clés',900]].map(([a,y])=>X(80,y,36,a,'#16161c','n')+lignes(80,y+32,820,'#16161c')).join('')+R(80,1110,840,100,'var(--c1)','rx="10"')+X(116,1174,38,'Prix ferme, date de livraison','var(--b)','n')+X(80,1310,26,'Votre responsable : prénom, nom, téléphone','#16161c','x'),'Devis')};
