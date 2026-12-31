// « La rature » : le mauvais mot est barré, le bon est écrit au-dessus.
const F='var(--f)',E='var(--e)',A='var(--a)',OA='var(--oa)',CT=document.createElement('canvas').getContext('2d');let ID=0;
const larg=(s,z,it)=>{CT.font=`${it?'italic ':''}600 100px Newsreader,Georgia,serif`;return CT.measureText(s).width*z/100-(s.length*z*.02)};
const T=(x,y,z,s,c=E,k='t',a='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" class="${k}" ${a}>${s}</text>`;
const nom=(x,y,z,c=E)=>T(x,y,z,NOM,c,'n');
// trait de plume : pathLength 1, dessiné de 0 à p
const plume=(d,w,p=1,c=A,a='')=>p<=0?'':`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" ${p<1?`stroke-dasharray="${p} 2"`:''} ${a}/>`;
const barre=(x,y,l,z,p,c)=>{const e=z*.12;return plume(`M${x-e} ${y-z*.17} C${x+l*.3} ${y-z*.33} ${x+l*.62} ${y-z*.16} ${x+l+e} ${y-z*.34}`,z*.085,p,c)};
// lignes : tableau de segments ; un segment [faux, juste] est corrigé
const phrase=(x,y,z,L,o={})=>{const n=L.flat(1).length&&L.reduce((s,l)=>s+l.filter(Array.isArray).length,0),p=(o.p??1)*n,e=o.e||E,a=o.a||A;let i=0,h='';L.forEach((l,k)=>{let u=x;const v=y+k*z*(o.lh||1.5);l.forEach(s=>{if(Array.isArray(s)){const q=bor(p-i++),w=larg(s[0],z),b=z*(o.b||.86),wb=larg(s[1],b,1);h+=T(u,v,z,s[0],e)+barre(u,v,w,z,bor(q*2.2),a);const r=bor(q*2.2-1.2);if(r>0){const id='r'+ID++,cx=u+(o.d??.1)*z;h+=`<g transform="rotate(-3 ${cx} ${v-z*.78})"><clipPath id="${id}"><rect x="${cx-b*.2}" y="${v-z*1.9}" width="${(wb+b*.6)*r}" height="${z*1.6}"/></clipPath><g clip-path="url(#${id})">${T(cx,v-z*.76,b,s[1],a,'i')}</g></g>`}u+=w+z*.24}else{h+=T(u,v,z,s,e);u+=larg(s,z)+z*.24}})});return h};
const BOU='M4 66 C38 66 90 54 90 28 C90 4 54 8 54 36 C54 66 78 92 102 70';
// signes : chacun est une vraie marque de relecture, posée sur un vrai mot
const SI={site:(c=E,a=A)=>T(30,250,110,'en un',c)+T(330,250,110,'clic',c)+plume('M268 322 L300 268 L332 322',11,1,a)+`<g transform="rotate(-4 300 130)">${T(210,142,92,'seul',a,'i')}</g>`,
plan:(c=E,a=A)=>T(110,300,120,'maison',c)+plume('M100 158 L100 108 L492 108 L492 158',11,1,a)+plume('M296 92 L296 22 M264 54 L296 20 L328 54',11,1,a),
visuel:(c=E,a=A)=>T(130,232,120,'regard',c)+plume('M470 92 C300 40 70 90 74 206 C80 320 520 320 528 196 C532 110 380 62 240 88',11,1,a),
chiffres:(c=E,a=A)=>[['12',0],['104',34],['86',-26]].map(([n,d],i)=>T(450+d,130+i*104,100,n,c,'t','text-anchor="end"')).join('')+plume('M504 34 L504 356',11,1,a)+plume('M532 34 L532 356',11,1,a),
suite:(c=E,a=A)=>T(64,236,112,'fait',c)+T(312,236,112,'déjà',c)+plume('M56 262 C56 330 270 330 278 210 C286 80 520 60 530 150',11,1,a),
tenu:(c=E,a=A)=>T(70,176,92,'Bon à livrer',c)+plume('M70 232 C200 214 360 244 540 216',11,1,a)+plume('M196 300 L262 356 L420 250',11,1,a)};
const V={
v169:()=>S(1920,1080,R(0,0,1920,1080,F)+phrase(110,460,250,[['Votre site'],['est',['lent.','rapide.']]],{lh:1.62})+nom(110,1000,38),'Format 16:9'),
v916:()=>S(1080,1920,R(0,0,1080,1920,A)+phrase(80,520,270,[['Votre'],['site est'],[['lent.','rapide.']]],{lh:1.72,e:OA,a:OA})+nom(80,1830,40,OA),'Format 9:16'),
v45:()=>S(1080,1350,R(0,0,1080,1350,F)+phrase(80,440,200,[['On verra'],[['demain.','ce soir.']]],{lh:1.9})+nom(80,1270,36),'Format 4:5'),
v11:()=>S(1080,1080,R(0,0,1080,1080,E)+phrase(80,520,240,[['C’est'],[['cassé.','réglé.']]],{lh:1.55,e:F,a:'var(--ae)'})+nom(80,1000,36,F),'Format 1:1'),
po1:()=>S(1080,1350,R(0,0,1080,1350,E)+phrase(80,400,190,[['La maison'],['est'],[['un plan.','visible.']]],{lh:1.78,e:F,a:'var(--ae)'})+nom(80,1270,36,F),'Publication 3D'),
po2:()=>S(1080,1350,R(0,0,1080,1350,F)+phrase(80,400,190,[['Copier,'],['coller,'],[['copier.','partir.']]],{lh:1.78})+nom(80,1270,36),'Publication automatisation'),
po3:()=>S(1080,1350,R(0,0,1080,1350,A)+phrase(80,400,190,[['Je'],[['crois que','sais que']],['ça vend.']],{lh:1.78,e:OA,a:OA})+nom(80,1270,36,OA),'Publication Power BI'),
site:()=>S(1600,1000,R(0,0,1600,1000,F)+nom(90,96,30)+phrase(90,400,190,[['Dites-nous'],['ce qui',['bloque.','change.']]],{lh:1.62})+X(90,810,30,['Sites, 3D, visuels, Power BI, automatisation.'],E,'x')+R(90,856,400,84,A)+T(122,908,29,'Envoyer votre brouillon',OA,'n'),'Page d’accueil'),
bi:()=>S(1600,1000,R(0,0,1600,1000,F)+T(90,150,88,'On visait 100 projets, on en a fait 86')+X(92,204,27,'Prévu et réel par service, données d’exemple',E,'x')+[['Sites',40,34],['3D',25,31],['Visuels',20,12],['Automatisation',15,9]].map(([n,p,r],i)=>{const y=350+i*160;return X(90,y,30,n,E,'n')+R(400,y-46,p*18,26,E,'opacity=".2"')+R(400,y-12,r*18,26,A)+T(1260,y+6,72,p)+barre(1260,y+6,larg(''+p,72),72,1)+T(1390,y+4,84,r,A,'i')}).join(''),'Rapport Power BI'),
ca1:()=>S(1050,600,R(0,0,1050,600,F)+`<rect x="60" y="60" width="170" height="110" fill="none" stroke="${E}" stroke-width="3" stroke-dasharray="10 8"/>`+X(145,124,24,'Logo',E,'n mi')+T(60,430,76,'Prénom Nom')+X(60,484,30,['Son métier','adresse@exemple.com'],E,'x',1.45),'Carte, recto'),
ca2:()=>S(1050,600,R(0,0,1050,600,A)+phrase(60,330,150,[['C’est',['bloqué.','réglé.']]],{e:OA,a:OA})+nom(60,540,30,OA),'Carte, dos'),
de:()=>S(1000,1414,R(0,0,1000,1414,'#fff')+T(80,110,30,NOM,'#16161A','n')+T(80,310,150,'Devis','#16161A')+[['Aujourd’hui',470],['Ce que nous corrigeons',680],['À la livraison',890]].map(([a,y])=>X(80,y,34,a,'#16161A','n')+lignes(80,y+32,820,'#16161A')).join('')+plume('M80 1130 C300 1112 620 1146 920 1120',10,1,'var(--ap)')+T(80,1220,64,'Prix ferme, livré à la date dite','var(--ap)','i')+X(80,1330,26,'Votre responsable : prénom, nom, téléphone','#16161A','x'),'Devis')};
