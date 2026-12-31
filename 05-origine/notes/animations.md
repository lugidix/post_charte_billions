# Le sceau en mouvement : réglages

Page à voir : `animations.html`. Elle marche seule, sans librairie ni vidéo.

## L'idée
**La coupe avance, les pièces restent en place.** Le sceau est taillé, puis ajusté : c'est donc le vide qui bouge, jamais la matière. Il y a deux sortes de vide dans ce logo, et chacune a son travail.

- **Les ouvertures** font l'entrée et l'attente. Un rond brut devient une lettre quand son ouverture y entre.
- **Le joint** fait le chargement et le passage. Son arc, celui du rond du L, avance dans la matière ou dans l'écran.

## Réglages communs

| Réglage | Valeur |
|---|---|
| Courbe | `cubic-bezier(.45,0,.15,1)`, la même partout. Elle part et s'arrête doucement, sans rebond |
| Temps de base | 400 ms |
| Temps court | 280 ms : survol des boutons, filet qui s'élargit |
| Ce qui s'anime | `transform`, `opacity`, et `clip-path: circle()` pour le passage |
| Couleurs | Gris #B1B1B1 sur noir, ou noir sur gris. Aucune couleur ne change en route |
| Au repos | Il ne reste que les tracés de `logo.svg` |

## Les quatre mouvements

| Mouvement | Durée | Quand l'employer | Quand s'en passer |
|---|---|---|---|
| **Entrée** | 1 600 ms, une fois | Première page d'une visite, ouverture d'une vidéo ou d'un diaporama | À chaque page, dans une barre de menu, sous 48 px |
| **Attente** | 2 000 ms par tour, en boucle | Une durée inconnue, au-delà d'une seconde | Quand on connaît l'avancement, ou sous 24 px |
| **Chargement** | Suit la valeur reçue | Un envoi, un calcul 3D, un export | Quand on ne connaît pas l'avancement : ne jamais inventer un pourcentage |
| **Passage** | 800 ms, une fois | Changer d'objet, de projet ou de chapitre, après un clic | Au défilement, dans un formulaire, plusieurs fois de suite |

### Entrée
| Pièce | Départ | S'allume | Se taille | Finie à |
|---|---|---|---|---|
| L, avec « Les » | 0 ms | 200 ms | 400 ms, dès 100 ms | 500 ms |
| C, avec « cents » | 400 ms | 200 ms | 400 ms, dès 500 ms | 900 ms |
| B, avec « billions » | 800 ms | 200 ms | 400 ms, dès 900 ms | 1 300 ms |
| Cadre | 1 200 ms | | Se resserre en 400 ms | 1 600 ms |

- Les ouvertures entrent par où elles s'ouvrent : en haut à droite pour le L, par la droite pour le C et le B.
- Le cadre part du bord et s'épaissit vers les lettres. Il s'arrête à un joint d'elles.
- L'entrée dure 1,6 seconde : ne jamais bloquer la page pendant ce temps.

### Attente
- De 0 à 40 % du tour, le L se referme puis se retaille. Le C le fait de 20 à 60 %, le B de 40 à 80 %. Repos jusqu'à 100 %.
- **Toujours finir le tour.** Quand le travail est fait, attendre `animationiteration`, puis retirer la classe `tourne`. Compter jusqu'à 2 secondes de plus ; si c'est trop, retirer la classe tout de suite, le sceau reste juste.
- Sous 32 px, prendre les tracés de `petit.svg`, comme dans l'exemple à 24 px.
- Un mot accompagne toujours le signe : « en cours », puis « fait ».
- La boucle se met en pause hors de l'écran.

### Chargement
- `placer(v)` reçoit une valeur de 0 à 100. Un ressort amorti rejoint cette valeur sans la dépasser (raideur 100, amortissement 20).
- La **matière enlevée** suit la valeur, pas la hauteur de la coupe. La table `RAYONS` donne le bon rayon tous les 5 %.
- Entre 15 et 20 %, la coupe passe d'un coup le bord du L. Un joint plus fin qu'un pixel se verrait en trait brisé. L'écart avec la valeur reste sous 3 points.
- Le nombre est écrit à côté, et la jauge porte `role="progressbar"`.

### Passage
- Le filet du bas s'élargit en joint en 280 ms, pendant que l'écran suivant arrive par le haut.
- Centre du disque : à l'aplomb du filet, à 35 % de la hauteur au-dessus de l'écran.
- Largeur du joint : 2,6 % de la hauteur, 12 px au moins. Elle ne change pas pendant le trajet.
- L'écran caché porte `inert` : ni souris, ni clavier, ni lecteur d'écran.

