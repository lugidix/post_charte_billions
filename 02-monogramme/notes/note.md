# Piste 1 : monogramme L, C, B, version 2 définitive

**Avis : la version 2 remplace la version 1.** Elle se lit plus vite, et le signe cent se voit tout de suite. La version 1 est gardée dans `versions/v1/`.

## L'idée

Une seule barre, trois lettres. Le fût du L barre le C et fait le signe cent (¢). Le B s'appuie sur ce même fût. Le C passe derrière la barre en haut, puis devant en bas : c'est la tresse.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `logo.svg` | Le signe, à partir de 48 px |
| `petit.svg` | Le signe à 32 px et moins |
| `construction.svg` | Module, axes, tangentes et épaisseurs |
| `epreuves.png` | Neuf épreuves, à côté de la version 1 |
| `apercu.html`, `apercu.png` | Le signe avec les polices et les couleurs de la piste |
| `charte.html` | La charte complète. Elle se lit seule |
| `etoffe.js` | La toile, la tresse et la soie, pour les autres pages. À garder à côté d'elles |
| `croise.md` | Ce qui a changé après la comparaison des quatre pistes |
| `brief.md`, `esquisses/`, `construction/` | Le chemin suivi |

## Réponses à l'avis du directeur artistique

| Demande | Tour 4 | Version livrée |
|---|---|---|
| B un rien plus grand | 348 de haut | 371 de haut |
| B mieux centré | Milieu à 508, soit 17 sous le milieu du blanc du C | Milieu à 500,5, soit 14 sous ce milieu et 7 au-dessus de celui de la bouche |
| Yeux du B plus ouverts à 32 px | 10,4 et 13,7 pixels carrés | 22,8 et 26,2 pixels carrés |
| Écart franc entre le C et le bout du pied | 114 | 140, soit 5 modules |
| Petite version à 16 px | Le B se bouche | Traits calés sur la grille de pixels, B ouvert |
| Finesse, pas de casquette de sport | Empattements de 28, encre 36,7 % | Empattements de 21, plus longs, encre 33 % |

**La casquette de sport.** Les plus gros traits sont cinq fois plus épais que les plus fins (105 contre 21). Dans la version 1, c'était quatre fois. Les empattements sont longs, fins et raccordés par une courbe souple. À côté d'Ortica, le signe a l'air d'appartenir à un livre plutôt qu'à un maillot. C'est mon jugement à l'œil : aucun lecteur extérieur ne l'a confirmé.

## Mesures du grand logo

Le module vaut 28 et la hauteur 36 modules. Les cotes sont des multiples de 7, un quart de module. Les tangentes des courbes sont réglées à l'œil.

| Point | Version 1 | Version livrée |
|---|---|---|
| Taille du dessin | 764 × 1 000 | 805 × 1 008 |
| Fût du L | 112, coupé en haut | 105, entier en haut |
| Dos du C | 116 | 112 |
| Bas du C, puis son bout | 56 puis 32 | 56 puis 42 |
| Pleins du B | 106 et 112 | 63 et 70 |
| Traits fins | 28 | 21 ; haut du C : 28 |
| Blancs de croisement | 28 | 28 aux quatre passages, mesurés |
| Du B au C, au plus près | Le C coupe le B | 112, soit 4 modules |

La barre dépasse le C de 140 en haut et de 147 en bas. Aucun cercle n'a servi à dessiner : les ronds de `construction.svg` mesurent seulement les épaisseurs.

## Petite version

`petit.svg` mesure 882 × 1 008, soit 14 × 16 pixels à 16 px. Un pixel vaut 63 unités.

- Le fût fait deux pixels, les empattements un pixel.
- Le C est plus large, pour laisser de la place au B.
- La tresse est gardée. J'ai essayé de faire passer le fût devant partout : le L gagne un peu, mais l'idée se perd.

**Usage conseillé** : `petit.svg` à 32 px et moins, `logo.svg` à partir de 48 px. Entre les deux, choisir à l'œil. Laisser autour du signe un vide d'un tiers de sa hauteur. Le vide de 4 modules, un neuvième de la hauteur, est réservé à l'icône d'application : c'est la règle de `charte.html`.

## Esquisses : vingt dessins, une ligne chacun

Première planche (`esquisses/planche-1.png`) :

1. Une barre, trois lettres : **retenue**, le ¢ et les trois lettres se lisent.
2. B posé sur le pied : ¢ très net, mais le B devient une lettre à part.
3. Le C accroche le B : belle chaîne, trop chargée en petit.
4. Trois tailles en escalier : la silhouette penche.
5. Le C dans le chas du L : illisible en petit.
6. Le B sort par la bouche du C : le ¢ disparaît.
7. B en deux pleins sans déliés : on lit un 3.
8. C à deux becs : le bas droit se charge.
9. B en blanc dans le L : original, repris au tour suivant.
10. Chaîne de même hauteur : trop de verticales.
11. B hors du C : il ferme la bouche du C.
12. B jusqu'au pied : retour à la lecture en R.

