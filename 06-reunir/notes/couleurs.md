# Cent cases, sept couleurs

Le vide du logo mesure exactement 10 cases sur 10. Cela fait cent cases, donc cent centièmes. Toute la palette part de là : le carré porte le dosage, les graphiques, la fenêtre de nuit, la découpe du papier et la couleur du client.

À voir en situation : `nuancier.html` (rendu : `nuancier.png`).

## Le plan du carré

Une case vaut un centième de la surface. C'est un repère, pas un calcul : une affiche peut être toute rose, un tableau presque tout blanc.

| Couleur | Cases | HEX | RVB | OKLCH | Ce qu'elle dit |
|---|---|---|---|---|---|
| **Pivoine** | 40 | `#E26C94` | 226 108 148 | `oklch(0.682 0.152 1)` | Je prends la place. Fonds, couvertures, premier écran. |
| **Blanc** | 18 | `#FFFFFF` | 255 255 255 | `oklch(1 0 0)` | Je laisse la place. Lecture, champs, tableaux. |
| **Encre** | 16 | `#1C1819` | 28 24 25 | `oklch(0.214 0.007 1)` | J'écris. Emblème, titres et textes. |
| **Banquise** | 12 | `#BBD8E3` | 187 216 227 | `oklch(0.864 0.034 223)` | Je refroidis. Second fond, à côté du rose. |
| **Buvard** | 8 | `#FBE3EA` | 251 227 234 | `oklch(0.937 0.028 358)` | J'absorbe. Encadrés et citations. |
| **Fjord** | 4 | `#0C4F66` | 12 79 102 | `oklch(0.400 0.073 227)` | Je précise. Liens, notes, second texte sur fond clair. |
| **Fusain** | 2 | `#362E30` | 54 46 48 | `oklch(0.311 0.012 1)` | Je veille. Panneaux, la nuit seulement. |

Deux couleurs de plus servent **aux graphiques seulement** : **Galet** `#685F62` (104 95 98, `oklch(0.495 0.012 355)`) et **Dégel** `#74B8DB` (116 184 219, `oklch(0.750 0.085 232)`).

## Un rose se juge à ses voisins

La Pivoine n'a qu'un code. Ce sont ses bords qui la rendent adulte ou enfantine.

- **Avec l'Encre**, elle s'allume. C'est le couple de tous les jours.
- **Avec la Banquise**, elle reste froide et franche. Ce bleu est gris exprès.
- **Avec le Blanc**, elle se découpe, sans ombre ni contour.
- **Avec le Buvard seul**, elle devient cosmétique. Il faut toujours l'Encre ou la Banquise dans la même page.

Les couleurs se touchent, sans filet entre elles. Aucun dégradé, aucune transparence.

### Ce qui change depuis la fiche

| Amorce | Décision | Raison |
|---|---|---|
| Pivoine, Encre, Blanc | gardés | Huit roses comparés, aucun n'est meilleur partout. |
| Rose très pâle `#FBE3EA` | gardé, nommé Buvard | Il lui fallait un rôle. |
| Bleu givré `#D3E7EE` | remplacé par Banquise `#BBD8E3` | Il était aussi clair que le rose pâle (contraste 1,05) : les deux ensemble faisaient layette. L'écart passe à 1,23. Le nom change aussi, car la piste 1 utilise déjà « Givre ». |
| | Fjord et Fusain ajoutés | Il manquait un lien lisible et un panneau de nuit. |

J'ai écarté les bleus plus vifs (`#A9D6E6`, `#99CDE2`, `#88C9E2`) : avec le rose et le blanc, ils rappellent un drapeau connu, et la marque ne doit afficher aucune appartenance.

### Le rose des autres

Écart mesuré avec CIEDE2000. Plus le nombre est petit, plus les couleurs se ressemblent.

