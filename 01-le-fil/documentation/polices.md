# Polices

Josefin Sans annonce, Azeret Mono mesure, et un fil de 1,5 px relie les deux.

## Vérification des polices

| Point | Josefin Sans | Azeret Mono |
|---|---|---|
| Dessin | Santiago Orozco ([Google Fonts](https://raw.githubusercontent.com/google/fonts/main/ofl/josefinsans/METADATA.pb)) | Martin Vácha, Displaay ([Google Fonts](https://raw.githubusercontent.com/google/fonts/main/ofl/azeretmono/METADATA.pb)) |
| Licence, lue dans son texte | OFL 1.1 ([texte](https://raw.githubusercontent.com/google/fonts/main/ofl/josefinsans/OFL.txt)) | OFL 1.1 ([texte](https://raw.githubusercontent.com/google/fonts/main/ofl/azeretmono/OFL.txt)) |
| Nom réservé | Oui, « Josefin Sans » ([texte](https://raw.githubusercontent.com/google/fonts/main/ofl/josefinsans/OFL.txt)) | Non ([texte](https://raw.githubusercontent.com/google/fonts/main/ofl/azeretmono/OFL.txt)) |
| Graisses | 100 à 700 ([Google Fonts](https://raw.githubusercontent.com/google/fonts/main/ofl/josefinsans/METADATA.pb)) | 100 à 900 ([Google Fonts](https://raw.githubusercontent.com/google/fonts/main/ofl/azeretmono/METADATA.pb)) |
| Français annoncé | Oui ([Fontsource](https://fontsource.org/fonts/josefin-sans/about)) | Oui ([Fontsource](https://fontsource.org/fonts/azeret-mono/about)) |
| é è à ç œ Œ « » ’ € ¢ | Tous présents (mesuré) | Tous présents (mesuré) |
| Chiffres de même largeur | **Non** : de 0,31 à 0,62 em (mesuré) | **Oui** : 0,65 em pour chaque signe (mesuré) |
| Espace insécable | Oui (mesuré) | Oui (mesuré) |
| Espace fine insécable | Absente (mesuré) | Absente (mesuré) |
| Droit d'incorporation | Le plus ouvert, valeur 0 (mesuré, [sens de la valeur](https://learn.microsoft.com/en-us/typography/opentype/spec/os2)) | Le plus ouvert, valeur 0 (mesuré, [sens de la valeur](https://learn.microsoft.com/en-us/typography/opentype/spec/os2)) |

### Ce que la licence permet

| Usage | Réponse | Source |
|---|---|---|
| Logo, objets, travaux payés | Oui | [FAQ de l'OFL, 1.1 et 1.1.1](https://openfontlicense.org/ofl-faq/) |
| Site web | Oui, avec `@font-face` ou un service en ligne | [FAQ de l'OFL, 2.1 et 2.4](https://openfontlicense.org/ofl-faq/) |
| PDF | Oui, police entière ou partielle | [FAQ de l'OFL, 1.12](https://openfontlicense.org/ofl-faq/) |
| Fichier Power BI | Rien ne l'interdit, mais le logiciel n'embarque pas les polices | [Data Bear](https://databear.com/power-bi-custom-fonts/) |
| Vendre la police seule | Non | [Condition 1 de la licence](https://raw.githubusercontent.com/google/fonts/main/ofl/josefinsans/OFL.txt) |

### Deux pièges

1. **Ne pas prendre Azeret Mono sur le site de Displaay.** Sa licence « Free » se limite à un ordinateur ou une personne et interdit de distribuer le fichier ([licences Displaay](https://displaay.net/help/licenses)). Prendre la version OFL de [Google Fonts](https://raw.githubusercontent.com/google/fonts/main/ofl/azeretmono/OFL.txt) ou du [dépôt public](https://github.com/googlefonts/Azeret/tree/main/fonts).
2. **Ne pas découper soi-même Josefin Sans.** Son nom est réservé, et une police découpée ne peut en principe plus le porter ([FAQ, 2.6](https://openfontlicense.org/ofl-faq/)). Pour l’héberger : garder le fichier complet, seulement compressé ([FAQ, 2.2.1](https://openfontlicense.org/ofl-faq/)).

## L'idée du système

Trois mesures commandent tout le reste.

- **Le carré : 24 px** (16 px au téléphone). Azeret donne la même largeur à chaque signe. À 37 px, un signe remplit un carré. À 16 px, sept signes en remplissent trois, et une ligne en occupe un. À 14 px, huit signes en remplissent trois.
- **Le fil : 1,5 px.** Aucun titre n'a un trait plus fin que lui. En graisse 200, le trait de Josefin mesure 1,8 px à 56 px. En dessous, la graisse passe à 250 : environ 1,6 px à 40 px (estimé entre les graisses 200 et 300).
- **La boucle du symbole.** Les minuscules du nom ont exactement sa hauteur.

## Rôles

| Rôle | Police et graisse | Ordinateur (1440) | Téléphone (390) | Approche |
|---|---|---|---|---|
| **Titre** | Josefin 200, ou 250 sous 56 px | 92 px, interligne 96 | 44 px, interligne 48 | 0 |
| **Titre de partie** | Josefin 200, ou 250 sous 56 px | 63 px, interligne 72 | 40 px, interligne 48 | 0 |
| **Grand chiffre** | Azeret 300 | 74 px, interligne 72 | 49 px, interligne 48 | 0 |
| **Chiffre** | Azeret 300 | 37 px, interligne 48 | 25 px, interligne 32 | 0 |
| **Texte** | Azeret 380 | 16 px, interligne 24 | 16 px, interligne 24 | -0,007 em |
| **Petit texte** | Azeret 450 | 14 px, interligne 21 | 14 px, interligne 21 | -0,007 em |

**En `rem` et `clamp`**

| Rôle | Valeur |
|---|---|
| Titre | `clamp(2.75rem, 6.4vw, 7rem)`, soit 44 à 112 px |
| Titre de partie | `clamp(2.5rem, 4.4vw, 4.5rem)`, soit 40 à 72 px |
| Grand chiffre | deux carrés ÷ 0,65 : 4,615 rem, puis 3,077 rem |
| Chiffre | un carré ÷ 0,65 : 2,308 rem, puis 1,538 rem |
| Texte | 1 rem, interligne 1,5 rem |
| Petit texte | 0,875 rem, interligne 1,3125 rem. **Rien n'est écrit plus petit.** |

L'interligne d'un titre vaut 1,05 fois sa taille. Il est arrondi au carré le plus proche, et au demi-carré supérieur pour un titre de partie.

### Règles
- **Graisses permises** : Josefin 200 dès 56 px, 250 de 40 à 55 px ; Azeret 300, 380 et 450. Les graisses 300, 350 et 400 de Josefin servent **au nom**, et aux titres d'une maquette montrée en réduction.
- **Titres** : en minuscules, sauf les noms propres. Jamais sous 40 px, sans point final.
- **Longueur de ligne** : 58 signes au plus. Quatre lignes par paragraphe sur ordinateur.
- **Insister** : passer le mot en graisse 450. Ni capitales, ni fuchsine.
- **Ligatures** : coupées dans Azeret. Sinon, `->` se change en flèche (vu au rendu).

## Le nom et le symbole

### Assemblage horizontal
H est la hauteur du symbole.

| | `symbole-*.svg`, dès 48 px de haut | `symbole-petit-*.svg`, de 24 à 47 px |
|---|---|---|
| Taille du nom | 0,469 H | 0,581 H |
| Haut de sa ligne (interligne 1) | 0,238 H sous le haut du symbole | 0,193 H |
| Écart réglé en CSS | 0,152 H | 0,2 H |

Trois accords justifient ces nombres :
- **Même bande.** Le bas des lettres prolonge le bas de la boucle. Le haut des minuscules touche son sommet.
- **Un pour quatre.** À cette taille, le trait du symbole vaut 3,99 fois celui du nom en graisse 200.
- **La barre est un l.** Le l de Josefin est une barre nue, comme celle du symbole. On peut y lire le l de « les », que le dessin n'écrit pas. C'est une lecture, pas encore testée sur le public.

### La graisse du nom suit sa taille
En graisse 200, le trait tombe à 0,78 px à 24 px : trop fin. La graisse monte donc par paliers.

| Taille du nom | Graisse | Épaisseur du trait |
|---|---|---|
| 56 px et plus | 200 | dès 1,82 px |
| 40 à 55 px | 250 | environ 1,6 à 2,2 px, estimé |
| 28 à 39 px | 300 | 1,29 à 1,79 px |
| 20 à 27 px | 350 | 1,38 à 1,86 px |
| 14 à 19 px | 400 | 1,29 à 1,75 px |
| Moins de 14 px | le symbole seul, ou le nom dans le texte en Azeret 450 | |

- Le nom s'écrit `les cents billions`, en minuscules, dans l'assemblage. Dans une phrase : « Les cents billions », en Azeret.
- **Près d'un montant, le symbole porte toujours le nom.** Seul, il ferait penser à une monnaie.
- Aucun trait de la page n'entre dans un espace de deux carrés autour du symbole.

## Chiffres et français

- **Tous les chiffres sont en Azeret.** Dans Josefin, les colonnes bougent. Aucune option à activer dans Azeret.
- **Zéro barré** : ne pas le promettre. L'option existe dans la police, mais elle n'a aucun effet (essayé avec `zero` et `slashed-zero`).
- **Nombres** : `1 234 567,89`, avec une espace insécable par millier et une virgule. Alignés à droite.
- **Espace insécable** (`&nbsp;`) avant `; : ! ? % €` et à l'intérieur des guillemets « ».
- **Apostrophe courbe** ’, points de suspension … en un seul signe.
- **Capitales accentuées** : É, À, Ç, Œ.

## Polices de secours

| Rôle | Secours | Pourquoi |
|---|---|---|
| Titres, nom | **Segoe UI Light** | Une même phrase y mesure 0,6 % de moins (mesuré). C'est aussi la plus fine des quatre comparées, devant Calibri Light, Century Gothic et Tw Cen MT. |
| Texte, chiffres | **Consolas** | Largeur fixe. Ses signes sont plus étroits : 0,55 em contre 0,65 (mesuré). |

Les deux figurent parmi les [polices en ligne d'Office](https://support.microsoft.com/en-us/office/cloud-fonts-in-office-f7b009fe-037f-45ed-a556-b5fe6ede6adb).

### Word, PowerPoint, Excel
1. **Dans l'équipe** : installer les deux polices. Prendre Josefin « ExtraLight », Azeret « Light », « Regular » et « Medium ». Les graisses 380 et 450 deviennent 400 et 500.
2. **Fichier modifiable envoyé au client** : utiliser Segoe UI Light et Consolas dès le départ. Word et PowerPoint savent [incorporer une police](https://support.microsoft.com/en-us/office/fonts/benefits-of-embedding-custom-fonts). Avec une police variable, c'est **non vérifié**.
3. **Fichier à lire** : envoyer un PDF, polices incorporées.

| Rôle | Taille en points | Interligne |
|---|---|---|
| Titre | 36 | 36 |
| Texte | 12 (Consolas : 13) | 18 |
| Petit texte | 10,5 | 15,75 |

### Power BI
Une police ajoutée ne s'affiche que chez les personnes qui l'ont installée ([Data Bear](https://databear.com/power-bi-custom-fonts/)). Elle est remplacée ailleurs sans avertissement ([Data Training](https://datatraining.io/blog/custom-fonts-in-power-bi)). Nous composons donc les rapports avec les polices de secours.

Thème à importer : [theme-le-fil.json](../modeles/power-bi/theme-le-fil.json), **non essayé dans Power BI**.

## Bloc CSS à copier

```css
/* Chemins à adapter à l’endroit où se trouve la feuille de style. */
@font-face{font-family:"Josefin Sans";font-weight:100 700;font-display:swap;src:url(../polices/JosefinSans-variable.woff2) format("woff2-variations")}
@font-face{font-family:"Azeret Mono";font-weight:100 900;font-display:swap;src:url(../polices/AzeretMono-variable.woff2) format("woff2-variations")}

/* Secours mis à la même largeur : la page ne saute pas au chargement */
@font-face{font-family:"Josefin secours";src:local("Segoe UI Light");size-adjust:100.6%;ascent-override:74.6%;descent-override:24.9%;line-gap-override:0%}
@font-face{font-family:"Azeret secours";src:local("Consolas");size-adjust:118.2%;ascent-override:79.3%;descent-override:19.5%;line-gap-override:0%}

:root{
  --c:24px;                                  /* le carré */
  --trait:1.5px;                             /* le fil */
  --titre:"Josefin Sans","Josefin secours","Segoe UI Light",sans-serif;
  --texte:"Azeret Mono","Azeret secours",Consolas,monospace;
  --t1:clamp(2.75rem,6.4vw,7rem);
  --t2:clamp(2.5rem,4.4vw,4.5rem);
  --g1:200; --g2:200;                        /* graisse des titres : 250 sous 56 px */
  --chiffre:calc(var(--c)/.65);              /* un signe par carré */
  --grand-chiffre:calc(var(--c)*2/.65);      /* un signe pour deux carrés */
}
@media(max-width:1272px){:root{--g2:250}}    /* sous cette largeur, un titre de partie passe sous 56 px */
@media(max-width:960px){:root{--c:16px;--g1:250}}

body{font:380 1rem/1.5rem var(--texte);letter-spacing:-.007em;font-variant-ligatures:none;font-synthesis:none}
p{max-width:58ch;text-wrap:pretty}
strong,h3{font-size:inherit;font-weight:450}
h1,h2{font-family:var(--titre);letter-spacing:0;text-wrap:balance;font-variant-ligatures:common-ligatures}
h1{font-size:var(--t1);font-weight:var(--g1);line-height:round(nearest,1.05em,var(--c))}
h2{font-size:var(--t2);font-weight:var(--g2);line-height:round(up,1.05em,calc(var(--c)/2))}
.petit{font-size:.875rem;font-weight:450;line-height:1.3125rem;letter-spacing:-.007em}
.chiffre{font-size:var(--chiffre);font-weight:300;line-height:calc(var(--c)*2);letter-spacing:0}
.grand-chiffre{font-size:var(--grand-chiffre);font-weight:300;line-height:calc(var(--c)*3);letter-spacing:0}
td.nombre{text-align:right;white-space:nowrap}

/* Le nom à côté du symbole : seule --h change. Régler la graisse selon le tableau « La graisse du nom suit sa taille ». */
.marque{--h:96px;display:flex;align-items:flex-start;gap:calc(var(--h)*.152)}
.marque svg{height:var(--h);width:auto;flex:none}
.marque b{font:200 calc(var(--h)*.469)/1 var(--titre);letter-spacing:0;margin-top:calc(var(--h)*.238);white-space:nowrap}
.marque.pt{gap:calc(var(--h)*.2)}            /* avec symbole-petit */
.marque.pt b{font-size:calc(var(--h)*.581);margin-top:calc(var(--h)*.193)}
```

## Le fil dans la page

- **Un seul tracé** va du mot « fil » du premier titre au contour du dernier bouton.
- **Une barre verticale** se place aux trois quarts de la page, dans l'axe du symbole. Au téléphone, elle passe à gauche.
- **La boucle** revient quand le fil franchit la barre : dessus, dessous, dessus, comme dans le symbole. Demi-cercles de 24 px, ou 12 px au téléphone.
- **Au croisement**, un vide de 6 px de chaque côté. Le demi-trait du symbole serait invisible à cette échelle.
- **Dans un graphique**, le fil devient la courbe à lire. Le reste est en tirets ou en points.
- **La fuchsine** marque le bout de fil en cours et suit le défilement. Au survol du bouton, elle quitte le dessin et retrace le contour.