Deuxième planche (`esquisses/planche-2.png`) :

13. A1, B léger et barre centrée : **base de la version livrée**.
14. A2, C plus grand : le haut du L devient trop court.
15. B1, le C accroche un B rond : le B et le pied se gênent.
16. B2, le B passe sur le C : le C perd son bout.
17. C1, deux yeux percés dans le fût : fort, mais le fût devient lourd.
18. C2, yeux plus hauts : le milieu de la barre se vide.
19. C3, B blanc à empattements : l'air d'une étiquette.
20. C4, fût renflé en B : le L n'est plus droit.

## Tours : rendre, regarder, corriger

| Tour | Constat | Correction |
|---|---|---|
| 1 | B percé : le ¢ apparaît, le fût est lourd | Trois largeurs de fût comparées |
| 2 | B accroché, même squelette : plus fin | Les deux restent en course |
| 3 | Flouté, le B percé vide le milieu de la barre | B accroché retenu |
| 4 | Vraies courbes ; principe validé par le directeur artistique | Finesse, B et pied à reprendre |
| 5 | Empattements courts et épais | Traits fins de 28 à 21, congés plus longs, fût de 118 à 105 |
| 6 et 7 | À 16 px, le B se bouche | Petite version redessinée sur 14 × 16 pixels |
| 8 | Petit accident en haut du bec du C ; bas du petit C flou | Sommets du C cachés derrière le fût ; bas du petit C descendu de 10 |

Le contrôle de courbure (`construction/controle-courbes.png`) ne montre aucune cassure sur le C.

## Ce qu'un inconnu lirait

D'abord un C barré, puis un L à cause du pied, puis le B. L'ordre L, C, B n'est pas garanti : la lecture « C, L, B » reste possible, car le C est la lettre la plus à gauche. C'est ma lecture à froid, sans test auprès d'autres personnes.

## Polices et couleurs de l'aperçu

- Le monogramme est dessiné à la main, sans aucune police.
- Le nom est en Ortica Linear, le texte en Apfel Grotezk. Les deux polices sont bien chargées au rendu. Licence SIL Open Font, lue sur les pages [Ortica](https://www.collletttivo.it/typefaces/ortica) et [Apfel Grotezk](https://www.collletttivo.it/typefaces/apfel-grotezk).
- Nuit #0A1730, Givre #E6EBF5, un seul filet de cuivre #D48257, sous le nom.
- La tresse à droite est dessinée par `etoffe.js`, sans image.

## Marques ressemblantes, recherche refaite sur la forme finale

Je n'ai lu que le texte des pages, jamais leurs images : **la ressemblance visuelle n'est pas vérifiée.**

| Marque | Page | Risque estimé |
|---|---|---|
| « LCB », cosmétiques, de Francelle Daly : marque britannique enregistrée, notée figurative | ouverte : https://www.trademarkelite.com/uk/trademark/trademark-detail/UK00916562191/LCB | **À vérifier en premier** : mêmes lettres, autre métier, dessin non décrit |
| « LCB », même marque aux États-Unis | page refusée (erreur 403) : https://trademarks.justia.com/866/45/lcb-86645463.html | Non vérifié |
| LCB Bank, La Congolaise de Banque | pages non ouvertes (délai dépassé, puis trop de demandes) | Non vérifié : mêmes lettres, et le ¢ évoque l'argent |
| Monogrammes « CL / LC » vendus tout faits | ouvertes : https://creativemarket.com/pshuler/917080-CL-Monogram-LC-Monogram et https://creativemarket.com/pshuler/1279826-CL-Monogram-LC-Monogram | Moyen : un L et un C entrelacés existent déjà en modèle, sans B d'après le titre |
| Common Cents Fund, association | ouverte : https://percept.com.au/work/branding/common-cents/ | Faible : double C et ligne continue |
| Cardinals de Saint-Louis, « STL » | ouverte : https://www.toddradom.com/blog/cardinals-stl-logo-st-louis-todd-radom | Faible : autres lettres ; c'est l'air de casquette à éviter |

Je n'ai trouvé aucun logo L, C, B construit sur le signe cent. Cela ne prouve pas qu'il n'en existe pas. Les marques relevées pour la version 1 sont dans `versions/v1/note.md`.

**L'antériorité officielle reste à vérifier à l'INPI et à l'EUIPO**, pour le sigle comme pour le dessin.

## Limites restantes

- À 16 px, le bas du C reste gris et le L se sépare presque de son pied.
- Les traits fins font un pixel à 48 px. En broderie ou en gravure de moins de 2 cm, essayer d'abord `petit.svg`.
- Le gaufrage et la gravure sont simulés à l'écran : aucun essai réel n'a été fait.
- La forme reste un monogramme classique. Sa force vient du ¢, pas d'une nouveauté de dessin.