| Marque | Couleur relevée | Écart avec Pivoine |
|---|---|---|
| Dribbble | `#EA4C89` ([source](https://colorfyi.com/brands/dribbble)) | **5,6** |
| Barbie | `#EC4399` ([source](https://www.brandcolorcode.com/barbie)) | 7,7 |
| Foodpanda | `#FF2B85` ([source](https://www.brandcolorcode.com/foodpanda)) | 8,4 |
| Piste 4, fuchsine de nuit | son `couleurs.md` | 10,8 |

Ces sites ne sont pas les chartes officielles des marques. **Dribbble est la plus proche**, et ses utilisateurs sont des designers : c'est le risque à connaître. S'éloigner de Dribbble faisait virer le rose au saumon, ou le rendait trop clair pour porter du blanc. L'Encre, la Banquise et le carré doivent donc faire la différence.

## Qui se lit sur qui

Contrastes calculés avec l'outil du projet. Il faut 4,5 pour un texte, 3 pour un grand titre, une icône ou un champ.

| | Pivoine | Blanc | Banquise | Buvard | Encre | Fjord | Fusain |
|---|---|---|---|---|---|---|---|
| **Encre** | 5,70 | 17,58 | 11,76 | 14,46 | | 1,94 | 1,33 |
| **Fjord** | 2,92 | 9,02 | 6,03 | 7,42 | 1,94 | | 1,46 |
| **Blanc** | 3,08 | | 1,49 | 1,21 | 17,58 | 9,02 | 13,20 |
| **Pivoine** | | 3,08 | 2,06 | 2,53 | 5,70 | 2,92 | 4,27 |
| **Banquise** | 2,06 | 1,49 | | 1,23 | 11,76 | 6,03 | 8,83 |
| **Buvard** | 2,53 | 1,21 | 1,23 | | 14,46 | 7,42 | 10,86 |

### Permis

| Usage | Paires |
|---|---|
| Tous les textes | Encre sur Pivoine, Blanc, Banquise ou Buvard. Blanc, Banquise ou Buvard sur Encre, Fusain ou Fjord. Pivoine sur Encre. |
| Liens | Fjord sur Blanc, Banquise ou Buvard. Banquise sur Encre ou Fusain. Toujours soulignés. |
| Grandes formes, champs, boutons | Blanc sur Pivoine (3,08). Pivoine sur Fusain (4,27). Jamais un petit texte. |

### Interdit

| Paire | Contraste | À la place |
|---|---|---|
| Fjord sur Pivoine, texte ou logo | 2,92 | Encre |
| Pivoine sur Banquise, texte ou logo | 2,06 | Encre |
| Pivoine sur Buvard, texte ou logo | 2,53 | Encre |
| Pivoine sur Blanc, petit texte | 3,08 | Fjord ou Encre |
| Blanc sur Pivoine, petit texte | 3,08 | Encre |
| Fjord sur Encre ou Fusain | 1,94 et 1,46 | Banquise |
| Couleurs claires entre elles | 1,21 à 1,49 | Encre |

Ces couleurs peuvent se toucher comme fonds. Elles ne peuvent pas porter une information l'une sur l'autre.

**Un champ est une place claire.** Le jour, il est Blanc sur Pivoine (3,08) : le formulaire se pose donc sur la Pivoine, pas sur le Blanc. La nuit, il est Banquise sur Fusain (8,83).

## Le logo

| Version | Contraste | Quand |
|---|---|---|
| **Encre sur Pivoine** | 5,70 | La version première |
| Encre sur Blanc | 17,58 | Documents, site |
| Encre sur Buvard | 14,46 | Encadrés |
| Encre sur Banquise | 11,76 | Second fond |
| Blanc sur Encre | 17,58 | Nuit, photos sombres |
| Pivoine sur Encre | 5,70 | Nuit, affiches |
| Quatre couleurs sur Encre | 5,70 au moins | Grandes images seulement : point Pivoine, barres Blanches, volume Banquise, trait Buvard |
| Noir sur blanc | 21 | Une seule encre |

**Refusés :** Fjord sur Pivoine, Pivoine sur Banquise, Banquise sur Blanc. Blanc sur Pivoine et Pivoine sur Blanc sont refusés aussi : l'emblème tiendrait en grand, mais pas le nom écrit à côté.

## La nuit

La nuit n'éteint pas la marque : l'Encre prend la place du Blanc.

| Rôle | Jour | Nuit |
|---|---|---|
| Fond | Blanc | Encre |
| Encadré, panneau | Buvard | Fusain |
| Fond du formulaire | Pivoine | Fusain |
| Texte | Encre | Blanc |
| Lien | Fjord | Banquise |
| Champ, texte Encre | Blanc | Banquise |
| Bouton | Encre, texte Blanc | Pivoine, texte Encre |

Repère sur cent cases, la nuit : Encre 50, Fusain 20, Pivoine 15, Blanc 10, Banquise 5.

```css
:root{
  --pivoine:#E26C94;--encre:#1C1819;--blanc:#FFFFFF;--banquise:#BBD8E3;
  --buvard:#FBE3EA;--fjord:#0C4F66;--fusain:#362E30;
  --fond:var(--blanc);--texte:var(--encre);--lien:var(--fjord);--panneau:var(--buvard);
  --formulaire:var(--pivoine);--champ:var(--blanc);--bouton:var(--encre);--bouton-texte:var(--blanc);
}
[data-theme="nuit"]{
  --fond:var(--encre);--texte:var(--blanc);--lien:var(--banquise);--panneau:var(--fusain);
  --formulaire:var(--fusain);--champ:var(--banquise);--bouton:var(--pivoine);--bouton-texte:var(--encre);
}
```

## Les chiffres remplissent le carré

Nos pourcentages se montrent en cases : 28 % font 28 cases sur cent. C'est notre graphique de marque. Dans Power BI, on garde les barres et les colonnes, avec les mêmes six couleurs.

| Ordre | Couleur | HEX | Texte dedans | Sur Blanc | Sur Encre |
|---|---|---|---|---|---|
| 1 | Encre, puis Blanc la nuit | `#1C1819`, `#FFFFFF` | Blanc, puis Encre | 17,58 | 17,58 |
| 2 | Pivoine | `#E26C94` | Encre | 3,08 | 5,70 |
| 3 | Fjord | `#0C4F66` | Blanc | 9,02 | **1,94** |
| 4 | Banquise | `#BBD8E3` | Encre | **1,49** | 11,76 |
| 5 | Galet | `#685F62` | Blanc | 6,17 | **2,84** |
| 6 | Dégel | `#74B8DB` | Encre | **2,18** | 8,05 |

En gras, les couleurs trop proches du fond pour tenir seules. **Le nom et la valeur s'écrivent donc toujours dans la forme ou à côté.**

### Pour les daltoniens

Plus petit écart CIEDE2000 entre deux couleurs. Les vues sont simulées par calcul, avec les matrices de Machado, Oliveira et Fernandes.

| Vue | Entre deux couleurs quelconques, jour | Entre deux voisines, jour | Entre deux couleurs quelconques, nuit |
|---|---|---|---|
| Normale | 13,1 | 40,2 | 13,1 |
| Sans rouge | 11,9 | 21,7 | 10,8 |
| Sans vert | 13,7 | 31,3 | 12,8 |
| Sans bleu | 13,7 | 44,7 | 13,7 |
| Photocopie grise | 8,4 | 28,2 | 8,4 |

L'ordre compte : il fait alterner foncé et clair. La paire la plus proche est Banquise et Dégel, placées en 4 et en 6. En gris, c'est Fjord et Galet, en 3 et en 5. Aucune personne daltonienne n'a fait l'essai.

### Thème Power BI

Noms des réglages vérifiés dans la [documentation de Microsoft](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom). Thème **non essayé** dans Power BI. `police.md` en donne une version courte, avec les mêmes six couleurs.

```json
{
  "name": "Les cents billions, jour",
  "dataColors": ["#1C1819", "#E26C94", "#0C4F66", "#BBD8E3", "#685F62", "#74B8DB"],
  "good": "#0C4F66", "neutral": "#BBD8E3", "bad": "#E26C94",
  "minimum": "#FBE3EA", "center": "#E26C94", "maximum": "#1C1819", "null": "#BBD8E3",
  "firstLevelElements": "#1C1819",
  "secondLevelElements": "#0C4F66",
  "thirdLevelElements": "#FBE3EA",
  "fourthLevelElements": "#685F62",
  "background": "#FFFFFF",
  "secondaryBackground": "#BBD8E3",
  "tableAccent": "#E26C94",
  "textClasses": {
    "callout": { "fontFace": "Franklin Gothic Medium", "fontSize": 40, "color": "#1C1819" },
    "title":   { "fontFace": "Franklin Gothic Medium", "fontSize": 16, "color": "#1C1819" },
    "header":  { "fontFace": "Franklin Gothic Medium", "fontSize": 13, "color": "#1C1819" },
    "label":   { "fontFace": "Calibri", "fontSize": 12, "color": "#1C1819" }
  }
}
```

```json
{
  "name": "Les cents billions, nuit",
  "dataColors": ["#FFFFFF", "#E26C94", "#0C4F66", "#BBD8E3", "#685F62", "#74B8DB"],
  "good": "#BBD8E3", "neutral": "#685F62", "bad": "#E26C94",
  "minimum": "#362E30", "center": "#E26C94", "maximum": "#FFFFFF", "null": "#685F62",
  "firstLevelElements": "#FFFFFF",
  "secondLevelElements": "#BBD8E3",
  "thirdLevelElements": "#362E30",
  "fourthLevelElements": "#BBD8E3",
  "background": "#1C1819",
  "secondaryBackground": "#362E30",
  "tableAccent": "#E26C94",
  "textClasses": {
    "callout": { "fontFace": "Franklin Gothic Medium", "fontSize": 40, "color": "#FFFFFF" },
    "title":   { "fontFace": "Franklin Gothic Medium", "fontSize": 16, "color": "#FFFFFF" },
    "header":  { "fontFace": "Franklin Gothic Medium", "fontSize": 13, "color": "#FFFFFF" },
    "label":   { "fontFace": "Calibri", "fontSize": 12, "color": "#FFFFFF" }
  }
}
```

- La Pivoine marque ce qui est **à regarder**, pas ce qui est mauvais. Toujours écrire le signe et le mot : « −12 %, à regarder ».
- Au-delà de six séries, regrouper dans « Autres ». Power BI inventerait sinon ses propres couleurs.
- Le carré de cent cases n'est probablement pas un visuel d'origine de Power BI : à vérifier avant de le promettre.

## Deux encres et un trou

La version idéale s'imprime avec un rose en ton direct et un noir. Le carré n'est pas imprimé : il est **découpé**. Il prend la couleur de ce qu'on pose dessous.

### CMJN de départ, THÉORIQUE

Calculé à partir des mesures publiques [FOGRA39](https://registry.color.org/cmyk-registry/chardata/FOGRA39L.txt) (papier couché) et [FOGRA52](https://registry.color.org/cmyk-registry/chardata/FOGRA52.txt) (papier non couché). Rien n'a été imprimé. L'écart se lit ainsi : sous 2, l'œil le voit peu.

| Couleur | Papier couché | Écart | Papier non couché | Écart |
|---|---|---|---|---|
| Pivoine | 0 / 73 / 13 / 0 | 1,8 | 0 / 84 / 3 / 0 | 1,9 |
| Buvard | 0 / 16 / 3 / 0 | 0,3 | 0 / 12 / 1 / 0 | 0,3 |
| Banquise | 31 / 6 / 10 / 0 | 0,3 | non calculé | |
| Fjord | 90 / 35 / 20 / 55 | 0,5 | non calculé | |
| Dégel | 55 / 13 / 8 / 0 | 1,1 | non calculé | |
| Encre, textes | 0 / 0 / 0 / 100 | | 0 / 0 / 0 / 100 | |

- Ne pas prendre la conversion automatique d'un logiciel sans la contrôler. La formule simple donne 0 / 52 / 20 / 0 pour la Pivoine : le rose sort délavé, avec un écart de 11,2.
- Chaque papier a son mélange. Le mélange du couché, imprimé sur du non couché, donne un écart de 4,1.
- Grand aplat d'Encre : le noir seul risque de paraître gris. Le mélange se règle avec l'imprimeur.

### Ce que l'impression fait perdre

- **Pivoine** : la plus fragile. Cinq points de magenta en plus ou en moins donnent déjà un écart de 2,5. Deux tirages peuvent donc différer.
- **Fjord** : il perdra sans doute de la profondeur sur papier non couché.
- **Buvard et Banquise** : des trames légères. Un petit défaut de presse les fait virer.
- **Galet et Fusain** : réservés à l'écran, aucun mélange proposé.

### Ton direct

Le prendre pour la Pivoine en priorité. **Je ne donne aucune référence, car je n'ai vu aucun nuancier réel.** À choisir sur papier, à la lumière du jour, au plus près de ces cibles (Lab, D50) :

| Pivoine | Fjord | Banquise | Encre |
|---|---|---|---|
| 61 / 50 / 1 | 31 / −14 / −19 | 84 / −8 / −9 | 9 / 2 / 0 |

Entre deux teintes, prendre la plus froide. La plus chaude tire vers le saumon.

### Papier et finitions

- Papier blanc neutre et mat, jamais crème.
- Carte de visite : carton épais, carré découpé. L'imprimeur doit confirmer la plus petite découpe possible.
- Autre voie : un carton rose teinté dans la masse, avec une seule encre noire.
- Le gaufrage à sec peut remplacer l'encre. Ni dorure, ni vernis brillant.

### Une seule couleur

Noir sur blanc, ou blanc sur noir, sans gris. Le carré reste le papier nu. Pour un tampon, une gravure ou un marquage de moins de 12 mm, prendre `petit.svg`.

## La place du client

La couleur du client entre dans le carré, **jamais sur les quatre signes**. Le reste du logo reste en Encre sur Blanc. Le texte posé dessus est Encre ou Blanc : on prend celui qui contraste le plus. La dernière section du nuancier le fait toute seule quand on glisse dans le carré.

## Ce que j'ai vu, corrigé, et ce qui reste

**Corrigé au fil des rendus**
1. La fenêtre de nuit tombait sur une zone vide, puis coupait des lignes à 390 et à 1100. Elle est recalée.
2. Les quatre vues daltoniennes se fondaient en une seule bande. Elles sont séparées.
3. Au téléphone, le carré central passait sous ses voisins et des codes se coupaient en deux.
4. Un filet blanc apparaissait au bord du carré découpé.

**Vérifié** : contrastes, simulations, polices chargées, rendus à 390, 1100, 1360 et 1440, ouverture en mouvement, bouton de nuit, clic dans le carré du client.

**Pas vérifié** : copie des codes au clic, flèches du clavier, Safari et Firefox, vrai téléphone, impression, import dans Power BI, contrôle automatique `regles-site` (commande non permise ici).

**Défauts du logo, non touchés**
- Vus seuls, les barres et le volume ressemblent à des pictogrammes d'interface. Il faut les couper en grand ou les accompagner de leur mot.
- En quatre couleurs, le carré se voit moins qu'en une seule.
- À 16 px, le point devient gris. Sous 12 mm, les huit pièces se séparent mal.

**Défauts de la palette**
- La Pivoine reste proche de Dribbble.
- Blanc et Pivoine n'atteignent que 3,08 : c'est juste assez pour un champ, pas pour un texte.
- L'Encre est presque celle de la piste 4 (écart 4,6).

**À mettre à jour si la piste est retenue** : `repartition.md` et les pièces du logo (`apercu.html`, `epreuves.html`, `note.md`) portent encore le bleu givré `#D3E7EE`. `specimen.html` et `police.md` suivent la palette finale.
