# Piste 2 : « le cent fendu »

## L'idée en une phrase

Un cent, tranché dans la masse : une grande forme en C, fendue de haut en bas, et le signe ¢ apparaît dans le vide.

## Le lien avec le nom et l'organisation

| Ce qu'on voit | Ce que ça dit |
|---|---|
| Une masse en C | L'initiale de « cents », et le nombre 100 en chiffres romains |
| La fente qui la traverse | La barre du ¢ ; le verbe de la piste, trancher |
| Une forme large, pleine, à sommets pointus | L'ampleur des « billions », la puissance |
| Un dos et deux lames lus d'un coup | Des spécialités, une seule équipe |

- **Se lit sans aide, à mon avis** : le C, puis la barre.
- **Ne se lit pas seul** : « billions ». Il faut le nom à côté.
- **Limite** : aucun test n'a été fait auprès de personnes extérieures. L'euro emploie d'ordinaire un simple « c » ([Cent, Wikipédia](https://en.wikipedia.org/wiki/Cent_(currency))). En France, une partie du public verra donc un C taillé, sans penser au ¢.

## Version 1 ou version 2 ?

**La version 2 est meilleure, sans hésiter.** Elle se lit plus vite, tient mieux floue et à 16 px, et ne rappelle plus Chanel. Voir `epreuves.png`. La version 1 reste dans `versions/v1/`.

## Fichiers

- `logo.svg` : dès 48 px à l'écran, dès 14 mm imprimé (la fente fait alors 0,26 mm au sommet).
- `petit.svg` : sous 48 px ou sous 14 mm. Fente plus large, dessin recalé sur les pixels.
- `construction.svg` : grille, axes, points et poignées réels.
- `epreuves.png`, `apercu.html`, `apercu.png`, `brief.md`.
- `esquisses/` : six planches, et `choix.md` pour les raisons. `essais/` : les tours et les scripts.

## Construction

1 module (u) = 40 unités. **Aucun cercle n'a servi** : ce sont des courbes de Bézier, d'où l'absence de cercle dans `construction.svg`. La forme compte 12 points.

| Élément | Mesure |
|---|---|
| Hauteur × largeur | 32 × 29 u |
| Dos | 8 u |
| Bras, contre la fente | 8 u |
| Blanc intérieur | 16 u de haut |
| Ouverture entre les pointes | 10 u |
| Fente | 0,6 u au sommet, 3,5 u contre le blanc |
| Pente des sommets | 19°, la même des deux côtés |

**Corrections optiques** : la forme est décalée de 20 unités vers la droite dans son carré, car le dos pèse à gauche. La fente tombe exactement sur l'axe du carré : elle peut donc suivre l'axe des pages.

**Petite version** : à 16 px, le dos fait 4 px, la fente 1 px net, les bras 4 px. À 24 px, un bord de la fente est légèrement gris.

## Les tours de correction

| Tour | Défaut vu à l'image | Correction |
|---|---|---|
| 1 | Pointes trop refermées : une pince de crabe | Ouverture portée de 8 à 10 u |
| 2 | Silhouette tassée | Hauteur portée de 30 à 32 u |
| 3 | Contre-courbe sous la pointe, virage serré du blanc (vus au peigne de courbure) | Poignées réglées ; courbe d'un seul sens |
| 4 | Un blanc trop rond donne un croissant de lune | Fond du blanc plus droit ; fente élargie |
| 5 | À 16 px, la fente tombe entre deux pixels | Petite version décalée d'un demi-pixel |
| 6 | Contrôle en grand, au pixel, sur support | Rien à reprendre dans la forme |

## Ce qu'un inconnu pourrait lire

