# Piste 2, Trancher : les animations

**Un seul geste.** Le C a deux moitiés, le dos et les lames. Elles s'écartent de l'axe, ensemble, de la même distance. Rien d'autre ne bouge.

Voir en mouvement : `animations.html`. Chaque scène a son bouton pour rejouer et son bouton pour ralentir quatre fois.

---

## 1. D'où vient le mouvement

La fente du logo est plus étroite au sommet (12 unités de part et d'autre de l'axe) que contre le blanc (70 unités). Quand on rapproche les deux moitiés, elle se referme donc **en pointe**. Quand on les écarte, une lame monte du cœur vers le sommet. Le dessin contient déjà la coupe : l'animation la montre.

Un seul nombre règle tout, **l'écart**, en unités du logo (1280 de côté).

| Écart | Ce qu'on voit |
|---|---|
| 70 | Le C est plein, sans fente |
| 12 | La coupe atteint les deux sommets |
| 0 | Le logo exact |
| Au-delà | L'écran s'ouvre en deux |

---

## 2. Les quatre mouvements

Une seule courbe : `cubic-bezier(.86,0,.07,1)`. Elle part retenue, coupe net, se pose.

| Mouvement | Durée | Ce qui se passe | Quand l'employer |
|---|---|---|---|
| **Entrer** | 1 600 ms | Un bloc plein remplit l'écran. La lame le fend. Le recul montre que c'était le C. Le nom s'ouvre depuis l'axe | Première page, une fois par visite. Ouverture d'une présentation |
| **Passer** | 640 ms | L'écran est coupé sur l'axe. Les deux moitiés sortent. Le suivant est déjà là, immobile | Changement de page ou de grande section. Jamais pour un menu ou un onglet |
| **Attendre** | 1 920 ms par tour | La fente se ferme, puis se rouvre | Attente sans durée connue, au-delà d'une seconde |
| **Charger** | 640 ms par coup | La lame avance avec le chiffre. À cent, le bloc est traversé et l'écran s'ouvre | Attente dont on connaît l'avancement |

Les survols gardent la durée courte : **160 ms**, couleur seulement.

### Entrer, en détail

| Départ | Durée | Élément | Mouvement |
|---|---|---|---|
| 0 ms | 640 ms | Dos ; lames | `translateX` de 70 à 0 ; de −70 à 0 |
| 480 ms | 640 ms | Emblème entier | `scale` de 24 à 1, autour du point (0, −470) |
| 960 ms | 640 ms | Nom | Deux portes s'écartent, le mot reste immobile |

- **Le bloc plein couvre aussi l'arrivée de la police**, 600 ms au plus.
- **Le nom ne glisse jamais.** Au premier essai, ses deux moitiés glissaient et formaient « LES CONS » pendant un instant. Il se découvre donc sur place, du centre vers les bords.

### Passer, en détail

- **Bureau** : l'ouverture a la forme du vide du logo, droite au cœur, en lame vers le haut et le bas, avec la même pente que la fente.
- **Téléphone (820 px et moins)** : l'axe se couche. La coupe est droite, le haut répond au bas.
- **Fonds** : prendre deux écrans de tons différents. Un C clair devant une page claire se perd.
- **Mots coupés** : relire les deux moitiés d'un titre placé sur l'axe. « Construire » se coupait en « CONS » : la page dit « Livrer ».

### Attendre, en détail

Logo tenu 480 ms, fermeture 640, bloc plein 160, ouverture 640.

- **Toujours finir le tour** : le signe s'arrête ouvert, sur le logo.
- **Sous 48 px** : `petit.svg`, avec un écart de 64 au lieu de 70. Essai : `essais/attente-petit.png`. À 24 et 16 px, le mouvement se devine à peine : ajouter un mot.
- **Hors de l'écran**, la boucle s'arrête.

### Charger, en détail

- Écart = 70 − 0,58 × pourcentage. La longueur de la lame est donc l'avancement exact.
- **Un coup à la fois** : attendre la fin du coup, puis aller à la dernière valeur reçue.
- Le nom est présent : le chargement est souvent la première chose qu'on voit.
- Les valeurs de la page (18, 37, 62, 84, 100) sont une démonstration. En vrai : `await chargement.vers(valeur)`.

---

## 3. Mouvement réduit

Si la personne a demandé moins d'animations sur son appareil :

| Mouvement | Version calme |
|---|---|
| Entrer | Le logo et le nom, tout de suite |
| Passer | L'écran suivant remplace le premier |
| Attendre | Le logo fixe et la phrase « Attendre la réponse. » |
| Charger | Le chiffre et la lame avancent par paliers, sans glisser |

Les boutons « Ralentir » disparaissent : ils n'ont plus d'objet. Sans JavaScript, la page montre les états finaux.

---

## 4. L'entrée, prête à copier

HTML et CSS seuls, sans script. Essayée telle quelle à 1440 et 390 px (`essais/entree-minimale.html`). Le crénage fin du nom est dans `police.md`, partie 5.

```html
<section class="entree">
  <svg viewBox="-640 -640 1280 1280" aria-hidden="true"><g class="recul">
    <path class="dos" d="M-12 -640C-324 -532.6 -560 -355 -560 0C-560 355 -324 532.6 -12 640L-70 320C-174.7 312.7 -240 205 -240 0C-240 -205 -174.7 -312.7 -70 -320Z"/>
    <g class="lames"><path d="M12 -640C324 -532.6 478.8 -418.7 600 -200C445 -256.4 284.9 -312.5 70 -320Z"/><path d="M12 640L70 320C284.9 312.5 445 256.4 600 200C478.8 418.7 324 532.6 12 640Z"/></g>
  </g></svg>
  <h1><span class="porte"><span class="porte"><span class="mot">Les cents<i></i> billions</span></span></span></h1>
</section>
```