## Mouvement réduit
| Mouvement | Version calme |
|---|---|
| Entrée | Le sceau et le nom sont entiers dès l'arrivée. « Rejouer » garde le cadre et le L, puis montre le C et le B, sans glisser |
| Attente | Le sceau est fixe, le mot dit l'état |
| Chargement | La coupe va directement à chaque valeur reçue |
| Passage | L'écran suivant s'affiche d'un coup |

## Id stables
- Boutons : `rejouer-entree`, `rejouer-attente`, `rejouer-chargement`, `rejouer-passage`.
- Parties : `entree`, `idee`, `attente`, `chargement`, `paliers`, `passage`, `livre`.

## L'entrée, prête à copier
Essayée seule dans `essais/anim-entree-minimale.html`. Sans script, elle joue une fois au chargement. Les id des masques (`m-L`, `m-C`, `m-B`, `m-cadre`) doivent rester uniques dans la page.

```html
<style>
.sceau{display:block;width:320px;aspect-ratio:1;color:#B1B1B1;fill:currentColor;fill-rule:evenodd}
.sceau .brut{visibility:hidden}
.sceau .serre{transform-origin:500px 500px}
@media (prefers-reduced-motion:no-preference){
  .sceau.joue{--courbe:cubic-bezier(.45,0,.15,1)}
  .joue .t1{--d:0ms}.joue .t2{--d:400ms}.joue .t3{--d:800ms}.joue .t4{--d:1200ms}
  .joue .piece{animation:lumiere 200ms var(--courbe) var(--d) backwards}
  .joue .brut{animation:present 500ms var(--d)}
  .joue .brut.t4{animation-duration:400ms}
  .joue .vide{animation:entre 400ms var(--courbe) calc(var(--d) + 100ms) backwards}
  .joue .serre{animation:serre 400ms var(--courbe) 1200ms backwards}
  .joue .cadre{animation:absent 1600ms}
}
.vide.t1{--v:translate(195px,-292px)}.vide.t2{--v:translate(230px,0)}.vide.t3{--v:translate(170px,0)}
@keyframes lumiere{from{opacity:0}}
@keyframes entre{from{transform:var(--v)}}
@keyframes serre{from{transform:scale(1.3)}}
@keyframes present{from,to{visibility:visible}}
@keyframes absent{from,to{visibility:hidden}}
</style>

<svg class="sceau joue" viewBox="0 0 1000 1000" role="img" aria-label="Les cents billions">
  <mask id="m-L" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><path fill="#fff" d="M0 0H1000V1000H0Z"/><path class="vide t1" fill="#000" d="M437 409L534.2 409C618.5 409 650.9 338.8 670.2 251.4L720 -200L437 -200Z"/></mask>
  <mask id="m-C" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><path fill="#fff" d="M0 0H1000V1000H0Z"/><path class="vide t2" fill="#000" d="M900 568.3L487 568.3C451.4 537.6 418.1 518.8 368.2 518.8C324.5 518.8 289 566.3 289 625C289 686.6 324.5 736.6 368.2 736.6C418.1 736.6 451.4 716.1 487 682.6L900 682.6Z"/></mask>
  <mask id="m-B" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><path fill="#fff" d="M0 0H1000V1000H0Z"/><path class="vide t3" fill="#000" d="M604.8 517L667.8 517C705.6 517 730.8 534 730.8 555.7C730.8 577.4 705.6 594.5 667.8 594.5L604.8 594.5ZM604.8 619.5L677.7 619.5C721.4 619.5 750.6 646.1 750.6 679.8C750.6 713.6 721.4 740.2 677.7 740.2L604.8 740.2ZM774 607L1100 541.4L1100 672.6Z"/></mask>
  <mask id="m-cadre" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><path fill="#fff" d="M0 0H1000V1000H0Z"/><circle class="serre" fill="#000" cx="500" cy="500" r="396"/></mask>
  <g class="piece t1"><g class="brut t1" mask="url(#m-L)"><path d="M437 141.4A180 180 0 1 0 670.2 251.4A180 180 0 0 0 437 141.4Z"/></g><path d="M437 141.4A180 180 0 1 0 670.2 251.4C650.9 338.8 618.5 409 534.2 409L437 409Z"/></g>
  <g class="piece t2"><g class="brut t2" mask="url(#m-C)"><path d="M487 515.6A206 206 0 0 1 330.7 427.4A180 180 0 1 0 487 715Z"/></g><path d="M487 515.6A206 206 0 0 1 330.7 427.4A180 180 0 1 0 487 715L487 682.6C451.4 716.1 418.1 736.6 368.2 736.6C324.5 736.6 289 686.6 289 625C289 566.3 324.5 518.8 368.2 518.8C418.1 518.8 451.4 537.6 487 568.3Z"/></g>
  <g class="piece t3"><g class="brut t3" mask="url(#m-B)"><path d="M513 515.6A206 206 0 0 0 669.3 427.4A180 180 0 1 1 513 715Z"/></g><path d="M513 515.6A206 206 0 0 0 669.3 427.4A180 180 0 0 1 836.6 594.4L774 607L836.6 619.6A180 180 0 0 1 513 715ZM604.8 517L667.8 517C705.6 517 730.8 534 730.8 555.7C730.8 577.4 705.6 594.5 667.8 594.5L604.8 594.5ZM604.8 619.5L677.7 619.5C721.4 619.5 750.6 646.1 750.6 679.8C750.6 713.6 721.4 740.2 677.7 740.2L604.8 740.2Z"/></g>
  <g class="brut t4" mask="url(#m-cadre)"><circle cx="500" cy="500" r="500"/></g>
  <path class="cadre" d="M0 500A500 500 0 1 1 1000 500A500 500 0 1 1 0 500ZM104 500A396 396 0 1 1 896 500A396 396 0 1 1 104 500Z"/>
</svg>
```

