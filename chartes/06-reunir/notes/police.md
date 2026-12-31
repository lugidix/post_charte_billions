# Piste 6, Réunir : les polices

**Familjen Grotesk** fait les titres, les chiffres, les boutons et le nom. **Afacad Flux** fait les phrases. Ce sont les deux polices prévues dans la fiche : vérifiées, elles conviennent, je n'en ai remplacé aucune.

- À voir : [`specimen.html`](specimen.html), rendu dans `specimen.png` (1440 px) et `specimen-390.png` (téléphone).
- « Mesuré » veut dire : lu dans les fichiers de police ou à l'écran, dans `essais/police-mesures.png`.
- « Non vérifié » veut dire : je n'ai pas pu ouvrir la page ou faire l'essai.

## 1. Pourquoi ces deux-là

**La lettre porte la même entaille que le signe.** Dans Familjen Grotesk, l'arche du « n » rejoint la jambe par une entaille à angle droit. L'emblème, lui, entaille quatre formes à angle droit pour laisser un carré vide. Le [dépôt de la police](https://github.com/googlefonts/Familjen-Grotesk) parle de grandes entailles, faites pour l'encre.

**Une même main a dessiné les deux.** Kristian Möller a mené le projet Familjen Grotesk à Stockholm, avec quatre autres personnes ([dépôt](https://github.com/googlefonts/Familjen-Grotesk)). Il est aussi l'auteur d'Afacad, partie des numéros d'immeubles d'un bailleur suédois ([dépôt](https://github.com/Dicotype/Afacad)).

**Le nom tombe juste.** En suédois, « familjen » veut dire « la famille » ([Wiktionnaire](https://en.wiktionary.org/wiki/familj)).

**Chacune à sa place.** Une [critique indépendante](https://pimpmytype.com/familjen-grotesk/) juge Familjen Grotesk bonne en titre et incertaine en texte long. C'est donc Afacad Flux qui porte la lecture.

## 2. Ce que la licence permet

Les deux polices sont sous licence SIL Open Font License 1.1. J'ai lu le texte joint à chacune : [Familjen Grotesk](https://raw.githubusercontent.com/google/fonts/main/ofl/familjengrotesk/OFL.txt), [Afacad Flux](https://raw.githubusercontent.com/google/fonts/main/ofl/afacadflux/OFL.txt). Aucune des deux ne déclare de nom réservé.

| Usage | Permis ? | Où c'est écrit |
|---|---|---|
| Travail payé, logo | Oui | [FAQ de la licence](https://openfontlicense.org/ofl-faq/), 1.1 |
| Citer l'auteur sur chaque visuel | Facultatif | [FAQ](https://openfontlicense.org/ofl-faq/), 1.1.2 |
| Site web | Oui, avec `@font-face` | [FAQ](https://openfontlicense.org/ofl-faq/), 2.1 |
| PDF, police entière ou partielle | Oui, et le document garde sa propre licence | [FAQ](https://openfontlicense.org/ofl-faq/), 1.12 et 1.13 |
| Application livrée à un client | Oui, en joignant le texte de la licence | [FAQ](https://openfontlicense.org/ofl-faq/), 1.4 et 1.20 |
| Vendre la police seule | Non | [Texte de la licence](https://raw.githubusercontent.com/google/fonts/main/ofl/familjengrotesk/OFL.txt), condition 1 |
| Word, PowerPoint | Oui. Le réglage interne vaut 0 (mesuré), soit « incorporation libre » | [Microsoft, table OS/2](https://learn.microsoft.com/en-us/typography/opentype/spec/os2) |
| Power BI | La licence ne l'interdit pas, mais l'export pose problème : voir § 8 | [Microsoft, export PDF](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-pdf) |

## 3. Ce que contiennent les fichiers

| | Familjen Grotesk | Afacad Flux |
|---|---|---|
| Graisses | 400 à 700 ([Fontsource](https://fontsource.org/fonts/familjen-grotesk/about)) | 100 à 1000 ([Fontsource](https://fontsource.org/fonts/afacad-flux/about)) |
| Italique | Vraie italique | Pas d'italique dessinée, seulement un axe qui penche |
| é è à ç œ Œ É « » ’ € ¢ | Tous présents (mesuré) | Tous présents (mesuré) |
| Chiffres | Même largeur d'office, 0,567 em (mesuré) | Même largeur d'office, 0,521 em (mesuré) |
| Hauteur des minuscules | 0,50 em (mesuré) | 0,417 em (mesuré) |
| Fichier web utilisé | 19 Ko ([liste](https://data.jsdelivr.com/v1/packages/npm/@fontsource-variable/familjen-grotesk@6.0.1?structure=flat)) | 41 Ko ([liste](https://data.jsdelivr.com/v1/packages/npm/@fontsource-variable/afacad-flux@6.0.1?structure=flat)) |

**Signes absents (mesuré) :**

- L'espace fine insécable (U+202F), le trait d'union insécable (U+2011) et le petit « e » en exposant manquent dans les deux polices.
- Les flèches → ← ↗, № et ≤ manquent dans le fichier web utilisé. Une flèche se dessine donc en SVG, elle ne se tape pas.
- Le zéro barré et les autres variantes n'ont aucun effet visible avec ce fichier. Ne pas compter dessus.

**Une conséquence pratique.** Afacad Flux a de petites minuscules. À côté de Familjen Grotesk, elle doit être 1,2 fois plus grande pour paraître égale. C'est pourquoi le texte est à 20 px et non à 16.

## 4. Huit rôles

| Rôle | Police | Téléphone → grand écran | `clamp()` | Interligne | Approche |
|---|---|---|---|---|---|
| **Titre**, ouvre la page | FG 600 | 48 → 124 px | `clamp(3rem, 7.5vw, 7.75rem)` | 0,95 | −0,03 em |
| **Chapitre**, change de sujet | FG 600 | 36 → 72 px | `clamp(2.25rem, 1.5rem + 3vw, 4.5rem)` | 1 | −0,025 em |
| **Intertitre**, nomme une partie | FG 600 | 26 → 36 px | `clamp(1.625rem, 1.4rem + .9vw, 2.25rem)` | 1,08 | −0,015 em |
| **Chiffre**, compte | FG 500 | 72 → 144 px | `clamp(4.5rem, 10vw, 9rem)` | 0,8 | −0,03 em |
| **Bouton**, fait avancer | FG 600 | 20 px | `1.25rem` | 1 | −0,01 em |
| **Chapô**, dit l'essentiel | AF 400 | 24 → 32 px | `clamp(1.5rem, 1.35rem + .6vw, 2rem)` | 1,3 | 0 |
| **Texte**, explique | AF 400 | 20 px | `1.25rem` | 1,45 | 0 |
| **Petit texte**, précise | AF 500 | 16 px | `1rem` | 1,35 | 0 |

FG : Familjen Grotesk. AF : Afacad Flux.

**L'affiche, à part.** Un seul mot géant par support : FG 600, environ 43 % de la largeur, interligne 0,72, approche −0,035 em. Une case vide vient se poser devant.

### Graisses permises

- Familjen Grotesk : **500** pour les chiffres, **600** pour le reste.
- Afacad Flux : **400** pour lire, **500** pour le petit texte, **600** pour insister.
- Pas d'italique. Pour insister, on écrit plus gras. Un titre d'œuvre se met entre guillemets.

### Règles de mise en page

1. **Quinze lignes font un carré.** La colonne de texte mesure 21,75 em, soit quinze interlignes de 1,45. Une ligne compte environ 50 signes. Maximum : 32 em.
2. **Un titre est une phrase normale**, avec une majuscule au début et sans point final. Jamais tout en capitales.
3. **Un titre par case, une taille par rôle.** Si deux textes ont presque la même taille, l'un des deux n'a pas de raison d'être.
4. **Le haut des capitales touche la marge** (`text-box: trim-start cap alphabetic`). Les titres de deux cases voisines s'alignent alors sans réglage.
5. **Attention au É.** À l'interligne 0,95, un É placé sous un p, un g ou un ç le touche (mesuré). Couper la phrase ailleurs, ou passer à 1,05.
6. **Un seul carré vide par écran.** Il a toujours un travail : cadrer, comparer, accueillir un texte. Il ne décore pas.

### Couleur du texte

| Texte sur fond | Contraste | Usage |
|---|---|---|
| Encre sur pivoine, ou pivoine sur encre | 5,70 | Tout texte |
| Encre sur banquise | 11,76 | Tout texte |
| Encre sur buvard | 14,46 | Tout texte |
| Blanc sur pivoine | 3,08 | Gros titres seulement, jamais une phrase |

## 5. Chiffres

- **Tableau, facture, rapport** : ne rien régler. Les chiffres ont déjà tous la même largeur, donc les colonnes s'alignent à droite. Garder `tabular-nums` dans le code, pour les polices de secours.
- **Grand chiffre seul** : ajouter `proportional-nums`. Sinon le 1 flotte dans un blanc trop large.
- **Écriture** : `1 234,50 €`, avec une virgule, une espace insécable par millier et une avant le signe.

## 6. Typographie française

| Où | Quoi |
|---|---|
| Avant `: ; ! ? » % €` et après `«` | Espace insécable (U+00A0, `&nbsp;`) |
| Dans les milliers | Espace insécable |
| Apostrophe | `’`, jamais `'` |
| Guillemets | « et » |
| Capitales | Toujours accentuées : É, À, Ç |

L'[Office québécois de la langue française](https://vitrinelinguistique.oqlf.gouv.qc.ca/22039/la-typographie/espacement/espacement-avant-et-apres-les-signes-de-ponctuation-et-les-symboles) admet une espace fine, ou aucune, avant `; ! ?`. Comme cette espace fine manque dans nos deux polices, la règle commune du projet s'applique : la même insécable partout.

## 7. Le nom à côté de l'emblème

Une seule mesure commande tout : **H**, la hauteur du fichier `logo.svg`. Le carré vide mesure 100 unités sur 240, soit 0,417 H.

| | Sur trois lignes | Sur une ligne |
|---|---|---|
| Taille du nom | 0,163 H | 0,32 H |
| Interligne | 0,95 | 1 |
| Approche | −0,03 em | −0,03 em |
| Place | Le haut du L sur le haut du carré, « billions » posé sur son bord bas | Posé sur le bord bas du carré ; la capitale fait la moitié du carré |
| Écart avec l'emblème | 0,21 H, la marge libre du logo | 0,16 H |

- Police : Familjen Grotesk 600, dans la même encre que l'emblème.
- Dans une phrase : « Les cents billions », un seul L majuscule, ni gras, ni capitales, ni guillemets.
- Pour un fichier de logo définitif, transformer le nom en tracés. Il ne dépendra plus de la police.

### Défauts du logo, signalés sans y toucher

- Les barres et le curseur, vus seuls, ressemblent à des boutons de logiciel. Toujours les montrer en grand, coupés, ou avec leur mot.
- À 16 px, la pointe du curseur devient grise. Employer `petit.svg`.
- Sous 12 mm imprimés, les huit morceaux deviennent difficiles à séparer.
- En quatre couleurs, le carré vide se voit moins. La version d'une seule encre est la plus forte.

## 8. Quand nos polices manquent

| Support | Titres | Texte |
|---|---|---|
| **Word, PowerPoint** | Franklin Gothic Medium | Tw Cen MT |
| **Power BI** | Franklin Gothic Medium | Calibri |
| **Web, pendant le chargement** | Franklin Gothic Medium, puis Arial gras | Tw Cen MT, puis Arial |

**Pourquoi celles-là (mesuré).** Franklin Gothic Medium est 2 % plus large que notre police de titre, et ses minuscules ont la même hauteur. Tw Cen MT est 1 % plus large que notre police de texte, Calibri 4 %. Toutes trois ont des chiffres réguliers. J'ai écarté Gill Sans MT, dont le 1 ressemble à un I, ainsi que Corbel et Candara, dont les chiffres montent et descendent.

### Word et PowerPoint

- Les trois polices figurent dans les [polices en ligne d'Office](https://support.microsoft.com/en-us/office/cloud-fonts-in-office-f7b009fe-037f-45ed-a556-b5fe6ede6adb).
- Pour garder nos polices, installer les fichiers fixes de Familjen Grotesk ([liste](https://api.github.com/repos/googlefonts/Familjen-Grotesk/git/trees/master?recursive=1)), puis les [incorporer au document](https://support.microsoft.com/en-us/office/benefits-of-embedding-custom-fonts-cb3982aa-ea76-4323-b008-86670f222dbc) : Fichier, Options, Enregistrement.
- Afacad Flux n'existe qu'en fichier variable. Sa sœur [Afacad](https://api.github.com/repos/googlefonts/Afacad/git/trees/main?recursive=1) existe en fichiers fixes. Je n'ai pas comparé leurs dessins.
- Tailles de départ : titre 36 pt, chapitre 22 pt, intertitre 15 pt, texte 12 pt, petit texte 10 pt. À essayer sur un vrai document.

### Power BI

- Franklin Gothic Medium et Calibri sont dans la [liste de Windows 11](https://learn.microsoft.com/en-us/typography/fonts/windows_11_font_list). Tw Cen MT n'y est pas, d'où Calibri.
- À l'[export en PDF](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-pdf), une police personnalisée est remplacée par une police par défaut. Ne pas utiliser les nôtres dans un rapport.
- Les [rapports paginés](https://learn.microsoft.com/en-us/power-bi/paginated-reports/report-builder/export-pdf-file-report-builder) n'acceptent que les polices de la liste Windows 11.
- Je n'ai pas pu vérifier que Franklin Gothic Medium apparaît dans le menu de Power BI. Si elle manque, mettre Calibri en gras.

Thème à importer, écrit d'après la [documentation](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom), **non essayé** dans Power BI :

```json
{
  "name": "Les cents billions",
  "dataColors": ["#1C1819", "#E26C94", "#0C4F66", "#BBD8E3", "#685F62", "#74B8DB"],
  "background": "#FFFFFF",
  "foreground": "#1C1819",
  "tableAccent": "#E26C94",
  "textClasses": {
    "callout": { "fontFace": "Franklin Gothic Medium", "fontSize": 40, "color": "#1C1819" },
    "title":   { "fontFace": "Franklin Gothic Medium", "fontSize": 16, "color": "#1C1819" },
    "header":  { "fontFace": "Franklin Gothic Medium", "fontSize": 13, "color": "#1C1819" },
    "label":   { "fontFace": "Calibri", "fontSize": 12, "color": "#1C1819" }
  }
}
```

C'est la version courte. Les thèmes complets, jour et nuit, sont dans `couleurs.md`. La banquise et le dégel se voient mal sur fond blanc : écrire le nom et la valeur dans la forme ou à côté.

## 9. CSS prêt à copier

```css
@font-face{font-family:"Familjen Grotesk";font-weight:400 700;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/familjen-grotesk@6.0.1/files/familjen-grotesk-latin-wght-normal.woff2) format("woff2-variations")}
@font-face{font-family:"Afacad Flux";font-weight:100 1000;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/afacad-flux@6.0.1/files/afacad-flux-latin-wght-normal.woff2) format("woff2-variations")}

/* Secours ramenés à la largeur de nos polices : la page bouge peu au chargement */
@font-face{font-family:"Titre secours";font-weight:400 700;src:local("Franklin Gothic Medium");size-adjust:100%;ascent-override:102.5%;descent-override:22.5%;line-gap-override:0%}
@font-face{font-family:"Titre secours 2";font-weight:400 700;src:local("Arial Bold"),local("Arial-BoldMT");size-adjust:90.4%;ascent-override:113.4%;descent-override:24.9%;line-gap-override:0%}
@font-face{font-family:"Texte secours";font-weight:100 1000;src:local("Tw Cen MT");size-adjust:99%;ascent-override:101%;descent-override:33.6%;line-gap-override:0%}
@font-face{font-family:"Texte secours 2";font-weight:100 1000;src:local("Arial"),local("ArialMT");size-adjust:87.8%;ascent-override:113.9%;descent-override:37.9%;line-gap-override:0%}

:root{
  --pivoine:#E26C94;--encre:#1C1819;--blanc:#FFFFFF;--banquise:#BBD8E3;--buvard:#FBE3EA;
  --titres:"Familjen Grotesk","Titre secours","Titre secours 2",sans-serif;
  --textes:"Afacad Flux","Texte secours","Texte secours 2",sans-serif;
  --t-titre:clamp(3rem,7.5vw,7.75rem);
  --t-chapitre:clamp(2.25rem,1.5rem + 3vw,4.5rem);
  --t-inter:clamp(1.625rem,1.4rem + .9vw,2.25rem);
  --t-chiffre:clamp(4.5rem,10vw,9rem);
  --t-chapo:clamp(1.5rem,1.35rem + .6vw,2rem);
  --t-texte:1.25rem;
  --t-petit:1rem;
}
body{font:400 var(--t-texte)/1.45 var(--textes);color:var(--encre);font-synthesis:none;text-wrap:pretty}
.titre{font:600 var(--t-titre)/.95 var(--titres);letter-spacing:-.03em;text-wrap:balance}
.chapitre{font:600 var(--t-chapitre)/1 var(--titres);letter-spacing:-.025em;text-wrap:balance}
.inter{font:600 var(--t-inter)/1.08 var(--titres);letter-spacing:-.015em;text-wrap:balance}
.chiffre{font:500 var(--t-chiffre)/.8 var(--titres);letter-spacing:-.03em;font-variant-numeric:proportional-nums}
.chapo{font-size:var(--t-chapo);line-height:1.3;text-wrap:balance}
.petit{font-size:var(--t-petit);font-weight:500;line-height:1.35}
.bouton{font:600 1.25rem/1 var(--titres);letter-spacing:-.01em}
.colonne{width:21.75em;max-width:100%} /* quinze lignes de haut, autant de large */
strong{font-weight:600}
table{font-variant-numeric:lining-nums tabular-nums}

/* le nom, réglé sur la hauteur de l'emblème */
.marque{--h:200px;position:relative;height:var(--h);font:600 calc(.1634*var(--h))/.95 var(--titres);letter-spacing:-.03em;white-space:nowrap}
.marque svg{position:absolute;left:calc(-.0667*var(--h));top:0;width:var(--h);height:var(--h)}
.marque span{position:absolute;left:calc(1.017*var(--h));top:calc(.2917*var(--h) - .183em)}
.marque.ligne{font-size:calc(.3205*var(--h));line-height:1}
.marque.ligne span{left:calc(.97*var(--h));top:calc(.7083*var(--h) - .9em)}
```

La version 6.0.1 est fixée dans l'adresse : la police ne changera pas sans qu'on le décide. Pour un site client, mieux vaut héberger les deux fichiers sur son propre serveur, avec le texte de la licence.

## 10. Ce que j'ajoute à la fiche

- **Cinq rôles** : chapitre, intertitre, chapô, petit texte et affiche. La fiche donnait le titre, le texte et les chiffres, sans changement ici.
- **La colonne de quinze lignes**, pour que le carré existe aussi dans le texte.
- **Les polices de secours et leurs réglages**, différentes de celles des pistes 1 à 4.
- **La version fixée** dans les adresses des polices.

## 11. Contrôles et limites

**Fait**

- Polices chargées : les deux fichiers du CDN répondent « loaded » dans la page de mesures, et leurs formes sont reconnaissables dans les rendus.
- Spécimen rendu et regardé en 320, 390, 820, 1090, 1440 et 1920 px, puis corrigé en plusieurs passes.
- Animation d'ouverture regardée image par image, et page regardée en mouvement réduit.
- Fenêtre (glisser, flèches, butées) et carré à remplir (texte court, moyen, long) essayés dans une copie de leur code, `essais/police-gestes.html`. Le clic dans le carré a été essayé sur la vraie page.

**Défauts restants**

- Dans « Place libre », la case vide cache une bonne partie du « a ». Le mot se devine plus qu'il ne se lit.
- Les liens du pied de page restent soulignés, alors que la piste évite les filets. Je les garde : un lien doit se reconnaître.
- La fenêtre montre Franklin Gothic Medium si l'appareil la possède. Sinon, elle montre Arial.
- Sur tablette, plusieurs cases ont beaucoup de vide.
- Les textes et les montants du spécimen sont des essais, pas des contenus validés.

**Non vérifié**

- Safari, Firefox, Mac et un vrai téléphone. L'alignement `text-box` peut manquer dans un navigateur ancien : les titres descendent alors un peu, sans rien casser.
- Word, PowerPoint et Power BI : tailles, incorporation et thème n'ont pas été essayés.
- L'impression, et le contour affiché quand on navigue au clavier.
