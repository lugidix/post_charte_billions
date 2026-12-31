# Les mouvements de la piste 6, « Réunir »

Page à ouvrir : `animations.html`. Le dessin du logo n'est pas modifié.

## L'idée

Quatre signes viennent de quatre côtés. Quand ils sont tous là, un carré apparaît, que personne n'a tracé. Ce carré vide mène ensuite tout le reste :

- il apparaît (entrée du logo) ;
- il s'ouvre (passage d'un écran à l'autre) ;
- il se défait et se refait (attente) ;
- il se remplit (chargement).

## Les réglages communs

| Réglage | Valeur | Rôle |
|---|---|---|
| Courbe | `cubic-bezier(.16,.84,.28,1)` | La seule. Départ vif, arrivée posée, jamais de rebond |
| Durée longue | 900 ms | Un signe qui arrive, un carré qui s'ouvre |
| Durée courte | 200 ms | Un survol, une case qui se pose |
| Décalage | 90 ms | L'écart entre deux signes |

Rien n'apparaît en fondu : tout glisse, puis s'arrête net. Seule la propriété `transform` est animée, avec le contour du bouton au survol (`clip-path`).

## 1. L'entrée du logo

| Signe | Vient | Départ | Arrivée |
|---|---|---|---|
| Curseur, `web` | du haut | 0 ms | 900 ms |
| Barres, `barre-1` à `barre-4` | de droite | 90, 120, 150, 180 ms | 990 à 1 080 ms |
| Volume, `volume-cote` puis `volume-dessous` | du bas | 180 puis 225 ms | 1 080 puis 1 125 ms |
| Forme pleine, `visuel` | de gauche | 270 ms | 1 170 ms |

- **Quand** : ouverture du site, début de vidéo, première image d'une présentation. Une fois par visite.
- **Pas quand** : à chaque page, ni sur un logo de moins de 72 px.
- **Image finale** : exactement `logo.svg`, avec les mêmes tracés.
- Dans la page, chaque signe part juste derrière le bord. Le script mesure cette distance selon l'écran.

## 2. Le passage d'un écran à l'autre

Un écran est fait de quatre bords autour d'un trou carré. L'écran suivant attend dessous, à sa vraie taille. Son titre est placé pour se lire en entier dans le carré.

| Mouvement | Durée | Départ |
|---|---|---|
| Le carré grandit et pousse les bords, les signes et le texte | 900 ms | 0 ms |
| Les quatre signes suivants arrivent | 900 ms chacun | 180, 270, 360, 450 ms |
| Survol : le carré s'entrouvre | 200 ms | aussitôt |

- Durée totale : 1 350 ms. Le nouvel écran se lit dès 200 ms environ.
- Le carré grandit toujours dans la même proportion. Il reste carré du début à la fin.
- **Quand** : nouveau projet, nouvelle partie, début d'un cas client.
- **Pas quand** : un lien courant, un menu, un retour en arrière. Là, on change de page sans effet.

## 3. L'attente

- Boucle de 2 400 ms. Un signe s'écarte de 12,5 % en 600 ms, puis revient en 600 ms. Le suivant part 600 ms après le précédent.
- À la fin, chacun rentre d'où il est, en 900 ms, et la phrase change : « Je calcule le total » devient « Le total est juste ».
- **Quand** : une attente de durée inconnue, à partir d'une seconde environ. Toujours avec une phrase.
- **Tailles** : `logo.svg` à partir de 72 px, tracés de `petit.svg` à 32 px.
- La boucle s'arrête quand elle sort de l'écran.

## 4. Le chargement

- Le carré compte 10 × 10 cases, donc une case par centième. Chaque signe en envoie 25 depuis son coin.
- Une case se pose en 200 ms.
- À 100 %, le carré plein a la couleur de la page suivante. Il s'ouvre en 900 ms, et « C'est livré » arrive des deux côtés.
- **Quand** : une durée connue, comme un envoi, un export ou une mise en ligne.
- **Pour le brancher** : appeler `placer(p)` avec la vraie valeur, de 0 à 100. Les valeurs de la page sont un exemple.

## Mouvement réduit

Si l'appareil demande moins de mouvement, la page garde tous ses textes et le logo est déjà complet.

