# Couleurs

Un seul fil noir, plus ou moins serré, fait tous les gris. Un bout de fil fuchsine montre où la main avance.

## Les huit couleurs

| Nom | Rôle | HEX | RVB | OKLCH | Dosage, en repère |
|---|---|---|---|---|---|
| **Feuille** | Fond | #FFFFFF | 255 255 255 | 1 0 0 | 90 % ou plus |
| **Mine** | Trait, texte, symbole ; fond de nuit | #0B0B0B | 11 11 11 | 0.150 0 0 | 5 à 8 % |
| **Cote** | Légendes, mesures | #5E5E5E | 94 94 94 | 0.482 0 0 | 1 % |
| **Carreau** | Quadrillage seulement | #D4D4D4 | 212 212 212 | 0.870 0 0 | 1 % |
| **Fuchsine** | Le bout de fil en cours | #BC0089 | 188 0 137 | 0.530 0.226 345 | 360 px de fil par écran |
| **Cote de nuit** | Légendes sur Mine | #9E9E9E | 158 158 158 | 0.699 0 0 | 1 % |
| **Carreau de nuit** | Quadrillage sur Mine | #2E2E2E | 46 46 46 | 0.301 0 0 | 1 % |
| **Fuchsine de nuit** | Le même fil sur Mine | #FF53C2 | 255 83 194 | 0.710 0.233 345 | 360 px de fil par écran |

Les pourcentages sont des cibles, pas des mesures.

### Pourquoi ces choix
- **Des gris sans teinte.** Ils s'impriment avec la seule encre noire et ne jurent avec aucune couleur de client.
- **La fuchsine se compte en longueur.** 360 px de fil sur un écran de 1440 × 900 font 0,04 % de la surface.
- **La nuit garde la même teinte**, 345. Seule la clarté monte.

### Règles de la fuchsine
1. Un seul endroit par écran, toujours en trait de 1,5 px.
2. Jamais un fond, un titre, un texte, un bouton plein ou le logo.
3. Dans un graphique, elle prend toute la courbe à lire.
4. Au survol d'un bouton, elle quitte le dessin et retrace le contour.
5. Seule exception : l'échantillon du nuancier, qui se resserre jusqu'à la couleur pleine.

### Version sombre

| Rôle | Jour | Nuit |
|---|---|---|
| Fond | Feuille | Mine |
| Trait, texte, symbole | Mine | Feuille |
| Légendes | Cote | Cote de nuit |
| Quadrillage | Carreau | Carreau de nuit |
| Fil en cours | Fuchsine | Fuchsine de nuit |

## Contrastes calculés

Arrondis vers le bas. Repères : 4,5 pour un texte, 3 pour un trait.

### Paires permises

| Paire | Contraste | Usage |
|---|---|---|
| Mine sur Feuille, et l'inverse | 19,68 | Tous les textes |
| Mine sur Carreau | 13,27 | Texte sur le quadrillage |
| Cote de nuit sur Mine | 7,34 | Légendes, dès 14 px |
| Fuchsine de nuit sur Mine | 6,81 | Le fil seulement |
| Cote sur Feuille | 6,48 | Légendes, dès 14 px |
| Fuchsine sur Feuille | 6,00 | Le fil seulement |
| Carreau sur Feuille | 1,48 | Quadrillage, jamais une information |
| Carreau de nuit sur Mine | 1,44 | Quadrillage, jamais une information |

### Paires interdites

| Paire | Contraste | À la place |
|---|---|---|
| Fuchsine sur Mine | 3,27 | Fuchsine de nuit |
| Cote sur Mine | 3,03 | Cote de nuit |
| Fuchsine de nuit sur Feuille | 2,88 | Fuchsine |
| Cote de nuit sur Feuille | 2,67 | Cote |
| Fuchsine contre Cote | 1,08 | Les séparer : même clarté |
| Fuchsine de nuit contre Cote de nuit | 1,07 | Les séparer : même clarté |

Comme la fuchsine et la cote ont la même clarté, la couleur ne porte jamais seule une information. Une étiquette l'accompagne toujours.

### Le logo

| Logo | Fond | Contraste | Usage |
|---|---|---|---|
| Mine | Feuille | 19,68 | La version principale |
| Feuille | Mine | 19,68 | Fond noir |
| Cote | Feuille | 6,48 | Pied de document |
| Cote de nuit | Mine | 7,34 | Pied d'écran sombre |

- **Jamais** en fuchsine, en carreau, en dégradé ou en deux couleurs.
- **Sur la couleur d'un client** : prendre Mine ou Feuille, selon ce qui contraste le plus. Le meilleur des deux atteint toujours 4,4.
- **Près d'un montant** : le symbole porte toujours le nom.

