# Piste 3 : le nom dessiné, version définitive

## Le geste, en cinq mots
**Un cent retourné fait billions.**

Le c de « cents », avec sa goutte, fait un demi-tour, s'accroche à un l et devient le b de « billions ». C'est le même tracé, tourné de 180° au point près.

## Pourquoi il appartient à ce nom
- **Le nom** : le c vaut cent, et « cents » commence par un c. Une lettre du deuxième mot construit la première du troisième.
- **L'histoire** : à Rome, 500 s'écrivait avec un I suivi d'un c retourné (IↃ). Chaque Ↄ ajouté à droite multipliait par dix : IↃↃ vaut 5 000 ([Wikipédia, chiffres romains](https://en.wikipedia.org/wiki/Roman_numerals)). Notre b est un trait et un c retourné. C'est une anecdote à raconter ; le logo se comprend sans elle.
- **Le métier** : une équipe qui retourne le problème.

**Ce que lit un inconnu** : « Les cents billions », tout de suite. Puis il remarque la goutte au pied du b, et la retrouve en haut du c. Le signe seul se lit b ; il ne dit pas le nom à lui tout seul.

## Verdict face à la version 1
La version définitive est meilleure, la version 1 est remplacée. On le voit dans `epreuves.png` : elle tient mieux au flou, à 24 px et de loin, et son b seul se reconnaît. La version 1 reste plus légère et plus discrète ; elle est gardée dans `versions/v1/`.

| Reproche du directeur artistique | Réponse |
|---|---|
| Trop sage, mince | Fût de 0,25 fois la hauteur des petites lettres, contre 0,165 |
| On voit la police d'origine | Aucun contour de police : toutes les lettres sont construites sur une grille |
| Le geste ne se remarque pas | La goutte apparaît deux fois, en haut du c et en bas du b |
| Le b se lit presque h | Goutte rapprochée du fût (vide de 3u à 1u), bas de la panse épaissi (2u à 2,5u) |
| Le t penche et paraît étroit | Fût droit jusqu'en haut, même coupe que le b et le l, barre et crosse élargies |
| Le s est raide au milieu | Épine redessinée, elle ondule d'un seul mouvement |
| Espace entre les mots trop large | Réduit d'un tiers environ : 116 unités ajoutées au lieu de 170 |
| « ill » et « li » inégaux | Même blanc de 12u entre les fûts, 12,5u avant le i pour compenser son drapeau |

## Construction (`construction.svg`)
Le module u vaut 13 unités. Tout ce qui est montré a servi au dessin.

- **Hauteurs** : petites lettres 36u, capitale 52u, montantes 60u. Les ronds débordent de 1u.
- **Épaisseurs** : fût 9u, ronds 10u, traits fins 2u (2,5u au bout du c). Bouts des pieds et des lames : 1u.
- **Ronds** : le c, le o et la panse du b partagent un cercle de 38u.
- **Goutte** : un cercle de 10u, le même que le point du i. Une ellipse de 30u sur 17u la relie au grand cercle sans cassure.
- **b** : le c entre de 1u dans le fût ; la goutte s'arrête à 1u du fût.
- **Attaques** : une seule pente, 5 pour 13, sur b, i, l, n et t.
- **Blancs** : 12u entre deux fûts, comme à l'intérieur du n ; 9u entre un fût et un rond.

### Approche, paire par paire
Un calcul donne le même blanc moyen, puis l'œil corrige. Distance entre les origines des deux lettres, en unités :

| Paire | Distance | Correction | Paire | Distance | Correction |
|---|---|---|---|---|---|
| L e | 544 | −6 | b i | 691 | −16 |
| e s | 522 | −8 | i l | 273 | −22 |
| s · c | 541 | 0 | l l | 274 | −22 |
| c e | 526 | −4 | l i | 281 | −16 |
| e n | 495 | −6 | i o | 298 | −14 |
| n t | 537 | −6 | o n | 546 | −18 |
| t s | 390 | 0 | n s | 562 | −22 |
| s · b | 521 | 0 | | | |

### `petit.svg`, de 16 à 32 px
Redessiné, pas réduit : fût plus gras, goutte plus petite et plus basse, bas de la panse épaissi. À 16 px, le fût occupe exactement 3 pixels, et le haut de la panse tombe sur une ligne entière.