| Animation | Ce qui la remplace |
|---|---|
| Entrée | Logo en place. « Rejouer » pose les signes un à un, toutes les 300 ms, sans glisser |
| Passage | L'écran suivant prend la place d'un coup |
| Attente | Logo immobile, la phrase informe |
| Chargement | Le nombre et les cases avancent par paliers, puis « C'est livré » |

## Noms à garder

- Sections : `entree`, `cotes`, `transition`, `attente`, `chargement`.
- Boutons : `rejouer-entree`, `rejouer-transition`, `rejouer-attente`, `rejouer-chargement`.
- Logo : les noms de `logo.svg`, sans changement. Dans une page, ce logo ne se colle qu'une fois, car un nom ne peut servir deux fois.

## Code minimal de l'entrée

À coller dans une page, avec le contenu de `logo.svg` à l'endroit indiqué. Essayé seul dans `essais/anim-entree-minimale.html`.

```html
<div class="entree-logo">
  <div class="logo"><!-- coller ici le contenu de logo.svg --></div>
</div>

<style>
.entree-logo{display:grid;place-items:center;height:100vh;overflow:hidden;color:#1C1819;background:#E26C94}
.logo{width:min(80vh,80vw)}
.logo svg{display:block;width:100%;overflow:visible}

.logo path{animation:arrive 900ms cubic-bezier(.16,.84,.28,1) backwards}
@keyframes arrive{from{transform:translate(var(--x,0),var(--y,0))}}
.logo #web{--y:-240px}
.logo #donnees path{--x:240px}
.logo #barre-1{animation-delay:90ms}
.logo #barre-2{animation-delay:120ms}
.logo #barre-3{animation-delay:150ms}
.logo #barre-4{animation-delay:180ms}
.logo #volume path{--y:240px}
.logo #volume-cote{animation-delay:180ms}
.logo #volume-dessous{animation-delay:225ms}
.logo #visuel{--x:-240px;animation-delay:270ms}
@media (prefers-reduced-motion:reduce){.logo path{animation:none}}
</style>
```

Ici, 240 vaut un côté du logo, quelle que soit sa taille à l'écran. Si le logo est petit dans une grande page, augmenter ce nombre pour que les signes partent bien de hors cadre.

## Contrôles faits

Sept séries d'images, toutes regardées, dans `essais/` (`anim-t1` à `anim-t7`).

| Contrôle | Résultat |
|---|---|
| Entrée, 1440 et 390 px, de 0 à 1 400 ms | Bon |
| Image finale de l'entrée superposée à `logo.svg` | Aucun décalage visible, tracés identiques |
| Passage : les quatre écrans, dont le survol | Bon après corrections |
| Attente et arrêt | Bon |
| Chargement, ouverture et refermeture, 1440 et 390 px | Bon après corrections |
| Mouvement réduit, 1440, 1024 et 390 px | Page complète |

Corrigé en route : titres coupés dans le carré, signes qui passaient sur le texte, texte resté sur « C'est livré » au téléphone, nom de l'équipe coupé au téléphone, mot qui disparaissait d'un coup à la refermeture.

## Défauts restants

- La cadence de 60 images par seconde est visée, mais **non vérifiée** : aucune mesure n'a été faite.
- Clavier, Safari, Firefox et vrai téléphone : **non vérifiés**. Les boutons sont de vrais boutons, avec un contour visible.
- Pendant une fraction de seconde, un signe ou un titre qui s'en va peut passer derrière le bouton du bas.
- Les polices viennent d'internet. Sans connexion, des polices de secours prennent le relais et les titres changent un peu de largeur.
- Trois pages d'essai (`anim-essai-bureau`, `anim-essai-tel`, `anim-essai-cycle`) dépendaient d'un code de contrôle retiré depuis. Elles n'affichent plus les poses figées ; leurs images restent.

## Défaut du logo, signalé sans y toucher

Le carré est au centre du fichier, mais les quatre signes pris ensemble penchent vers le haut et la gauche, d'environ 7 et 6 unités sur 240. Quand le logo est seul au centre d'une page, le décaler de 2,5 % vers la droite et vers le bas, comme ici. Ne pas le faire quand le carré sert de fenêtre : c'est alors lui qui doit être au centre.
