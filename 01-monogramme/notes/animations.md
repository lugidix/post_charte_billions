# Piste 1 : les mouvements

Page à ouvrir : `animations.html`. Elle montre cinq animations, sans vidéo ni librairie. Les étoffes sont dessinées par `etoffe.js`, à garder dans le même dossier.

## La règle

**Un brin passe dessous, puis dessus.** Tout vient du croisement du logo : en haut, le C passe derrière la barre ; en bas, il passe devant. Rien n'apparaît en fondu.

- **Une courbe** : `cubic-bezier(.62,.04,.24,1)`. Le départ est lent, le milieu file, l'arrivée se pose.
- **Un pas** : 140 ms entre deux brins.
- **Une durée** : 1 400 ms pour un geste complet. Rien ne va plus vite que 360 ms.
- **L'ordre de lecture** : L, puis C, puis B. Le mouvement dit dans quel ordre lire le sigle, ce que le logo immobile ne garantit pas (voir `note.md`).
- **Le filet de cuivre** est court, droit et couché : un pixel de haut, 72 de long. Il souligne un mot ou passe dans la toile. Il n'entre jamais dans le signe.

## Les cinq animations

| Animation | Durée | Ce qu'on voit | Quand s'en servir |
|---|---|---|---|
| **Entrée du logo** | 1 400 ms, une fois | La barre descend, le C fait le tour, le B se referme | Ouverture du site, début d'un film. Une fois par visite |
| **Tissage** | 1 400 ms, puis le filet ; une fois | Les rangs de la toile arrivent par la gauche, l'un après l'autre. Chacun passe sous un écheveau, puis sur le suivant | Ouverture d'un chapitre. Une fois par toile, jamais en boucle |
| **Changement d'écran** | 1 400 ms | La barre et le C, géants, se tressent sur l'ancien écran. Le nouveau arrive par la droite et recouvre tout | Grand changement : autre chapitre, page sombre vers page claire. Pas pour chaque lien |
| **Attente** | 1 960 ms, en boucle | Le C part et revient autour de la barre. La barre et le B ne bougent pas | Attente dont on ne connaît pas la durée |
| **Chargement** | Suit l'avancement réel | Chaque lettre remplie apporte son mot : « Les », « cents », « billions » | Attente que l'on sait mesurer |
| Survol d'un bouton | 360 ms | Le filet qui souligne le texte monte derrière les lettres et se pose au-dessus | Tous les boutons |

## Le détail des temps

| Animation | Brin | Départ | Durée |
|---|---|---|---|
| Entrée | Barre et pied du L | 0 | 1 120 ms |
| | C, avec le vide qu'il ouvre dans la barre | 140 ms | 1 260 ms |
| | Courbes du B | 420 ms | 980 ms |
| | Barre du milieu du B | 810 ms | 520 ms |
| | Échange avec le tracé exact de `logo.svg` | 1 400 ms | aussitôt |
| Tissage, toile de quatre rangs | Rangs 1 à 4 | 0, 140, 280 et 420 ms | 980 ms chacun |
| | Filet de cuivre, s'il y en a un | 560 ms | 980 ms |
| Changement d'écran | Barre géante | 0 | 980 ms |
| | C géant | 140 ms | 1 120 ms |
| | Nouvel écran, au bord courbé comme le dos du C | 560 ms | 840 ms |
| Attente | Le C s'en va | 0 | 1 400 ms |
| | Le C revient | 140 ms | 1 400 ms |
| | Repos, signe complet | 1 540 ms | 420 ms |
| Chargement | L, puis C, puis B | 0, 34 et 80 % | jusqu'à 34, 80 et 100 % |
| | Chaque mot | lettre finie | 840 ms |

**Attente, quelle taille ?** `petit.svg` sert de base à 32 px et moins, `logo.svg` à partir de 48 px, comme pour le logo.

**Chargement, comment le brancher ?** Appelez `placer(p)` avec un nombre de 0 à 1, par exemple `placer(recu / total)`. Dans la page, l'avancement est simulé (environ 5 secondes).

## Si l'appareil demande peu de mouvement

La page reste complète, et les textes changent pour rester vrais.

| Animation | Version calme |
|---|---|
| Entrée | Le logo est déjà en place |
| Tissage | La toile est déjà tissée, son filet en place |
| Changement d'écran | Le nouvel écran s'affiche aussitôt |
| Attente | Signe immobile, avec les mots « Un instant » |
| Chargement | Une lettre entière et son mot à la fois, rien ne glisse |

## Une étoffe, prête à copier

Une ligne dans la page, une ligne de réglage. La classe `metier` fait tisser la toile une fois, quand le lecteur arrive ; sans elle, la toile est déjà là.

