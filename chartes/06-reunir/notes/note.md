# Piste 6, Réunir : note

## L'idée
Quatre signes entourent un vide. Leurs entailles s'alignent, et l'on voit un carré. **Personne ne l'a dessiné : il n'existe que si les quatre sont là.** Enlevez-en un, il se défait.

- **Lien avec le nom.** Le vide mesure 10 cases sur 10, donc cent. Cent billions est aussi un carré : dix millions multipliés par dix millions.
- **Lien avec l'organisation.** Dehors, chaque métier garde son caractère. Dedans, tous sont coupés au même angle droit. Le carré, c'est l'équipe.

## Les quatre signes
| Fichier | Métier | Ce qu'on voit |
|---|---|---|
| `signe-web.svg` | Sites web | La pointe d'un curseur |
| `signe-donnees.svg` | Automatisation et données | Quatre barres qui montent et contournent le carré |
| `signe-3d.svg` | Plans 3D | Deux faces d'un cube ; la troisième, c'est le vide |
| `signe-visuel.svg` | Visuels | Une tache de couleur, seule courbe libre |

## Construction (`construction.svg`)
- Grille de 24 × 24 cases. Vide de 10 × 10. Signes profonds de 4 cases. Écart d'une case entre deux signes.
- Chaque signe longe le carré sur 4,5 cases de chaque côté de l'angle. Les bords réels couvrent 90 % du contour.
- Une seule fente, d'une demi-case, sépare les faces du cube et les barres.
- La pointe et le cube sont sur la même diagonale.
- Corrections à l'œil : la pointe dépasse l'enveloppe de 1,4 case et ses bords sont légèrement bombés ; la tache dépasse de 0,2 case, comme un rond.
- Aires mesurées : pointe 28,5 cases, barres 34,3, cube 33,1, tache 42,9.

## Emploi
- `logo.svg` à partir de 48 px, ou 12 mm imprimé : la fente y mesure 0,25 mm. En dessous, `petit.svg`, qui a trois barres et un cube sans fente ; les signes voisins s'y touchent.
- Marge libre autour : la moitié du carré.
- Version principale : une seule couleur. Encre sur rose, contraste 5,70. La version en quatre couleurs sert aux grandes images, sur fond encre : sur le rose, le bleu givré (2,41) et le rose pâle (2,54) sont trop faibles.
- Le nom, sur trois lignes, prend la hauteur exacte du carré. Sur une ligne, il se pose sur son bord bas.
- Animation : chaque signe a son tracé nommé (`web`, `donnees`, `volume`, `visuel`). Ils arrivent de quatre côtés et s'arrêtent à une case. Ne jamais tracer le carré.

## Polices
[Familjen Grotesk](https://raw.githubusercontent.com/google/fonts/main/ofl/familjengrotesk/METADATA.pb) et [Afacad Flux](https://raw.githubusercontent.com/google/fonts/main/ofl/afacadflux/METADATA.pb) : licence OFL lue dans leurs fiches Google Fonts. Toutes deux s'affichent dans `apercu.png`, avec Ç et é.

## Ce qu'un inconnu lirait
- **En grand** : « quatre choses autour d'un carré blanc : une flèche, un graphique, une boîte et une forme ronde ». Puis « une table avec quatre personnes ».
- **En petit** : un carré entouré de quatre formes. Parfois un drone ou un insecte.

## Ressemblances et risques
- **[Chase](https://en.wikipedia.org/wiki/Chase_Bank)** : des parties séparées autour d'un vide central. Le principe est proche ; ici, les quatre pièces sont toutes différentes.
- **[Emblèmes olympiques de 1972, 1984, 1988 et 1994](https://en.wikipedia.org/wiki/Illusory_contours)** : la page dit qu'ils utilisent des contours illusoires. L'effet est donc connu et n'appartient à personne.
- **[NBC](https://www.nbcuniversal.com/article/inside-100-years-nbc-logo)** : même récit, une partie par métier. Aucune forme commune.
- **Slack** : quatre groupes de formes autour d'un centre. Rapprochement fait de mémoire, non vérifié : [sa page de lancement](https://slack.com/blog/news/say-hello-new-logo) ne décrit pas les formes.
- **Recherche** : six recherches en ligne, par mots, n'ont trouvé aucune marque faite de quatre signes différents autour d'un carré vide. Cela ne prouve pas qu'il n'y en a pas. Une recherche par image et une recherche à l'INPI restent à faire avant tout dépôt.

## Défauts restants
1. **Les barres sont proches d'un pictogramme connu.** Seules, elles peuvent évoquer le réseau d'un téléphone. Leur base décalée les distingue, sans effacer ce risque.
2. **Le curseur est un signe très répandu.** Seul, il n'est pas protégeable. C'est l'ensemble qui est propre à la marque.
3. **La tache ne dit pas « visuels » sans le mot.** On la reconnaît vite, on ne la comprend pas seule. Un reste de camembert subsiste.
4. **Le cube isolé** peut se lire comme un livre ouvert. Il devient un cube à côté du carré.
5. **À 16 px**, le carré et les barres restent nets, la pointe devient grise.
6. **Huit morceaux** : c'est beaucoup pour une broderie ou un tampon de moins de 12 mm.
7. **En quatre couleurs**, le carré se voit moins bien qu'en une seule.

## Limites du travail
- Le brief a été rédigé après les planches, pour y inscrire l'idée réellement retenue.
- Le carton gaufré et le mur de `epreuves.png` sont simulés en code, pas photographiés.
- La taille « vue de loin » est calculée pour un écran regardé à 60 cm.