## Graphiques et Power BI

La clarté distingue les séries, pas la teinte. Les gris portent des noms de mines de crayon, du plus gras (2B) au plus sec (4H).

| Ordre | Nom | HEX | Contraste sur blanc | Trait dans nos documents |
|---|---|---|---|---|
| 1 | Mine | #0B0B0B | 19,68 | plein |
| 2 | Mine HB | #808080 | 3,94 | tirets |
| 3 | Mine 2B | #343434 | 12,44 | pointillé |
| 4 | Mine 2H | #A2A2A2 | 2,55 | plein, avec étiquette |
| 5 | Mine 4H | #CCCCCC | 1,60 | tirets longs, avec étiquette |
| 6 | Fuchsine | #BC0089 | 6,00 | plein, la série à lire |

**Daltonisme.** Le plus petit écart entre deux séries est de **11,4** (ΔE 2000), entre 2H et 4H. Il reste le même en vision normale, protanopie, deutéranopie, tritanopie et photocopie. Simulation : [modèle de Machado](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html), au degré le plus fort. Aucun essai avec de vraies personnes.

**Emploi**
- La fuchsine est la dernière de la liste, exprès : avec cinq séries ou moins, Power BI ne la prend pas seul. Nous la posons à la main.
- Au-delà de cinq séries grises, regrouper dans « Autres », en Mine 4H.
- 2H et 4H sont pâles : toujours une étiquette au bout de la courbe, ou un contour Mine sur les barres.
- Dans Power BI, les barres restent pleines. C'est la seule exception à l'interdiction de remplir une forme.
- Près d'un montant, le rapport montre le symbole avec le nom.

**Fond noir** : #FFFFFF, #777777, #BFBFBF, #595959, #383838, puis #FF53C2. Écart minimal : 11,2.

### Thème à importer
Fichier : [theme-le-fil.json](../modeles/power-bi/theme-le-fil.json). Écrit d’après la documentation de Microsoft, pas encore essayé dans Power BI.

« Bad » est en fuchsine : elle veut dire « à regarder », pas « mauvais ».

## Impression

**Tout ce tableau est théorique.** Il est calculé à partir de mesures publiées : [FOGRA39](https://registry.color.org/cmyk-registry/chardata/FOGRA39L.txt) pour le papier couché, [FOGRA52](https://registry.color.org/cmyk-registry/chardata/FOGRA52.txt) pour le non couché. L'imprimeur le corrige avec son propre profil.

| Couleur | Couché | Non couché | Ce qui se perd |
|---|---|---|---|
| Mine, traits et textes | N 100 | N 100 | Noir moins profond qu'à l'écran, surtout sur non couché |
| Mine, grand aplat | C 60 M 45 J 45 N 100 | à fixer avec l'imprimeur | Jamais pour un trait fin : un décalage se verrait |
| Cote | N 76 | N 84 | Presque rien |
| Carreau | N 17 | N 12 | Trame de points : éviter les filets très fins |
| Fuchsine | C 27 M 100 | C 24 M 100 | Écart de 2,8 sur couché, de **9,2 sur non couché** : elle ternit |
| Fuchsine de nuit | ne pas imprimer | ne pas imprimer | Couleur d'écran ; un magenta tramé en reste à 7,9 au mieux |

- **Ton direct pour la fuchsine, dans tous les cas.** Une seule encre donne un fil net ; deux encres superposées peuvent se décaler.
- **Aucune référence n'est donnée**, car rien n'a été vu sur papier. À choisir sur un nuancier réel, couché et non couché, sous une lumière du jour normalisée. Cible : L\* 42,3, a\* 69,6, b\* −21,1 (D50). Refuser un ton qui tire vers le rose vif de Telekom.
- **Deux encres suffisent** : le noir et ce ton direct. Les gris sont du noir tramé.

### Papier et finitions
- **Courrier** : non couché, blanc franc, lisse. Ni crème, ni ivoire.
- **Carte de visite** : trois couches collées. Recto blanc, âme teintée fuchsine, verso noir teinté dans la masse. De face, elle est noire et blanche ; de côté, on voit le fil. Épaisseur et faisabilité à valider avec le fabricant.
- **Plus simple** : carte blanche, tranche colorée au ton direct.
- **Luxe discret** : symbole en creux sans encre, ou vernis brillant noir sur noir mat.
- **À éviter** : dorure et cuivre, pelliculage brillant sur toute la surface.
- **Fil imprimé** : 0,5 pt au minimum, à vérifier sur épreuve.

### Une seule couleur
Tampon, gravure, broderie ou fax : tout en Mine, ou dans la couleur de la matière. Le fil en cours devient alors un trait plein, et les autres passent en tirets.