```html
<canvas class="metier" data-etoffe="ouverture" style="display:block;width:100%;height:420px" aria-hidden="true"></canvas>
<script src="etoffe.js"></script>
<script>
Etoffe.poser({
  ouverture:(l,h)=>Etoffe.toile({W:l,H:h,cols:7,...Etoffe.rangs(h,h/4)})
});
</script>
```

- **Trois étoffes** : `Etoffe.toile`, `Etoffe.tresse` et `Etoffe.soie`. La tresse a toujours quatre brins.
- **Sur fond clair** : ajouter `encres:Etoffe.LIN, fond:Etoffe.GIVRE`.
- **Le filet dans la toile** : `filet:{y, de, a, sous:[1]}`. Il passe sous les écheveaux dont le numéro est dans `sous`.
- **Rejouer** : `Etoffe.tisser(canvas)`.

## L'entrée, prête à copier

Collez ce bloc tel quel. Le signe prend la couleur du texte ; sa taille se règle avec `height`. À poser une seule fois par page, et à 48 px au moins.

```html
<style>
.lcb{height:264px;fill:currentColor}
.lcb mask path{fill:none;stroke:#fff;stroke-dasharray:1 3;stroke-linejoin:round}
.lcb mask .v{stroke:#000}
.lcb .brins{animation:lcb-cacher 1ms 1400ms both}
.lcb .exact{animation:lcb-montrer 1ms 1400ms both}
.lcb .l{animation:lcb-tirer 1120ms cubic-bezier(.62,.04,.24,1) both}
.lcb .c{animation:lcb-tirer 1260ms 140ms cubic-bezier(.62,.04,.24,1) both}
.lcb .v{animation:lcb-ouvrir 1260ms 140ms cubic-bezier(.62,.04,.24,1) both}
.lcb .b{animation:lcb-tirer 980ms 420ms cubic-bezier(.62,.04,.24,1) both}
.lcb .t{animation:lcb-tirer 520ms 810ms cubic-bezier(.62,.04,.24,1) both}
@keyframes lcb-tirer{from{stroke-dashoffset:1.001}to{stroke-dashoffset:0}}
@keyframes lcb-ouvrir{from{stroke-dashoffset:.985}to{stroke-dashoffset:-.016}}
@keyframes lcb-cacher{from{visibility:visible}to{visibility:hidden}}
@keyframes lcb-montrer{from{visibility:hidden}to{visibility:visible}}
@media(prefers-reduced-motion:reduce){.lcb *{animation:none!important}.lcb .brins{visibility:hidden}}
</style>

<svg class="lcb" viewBox="0 0 805 1008" role="img" aria-label="Les cents billions">
  <!-- La forme du vide, puis les axes que suivent les brins -->
  <clipPath id="lcb-vide"><path d="M267 723.78L287 734.93C319.57 753.09 355.16 765.24 392 771.63L412 775.1V889.16L392 887.91C356.51 885.69 321.26 880.07 287 870.91L267 865.56Z"/></clipPath>
  <mask id="lcb-l" maskUnits="userSpaceOnUse" x="-10" y="-10" width="830" height="1030"><path class="l" pathLength="1" stroke-width="400" d="M339.5 0V820C339.5 910 400 945 500 945H830"/><g clip-path="url(#lcb-vide)"><path class="v" pathLength="1" stroke-width="240" d="M800 393L731.5 301C675.5 225.5 562.5 154 413 154C210.5 154 56 303.4 56 493.5C56 683.6 222.6 833 441 833C606.3 833 719 730.3 749 630L766 573"/></g></mask>
  <mask id="lcb-c" maskUnits="userSpaceOnUse" x="-10" y="-10" width="830" height="1030"><path class="c" pathLength="1" stroke-width="190" d="M800 393L731.5 301C675.5 225.5 562.5 154 413 154C210.5 154 56 303.4 56 493.5C56 683.6 222.6 833 441 833C606.3 833 719 730.3 749 630L766 573"/></mask>
  <mask id="lcb-b" maskUnits="userSpaceOnUse" x="370" y="300" width="250" height="400"><path class="b" pathLength="1" stroke-width="112" d="M386 325.5H453C505 325.5 542.5 359 542.5 406C542.5 440 516 455 512 484C510 500 567 520 567 581C567 636 523 675.5 463.5 675.5H330"/><path class="t" pathLength="1" stroke-width="60" d="M520 486.5H350"/></mask>
  <!-- Les trois lettres, le temps du mouvement -->
  <g class="brins" fill-rule="evenodd">
    <g mask="url(#lcb-l)"><path d="M203 0H476V21C417.2 21 392 33.6 392 84V987H616C725.62 987 763 938 777 875H805L791 1008H196V987C259.7 987 287 974.4 287 924V84C287 33.6 261.8 21 203 21Z"/></g>
    <g mask="url(#lcb-b)"><path d="M380 315H457.52C525.08 315 574 353.22 574 406C574 440.09 553.59 468.1 520.94 483.67C570.01 498.83 602 535.15 602 581C602 641.9 545.55 686 467.6 686H380ZM449.52 336H392V476H449.52C485.18 476 511 446.6 511 406C511 365.4 485.18 336 449.52 336ZM459.6 497H392V665H459.6C501.59 665 532 629.72 532 581C532 532.28 501.59 497 459.6 497Z"/></g>
    <g mask="url(#lcb-c)"><path d="M259 211.23C169.65 266.52 112 369.66 112 490C112 666.4 259.49 805 455 805C596.96 805 696 710.5 728 630H770C742 750.12 615.65 861 427 861C185.75 861 0 700.84 0 497C0 344.07 105.13 216.21 259 164.55ZM742 217L749 385H721C693.37 281.37 595.6 170.92 420 168.06V140.04C536.92 141.22 659.65 171.9 742 217Z"/></g>
  </g>
  <!-- logo.svg, sans aucun changement -->
  <g class="exact" fill-rule="evenodd">
    <path d="M203 0H476V21C417.2 21 392 33.6 392 84V315H457.52C525.08 315 574 353.22 574 406C574 440.09 553.59 468.1 520.94 483.67C570.01 498.83 602 535.15 602 581C602 641.9 545.55 686 467.6 686H392V771.63C355.16 765.24 319.57 753.09 287 734.93V84C287 33.6 261.8 21 203 21ZM449.52 336H392V476H449.52C485.18 476 511 446.6 511 406C511 365.4 485.18 336 449.52 336ZM459.6 497H392V665H459.6C501.59 665 532 629.72 532 581C532 532.28 501.59 497 459.6 497Z"/>
    <path d="M392 887.91V987H616C725.62 987 763 938 777 875H805L791 1008H196V987C259.7 987 287 974.4 287 924V870.91C321.26 880.07 356.51 885.69 392 887.91Z"/>
    <path d="M259 211.23C169.65 266.52 112 369.66 112 490C112 666.4 259.49 805 455 805C596.96 805 696 710.5 728 630H770C742 750.12 615.65 861 427 861C185.75 861 0 700.84 0 497C0 344.07 105.13 216.21 259 164.55Z"/>
    <path d="M742 217L749 385H721C693.37 281.37 595.6 170.92 420 168.06V140.04C536.92 141.22 659.65 171.9 742 217Z"/>
  </g>
</svg>
```

