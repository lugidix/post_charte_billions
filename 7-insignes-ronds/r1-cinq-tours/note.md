# Piste 5 : « On lève les yeux »

**L'idée en une phrase** : cinq tours vues du trottoir ; la plus haute est le siège, les quatre autres sont ses filiales.

## Lien avec le nom et l'organisation
| Ce qu'on voit | Ce que ça dit |
|---|---|
| Une grande tour et quatre autres | 100 000 000 000 000 : un groupe de tête, quatre groupes de zéros |
| Quatre tours autour du siège | Les quatre domaines de l'agence |
| Cinq hauteurs qui montent d'un même cran | Une hiérarchie, des rangs |
| Des arêtes qui visent un seul point | Une seule équipe |
| Le regard levé | La puissance, et le cadrage des manhwas |

Dans `apercu.html`, la scène de rue utilise **les mêmes tracés** que l'emblème. Ce n'est pas une illustration ajoutée après coup.

## Fichiers
- `logo.svg` : au-dessus de 32 px. `petit.svg` : à 32 px et moins, et en broderie.
- `construction.svg` : grille, axe, point de fuite et hauteurs réels.
- `epreuves.png`, `apercu.html`, `apercu.png`, `insigne.js` (insignes et scène de rue).
- `reference.md`, `brief.md`, `esquisses/` (cinq planches et `choix.md`), `essais/` (les douze tours).

## Construction (rayon R = 500)
| Élément | Règle |
|---|---|
| Sol | Pentagone régulier, tourné de 9° pour que l'axe du siège monte à 45° |
| Point de fuite | R / 4 à droite du centre et R / 4 au-dessus |
| Arrêt des tours | À 1, 2, 3, 4 et 5 huitièmes de la distance au point de fuite |
| Rues | 62 au sol, réduites vers 16 au point de fuite |
| Placement | Boîte de 912 × 912 ; le poids calculé tombe à 1 unité du centre |

- **Il n'y a aucune courbe.** La consigne demandait de vraies courbes remplies. Ce sont de vraies formes remplies, mais une tour n'a que des droites. En ajouter aurait été un décor.
- **Petite version** : rues à 104, tours un peu plus hautes, point de fuite plus près du centre, réglés à l'œil.

## Animation
Cinq pièces nommées : `filiale-1` (la plus basse) à `filiale-4`, puis `siege`. Chaque tour peut monter du sol vers le point de fuite, placé à 64,5 % et 35,5 % du carré. Le siège frappe en dernier, puis tout s'arrête.

## Les trois insignes de rang
**Noms proposés, non validés.** L'émail monte tour après tour. Le rang se lit donc aussi sans couleur.

| Rang | Tours en émail | Métal |
|---|---|---|
| Commit | 1 | Gris |
| Core | 3 | Or |
| Root | 5, siège compris | Or blanc |

## Comparaison avec l'emblème d'origine
Je m'appuie sur la description du directeur artistique. Je n'ai pas vu les images moi-même : **il doit faire ce contrôle côte à côte.**

| Trait | Emblème d'origine | Le nôtre | Écart |
|---|---|---|---|
| Contour | Rond, double bord | Pentagone penché, sans bord | Total |
| Pièces | Trois anneaux égaux | Cinq façades pleines, toutes différentes | Total |
| Disposition | En triangle | Autour d'un point décentré | Net |
| Caractères | Un par anneau | Aucun | Total |
| Points | Deux par anneau, quatre au centre | Aucun | Total |
| Centre | Quatre points | Un vide, le ciel | Net |
| Lignes | Courbes | Droites | Total |
| Insigne | Émail noir et métal | Émail noir et métal | **Proche**, c'est voulu |
| Filets de l'insigne | Double bord | Double filet dans un biseau | **Proche**, imposé par la fiche |
| Rangs | Uni, or, or blanc, noir | Gris, or, or blanc, et nombre de tours | **Proche** |

**Un juge peut-il les confondre ?** À mon avis, non pour l'emblème seul. Le risque restant porte sur l'ensemble : émail noir, ordre des métaux, nom et récit réunis. Pour l'abaisser, changer l'ordre des métaux suffit, puisque le nombre de tours donne déjà le rang. Ne jamais écrire « officiel », ni citer la série dans une publicité. **Avis d'un conseil en propriété intellectuelle nécessaire avant usage.**

## Ressemblances cherchées
| Marque | Ce qui se ressemble | Ce qui diffère | Risque |
|---|---|---|---|
| **Pentastar de Chrysler** ([The News Wheel](https://thenewswheel.com/?p=109042)) | Un pentagone coupé en cinq, une étoile dans le vide | Cinq triangles et une étoile centrée ; chez nous cinq hauteurs, un vide décentré, un contour penché | **Moyen, à contrôler en premier** |
| **Pentagon**, services de vente en ligne ([VGROUP](https://www.vgroup.com/realignment-of-brand-name-identity-and-marcoms/)) | Un pentagone irrégulier, un métier voisin | Dessin non vu | **À contrôler** |
| **World Trade Center** ([Fast Company](https://www.fastcompany.com/3034384/the-world-trade-center-has-a-new-very-confusing-logo), page refusée, lu en résumé) | Cinq barres pour cinq tours | Des barres, pas un pentagone | Faible |
| **Modèle Adobe Stock** ([recherche](https://stock.adobe.com/search/images?k=pentagon+logo), page refusée, lu en résumé) | Un pentagone noir en cinq segments | Dessin non vu | À contrôler |

La recherche s'est faite par mots, pas par image. **L'antériorité reste à vérifier** (INPI, EUIPO, OMPI), avec une recherche par image.

## Ce qu'un inconnu pourrait lire
- **Une pierre taillée, un insigne** : très probable, et bienvenu.
- **Un diaphragme d'appareil photo** : possible. Les hauteurs inégales l'atténuent.
- **Une étoile, ou une silhouette qui saute, dans le vide** : possible, surtout en petit.
- **Des tours vues d'en bas** : évident après la scène de rue, moins sûr sans elle.

Aucun test n'a été fait auprès de personnes extérieures.

## Défauts restants
1. **L'emblème seul ne dit pas « Lookism ».** Un connaisseur y pensera grâce au nom, à l'insigne et aux rangs réunis. C'est le prix d'une marque utilisable en commerce.
2. **Le nom ne se lit pas dans le signe.** Il faut l'écrire à côté.
3. **Les pointes sont vives** : en broderie ou en découpe, prendre `petit.svg`.
4. **À 16 px**, on compte encore cinq pièces, mais les hauteurs ne se voient plus.
5. **Gravure, carte et broderie** sont des simulations à l'écran.
6. **`reference.md` et `brief.md`** ont été mis au propre après les dessins ; la recherche, elle, a bien été faite avant.
7. **Contrôle automatique de la page non lancé** : seul l'outil de rendu était autorisé. Vérifié à l'œil à 1 600 et 390 px.

## Polices et couleurs
Le signe n'utilise aucune police. L'aperçu emploie Sofia Sans Extra Condensed et Golos Text, vues chargées au rendu. Licence OFL 1.1 lue sur Fontsource ([Sofia Sans](https://fontsource.org/fonts/sofia-sans-extra-condensed), [Golos Text](https://fontsource.org/fonts/golos-text)). Les couleurs sont celles de la fiche. L'or reste réservé au rang.
