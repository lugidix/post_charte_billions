# 2. L'axe

**L'idée.** Quatre couronnes tournent, chacune sur deux pivots ; une seule lame les traverse et reste droite. Quatre domaines, une équipe.

## Ce qui se découvre en second
- **Un 1 et quatorze zéros.** La lame est le 1. Les pivots et la lame coupent les quatre couronnes en quatorze arcs, soit quatorze ronds ouverts. C'est 10¹⁴ : cent billions. Personne ne le comptera ; c'est pourtant exact.
- **C'est un cardan.** Ce support à pivots laisse tourner un objet autour d'un axe ; il garde le compas d'un navire droit quand la mer bouge ([Wikipédia, Gimbal](https://en.wikipedia.org/wiki/Gimbal)). L'agence travaille à distance, tout bouge, le cap ne bouge pas.
- **Un nombre romain.** Une lame entre deux arcs, c'est CIↃ, le mille des Romains. Chaque paire ajoutée le multiplie par dix ([Wikipédia, Roman numerals](https://en.wikipedia.org/wiki/Roman_numerals)). Le sceau grandit comme un grand nombre.
- **Les initiales.** La lame est un l, l'arc de gauche un c, l'arc de droite la panse d'un b. On ne les voit qu'une fois dites.
- **Le poids tombe.** 106, 48, 27, 16 : chaque couronne pèse à peu près la moitié de la précédente. L'œil entre du fort vers le fin.

## Ce qui vient de l'original
- Des anneaux portant chacun deux points.
- Un cadre fort, puis des traits très légers, et beaucoup de noir.
- Des éléments qui tournent autour de quelque chose.

## Ce qui est à nous
Des couronnes emboîtées, et non trois anneaux posés côte à côte. Des arcs qui gonflent et s'effilent, aucun trait d'épaisseur égale. La lame, vide de tout caractère, à la place des trois points du centre.

## Risque de confusion : moyen
C'est le plus proche des trois par l'esprit. Un connaisseur devrait penser à l'organisation tout de suite. Aucun tracé n'est repris, et rien ne laisse croire à un objet officiel.

## Les voisins
| Voisin | Ce qui se ressemble | Ce qui diffère |
|---|---|---|
| [Sphère armillaire](https://en.wikipedia.org/wiki/Armillary_sphere), sur le drapeau du Portugal | Des anneaux et un axe | Elle est vue en volume, avec des anneaux croisés. Ici, tout est à plat |
| Homo Faber, artisanat : logo tiré d'une sphère armillaire | Des cercles concentriques | **Non vérifié** : la page n'a pas pu être ouverte |
| [Lettre grecque phi](https://en.wikipedia.org/wiki/Phi), « a closed circle with a vertical stroke through it » | Un rond et une barre droite | Quatre couronnes ouvertes, des pivots. **Vu de loin, on peut lire Φ** |
| Logos de gyroscopes (Seakeeper, Gyro-Stabilized Systems) | Le mécanisme | **Non vérifié** : dessins non vus |

## Le danger à tenir à l'écart
Trois paires d'arcs **alignées** autour d'un trait rappellent les triples parenthèses, un signe de haine ([Wikipédia, Triple parentheses](https://en.wikipedia.org/wiki/Triple_parentheses)). C'est pourquoi il y a quatre couronnes et quatre axes : 90°, 45°, 0° et −45°. **Cette règle vaut pour les insignes et pour l'animation : jamais trois couronnes ouvertes dans le même sens, même un instant.**

## Les trois épreuves
Réponses du dessinateur : personne d'autre n'a encore regardé.
1. **Le lien se fait-il ?** Oui, tout de suite : des anneaux à deux points, un cadre fort, une rotation.
2. **Déjà vu ?** Le mécanisme, oui. Ce dessin, non, pour ce que j'ai pu ouvrir. Le motif de l'œil, lui, est courant.
3. **Une main sûre ?** Oui, mais c'est le plus géométrique des trois. Ce sont les pleins, les bouts effilés et l'axe qui tourne d'une couronne à l'autre qui le sauvent du programme.

## Défauts francs
- **On voit d'abord un œil.** La fente droite y est pour beaucoup. La lame allongée jusqu'aux pivots l'atténue, elle ne l'efface pas. Un lecteur de mangas peut penser à des yeux célèbres (mon avis, non vérifié).
- **Sur un disque d'or, l'œil est franc** : iris doré, fente noire. Vu dans `esquisses/etats.png`. Sur l'acier et sur le noir, beaucoup moins.
- Le nom ne s'y lit pas. Il faut le raconter.
- C'est le plus chargé : 23 pièces. La quatrième couronne passe sous 1 px en dessous de 62 px (calculé).
- À 16 px, la petite version ne garde qu'une couronne, un anneau et la lame.

## Comment le rang peut le modifier
Essai dans `esquisses/etats.png`, avec les quatre rangs du dossier voisin `rangs/`.
- **Une couronne de plus à chaque rang.** Init n'a que le cadre et la lame. Root a les quatre couronnes : c'est le logo complet. On entre dans le mécanisme.
- Les couronnes pas encore gagnées restent en creux, ton sur ton. Le rond ne change jamais.
- **Point faible à Init** : deux arcs et une lame. C'est là que Φ et l'œil sont les plus forts.
- **À Commit**, préférer un dessin doré sur fond noir à un dessin noir sur fond doré.
- **À Core**, le cœur noir doit passer entre la première et la deuxième couronne. Ailleurs, il coupe le dessin.
- Le domaine pourrait se dire par la couronne qui porte la couleur. Idée non dessinée.

## Fichiers
`logo.svg` range les pièces en quatre groupes, `couronne-1` à `couronne-4`, puis `lame`. **Pour animer**, il faut des couronnes entières : ici, le passage de la lame est déjà découpé. La formule est dans `esquisses/final.js` (`F.axe({ entier: 1 })`). `petit.svg` sert sous 48 px. Sur un insigne de 25 mm, les bouts des arcs font environ 0,12 mm (calculé) : trop fins pour certains procédés, à voir avec le graveur.