```css
@font-face{font-family:"Geologica";font-weight:100 900;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/geologica@6.0.1/files/geologica-latin-shrp-normal.woff2) format("woff2-variations")}
.entree{height:100svh;overflow:hidden;container-type:size;display:grid;place-content:center;justify-items:center;background:#1F6A57;color:#E1ECE5}
.entree svg{display:block;fill:currentColor;overflow:visible;width:min(40cqh,62cqw);height:min(40cqh,62cqw)}
.entree h1{position:relative;left:-.03em;margin:calc(9cqh - .147em) 0 0;font:900 min(9cqw,20cqh)/1 Geologica,"Segoe UI Black",sans-serif;font-variation-settings:"SHRP" 100;letter-spacing:-.01em;text-transform:uppercase;text-align:center;white-space:nowrap}
.porte,.mot{display:block}.porte{overflow:hidden}
.recul{transform-origin:0 -470px}
/* Une courbe, 640 ms par geste. Le nom part à 960 ms, quand l’emblème est posé */
.dos,.lames,.recul,.porte,.mot{animation:640ms cubic-bezier(.86,0,.07,1) both}
.dos{animation-name:dos}.lames{animation-name:lames}
.recul{animation-name:recul;animation-delay:480ms}
.porte,.mot{animation-delay:960ms}
.porte{animation-name:bord-droit}.porte .porte{animation-name:bord-gauche}.mot{animation-name:contre}
@keyframes dos{from{transform:translateX(70px)}}
@keyframes lames{from{transform:translateX(-70px)}}
@keyframes recul{from{transform:scale(24)}}
@keyframes bord-droit{from{transform:translateX(calc(-50% + .03em - 1px))}}
@keyframes bord-gauche{from{transform:translateX(calc(100% + 2px))}}
@keyframes contre{from{transform:translateX(calc(-50% - .03em - 1px))}}
@media (prefers-reduced-motion:reduce){.dos,.lames,.recul,.porte,.mot{animation:none}}
@media (max-width:820px){.entree h1{font-size:16.4cqw;line-height:.92;margin-top:44px}.entree h1 i{display:block;height:0}}
```

- Les `px` posés sur les tracés sont des unités du logo, pas des pixels d'écran : ne pas les changer selon la taille.
- Les trois mouvements du nom s'annulent (−50 + 100 − 50 = 0) : garder la même durée et le même départ.
- Pour les trois autres mouvements, reprendre dans `animations.html` : `trancher()`, `attente`, `chargement`.

---

## 5. Commandes et repères stables

| Scène | Rejouer | Ralentir |
|---|---|---|
| `scene-entree` | `rejouer-entree` | `ralentir-entree` |
| `scene-transition` | `rejouer-transition` | `ralentir-transition` |
| `scene-attente` | `rejouer-attente` (arrête, relance) | `ralentir-attente` |
| `scene-chargement` | `rejouer-chargement` | `ralentir-chargement` |

Ce sont de vrais boutons : Tab, puis Entrée ou Espace. **Figer une image** : ajouter `#pose=entree-800` à l'adresse. Noms possibles : `entree`, `passer`, `retour`, `attendre`, `ouvrir`, avec un temps en ms ; `charger`, avec un pourcentage.

---

## 6. Interdits

- Un fondu, un rebond, un décalage entre les deux moitiés.
- Une moitié qui bouge seule, ou une lame séparée de l'autre.
- Le logo qui tourne, se couche ou se trace au trait.
- La fente remplie d'une autre couleur.
- Deux boucles d'attente sur un même écran.

---

## 7. Contrôles et défauts restants

**Contrôlé à l'image**, en trois tours : poses figées des quatre mouvements à 1440 et 390 px, puis jeu réel après un clic, puis mouvement réduit. **Cadence** : 16,7 ms entre deux images, 16,8 au pire, aucune image perdue (Chromium sans écran, 1440 × 900). **Image finale** : tracés identiques à `logo.svg` caractère pour caractère, aucune transformation restante.

| Tour | Défaut vu | Correction |
|---|---|---|
| 1 | Le nom formait « LES CONS » | Le mot reste immobile, deux portes s'ouvrent |
| 1 | L'emblème changeait de taille au départ de la transition | Même style pour l'écran et ses copies |
| 1 | Un trait de jour sur l'axe, C plein | Les deux moitiés se recouvrent d'un pixel environ |
| 2 | Une dent d'un pixel au sommet du C plein | Recouvrement réduit de moitié |
| 2 | À 48 px, la fente ne se fermait pas | Écart porté de 46 à 64 |
| 3 | C clair perdu devant une page claire | La page chargée passe en Malachite |

**Défauts restants**

1. **L'entrée reste un aplat clair pendant 250 ms environ** avant que la lame paraisse. C'est l'effet de la courbe réservée à la piste.
2. **Le passage est très vif** : l'essentiel tient en 200 ms. Sur un très grand écran, il peut paraître brusque.
3. **À 100 %, le chiffre est plus près du dos que des pointes** : le blanc du C n'est pas symétrique.
4. **Sur téléphone, la transition perd la forme en lame** : la coupe y est droite.
5. **Défauts du logo, signalés sans y toucher** : seul, il ne dit pas « billions » ; ses pointes sont fines ; fermé, il est plus étroit de 12 %.

**Non vérifié** : Safari et Firefox ; un vrai téléphone ; la fluidité sur un ordinateur lent ; un écran de plus de 1440 px.
