# Piste 5, Sceller : les caractères

Page à regarder : `specimen.html`. Images : `specimen.png` (1440 px) et `specimen-390.png` (téléphone).

**Mesuré** veut dire : relevé dans le fichier de police ou au rendu, dans `essais/police-mesures.png`. **Proposé** veut dire : mon choix, pas encore essayé en vrai. **Non vérifié** veut dire ce qu'il dit.

---

## 1. Décision

| Police | Emploi | Pourquoi elle convient |
|---|---|---|
| **STIX Two Text** | Titres, nombres, nom de l'agence | La lettre du document sérieux, redessinée avec soin. Tous ses chiffres ont la même largeur |
| **Libre Franklin** | Textes, étiquettes | Une lettre d'imprimé courant. Elle nomme les choses, puis s'efface |

**L'idée en une phrase : la puissance porte la lettre de tous les bureaux, mais mieux coupée.**

Un seul défaut trouvé : les chiffres de Libre Franklin n'ont pas tous la même largeur. **Aucune colonne de nombres ne s'écrit donc avec elle.** Les nombres vont à STIX Two Text.

---

## 2. Licences, lues dans leur texte

| Question | STIX Two Text | Libre Franklin |
|---|---|---|
| Licence | [OFL 1.1, texte lu](https://raw.githubusercontent.com/google/fonts/main/ofl/stixtwotext/OFL.txt) | [OFL 1.1, texte lu](https://raw.githubusercontent.com/google/fonts/main/ofl/librefranklin/OFL.txt) |
| Fonderie | [Tiro Typeworks](https://www.tiro.com/fonts/stix-two), pour les éditeurs de [STIX Fonts](https://www.stixfonts.org/) | [Impallari Type](https://raw.githubusercontent.com/google/fonts/main/ofl/librefranklin/METADATA.pb), sur [son dépôt](https://github.com/googlefonts/Libre-Franklin) |
| Origine | Part du [Times en métal de 10 points](https://www.tiro.com/fonts/stix-two) | [Relecture d'un caractère de 1912](https://github.com/googlefonts/Libre-Franklin) de Morris Fuller Benton |
| Nom protégé par la licence | [« TM Math » seulement](https://raw.githubusercontent.com/google/fonts/main/ofl/stixtwotext/OFL.txt) | [Aucun](https://raw.githubusercontent.com/google/fonts/main/ofl/librefranklin/OFL.txt) |

« STIX Fonts » est une [marque de l'IEEE](https://raw.githubusercontent.com/google/fonts/main/ofl/stixtwotext/OFL.txt). On peut citer la police, jamais laisser croire à un partenariat.

| Usage | Permis ? | Source |
|---|---|---|
| Commerce, logo, affiche | **Oui** | [FAQ de l'OFL, 1.1](https://openfontlicense.org/ofl-faq/) |
| Nos créations restent à nous | **Oui** | [FAQ, 1.1.1](https://openfontlicense.org/ofl-faq/) |
| Citer la police | Apprécié, pas obligé | [FAQ, 1.1.2](https://openfontlicense.org/ofl-faq/) |
| Site web, avec `@font-face` | **Oui** | [FAQ, 2.1](https://openfontlicense.org/ofl-faq/) |
| PDF avec la police dedans | **Oui**, le document garde sa propre licence | [FAQ, 1.12 et 1.13](https://openfontlicense.org/ofl-faq/) |
| Donner le fichier à un client | **Oui**, avec le texte de la licence | [FAQ, 1.4](https://openfontlicense.org/ofl-faq/) |
| Vendre la police seule | **Non** | [Condition 1 de la licence](https://raw.githubusercontent.com/google/fonts/main/ofl/stixtwotext/OFL.txt) |
| Power BI | La licence le permet, **l'outil non** : voir partie 8 | [Microsoft](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-pdf) |

---

## 3. Ce que contiennent les fichiers

| | STIX Two Text | Libre Franklin |
|---|---|---|
| Graisses | [400 à 700](https://raw.githubusercontent.com/google/fonts/main/ofl/stixtwotext/METADATA.pb) | [100 à 900](https://raw.githubusercontent.com/google/fonts/main/ofl/librefranklin/METADATA.pb) |
| Italiques | [Oui, à toutes les graisses](https://www.tiro.com/fonts/stix-two) | [Oui](https://raw.githubusercontent.com/google/fonts/main/ofl/librefranklin/METADATA.pb) |
| Français annoncé | [Oui](https://fontsource.org/fonts/stix-two-text/about) | [Oui](https://fontsource.org/fonts/libre-franklin/about) |
| é è à ç œ Œ É Ç « » ’ € ¢ | **Tous présents** (mesuré) | **Tous présents** (mesuré) |
| Largeur d'un chiffre | 0,495 em, à 0,002 près, du 400 au 700 (mesuré) | De 0,465 à 0,688 em (mesuré) |
| Verrou d'intégration du fichier | Aucun : `fsType` vaut 0 (mesuré) | Aucun : `fsType` vaut 0 (mesuré) |
| Version servie | 2.13 (mesuré) | 3.000 (mesuré) |
| Absents du fichier web | → ← ≤ ≈ | → ←, espace fine, trait d'union insécable |

- **Pas de flèche dans les textes.** Elle viendrait d'une autre police. Écrire le mot.
- **Même gris.** Le trait du « l » fait 0,083 em chez l'une et 0,085 chez l'autre. Les deux polices vont ensemble sans réglage de graisse (mesuré).
- **Pas la même taille apparente.** STIX Two Text paraît plus petite : il lui faut 1,12 fois plus de corps pour égaler Libre Franklin (mesuré). Nos nombres sont donc à 22 px à côté d'un texte à 17.
- **Pas la même assise.** À taille apparente égale, Libre Franklin descend de 0,066 em de plus dans sa ligne (calculé d'après les mesures des fichiers). Quand les deux se touchent de part et d'autre d'un filet, on la remonte d'autant.

---

## 4. Le système : quatre tailles

| Rôle | Police | Bureau | Téléphone | Réglage | Interligne |
|---|---|---|---|---|---|
| **Titre** | STIX Two Text 400 | 36 px à 1440, 40 au plus | 28 px, 1,75 rem | `clamp(1.75rem,2.5vw,2.5rem)` | 1,15 |
| **Nombre** | STIX Two Text 400 | 22 px, 1,375 rem | 22 px | fixe | 1 seul, 1,2 en tableau |
| **Texte** | Libre Franklin 400 | 17 px, 1,0625 rem | 17 px | fixe | 1,55 |
| **Étiquette** | Libre Franklin 400 | 15 px, 0,9375 rem | 15 px | fixe | 1,45 |

- **Graisses permises : 400 et 600.** Le 600 sert à un total ou à un mot sur lequel on insiste. Jamais dans un titre.
- **Espacement des lettres : 0**, partout. Pas de mots en capitales espacées.
- **Longueur de ligne : 62 signes au plus**, soit `max-width:27em`. Ne pas écrire `62ch` : le zéro de Libre Franklin est large, on obtiendrait environ 98 signes (calculé).
- **Italique** : pour un titre d'œuvre ou un mot étranger seulement. Il n'est pas chargé d'office.
- **Rien n'est centré.** Tout part du bord gauche de sa case ; les montants s'alignent à droite.
- **Blanc : une seule chose par écran.** L'importance vient de la lumière et du vide, jamais du corps.
- **Rien sous 14 px.** Le minimum courant est 15.
- **Plus grand que 40 px : jamais un titre.** Seuls le nom à côté de son sceau et, dans le spécimen, la lettre montrée comme un objet, dépassent cette taille.

---

## 5. Chiffres et français

**Chiffres**
- Colonne, montant, date isolée, mesure : STIX Two Text, `lining-nums tabular-nums`. Les virgules tombent les unes sous les autres.
- Chiffre dans une phrase : il reste en Libre Franklin.
- Le grand nombre s'écrit par groupes de trois : 100 000 000 000 000.

**Français**

| Règle | Écrire | Pas |
|---|---|---|
| Apostrophe courbe | l’œuvre | l'oeuvre |
| Capitales accentuées | Étape, À façon | Etape, A façon |
| Milliers et décimales | 1 234,50 € | 1234.5€ |
| Guillemets | « Où est-ce ? » | "Ou est-ce?" |
| Ordinal | 1<sup>re</sup> étape | 1ère étape |
| Monnaie | 75 ¢ | 75c |
| Mesure | 85 × 55 mm, sur une seule ligne | 85x55mm |

- **Espace insécable** (`&nbsp;`) avant ; : ! ? » € et ¢, après «, entre les milliers et autour du × d'une mesure. L'espace fine manque dans Libre Franklin : ne pas l'utiliser.
- **Exposant** : prendre la règle `sup` du bloc CSS. La fonction « exposant » des fichiers web n'a rien changé au rendu (mesuré).
- **Ton** : « Champ : valeur ». Exemple : « Livré : le vendredi. »

---

## 6. Le sceau et le nom

Le logo n'est pas modifié. Je règle seulement le texte qui l'accompagne. **D** est le diamètre du sceau.

**« Les cents » se pose sur le pied du L, « billions » sur le bas des ouvertures du B.** Le nom est ajusté au sceau comme les lettres le sont entre elles.

| | Deux lignes | Une ligne |
|---|---|---|
| Police | STIX Two Text 400 | STIX Two Text 400 |
| Corps | 0,27 D | 0,27 D |
| Interligne | 0,331 D | |
| Écart avec le sceau | 0,15 D | 0,15 D |
| Lignes de base, depuis le haut | 0,409 D et 0,740 D | 0,59 D |
| Largeur totale | 2,20 D | 3,11 D |

- **Zone libre** : 0,20 D tout autour du sceau, presque deux fois la largeur du cadre. Aucun texte, aucun filet n'y entre ; seul le nom s'approche, à 0,15 D. Le bord d'un écran n'est pas un voisin : la marge de la page suffit.
- **Dans une phrase** : « Les cents billions », avec une seule capitale. Jamais « LCB », jamais tout en capitales. Le sceau porte les initiales, le texte porte le nom entier.
- **Chez un client** : le nom prend la police du client. Le sceau ne change pas. Une police très large ou très haute se réduit un peu, vers 0,25 D, pour garder la même taille apparente.

### Tailles minimales, proposées

| Support | `logo.svg` | En dessous |
|---|---|---|
| Écran | 48 px et plus | `petit.svg`, de 16 à 47 px : les mêmes lettres, plus ouvertes. Elles se lisent dès 24 px |
| Papier | 8 mm et plus | `petit.svg`, 5 mm au moins |
| Gravure | 18 mm, à valider avec un graveur | rien |

Sur papier, la partie la plus fine fait 0,20 mm à 8 mm, et 0,15 mm avec `petit.svg` à 5 mm (calculé, pas imprimé).

| Objet | Plus petite lettre |
|---|---|
| Carte, 85 × 55 mm | 7 points |
| Feuille, 210 × 297 mm | 9 points |
| Plaque, 640 × 320 mm | capitales de 6 mm |
| Insigne, 18 mm | les trois lettres du sceau, et aucune autre |

**La carte a trois cases** : le sceau dans la grande, à gauche, à 25,5 mm de diamètre ; le nom en haut à droite ; la personne en bas à droite. Un seul filet entre deux cases.

### À savoir
1. **On lit d'abord « LCB ».** Au premier contact, le nom complet accompagne toujours le sceau.
2. **À 16 px, le B se brouille.** On garde le L, le C et la silhouette. C'est assez pour un onglet, où le nom est écrit à côté ; pas pour une signature.
3. **Les lettres du sceau ne viennent d'aucune police.** Ce sont trois ronds taillés, dans `logo.svg`. Ne pas les retaper, ne pas chercher une police grasse qui leur ressemble : rien d'autre que le sceau n'a ces formes.
4. **Aucune lettre ne sort du sceau.** Seul, le L ressemble à une lune.

---

## 7. Bloc CSS prêt à copier

```css
/* Les versions sont fixées. Avant une mise en ligne, héberger ces fichiers avec le texte de l'OFL. */
@font-face{font-family:"STIX Two Text";font-weight:400 700;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/stix-two-text@6.0.1/files/stix-two-text-latin-wght-normal.woff2) format("woff2-variations")}
@font-face{font-family:"Libre Franklin";font-weight:100 900;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/libre-franklin@6.0.1/files/libre-franklin-latin-wght-normal.woff2) format("woff2-variations")}

/* Italiques : à ajouter seulement si la page s'en sert */
@font-face{font-family:"STIX Two Text";font-style:italic;font-weight:400 700;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/stix-two-text@6.0.1/files/stix-two-text-latin-wght-italic.woff2) format("woff2-variations")}
@font-face{font-family:"Libre Franklin";font-style:italic;font-weight:100 900;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/libre-franklin@6.0.1/files/libre-franklin-latin-wght-italic.woff2) format("woff2-variations")}

/* Secours ramenés à la largeur de nos polices : la page ne saute presque pas au chargement */
@font-face{font-family:"Nombre secours";font-weight:400 700;src:local("Times New Roman"),local("TimesNewRomanPSMT");size-adjust:105%;ascent-override:72.6%;descent-override:22.7%;line-gap-override:23.8%}
@font-face{font-family:"Lettre secours";font-weight:100 900;src:local("Arial"),local("ArialMT");size-adjust:101.3%;ascent-override:95.4%;descent-override:24.3%;line-gap-override:0%}

:root{
  --nombres:"STIX Two Text","Nombre secours","Times New Roman",serif;
  --lettres:"Libre Franklin","Lettre secours",Arial,sans-serif;
  --t-titre:clamp(1.75rem,2.5vw,2.5rem);
  --t-nombre:1.375rem;
  --t-texte:1.0625rem;
  --t-etiquette:.9375rem;
}
body{font:400 var(--t-texte)/1.55 var(--lettres);letter-spacing:0;text-wrap:pretty}
.titre{font:400 var(--t-titre)/1.15 var(--nombres);text-wrap:balance}
.nombre{font:400 var(--t-nombre)/1.2 var(--nombres);font-variant-numeric:lining-nums tabular-nums}
.etiquette{font-size:var(--t-etiquette);line-height:1.45}
.texte{max-width:27em}
.total{font-weight:600}
sup{font-size:.62em;line-height:0;position:relative;top:-.5em;vertical-align:baseline}

/* Le sceau et le nom : seule --h change. Ajouter .une pour le nom sur une ligne. */
.marque{--h:88px;display:flex;align-items:flex-start;gap:calc(var(--h)*.15);font:400 calc(var(--h)*.27)/calc(var(--h)*.331) var(--nombres);white-space:nowrap}
.marque svg{flex:none;width:var(--h);height:var(--h);fill:currentColor;fill-rule:evenodd}
.marque span{margin-top:calc(var(--h)*.173)}
.marque.une span{margin-top:calc(var(--h)*.353)}

/* Le filet partagé : le fond est le filet, les cases sont posées dessus. Entre deux cases, une seule ligne.
   Dans une page, pas de filet au bord. Autour d'une fiche, ajouter padding:2px pour fermer le cadre. */
.cases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;background:var(--trait)}
.cases>*{padding:18px 22px 20px;background:var(--fond);color:var(--texte)}
.cases.fermees{padding:2px}
@media(max-width:900px){.cases{grid-template-columns:1fr}}
```

Les variables `--trait`, `--fond` et `--texte` sont dans `couleurs.md`, partie 2.

---

## 8. Secours pour Office et Power BI

**Times New Roman pour les titres et les nombres. Arial pour le texte.** Ce sont les polices de bureau les plus ordinaires : c'est notre idée, pas un pis-aller. Aucune autre piste ne les prend en premier secours.

- Elles sont dans les [polices d'Office](https://support.microsoft.com/en-us/office/cloud-fonts-in-office-f7b009fe-037f-45ed-a556-b5fe6ede6adb) et dans [celles de Windows 11](https://learn.microsoft.com/en-us/typography/fonts/windows_11_font_list). STIX Two Text et Libre Franklin n'y sont pas.
- Times New Roman est 5 % plus étroite que STIX Two Text ; Arial est 1 % plus étroite que Libre Franklin (mesuré). Leurs chiffres ont tous la même largeur (mesuré).

| Support | Titre | Nombre | Texte | Étiquette |
|---|---|---|---|---|
| Page web | 28 à 40 px | 22 px | 17 px | 15 px |
| Word, feuille A4, points | 23 | 14 | 11 | 10 |
| PowerPoint, points | 32 | 20 | 18 | 14 |
| Power BI, points | 18 | 28 | 11 | 11 |

Ces tailles en points sont **proposées** : aucun fichier Word, PowerPoint ou Power BI n'a été ouvert. Dans Power BI, le nombre seul est l'objet de la page : il passe devant le titre, sans dépasser 40 px.

**Word et PowerPoint.** Deux voies :
1. Installer nos polices et [les intégrer au fichier](https://support.microsoft.com/en-us/office/benefits-of-embedding-custom-fonts-cb3982aa-ea76-4323-b008-86670f222dbc). Prendre les fichiers fixes, un par graisse : [STIX Two Text](https://github.com/stipub/stixfonts), [Libre Franklin](https://github.com/googlefonts/Libre-Franklin). Microsoft ne dit rien des polices variables.
2. Sinon, Times New Roman et Arial dès le départ.

**PDF.** L'exporter depuis un poste où nos polices sont installées, puis vérifier dans les propriétés du PDF qu'elles y sont. Export non essayé.

**Power BI.** Partir tout de suite des polices de secours :
- à l'export en PDF, une police ajoutée par un thème est [remplacée par une police par défaut](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-pdf) ;
- les rapports paginés [n'acceptent pas les polices ajoutées](https://learn.microsoft.com/en-us/power-bi/paginated-reports/paginated-reports-faq).

**Les deux thèmes à importer, « écran » et « feuille », sont dans `couleurs.md`, partie 5.** Ils portent déjà ces polices et ces tailles. Il n'y en a pas d'autre.

---

## 9. Comment la page est construite

**La page est faite comme le sceau : des pièces ajustées, et une seule ligne entre deux.** Le fond de la page a la couleur du filet, les cases sont posées dessus.

- **Le filet sert à comparer.** « Livré » est écrit de chaque côté, une fois dans chaque police, sur la même ligne et à la même hauteur : la différence se voit sans un mot. « Reçu » et « livré » se font face de la même façon.
- **Le nombre donne la grille.** Cent billions a quinze chiffres ; la page a quinze colonnes. Écrit en grand, il tombe dans cinq cases de trois colonnes.
- **Les filets verticaux changent de place** d'une rangée à l'autre. Aucun ne traverse la page, comme aucun joint droit ne touche le cadre du sceau.
- **Une seule chose blanche par écran** : le nom, puis la feuille de la lettre, puis le total du devis, puis la date de livraison.
- **L'ouverture dit le nom.** Le L et « Les » s'allument, puis le C et « cents », puis le B et « billions », puis le cadre. Quatre temps de 400 ms, sans aucun déplacement.
- **À la fin, le sceau est ton sur ton.** On le trouve, il ne s'impose pas.

Les montants, les dates et les personnes sont des exemples. La plaque et l'insigne sont des images calculées. Les trois polices du passage « Premier, deuxième, troisième client » (Besley, Public Sans, Baskervville) montrent l'écriture libre. Elles ne font pas partie du système.

---

## 10. Contrôles

**Regardé au rendu** : la page entière à 390 et 1440 px, le haut de la page à 1024 px, l'ouverture animée à trois instants, le mouvement réduit.

**Mesuré** à 360, 390, 820, 1024, 1440 et 1920 px, en mouvement réduit : aucun débordement, aucun texte sous 14 px, aucun texte hors de sa case, aucune image cassée, aucun message de console, toutes les polices chargées. Les grands « Livré » sortent un peu de la marge de gauche : c'est voulu, pour que le bord visible du L tombe pile sur elle.

**Défauts restants**
1. Sur téléphone, les lettres de la carte restent à 14 px alors que la carte rétrécit : elles y paraissent plus grosses qu'en vrai.
2. Sous 1001 px, « Livré » ne se compare plus de part et d'autre d'un filet : les deux polices sont l'une sous l'autre.
3. Quand on désigne une case d'un groupe, les autres tombent à 45 % de lumière. Un texte gris sur noir n'a plus alors qu'environ 2,6 de contraste (calculé). Il remonte dès qu'on s'en va, et rien ne baisse sur un écran tactile.
4. Notre plaque porte un signe et un nom, comme toute plaque. Ce qui la sépare de l'original : métal gris et non noir, nom à gauche et sceau à droite, un seul joint, rien autour. Ne pas la faire en noir.

**Non vérifié** : Safari, Firefox, Mac et vrai téléphone ; l'allumage au défilement regardé image par image ; impression et gravure ; Word, PowerPoint et Power BI ouverts pour de bon ; liste des polices proposées dans Power BI. Le contrôle automatique `verifier.mjs` n'a pas été lancé, car une seule commande était autorisée.
