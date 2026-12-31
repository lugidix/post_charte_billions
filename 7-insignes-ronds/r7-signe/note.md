# 3. Le signe

**L'idée.** Une monnaie qui n'existe pas, entourée de sa valeur : un signe tranchant au centre, et 100 000 000 000 000 écrit tout autour.

## Ce qui se découvre en second
- **Le nombre est exact.** Un 1 et quatorze zéros, en cinq groupes de trois. C'est le nom de l'agence, en chiffres.
- **Les initiales.** La lame est un l, le croissant du haut un c. Avec la lame, celui du bas fait un b.
- **Le pour cent.** Une barre et un rond de chaque côté : c'est la forme du signe %, né de « per cento », « pour cent » ([Wikipédia, Percent sign](https://en.wikipedia.org/wiki/Percent_sign)).
- **Un S.** Les trois mots finissent par cette lettre : les, cents, billions.
- **Un demi-tour ne change rien.** Le signe est le même à l'endroit et à l'envers.
- **Tout penche du même côté.** Les quinze chiffres suivent la pente de la lame, 26°. Chacun à sa place, un seul sens : une équipe à distance.
- **Le clin d'œil d'orfèvre.** Sur les poinçons anciens, deux petits points encadrent la fleur de lys. On les appelle « grains de remède » ([poinçons de l'Ancien Régime](https://www.silvercollection.it/poinconsfrancaisANCIENREGIME.html)).

## Ce qui vient de l'original
- Un cercle, des éléments qui tournent autour, des signes denses comme des poinçons.
- Deux points de part et d'autre d'un signe.

## Ce qui est à nous
Le signe, inventé. Le nombre à la place du cadre. La pente commune. Aucun anneau à deux points, aucun double cercle, aucun point au centre. Les chiffres sont dessinés un par un : aucune police n'est reprise.

## Risque de confusion : faible
Le lien passe par le nombre et par le sens, moins par la forme. C'est le plus éloigné des trois.

## Les voisins
| Voisin | Ce qui se ressemble | Ce qui diffère |
|---|---|---|
| [Signe dollar](https://en.wikipedia.org/wiki/Dollar_sign), un S et une ou deux barres | L'allure générale. **C'est la première lecture** | Le S est fendu en deux croissants, la barre penche et ne le touche pas, il y a deux points |
| Le segno, signe de renvoi des partitions ([Wikipédia](https://en.wikipedia.org/wiki/Dal_segno)) : « an ornate S with two diagonal lines » ([glossaire](https://www.songtive.com/cs/glossary/dal-segno)) | Un S barré en biais. Les deux points, je les connais de mémoire : non vérifié | Ici, pas de S d'un seul trait : un c et un b séparés, chacun ouvert vers la lame. Belle coïncidence : « segno » veut dire « signe » en italien (même glossaire) |
| [Stellar](https://stellar.org/blog/announcing-the-new-stellar-logo), monnaie numérique : un cercle et deux barres, tourné pour rappeler un S | Un S barré, l'idée de monnaie | Stellar part d'un cercle barré. Ici, le cercle est détaché du signe |
| [Sparkasse](https://www.giga.de/tech/sparkasse-logo-so-kam-das-sparkasse-s-zu-seinem-punkt--01KP0CYYVFYW9EP6APX1C8QVX0), banque : un S rouge et un point, qui figure une pièce | Un S et un point, la banque | Un seul point, posé au-dessus ; pas de barre |

Aucune marque avec un S fendu, une lame et deux points n'a été trouvée. Ce n'est pas une recherche d'antériorité.

## Les trois épreuves
Réponses du dessinateur : personne d'autre n'a encore regardé.
1. **Le lien se fait-il ?** Oui, par le nombre : cette somme est le nom de l'organisation, et ses objets l'affichent. Par la forme seule, le lien est plus faible que chez les deux autres.
2. **Déjà vu ?** Il a des cousins célèbres, dits plus haut : ce sont des signes communs, pas des marques. Le dessin, non, pour ce que j'ai pu ouvrir.
3. **Une main sûre ?** Oui. C'est le plus proche d'une lettre d'imprimeur : plein, délié, pente.

**Un « non » en cours de route.** Jusqu'au dixième tour, le nombre était enfermé dans un cadre épais. On voyait une pièce de monnaie, forme refusée depuis le début. Tout le cadre a été repris : le nombre est sorti, et c'est lui qui fait le tour.

## Défauts francs
- **Il parle d'argent.** On pense à une banque ou à une monnaie numérique avant de penser à une agence.
- **Sur un disque de métal, il redevient une pièce de monnaie**, forme refusée depuis le début. L'essai le montre sur l'acier, l'or et l'or blanc. Sur le noir, le doute baisse.
- **Un musicien y verra un segno**, le signe de renvoi des partitions. C'est son plus proche parent.
- **Il porte des chiffres.** J'ai lu la règle « pas de texte » comme « pas de texte de l'œuvre ». Si elle vise tout texte, il reste le signe seul, déjà prêt dans `petit.svg`.
- Le cadre est moins fort que celui de l'original : ce sont des chiffres, pas un cercle plein.
- Il a deux états. Sous 48 px, le nombre et le cercle disparaissent, il ne reste que le signe.
- Le filet passe sous 1 px en dessous de 143 px, les parties fines des zéros en dessous de 192 px (calculé). Ils pâlissent avant de disparaître.
- Quinze petits chiffres seront difficiles à broder (mon avis, non vérifié).

## Comment le rang peut le modifier
Essai dans `esquisses/etats.png`, avec les quatre rangs du dossier voisin `rangs/`.
- **Le nombre grandit.** Init : cent mille. Commit : cent millions. Core : cent milliards. Root : cent billions. « Cent » tout court reste libre pour l'invité. Le rang se lit même en photocopie, sans la couleur.
- Les groupes pas encore gagnés restent en creux, ton sur ton.
- **Pas de disque de métal.** Il lui faut un fond noir à tous les rangs ; seul le métal du dessin change. Il oblige donc à revoir presque tous les fonds prévus dans `rangs/` ; l'axe, un seul ; la fibule, aucun.

## Fichiers
`logo.svg` range le nombre en cinq groupes, `groupe-1` à `groupe-5`, puis `signe` (`lame`, `c`, `b`, `grain-1`, `grain-2`) et `filet`. `petit.svg` sert sous 48 px : le signe seul. Sur un insigne de 25 mm, le filet fait 0,18 mm et les parties fines des zéros 0,13 mm (calculé) : à voir avec le graveur.