| Lecture | Avis |
|---|---|
| Un C, un ¢ | C'est le but |
| Une aiguille de boussole, dans le vide | Possible, sans gêne pour une agence qui guide |
| Un croissant | Faible. Un croissant est fait de deux arcs qui se rejoignent en deux cornes ([Wikipédia](https://en.wikipedia.org/wiki/Crescent)). Ici, les bras restent épais jusqu'à la fente |
| Une pince ou un bec | Résiduel, surtout si on ne regarde que les deux lames |

## Ressemblances trouvées

| Marque ou signe | Ce qui se ressemble | Ce qui diffère | Risque |
|---|---|---|---|
| **C COMPASS REAL ESTATE**, marque américaine, immobilier. Un C fait de trois triangles, vers le haut, le bas et la gauche, avec une flèche. [Fiche](https://trademarks.justia.com/866/67/c-compass-real-86667884.html) **refusée à l'ouverture**, description lue dans le moteur de recherche | Un C en morceaux, à pointes, avec une idée de boussole | Triangles et flèche contre courbes et fente (dessin non vu) | **Moyen, à contrôler en premier** |
| **CENT, INC.**, demande américaine de 2025, logiciels. Le mot CENT avec un ¢ à la place du C. [Fiche](https://trademarks.justia.com/990/61/cent-99061263.html) **refusée à l'ouverture**, même remarque | Le ¢, et un métier voisin | Un mot entier, pas un emblème (dessin non vu) | **Moyen, à contrôler** |
| **« Wishbone C »** : Chicago Bears, Cincinnati Reds ([Wikipédia](https://en.wikipedia.org/wiki/Wishbone-C)) | Un C massif et pointu | Le leur est pincé au milieu du dos, sans fente | Faible à moyen |
| **Cleveland Guardians** ([SportsLogos](https://www.sportslogos.net/logos/view/680443422022/Cleveland_Guardians/2022/Cap_Logo)) | Un C de caractère, seul | Rouge bordé de blanc, lié à un pont, sans fente décrite | Faible à moyen |
| **Carrefour** ([Design Your Way](https://www.designyourway.net/blog/carrefour-logo/)) | Une lettre C et un jeu de vide | Chez eux, le C est le vide entre deux flèches | Faible |
| **Cedi ghanéen**, souvent écrit GH¢ ([Wikipédia](https://en.wikipedia.org/wiki/Ghanaian_cedi)) | Un C barré | Une monnaie, barre pleine (dessin non vérifié) | Faible à moyen en Afrique de l'Ouest |

Une [galerie de logos en C](https://www.logofav.com/letter/letter-c-logo-examples) a aussi été ouverte : ses descriptions ne citent aucun C fendu ni signe cent. Ce sont des textes, pas une comparaison d'images. La recherche n'a pas fait ressortir de parti, d'armée ou de culte au même signe.

**L'antériorité officielle reste à vérifier** (INPI, EUIPO, OMPI), avec un conseil en propriété industrielle et une recherche par image, avant tout dépôt.

## Défauts restants

1. **Les pistes 1 et 4 parlent aussi du ¢.** La masse et la coupe séparent nettement celle-ci, mais l'idée est voisine.
2. **La forme est en trois pièces**, un dos et deux lames. C'est pratique en découpe ou en pochoir, mais elles doivent toujours bouger ensemble.
3. **Le ¢ peut évoquer la finance.**
4. **Les deux pointes sont fines** : en broderie, prendre `petit.svg`.
5. **À 16 px, la fente n'est plus effilée** : on voit un C coupé.

## Règles d'usage

- Toujours droit. Couché, il devient un masque.
- Jamais dans un rond : il deviendrait une pièce.
- Jamais de contour, jamais la fente remplie d'une autre couleur.
- En animation, l'emblème peut s'ouvrir depuis sa fente.

## Police et couleurs

L'emblème n'utilise aucune police. Le nom, dans l'aperçu, est en Geologica 900, axe SHRP à 100, chargée depuis le CDN et contrôlée au rendu ([licence OFL 1.1](https://fontsource.org/fonts/geologica/about), lien repris de `repartition.md`). Les couleurs de l'aperçu sont celles réservées à la piste 2.
