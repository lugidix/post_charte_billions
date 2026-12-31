# Piste 3 : les animations

**En une phrase** : un seul geste, le c qui fait demi-tour, sert à entrer, à passer, à attendre et à charger.

On les voit et on les rejoue dans `animations.html`. Tout est en SVG, CSS et JavaScript, sans vidéo ni librairie.

---

## 1. Pourquoi ce mouvement est à nous

Le c de « cents » et la panse du b sont le même tracé. **Un seul demi-tour autour du point (3160, 546) de `logo.svg` amène exactement l'un sur l'autre.** On n'a donc rien à truquer : pas de fondu, pas de forme qui se déforme.

Trois règles en découlent :
1. **Une seule chose tourne à la fois.** Le reste du nom ne bouge pas pendant le vol du c.
2. **Le c d'origine reste en place.** C'est son double qui part.
3. **Tout finit sur le b.** Même l'attente ne s'arrête jamais ailleurs.

---

## 2. Les réglages

Temps de base : **220 ms**. Les durées sont des multiples de ce temps (la fin de l'entrée tombe à 7 ms près).

| Mouvement | Durée | Courbe | Quand s'en servir |
|---|---|---|---|
| **Entrée du logo** | 1 700 ms | La courbe de la marque, coupée en trois | Première visite seulement. Ensuite, le nom est posé d'office |
| **Transition** | 660 ms | Demi-tour, puis la même courbe retournée | Entre deux grandes parties, après un clic. Jamais au défilement |
| **Attente** | 1 760 ms, en boucle | La courbe de la marque, deux fois | Quand on ne sait pas combien de temps il reste |
| **Chargement** | 440 ms par palier | La courbe de la marque | Quand on connaît vraiment la progression |

### Une seule courbe

`cubic-bezier(.34,1.36,.5,1)` : elle part vite, dépasse un peu, revient.

| Usage | Valeur |
|---|---|
| Entière | `cubic-bezier(.34,1.36,.5,1)` |
| Morceau 1, jusqu'à l'arrivée (0 à 42,3 % du temps) | `cubic-bezier(.386,.654,.674,.91)` |
| Morceau 2, le dépassement (42,3 à 58,1 %) | `cubic-bezier(.314,.75,.642,1)` |
| Morceau 3, le retour (58,1 à 100 %) | `cubic-bezier(.27,0,.587,1)` |
| Retournée d'un demi-tour, pour plonger | `cubic-bezier(.5,0,.66,-.36)` |

Les trois morceaux sont calculés : mis bout à bout, ils redonnent la courbe entière.

---

## 3. Chaque mouvement en détail

### Entrée du logo

| Moment | Ce qu'on voit |
|---|---|
| 0 à 440 ms | « Les cents », immobile. L'écran n'est jamais vide |
| 440 à 660 ms | Un l se dresse depuis la ligne de base |
| 660 à 1 033 ms | Le double du c passe au-dessus des lettres et se retourne |
| 1 033 à 1 540 ms | Il s'arrête net contre le l. Sa rotation dépasse de 7,8°, puis revient : c'est le b |
| 1 033 à 1 693 ms | Le choc fait sortir « illions » du flanc du b, avec une butée de 26 unités (2u) |

- **Place à prévoir** : le c monte à 1,3 fois la hauteur du logo au-dessus de lui. Sans cette place, poser le logo sans animation.
- À droite, garder au moins 0,4 % de la largeur du logo pour la butée. Le vide de protection suffit largement.

### Transition entre deux écrans

Le grand c se retourne sur place (440 ms), recule à peine, puis s'ouvre. **Il est la fenêtre** : dans son tracé, on voit déjà l'écran suivant, qui ne bouge pas. On entre par la goutte.

- Le c a la couleur du fond suivant. C'est ce qui rend le départ invisible.
- Au retour, la panse quitte le b, redevient un c et ouvre l'écran jaune.
- **Règle de mise en page** : au repos, le c d'un écran et le b de l'autre ne se recouvrent jamais. Sinon, on voit l'écran suivant avant le clic.
- Le tracé est recalculé à chaque image dans `clip-path: path()`. Seule la fonction `fenetre()` est à reprendre.

### Attente

Le c passe d'un côté à l'autre du l. À droite on lit b, à gauche on lit d.

| Part de la boucle | Durée | Pose |
|---|---|---|
| 0 à 37,5 % | 660 ms | Arrêt sur b |
| 37,5 à 62,5 % | 440 ms | Demi-tour, par le bas |
| 62,5 à 75 % | 220 ms | Arrêt sur d |
| 75 à 100 % | 440 ms | Demi-tour, par le haut |

- Elle **commence par un arrêt** : une attente de moins de 660 ms ne montre aucun mouvement.
- **Ne pas la couper.** On demande la fin, et elle s'arrête au prochain b (événement `animationiteration`).
- Dessin : `petit.svg` jusqu'à 32 px de haut, les tracés de `logo.svg` au-dessus.
- Vide à prévoir : 0,36 fois la hauteur du signe en dessous, 0,51 à gauche.
- Toujours avec un texte : « Envoi en cours ».

```css
.attend .panse{transform-origin:4199.5px 546px;animation:ronde 1760ms infinite} /* dans petit.svg : 5px 22px */
@keyframes ronde{
  0%,37.5%{transform:rotate(0);animation-timing-function:cubic-bezier(.34,1.36,.5,1)}
  62.5%,75%{transform:rotate(180deg);animation-timing-function:cubic-bezier(.34,1.36,.5,1)}
  100%{transform:rotate(360deg)}
}
```

### Chargement avec progression

Le c part de la gauche, passe par-dessus le chiffre et s'accroche au l à 100 %. **L'angle est la valeur** : 1,8° par pour cent. Cent pour cent, et le b est là.

- Le chiffre donne la valeur réelle tout de suite. Le c la rejoint en 440 ms.
- N'envoyer que de vraies valeurs. Sans progression connue, prendre l'attente. Dans la démonstration, les valeurs sont simulées et la page le dit.
- Le bloc porte `role="progressbar"` et `aria-valuenow`.

```js
panse.style.transform = `rotate(${1.8 * valeur - 180}deg)`; // centre : 3160px 546px ; transition : transform 440ms
```

---

## 4. Mouvement réduit

Réglage `prefers-reduced-motion`. Rien ne glisse, rien ne manque.

| Mouvement | Version calme |
|---|---|
| Entrée | Le nom est complet dès le départ. « Rejouer » montre « Les cents », puis le nom entier 880 ms après |
| Transition | L'écran change d'un coup |
| Attente | Le b reste fixe, le texte dit « Envoi en cours » |
| Chargement | Le c change de place à chaque valeur, sans glisser |

Le geste reste expliqué : la planche en bas de page montre le vol en dix poses fixes.

---

## 5. Code minimal de l'entrée, prêt à copier

Ce code a été essayé seul dans `atelier/anim-code-minimal.html`. Sans JavaScript, il se joue une fois au chargement. La couleur est celle du texte autour.

```html
<style>
.lcb{display:block;width:100%;height:auto;overflow:visible;fill:currentColor}
.lcb .vol{transform-origin:3160px 546px}
.lcb .cale{transform-origin:4466px 546px}
.lcb.joue .fut{animation:lcb-dresse 220ms 440ms cubic-bezier(.34,1.36,.5,1) backwards}
.lcb.joue .vol{animation:lcb-vol 373ms 660ms cubic-bezier(.386,.654,.674,.91) backwards}
.lcb.joue .cale{animation:lcb-cale 507ms 1033ms}
.lcb.joue .suite{animation:lcb-sort 660ms 1033ms backwards}
@keyframes lcb-dresse{from{transform:translateY(800px)}}
@keyframes lcb-vol{from{transform:rotate(-180deg)}}
@keyframes lcb-cale{
  0%{transform:rotate(0);animation-timing-function:cubic-bezier(.314,.75,.642,1)}
  27.4%{transform:rotate(7.77deg);animation-timing-function:cubic-bezier(.27,0,.587,1)}
  100%{transform:rotate(0)}
}
@keyframes lcb-sort{
  0%{transform:translateX(-2611px);animation-timing-function:cubic-bezier(.386,.654,.674,.91)}
  42.3%{transform:translateX(0);animation-timing-function:cubic-bezier(.314,.75,.642,1)}
  58.1%{transform:translateX(26px);animation-timing-function:cubic-bezier(.27,0,.587,1)}
  100%{transform:translateX(0)}
}
@media (prefers-reduced-motion:reduce){.lcb.joue *{animation:none}}
</style>

<svg class="lcb joue" viewBox="0 0 7337 793" role="img" aria-label="Les cents billions">
  <clipPath id="lcb-sol"><path d="M3900 -400H4300V780H3900Z"/></clipPath>
  <clipPath id="lcb-flanc"><path d="M4726 -300H8200V1000H4726Z"/></clipPath>
  <!-- Les cents : ne bouge pas -->
  <path d="M0 104H299V117C231 124 215 140 215 182V698C215 736 231 750 269 750H339C413 750 451 696 475 585H492L471 780H0V767C68 760 85 744 85 702V182C85 140 68 124 0 117Z"/>
  <path d="M988 533H678C678 644 738 719 832 719C896 719 942 684 980 628V654C942 744 868 793 782 793C648 793 544 690 544 550C544 402 648 299 780 299C908 299 988 390 988 533ZM680 507H864C864 394 836 325 782 325C728 325 687 390 680 507Z"/>
  <path d="M1366 323V458C1340 372 1298 325 1240 325C1200 325 1174 347 1174 382C1174 428 1208 458 1256 480C1338 518 1402 554 1402 638C1402 732 1328 793 1226 793C1174 793 1123 781 1084 757V619C1114 711 1164 767 1226 767C1276 767 1304 744 1304 708C1304 662 1270 634 1222 612C1140 574 1076 536 1076 448C1076 356 1144 299 1240 299C1288 299 1332 307 1366 323Z"/>
  <path d="M2075 656.3C2033.2 740.1 1947.6 793 1854 793C1717.6 793 1607 682.4 1607 546C1607 409.6 1717.6 299 1854 299C1961.7 299 2049 348.5 2049 409.5C2049 445.4 2019.9 474.5 1984 474.5C1948.1 474.5 1919 445.4 1919 409.5C1919 361.5 1899 331.5 1857 331.5C1785 331.5 1737 420 1737 533C1737 646 1799 719 1893 719C1969 719 2021 682 2075 630.3Z"/>
  <path d="M2577 533H2267C2267 644 2327 719 2421 719C2485 719 2531 684 2569 628V654C2531 744 2457 793 2371 793C2237 793 2133 690 2133 550C2133 402 2237 299 2369 299C2497 299 2577 390 2577 533ZM2269 507H2453C2453 394 2425 325 2371 325C2317 325 2276 390 2269 507Z"/>
  <path d="M2693 715V434C2693 392 2678 373 2628 369V356L2810 286V380C2846 329 2890 299 2947 299C3035 299 3083 360 3083 462V715C3083 748 3096 762 3141 767V780H2908V767C2953 762 2966 748 2966 715V480C2966 410 2944 377 2900 377C2864 377 2839 393 2810 423V715C2810 748 2823 762 2868 767V780H2635V767C2680 762 2693 748 2693 715Z"/>
  <path d="M3247 338H3165V325C3213 321 3241 294 3247 241L3364 196V312H3495V338H3364V646C3364 694 3387 719 3425 719C3459 719 3489 700 3511 668V694C3483 760 3437 793 3377 793C3295 793 3247 748 3247 664Z"/>
  <path d="M3855 323V458C3829 372 3787 325 3729 325C3689 325 3663 347 3663 382C3663 428 3697 458 3745 480C3827 518 3891 554 3891 638C3891 732 3817 793 3715 793C3663 793 3612 781 3573 757V619C3603 711 3653 767 3715 767C3765 767 3793 744 3793 708C3793 662 3759 634 3711 612C3629 574 3565 536 3565 448C3565 356 3633 299 3729 299C3777 299 3821 307 3855 323Z"/>
  <!-- Le l se dresse, le c vole et se cale : b -->
  <g clip-path="url(#lcb-sol)"><path class="fut" d="M4141 715V148C4141 106 4126 87 4076 83V70L4258 0V780H4083V767C4128 762 4141 748 4141 715Z"/></g>
  <g class="vol"><path class="cale" d="M4245 435.7C4286.8 351.9 4372.4 299 4466 299C4602.4 299 4713 409.6 4713 546C4713 682.4 4602.4 793 4466 793C4358.3 793 4271 743.5 4271 682.5C4271 646.6 4300.1 617.5 4336 617.5C4371.9 617.5 4401 646.6 4401 682.5C4401 730.5 4421 760.5 4463 760.5C4535 760.5 4583 672 4583 559C4583 446 4521 373 4427 373C4351 373 4299 410 4245 461.7Z"/></g>
  <!-- illions : sort du flanc du b -->
  <g clip-path="url(#lcb-flanc)"><g class="suite">
    <path d="M4832 715V434C4832 392 4817 373 4767 369V356L4949 286V715C4949 748 4962 762 5007 767V780H4774V767C4819 762 4832 748 4832 715ZM4888.5 65C4924.4 65 4953.5 94.1 4953.5 130C4953.5 165.9 4924.4 195 4888.5 195C4852.6 195 4823.5 165.9 4823.5 130C4823.5 94.1 4852.6 65 4888.5 65Z"/>
    <path d="M5105 715V148C5105 106 5090 87 5040 83V70L5222 0V715C5222 748 5235 762 5280 767V780H5047V767C5092 762 5105 748 5105 715Z"/>
    <path d="M5379 715V148C5379 106 5364 87 5314 83V70L5496 0V715C5496 748 5509 762 5554 767V780H5321V767C5366 762 5379 748 5379 715Z"/>
    <path d="M5660 715V434C5660 392 5645 373 5595 369V356L5777 286V715C5777 748 5790 762 5835 767V780H5602V767C5647 762 5660 748 5660 715ZM5716.5 65C5752.4 65 5781.5 94.1 5781.5 130C5781.5 165.9 5752.4 195 5716.5 195C5680.6 195 5651.5 165.9 5651.5 130C5651.5 94.1 5680.6 65 5716.5 65Z"/>
    <path d="M6140 299C6276.4 299 6387 409.6 6387 546C6387 682.4 6276.4 793 6140 793C6003.6 793 5893 682.4 5893 546C5893 409.6 6003.6 299 6140 299ZM6109.2 327.2C6045.3 336.1 6007.2 441.4 6024.1 562.3C6041.1 683.2 6106.8 773.8 6170.8 764.9C6234.8 755.9 6272.9 650.6 6255.9 529.7C6238.9 408.9 6173.2 318.2 6109.2 327.2Z"/>
    <path d="M6504 715V434C6504 392 6489 373 6439 369V356L6621 286V380C6657 329 6701 299 6758 299C6846 299 6894 360 6894 462V715C6894 748 6907 762 6952 767V780H6719V767C6764 762 6777 748 6777 715V480C6777 410 6755 377 6711 377C6675 377 6650 393 6621 423V715C6621 748 6634 762 6679 767V780H6446V767C6491 762 6504 748 6504 715Z"/>
    <path d="M7301 323V458C7275 372 7233 325 7175 325C7135 325 7109 347 7109 382C7109 428 7143 458 7191 480C7273 518 7337 554 7337 638C7337 732 7263 793 7161 793C7109 793 7058 781 7019 757V619C7049 711 7099 767 7161 767C7211 767 7239 744 7239 708C7239 662 7205 634 7157 612C7075 574 7011 536 7011 448C7011 356 7079 299 7175 299C7223 299 7267 307 7301 323Z"/>
  </g></g>
</svg>
```

Pour rejouer :

```js
const nom = document.querySelector('.lcb');
nom.classList.remove('joue'); nom.getBoundingClientRect(); nom.classList.add('joue');
```

---

## 6. À ne pas faire
- Retourner une autre lettre du nom, ou lancer deux mouvements en même temps.
- Ajouter un fondu, une ombre, un flou ou un changement de couleur au logo.
- Faire rouler le c : il ressemblerait à une pièce.
- Rejouer l'entrée à chaque page.

---

## 7. Contrôles

| Contrôle | Résultat |
|---|---|
| Image finale de l'entrée | Superposée à `logo.svg` en mode différence : aucun écart de forme (`atelier/anim-difference-2600.png`) |
| Poses regardées | Quatre mouvements, aller et retour compris, à 1440 et 390 px. Transition vue aussi à 820 et 1024 px |
| Cadence | 60 images par seconde sur les quatre, aucune image perdue (Chromium sans écran, sur ce PC) |
| Mouvement réduit | Page entière et boutons vus |
| Boutons en temps réel | Les sept répondent. « Revenir » et « Arrêter » ont été déclenchés par script |
| Clavier | Vrais boutons, contour de 4 px vu sur jaune et sur aubergine. Après une transition, le focus passe au bouton du nouvel écran. Aucune touche réelle n'a été pressée |

**Quatre tours de correction**

| Tour | Défaut vu | Correction |
|---|---|---|
| 1 | Le recul du c faisait une bavure ; « illions » dépassait trop et on lisait « b illions » | Recul supprimé, butée ramenée de 132 à 26 unités, sortie nette au flanc du b |
| 2 | Deux c superposés pendant la transition, filet sombre au bord de la fenêtre | Un seul c, qui devient la fenêtre ; écran composé avant d'être découpé |
| 3 | À 390 px, le b se voyait dans le c avant le clic | Zones séparées sous 1 000 px de large |
| 4 | Contour de focus presque invisible sur le jaune (1,41 de contraste) | Contour Aubergine sur fond clair, Papier sur fond sombre |

**Pour revoir une image précise** : ajouter à l'adresse `#entree@900`, `#transition@300`, `#retour@300`, `#attente@800` (en ms) ou `#chargement@64` (en %).

**Identifiants stables** : `rejouer-entree`, `rejouer-transition`, `retour-transition`, `rejouer-attente`, `arreter-attente`, `essai-bouton`, `rejouer-chargement`.

### Limites
- Essayé dans Chromium seulement. Safari, Firefox et un vrai téléphone restent à voir.
- Le contrôle automatique de `regles-site` n'a pas été lancé : seul l'outil de rendu était autorisé.
- Pendant deux ou trois images, au départ du vol, les deux c se touchent et forment une tache. C'est le dédoublement.
- La couleur jaune est #F7CB43, celle de `couleurs.md`. La fiche de `repartition.md` porte encore l'ancienne.

### Écart avec la répartition
Elle demande une rotation « autour du centre de la lettre ». Pour l'entrée et le chargement, l'axe est à mi-chemin entre le c et le b : la lettre fait bien un demi-tour, et elle arrive à sa place dans le même geste.

### Défauts du logo, signalés sans y toucher
1. **À 390 px de large**, le nom fait 37 px de haut : le vide entre la goutte et le fût se bouche, et le geste se lit moins. Sur téléphone, le grand b de l'attente ou de la transition le montre mieux.
2. **Le b retourné donne un d**, ce qui sert l'attente. Un lecteur dyslexique peut confondre les deux : d'où le texte obligatoire à côté du signe.