Pour rejouer l'entrée, une ligne suffit :

```js
const s = document.querySelector('.lcb'); s.replaceWith(s.cloneNode(true));
```

**Comment ça marche.** Chaque lettre est une forme pleine, cachée par un masque. Un trait invisible suit l'axe de la lettre et la découvre. Quand le C croise le bas de la barre, un vide s'ouvre juste devant lui : c'est ce vide qui le fait passer dessus.

## Contrôles faits

- **Poses** : chaque animation regardée image par image, sur plusieurs tours, plus la page entière à 1 440 et 390 px, avec et sans mouvement réduit.
- **Dernière image de l'entrée** : comparée à `logo.svg`. Il ne reste qu'un liseré d'un pixel sur les contours, dû au lissage de la comparaison.
- **Cadence** : 16,7 ms par image, soit 60 images par seconde, et aucune image sautée, tissage compris. Mesure prise dans un navigateur sans écran, sur ce PC, avec `construction/anim-cadence.html`.
- **Code à copier** : l'entrée est jouée, rejouée et essayée en mouvement réduit dans `construction/anim-copie.html` ; l'étoffe est essayée dans `construction/etoffe-copie.html`.

Pour refaire une image, ajoutez à l'adresse `#pose=entree,600` (scène figée à 600 ms) ou `#joue=transition,500` (scène lancée après 500 ms). Scènes : `entree`, `transition`, `retour`, `attente`, `chargement` (en % pour `#pose`). `tissage` marche avec `#joue` seulement : la toile est peinte image par image, elle ne se fige pas.

## Défauts restants

- **Non vérifié** : un vrai téléphone, Safari et Firefox. Tout a été vu dans un seul navigateur, sur PC.
- **À 24 px**, on voit que le signe bouge, mais plus vraiment le passage dessous puis dessus.
- **Pendant le mouvement**, un liseré d'un pixel se devine là où le B touche la barre. Il disparaît à 1 400 ms.
- **Au changement d'écran**, les brins géants couvrent une partie du titre pendant environ une demi-seconde. C'est voulu, mais trop long pour un lien courant.
- **Les polices** viennent d'Internet. Sans connexion, la page prend des polices de secours.

## Défauts du logo, signalés sans y toucher

- La barre de `logo.svg` est coupée en deux morceaux et le B y est soudé. Pour l'animer, j'ai recomposé une barre entière et un B séparé ; l'image finale reste celle du fichier d'origine.
- À 16 px, le bas du C est gris et le L se sépare presque de son pied (déjà noté dans `note.md`). Mieux vaut ne pas animer le signe sous 24 px.
