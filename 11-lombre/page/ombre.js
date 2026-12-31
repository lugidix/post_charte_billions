// Moteur « L'ombre ». Une seule règle : une lumière, et chaque forme est projetée depuis elle.
const F='var(--f)',N='var(--n)',B='var(--b)',E='var(--e)',T='var(--t)';
const poly=(p,c)=>`<polygon points="${p.map(q=>q.map(v=>v.toFixed(1)).join()).join(' ')}" fill="${c}"/>`;
const enveloppe=p=>{p=[...p].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const d=q=>{const r=[];for(const c of q){while(r.length>1){const a=r[r.length-2],b=r[r.length-1];if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<=0)r.pop();else break}r.push(c)}r.pop();return r};return d(p).concat(d([...p].reverse()))};
const proj=(s,L,z)=>enveloppe(s.concat(s.map(([x,y])=>[L[0]+(x-L[0])*z,L[1]+(y-L[1])*z])));
// formes : liste de polygones convexes ; L : lumière ; z : longueur de l'ombre (1 = aucune)
const ombre=(formes,L,z,cn=N,cb=B)=>formes.map(s=>poly(proj(s,L,z),cn)).join('')+formes.map(s=>poly(s,cb)).join('');
const ombre1=(fs,L,z)=>poly(proj(fs.flat(),L,z),N)+fs.map(s=>poly(s,B)).join('');
const rect=(x,y,w,h=w)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],bouge=(fs,x,y,k)=>fs.map(s=>s.map(([a,b])=>[x+a*k,y+b*k]));
// signes, dans un carré de 100
const SI={
 site:[rect(0,14,100,14),rect(0,34,100,52)],
 plan:[[[50,2],[100,42],[100,98],[0,98],[0,42]]],
 visuel:[[[22,0],[92,14],[78,100],[8,86]]],
 chiffres:[rect(0,70,19,30),rect(27,50,19,50),rect(54,26,19,74),rect(81,0,19,100)],
 suite:[rect(0,36,26),rect(37,36,26),rect(74,36,26)],
 tenu:[[[0,54],[16,38],[52,74],[36,90]],[[36,90],[20,74],[84,8],[100,24]]]};
const S=(w,h,s,l)=>`<svg viewBox="0 0 ${w} ${h}" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}>${poly(rect(0,0,w,h),F)}${s}</svg>`;
const X=(x,y,z,l,c=E,k='t',lh=1.02,a='')=>`<text class="${k}" font-size="${z}" fill="${c}" ${a}>${l.map((s,i)=>`<tspan x="${x}" y="${y+i*z*lh}">${s}</tspan>`).join('')}</text>`;
const NOM='Les cents billions',nom=(x,y,z,c=E)=>X(x,y,z,[NOM],c,'n');
const BI=[42,52,60,74,86,104],MO=['Juil.','Août','Sept.','Oct.','Nov.','Déc.'];
const V={
v169:()=>S(1920,1080,ombre([rect(110,400,150)],[45,383],16)+X(104,250,150,['Petite équipe.'])+X(520,940,150,['Grande ombre.'],T),'Format 16:9'),
v916:()=>S(1080,1920,ombre([rect(90,640,190)],[48,590],16)+X(84,250,150,['Petite','équipe.'])+X(330,1500,150,['Grande','ombre.'],T)+nom(330,1800,36,T),'Format 9:16'),
v45:()=>S(1080,1350,ombre([0,1,2,3,4].map(i=>rect(160+i*170,470,80)),[540,250],9)+X(70,180,128,['Cinq métiers,','un seul bloc.'])+nom(400,1280,34,T),'Format 4:5'),
v11:()=>S(1080,1080,ombre(bouge(SI.tenu,70,370,2.1),[20,330],12)+X(66,180,132,['C’est réglé.'])+nom(640,1000,34,T),'Format 1:1'),
po1:()=>S(1080,1350,ombre(bouge(SI.chiffres,80,470,3.4),[40,440],9)+X(70,180,124,['Vos chiffres','pèsent lourd.'])+nom(660,1280,34,T),'Publication Power BI'),
po2:()=>S(1080,1350,ombre(bouge(SI.plan,110,480,2.2),[60,400],9)+X(70,180,124,['Voyez grand','avant de bâtir.'])+nom(660,1280,34,T),'Publication 3D'),
po3:()=>S(1080,1350,ombre([rect(700,470,270,190)],[1030,400],9)+X(70,180,124,['Un site','qui marque.'])+nom(70,1280,34,T),'Publication site'),
site:()=>S(1600,1000,ombre([rect(980,300,120)],[930,282],16)+nom(70,84,30)+X(1330,84,26,['Réalisations'],E,'x')+X(70,330,112,['Votre problème','est petit','pour nous.'])+X(70,650,30,['Sites, 3D, visuels, Power BI, automatisation.','Décrivez ce qui bloque, on vous répond avec un prix.'],E,'x',1.45)+poly(rect(70,770,390,84),N)+X(100,822,29,['Décrire mon problème'],T,'n')+X(1190,860,64,['On s’en','occupe.'],T),'Page d’accueil'),
bi:()=>S(1600,1000,nom(70,84,28)+X(70,190,62,['Le deuxième semestre progresse chaque mois'])+X(70,240,27,['Ventes en milliers, données d’exemple'],E,'x')+ombre(BI.map((v,i)=>rect(70+i*245,850-v*4.8,130,v*4.8)),[-1500,850],1.03)+BI.map((v,i)=>X(135+i*245,822-v*4.8,34,[v],E,'n mi')+X(135+i*245,900,27,[MO[i]],E,'x mi')).join('')+X(70,965,29,['Décembre dépasse novembre de 21 %.'],E,'n'),'Rapport Power BI'),
ca1:()=>S(1050,600,ombre([rect(650,90,90)],[618,72],14)+`<rect x="60" y="60" width="170" height="110" fill="none" stroke="${E}" stroke-width="3" stroke-dasharray="10 8"/>`+X(145,124,24,['Logo'],E,'n mi')+X(60,420,64,['Prénom Nom'])+X(60,470,30,['Son métier','adresse@exemple.com'],E,'x',1.45),'Carte, recto'),
ca2:()=>S(1050,600,ombre([rect(60,60,90)],[20,40],16)+X(330,500,84,['Grande ombre.'],T),'Carte, dos'),
de:()=>S(1000,1414,poly(rect(0,0,1000,1414),'#fff')+poly(proj(rect(760,80,70),[735,60],9),N)+poly(rect(760,80,70),F)+poly(rect(-4,420,1010,1000),'#fff')+nom(80,110,30,'#111')+X(80,280,100,['Devis'],'#111')+X(80,340,28,['Client, date et numéro'],'#111','x')+[['Ce qui bloque',500],['Ce que nous faisons',700],['Ce que vous recevez',900]].map(([a,y])=>X(80,y,36,[a],'#111','n')+[820,760,540].map((l,k)=>`<rect x="80" y="${y+32+k*30}" width="${l}" height="10" fill="#111" opacity=".15"/>`).join('')).join('')+poly(rect(80,1110,840,100),N)+X(116,1174,40,['Prix ferme, date de livraison'],T,'n')+X(80,1310,26,['Votre responsable : prénom, nom, téléphone'],'#111','x'),'Devis')};
