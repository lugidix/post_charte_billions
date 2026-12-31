# Piste 3 : les polices

**En une phrase** : Young Serif annonce, EB Garamond explique, et une seule lettre par écran fait demi-tour.

Les deux polices réservées par `repartition.md` conviennent. Aucune n'est remplacée. Le système se voit en vraie page dans `specimen.html` (`specimen.png` en 1440 px, `specimen-390.png` en 390 px).

---

## 1. Vérification

### Licence et usages

| Question | Young Serif (titres) | EB Garamond (texte) |
|---|---|---|
| Auteur | Bastien Sozeau, [NoirBlancRouge](https://noirblancrouge.com/fonts/young-serif) | Georg Duffner et Octavio Pardo ([fiche Google Fonts](https://github.com/google/fonts/blob/main/ofl/ebgaramond/METADATA.pb)) |
| Licence, lue dans son texte | [OFL 1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/youngserif/OFL.txt), sans nom réservé | [OFL 1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/ebgaramond/OFL.txt), sans nom réservé |
| Licence inscrite dans le fichier | Oui, champ « licence » lu | Oui, champ « licence » lu |
| Usage commercial et logo | Oui, sans autre permission ([FAQ, question 1.1](https://openfontlicense.org/ofl-faq/)) | Oui, même texte |
| Site web | Oui, `@font-face` est la méthode conseillée ([FAQ, 2.1](https://openfontlicense.org/ofl-faq/)) | Oui, même texte |
| PDF | Oui, police entière ou partielle ([FAQ, 1.12 et 1.13](https://openfontlicense.org/ofl-faq/)). Le document reste à nous ([licence, condition 5](https://openfontlicense.org/open-font-license-official-text/)) | Oui, même texte |
| Word et PowerPoint | Intégration permise : le réglage technique `fsType` du fichier vaut 0, le plus ouvert ([définition](https://learn.microsoft.com/en-us/typography/opentype/spec/os2)) | Idem, droit et italique |
| Power BI | La licence le permet. L'outil, non : voir la partie 6 | Idem |

**Le seul interdit** : vendre la police seule ([condition 1](https://openfontlicense.org/open-font-license-official-text/)).

### Dessin

| Question | Young Serif | EB Garamond |
|---|---|---|
| Graisses | Une seule, 400, sur le CDN ([Fontsource](https://fontsource.org/fonts/young-serif/about)) | De 400 à 800, réglage continu ([Fontsource](https://fontsource.org/fonts/eb-garamond/about)) |
| Italique | Non sur le CDN | Oui, vraie italique |
| Français déclaré | [Oui](https://fontsource.org/fonts/young-serif/about) | [Oui](https://fontsource.org/fonts/eb-garamond/about) |
| é è à ç œ Œ « » ’ € ¢ | Tous présents, vus à l'écran | Tous présents, droit et italique |
| Chiffres de base | Anciens (ils montent et descendent) | Alignés, déjà de même largeur |
| Chiffres à largeur fixe | Oui, avec `tnum` | Oui, d'office : 0,494 em en 480, 0,513 em en 600 |

Les signes et les largeurs ont été **mesurés** dans les fichiers du CDN, par `atelier/police-controle.html` et `atelier/police-controle-2.html`.

**À savoir** : la fonderie publie une version plus récente de Young Serif, avec quatre graisses et une italique ([page de la fonderie](https://noirblancrouge.com/fonts/young-serif)). Le CDN sert encore l'ancienne. On garde la graisse 400, qui suffit.

### Ce que les fichiers web n'ont pas

| Signe absent | Que faire |
|---|---|
| Flèches → ← (et ↑ ↓ en Young Serif) | Pas de flèche dans les liens et les boutons. Au besoin, un tracé SVG |
| № | Écrire « no » avec un petit o en exposant |
| Trait d'union insécable (U+2011) | Un trait normal dans un `white-space: nowrap` |
| Exposants dessinés | `font-variant-position` et `sups` ne changent rien. Utiliser la règle `sup` du bloc CSS |
| Espace fine (U+202F) | Voir la partie 5 |

---

## 2. Les rôles

| Rôle | Police | Bureau | Mobile | Réglage CSS | Interligne | Approche |
|---|---|---|---|---|---|---|
| Affiche, une par page | Young Serif 400 | 187 px à 1440, 232 px au plus | 64 px | `clamp(4rem, 13vw, 14.5rem)` | 0,88 | −0,035 em |
| Chapitre | Young Serif 400 | 104 px, 116 px au plus | 44 px | `clamp(2.75rem, 7.2vw, 7.25rem)` | 1,04 | −0,022 em |
| Intertitre | Young Serif 400 | 37 px, 40 px au plus | 28 px | `clamp(1.75rem, 2.6vw, 2.5rem)` | 1,15 | −0,01 em |
| Chiffre clé | EB Garamond 600 | 86 px, 96 px au plus | 56 px | `clamp(3.5rem, 6vw, 6rem)` | 1 | −0,01 em |
| Chapô, citation | EB Garamond 480 | 32 px | 24 px | `clamp(1.5rem, 2.2vw, 2rem)` | 1,28 | −0,005 em |
| Texte, bouton | EB Garamond 480, bouton en 600 | 21 px | 21 px | `1.3125rem` | 1,42 | 0 |
| Petit texte | EB Garamond 600 | 16 px | 16 px | `1rem` | 1,35 | 0 |

Sept tailles, pas une de plus.

**Pourquoi EB Garamond paraît petite** : ses minuscules font 0,40 fois la taille, contre 0,50 pour Young Serif (valeurs lues dans les fichiers). Côte à côte, on règle donc EB Garamond 1,25 fois plus gros.

### Trois règles de mise en page
- **Longueur de ligne** : 66 signes au plus, soit `max-width: 26em`. **Ne pas écrire `66ch`** : cette unité compte des zéros, plus larges que la moyenne des lettres. Mesuré, `66ch` laisse passer environ 83 signes.
- **Lettres qui se touchent** : à 0,88 d'interligne, un p, un g ou un q heurte le l, le b ou le f de la ligne suivante. Pour une affiche, changer la phrase ou la coupe. Pour un chapitre, l'interligne de 1,04 l'évite.
- **Alignement** : à gauche, toujours. Seule l'affiche sort du bord, de 0,11 em, pour couper la première lettre sans la rendre illisible.

### Graisses permises
- Young Serif : 400. Jamais de faux gras ni de fausse italique.
- EB Garamond : 480 pour lire, 600 pour les repères, les chiffres et les boutons. L'italique en 480, pour les citations seulement.

---

## 3. La lettre retournée

Une seule par écran, dans un titre, jamais dans le nom ni dans le logo.

| On veut lire | On retourne | Résultat vu à l'écran |
|---|---|---|
| **u** | un n | Le meilleur : le haut tombe juste sur la ligne des minuscules |
| **p** | un d | Bon, mais la queue descend de 0,31 em au lieu de 0,20. Sur la dernière ligne seulement |
| **q** | un b | Même remarque |

- **Ce n'est pas un effet inventé.** Certains caractères en plomb n'avaient pas de pièce à part pour b et q, d et p, ou n et u : une pièce retournée faisait les deux ([Wikipédia, lettres retournées](https://en.wikipedia.org/wiki/Rotated_letter)).
- **Le mot « un »** se lit encore « un » à l'envers. C'est la meilleure image de « un expert par domaine, une seule équipe ». À garder pour une seule page forte.
- **Axe de rotation** : le milieu de l'encre et des minuscules, pas le milieu de la boîte. Sinon la lettre saute vers le haut. La règle `.lettre` ci-dessous est déjà réglée.
- **Lecteurs d'écran** : le vrai titre est écrit en entier dans un texte caché ; la version dessinée porte `aria-hidden`.

---

## 4. Chiffres

| Où | Réglage | Pourquoi |
|---|---|---|
| Dans une phrase | `oldstyle-nums proportional-nums` | Ils ondulent comme des minuscules |
| Tableau, prix, compteur | `lining-nums tabular-nums` | Même hauteur, même largeur : les colonnes tombent juste |
| Grand titre en Young Serif | Aucun réglage | Ses chiffres de base sont déjà anciens |

**Correction à la répartition** : elle demandait `onum` seul dans le texte. Cela ne suffit pas, car chaque chiffre garde alors une case de largeur fixe et « 1 111 » se troue. Il faut ajouter `pnum`, compris dans le réglage ci-dessus.

**Piège** : la propriété `font` remet les chiffres à leur état de base. Redemander leur forme après elle.

---

## 5. Typographie française

- **Espace insécable** (`&nbsp;`) avant `: ; ! ?`, après « et avant », avant % et €, et entre les milliers. C'est la règle commune de `repartition.md`.
- L'Office québécois de la langue française demande l'insécable avant les deux-points et dans les guillemets. Avant `; ! ?`, il préfère une espace fine ou aucune ([tableau de l'OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/22039/la-typographie/espacement/espacement-avant-et-apres-les-signes-de-ponctuation-et-les-symboles)).
- **L'espace fine s'affiche quand même** : absente des deux polices, elle est recomposée par le navigateur de l'essai (Chromium), à la moitié d'une espace. Non essayé dans Safari et Firefox. À discuter pour les quatre pistes à la fois ; ici, on garde l'insécable.
- Apostrophe courbe ’ et guillemets « ». Capitales accentuées : À, É, Ç, Œ.
- Titres en phrase normale, avec un point à la fin. Les intertitres n'en ont pas.
- Exposants : 1<sup>er</sup>, 2<sup>e</sup>. Jamais « 1ère » ni « 2ème ».

---

## 6. Quand la police manque

| Où | Titres | Texte | Tableaux de chiffres |
|---|---|---|---|
| Site, pendant le chargement | Georgia gras réglée | Georgia réglée | Georgia réglée |
| Word, PowerPoint, Excel | Georgia gras | Garamond | Cambria |
| Power BI | Georgia gras | Cambria | Cambria |

- **Georgia gras** est très proche de Young Serif : mêmes rondeurs, mêmes chiffres anciens. Elle est 4 % plus large, donc baisser la taille d'un cran. Elle est livrée avec Windows et dans Office ([Microsoft](https://learn.microsoft.com/en-us/typography/font-list/georgia)).
- **Garamond** a la même largeur moyenne qu'EB Garamond : 0,3917 em contre 0,3921. Un document garde presque ses lignes. Elle est plus maigre : ne pas descendre sous 12 pt. Elle est dans les [polices en ligne d'Office](https://support.microsoft.com/en-us/office/cloud-fonts-in-office-f7b009fe-037f-45ed-a556-b5fe6ede6adb).
- **Cambria** pour les montants : ses chiffres ont tous la même largeur, maigres et gras. Ceux de Georgia varient, et le 1 de Garamond gras est plus étroit (mesuré). Elle est livrée avec Windows et dans Office ([Microsoft](https://learn.microsoft.com/en-us/typography/font-list/cambria)).

### Office
- **Sur nos postes** : installer Young Serif et EB Garamond, qui sont gratuites.
- **Document envoyé à modifier** : Fichier, Options, Enregistrement, « Incorporer les polices dans le fichier », avec tous les caractères ([Microsoft](https://support.microsoft.com/en-us/office/benefits-of-embedding-custom-fonts-cb3982aa-ea76-4323-b008-86670f222dbc)). Sinon, prendre les polices de secours.
- **Document envoyé à lire** : toujours un PDF.
- **Tailles** : titre 40 pt, chapitre 26 pt, intertitre 16 pt, texte 12 pt, note 10 pt.
- La graisse 480 n'existe que sur le web. Dans Office, prendre Regular pour le texte et SemiBold pour les repères (non vérifié dans Office).

### Power BI
Le thème d'un rapport nomme une police, il ne la transporte pas ([Microsoft, thèmes](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom)). D'après un [guide de formation](https://www.acuitytraining.co.uk/news-tips/using-custom-fonts-in-power-bi/), on ne peut pas ajouter ses propres fichiers, et la police doit exister sur l'appareil du lecteur. **On n'utilise donc jamais nos deux polices dans un rapport.** Notre titre peut y entrer en image SVG.

```json
{
  "name": "Les cents billions, piste 3",
  "textClasses": {
    "callout": { "fontFace": "Georgia", "fontSize": 32, "color": "#2D1232" },
    "title":   { "fontFace": "Georgia", "fontSize": 14, "color": "#2D1232" },
    "header":  { "fontFace": "Georgia", "fontSize": 12, "color": "#2D1232" },
    "label":   { "fontFace": "Cambria", "fontSize": 11, "color": "#2D1232" }
  }
}
```

Non vérifié : ce fichier n'a pas été importé dans Power BI, et je n'ai pas trouvé de liste officielle confirmant Georgia et Cambria sur tous les appareils.

---

## 7. Bloc CSS prêt à copier

```css
@font-face{font-family:"Young Serif";font-weight:400;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource/young-serif@6.0.1/files/young-serif-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"EB Garamond";font-weight:400 800;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/eb-garamond@6.0.1/files/eb-garamond-latin-wght-normal.woff2) format("woff2-variations")}
@font-face{font-family:"EB Garamond";font-style:italic;font-weight:400 800;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/eb-garamond@6.0.1/files/eb-garamond-latin-wght-italic.woff2) format("woff2-variations")}

/* Secours : Georgia ramenée à la largeur de nos polices */
@font-face{font-family:"Titre secours";font-weight:400;src:local("Georgia Bold"),local("Georgia-Bold");size-adjust:95.9%;ascent-override:109.1%;descent-override:38.2%;line-gap-override:0%}
@font-face{font-family:"Texte secours";font-weight:400 800;src:local("Georgia");size-adjust:88.1%;ascent-override:114.3%;descent-override:33.8%;line-gap-override:0%}

:root{
  --titre:"Young Serif","Titre secours",Georgia,serif;
  --texte:"EB Garamond","Texte secours",Garamond,Georgia,serif;
  --affiche:clamp(4rem,13vw,14.5rem);
  --chapitre:clamp(2.75rem,7.2vw,7.25rem);
  --intertitre:clamp(1.75rem,2.6vw,2.5rem);
  --chiffre:clamp(3.5rem,6vw,6rem);
  --chapo:clamp(1.5rem,2.2vw,2rem);
  --courant:1.3125rem;
  --petit:1rem;
  --tour:cubic-bezier(.34,1.36,.5,1);
}

body{font:480 var(--courant)/1.42 var(--texte);font-variant-numeric:oldstyle-nums proportional-nums;text-wrap:pretty}
.affiche{font:400 var(--affiche)/.88 var(--titre);letter-spacing:-.035em}
.chapitre{font:400 var(--chapitre)/1.04 var(--titre);letter-spacing:-.022em;text-wrap:balance}
.intertitre{font:400 var(--intertitre)/1.15 var(--titre);letter-spacing:-.01em;text-wrap:balance}
.chiffre{font:600 var(--chiffre)/1 var(--texte);letter-spacing:-.01em;font-variant-numeric:lining-nums tabular-nums}
.chapo{font-size:var(--chapo);line-height:1.28;letter-spacing:-.005em}
.courant{max-width:26em}
.petit{font-size:var(--petit);font-weight:600;line-height:1.35}
.citation{font-size:var(--chapo);font-style:italic;line-height:1.3}
.bouton{font:600 var(--courant)/1 var(--texte)}
table{font-variant-numeric:lining-nums tabular-nums}
sup{font-size:.62em;font-weight:600;line-height:0;position:relative;top:-.52em;vertical-align:baseline}

/* La lettre retournée, réglée pour un n qui devient un u dans une affiche.
   Elle fait un tour complet : -180° et 180° sont la même pose, donc le mot est juste dès le chargement */
.lettre{display:inline-block;transform:rotate(180deg);transform-origin:.344em calc(50% + .086em);animation:tourne .88s .9s var(--tour) backwards}
@keyframes tourne{from{transform:rotate(-180deg)}}
@media (prefers-reduced-motion:reduce){.lettre{animation:none}}
```

Les trois fichiers pèsent 126 Ko ensemble ([Young Serif](https://data.jsdelivr.com/v1/packages/npm/@fontsource/young-serif@6.0.1?structure=flat), [EB Garamond](https://data.jsdelivr.com/v1/packages/npm/@fontsource-variable/eb-garamond@6.0.1?structure=flat)).

---

## 8. Le logo et le nom en toutes lettres

- **Le logo est un dessin.** On pose `logo.svg`, jamais une police. Vide autour : la hauteur de son c, soit 0,62 fois la hauteur du logo.
- **À côté d'un titre** : le logo et Young Serif ont presque la même force. Les minuscules du titre doivent être au moins trois fois plus hautes que celles du logo. Dans le spécimen, le rapport est d'environ 4 à 1. Sur un devis ou un rapport, ce rapport ne tient pas : un filet de 4 px, ou 1 mm sur papier, sépare alors le logo du titre.
- **À côté du b géant** : aucun mot en Young Serif, car deux b différents se gêneraient. La phrase passe en EB Garamond 600.
- **Dans une phrase** : « Les cents billions », avec un seul L majuscule, dans la police et la graisse de la phrase. Des espaces insécables entre les trois mots si la ligne le permet. Jamais en Young Serif, en capitales ou entre guillemets.
- **En texte brut** (courriel, facture, nom de fichier) : même écriture. Pas de sigle « LCB » à la place du nom.

### Défauts du logo, signalés sans y toucher
1. À 40 px de haut, le vide entre la goutte et le fût du b a disparu, comme `note.md` l'annonce. Le geste ne se lit qu'en grand : prévoir le b géant au moins une fois par support.
2. Le nom est plus maigre que Young Serif à la même taille. D'où la règle des trois fois.

---

## 9. Contrôles faits et limites

| Contrôle | Résultat |
|---|---|
| Polices réellement chargées | Oui pour les trois fichiers, à chaque rendu. La page affiche un bandeau si l'un d'eux manque |
| Rendus regardés | 1440, 820 et 390 px, trois tours de correction |
| Demi-tours | u du titre et c devenu b vus avant et après ; « un » vu après |

**Reste à faire**
- Essayer dans Safari, Firefox et sur un vrai téléphone. Seul Chromium a servi.
- Essayer un vrai PDF, un vrai document Office et un vrai rapport Power BI.
- L'image du broc est un volume calculé puis tramé, pas une photo comme le demande la fiche. À remplacer par une vraie prise de vue.
- Le l et le i de « lit » se touchent un peu dans l'affiche, à −0,035 em, et encore légèrement « ill » dans les chapitres. La première valeur est fixée par la répartition ; une approche moins serrée les séparerait, à essayer si le détail gêne.