Pour rejouer :
```js
const sceau=document.querySelector('.sceau');
sceau.classList.remove('joue');sceau.getBoundingClientRect();sceau.classList.add('joue');
```

## Écart avec territoire.md
Le territoire disait : « rien ne se déplace, la lumière monte ». L'avis du directeur artistique, plus récent, demande que « on taille, on ajuste » se voie aussi dans le mouvement. J'ai gardé l'ordre, les durées et la courbe, et ajouté la coupe. **Les pièces ne bougent toujours pas, et le joint garde sa largeur entre deux pièces posées.** Le cadre se resserre, au lieu de s'allumer.

Une ouverture se referme pendant l'attente. C'est permis en mouvement seulement : une image fixe garde ses quatre ouvertures.

## Contrôles faits
| Contrôle | Résultat |
|---|---|
| Fin de l'entrée face à `logo.svg`, superposés, différence multipliée par 8 | Noir, avec quelques traces à peine visibles sur les bords lissés. Le témoin décalé d'un pixel, lui, s'allume partout |
| Cadence de l'entrée, de l'attente, du chargement et du passage au retour | 16,7 ms par image, aucun écart de plus de 20 ms. Mesure faite sur ce PC, dans un navigateur sans écran |
| Largeurs regardées | 1440, 1024 et 390 px |
| Mouvement réduit | Page entière à 1440 et 390 px, et les quatre boutons |
| Images regardées | Six tours. Elles sont dans `essais/`, sous les noms `anim-*` |

## Défauts restants
1. **Le L est seul pendant environ 0,1 seconde à l'entrée**, entre sa taille et l'arrivée du C. On peut y voir une lune.
2. **En se refermant, le B garde un petit éclat** dans son ouverture du bas, pendant deux ou trois images.
3. **L'attente à 24 px est à sa limite** : on voit un rond se remplir, on ne lit plus le B.
4. **À mi-chargement, le bloc a un air de visage.** Les ouvertures à moitié taillées en sont la cause.
5. **Non vérifié** : un vrai téléphone, Safari, Firefox, le parcours complet au clavier et un lecteur d'écran. Les boutons sont ceux du navigateur et leur contour de clavier est écrit, mais il n'a pas été regardé.
6. **La page dépend de fichiers voisins** : `petit.svg`, `nuancier-metal.png`, `specimen-revers.png`, `specimen-plaque.png`, et les polices en ligne. Sans réseau, des polices proches les remplacent.

## Défauts du logo, vus en l'animant
Je n'y ai pas touché.
- **Le L vu seul fait un croissant de lune.** Ne jamais arrêter une image sur lui.
- **La pointe du L est très fine** : c'est le premier détail qui se perd en petit.
- **Le B est la pièce la plus lourde.** Il arrive en troisième, ce qui aide à finir l'entrée.
- **À 16 px, le B se brouille.** Ne rien animer sous 24 px.
- **Le trio penche un peu à gauche.** Cela se voit surtout avant l'arrivée du cadre.
