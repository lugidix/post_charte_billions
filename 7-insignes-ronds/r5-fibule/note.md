# 1. La fibule

**L'idée.** Un anneau ouvert, deux points, une aiguille qui les tient : le nom devient un vrai insigne, de ceux que l'on épingle.

## Ce qui se découvre en second
- **Le nom est écrit.** L'anneau ouvert est un C : cent. Les deux points font le billion. Nicolas Chuquet, dans un manuscrit fini à Lyon en 1484, met des points dans les grands nombres : « le premier point peult signiffier million, le second point byllion » ([Wikipédia, Nicolas Chuquet](https://fr.wikipedia.org/wiki/Nicolas_Chuquet)). Il n'a pas inventé le mot : Jehan Adam écrivait déjà « bymillion » en 1475 (même page).
- **Trois lames, trois mots.** L'anneau est fait de trois lames de 8, 5 et 3 parts. C'est le nombre de lettres de billions, cents, les.
- **L'objet existe.** Cette broche fermait un vêtement. L'aiguille passe dans l'ouverture, puis on la fait tourner d'environ un quart de tour autour de l'anneau ([Wikipédia, Celtic brooch](https://en.wikipedia.org/wiki/Celtic_brooch)).
- **Elle disait le rang.** La même page en fait une marque de statut, royale quand le métal était précieux. Les fibules « ont pu être associées à un rang, une profession », et certaines, romaines, « ont pu représenter un grade dans l'armée » ([Wikipédia, Fibule](https://fr.wikipedia.org/wiki/Fibule)).

## Ce qui vient de l'original
- Un anneau qui porte deux gros points.
- Le cadre fait de plusieurs lignes, avec du fort et du fin.
- La rotation : ici, c'est l'aiguille qui tourne.

## Ce qui est à nous
L'anneau est seul et ouvert. L'aiguille. Le C, le second point de 1484, les parts 8, 5 et 3. Il n'y a ni double cercle fermé, ni trois anneaux, ni trois points au centre, ni caractère.

## Risque de confusion : faible à moyen
Un connaisseur devrait y voir un des trois anneaux, isolé et ouvert, et non l'emblème entier.

## Les voisins
| Voisin | Ce qui se ressemble | Ce qui diffère |
|---|---|---|
| [Broches celtiques](https://en.wikipedia.org/wiki/Celtic_brooch) | Le principe entier : anneau ouvert, aiguille, parfois des bouts en boule | Trois lames, un C lisible, un dessin réduit à cinq pièces. La forme ancienne est à tout le monde |
| [Symbole de veille](https://en.wikipedia.org/wiki/Power_symbol) des appareils : « line partially within a broken circle » | Un trait dans un cercle ouvert | L'aiguille traverse tout, penche à 60°, et il y a deux billes. **En très petit, la parenté se voit** |
| Compass, immobilier : un O avec une aiguille | L'aiguille en biais dans un rond | **Non vérifié** : un extrait de recherche parle d'une aiguille à 45°, aucune page ouverte ne la montre. La nôtre est à 60° et l'anneau est ouvert |
| Marques avec une aiguille dans un rond (couture, acupuncture) | Le sujet | **Non vérifié** : deux dépôts repérés, pages refusées à mon outil |

Aucune marque à anneau ouvert, aiguille et deux billes n'a été trouvée. Ce n'est pas une recherche d'antériorité : à faire avant tout dépôt.

## Les trois épreuves
Réponses du dessinateur : personne d'autre n'a encore regardé.
1. **Le lien se fait-il ?** Oui : l'anneau et ses deux points sont la pièce la plus reconnaissable de l'original.
2. **Déjà vu ?** L'objet, oui, dans les musées. Le logo, non, pour ce que j'ai pu ouvrir.
3. **Une main sûre ?** Oui. L'aiguille est cintrée d'un seul côté, l'anneau gonfle vers elle, les filets s'effilent jusqu'aux billes.

## Défauts francs
- Il ne dit pas le nom tout de suite. On voit d'abord une broche, ou un cadran.
- Petit, il frôle le bouton de marche.
- Il n'a pas de cercle fermé, et son poids tombe en bas à gauche (centre de gravité mesuré à 445, 594 ; le milieu est 500, 500). Il faut le centrer à l'œil.
- Les deux filets passent sous 1 px dès que le sceau fait moins de 77 px (calculé). `petit.svg` les retire.
- Il pique. C'est voulu, mais ce n'est pas doux.

## Comment le rang peut le modifier
Essai dans `esquisses/etats.png`, avec les quatre rangs du dossier voisin `rangs/`.
- **Les lames se comptent.** Init en a une, Commit deux, Core trois. À Root, l'anneau passe au noir ; l'aiguille et les deux points restent en métal. Le rang se lit donc aussi sans la couleur.
- **Il peut se passer de disque.** Un anneau et une aiguille font déjà un objet. C'est le seul des trois à pouvoir être l'insigne lui-même.
- **Sur un disque**, il tient sur les quatre matières, sans lecture gênante.
- L'aiguille pourrait aussi tourner pour dire le domaine. Idée non dessinée.
- Interdit : l'ensemble couché à l'horizontale (on lit €) ou penché à 45° (on lit Ø).

## Fichiers
`logo.svg` a cinq pièces : `anneau-gauche`, `anneau-droit`, `point-1`, `point-2`, `aiguille`. Le vide autour de l'aiguille est découpé dans l'anneau : si elle tourne, l'anneau doit être redessiné pour chaque position. `petit.svg` sert sous 48 px. Sur un insigne de 25 mm, un filet fait 0,34 mm au plus large (calculé) ; ce qu'un graveur sait tenir n'est pas vérifié.