## Quel fichier pour quelle taille
| Usage | Fichier |
|---|---|
| Nom, dès 16 px de haut (environ 150 px de large) | `logo.svg` |
| Signe seul, dès 48 px | le groupe `billions-b` de `logo.svg` |
| Signe seul, de 16 à 32 px | `petit.svg` |

## Esquisses et tours
Onze idées dessinées avec le même alphabet, avec la raison du choix ou du rejet : `esquisses/esquisses.png`.

| Tour (`atelier/`) | Défaut vu | Correction |
|---|---|---|
| 0 | Bosse au raccord de la goutte | Raccord par un quart d'ellipse |
| 1 | Un peu mince ; pied du b coupé net | Graisse rendue réglable ; demi-pied à gauche |
| 2 | Quatre graisses comparées : 10u et 11u bouchent les blancs | 9u retenu |
| 3 | b proche d'un h, t encoché, épine du s trop lourde | Vide réduit, t et s redessinés |
| 4 | « illi » plus aéré que l'intérieur du n ; bas du b trop fin en petit | Blancs réglés à 12u ; bas de la panse épaissi |
| 5 | Signe réduit encore un peu « h » à 16 px | Goutte abaissée, bas à 3 unités sur 32 |
| 6 | Cinq signes réduits comparés à la loupe ; bord gauche rogné | Le deuxième retenu, col adouci, marge ajoutée |

## Marques ressemblantes
| Marque ou signe | Ce qui rapproche | Risque estimé |
|---|---|---|
| [Beats](https://logos-world.net/beats-logo/) | Un b minuscule comme symbole. Le leur est géométrique, sans empattement, blanc dans un disque rouge. | Faible pour le dessin ; à contrôler, car c'est aussi de la technologie |
| [Bioiatriki, signalé par Rebrand Log](https://rebrandlog.com/) | Nouveau symbole en b minuscule, octobre 2026. Dessin non vu. | À contrôler |
| [Monogramme CB en vente](https://logofarmers.com/product/cb-monogram-logo/) | Associe un C et un B. Décrit comme géométrique et anguleux ; image non vue. | Faible |
| [Le bémol ♭](https://en.wikipedia.org/wiki/Flat_(music)) | C'est un b minuscule stylisé. Le nôtre a un drapeau, un pied et une goutte. | Faible |
| [Les Cents Ciels](https://www.doitinparis.com/fr/les-cents-ciels-le-hammam-digne-dun-palais-oriental-14455) (hammam) | Mêmes premiers mots. Page ouverte pour la version 1, pas rouverte. | À contrôler pour le nom |

- **La goutte seule n'est pas à nous** : on la trouve dans des caractères comme Bodoni et Clarendon ([Wikipédia, terminaisons](https://en.wikipedia.org/wiki/Stroke_ending)). Ce qui est propre au logo, c'est la même forme dans le c et, retournée, dans le b.
- Aucune marque trouvée avec ce b. **Ce n'est pas une preuve** : la recherche s'est faite par mots, pas par image, et plusieurs pages étaient fermées ou vides (Justia, Scale Branding, Dribbble).
- **Les bases INPI et EUIPO n'ont pas été consultées.** À faire avant tout dépôt ou usage public, pour le nom et pour le signe.

## Limites connues
1. **Le vide entre la goutte et le fût disparaît** quand le nom fait moins de 60 px de haut. On lit alors un b fermé, avec un point au pied : la lecture y gagne, l'idée devient plus discrète.
2. **Petite gravure** : sur un nom de 60 mm de large, ce vide mesure 0,11 mm et les bouts des pieds aussi. Faire un essai avant de graver sous 110 mm.
3. **Aucun essai réel** : gravure, impression et vue de loin sont simulées à l'écran.
4. **Le signe est un b, pas L, C et B.** Il lui faudra le nom à côté tant que la marque n'est pas connue.
5. **Titres en Young Serif** : elle est encore plus grasse que le nom. Garder autour du nom le vide prévu par `repartition.md`.

**Orthographe** : l'usage courant écrit « cent billions », sans s à « cent » (règle non vérifiée en ligne ici). Le nom est gardé tel que demandé ; à confirmer avant de graver ou de déposer.

## Fichiers
`logo.svg`, `petit.svg`, `construction.svg`, `epreuves.png`, `apercu.html` et `apercu.png`, `brief.md`, `esquisses/`, `versions/v1/`. `atelier/` contient les sources (`lettres.js`, `dessin.js`, `petit.js`), les tours et la page des épreuves ; `essais/` est l'atelier de la version 1.
