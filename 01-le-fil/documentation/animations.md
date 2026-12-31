# Animations

Une main invisible trace d’un seul trait, à vitesse constante. Un bout de fil fuchsine montre où elle va, le trait noir la suit.

Le code est dans [fil.js](../animations/fil.js) et [fil.css](../animations/fil.css), la démonstration dans [animations/index.html](../animations/index.html).

## Les réglages

| Mouvement | Durée | Courbe | Quand | Jamais |
|---|---|---|---|---|
| **Entrée du logo** | 2 600 ms | `linear` | Première page de la visite, une seule fois | À chaque page |
| **Passage d'un écran à l'autre** | 1 300 ms | `linear` | D'une page à la suivante | Dans un formulaire |
| **Attente** | 1 300 ms par tour, sans fin | `linear` | Durée inconnue, au-delà d'une seconde | Sans une phrase à côté, ou près d'un montant |
| **Progression** | Celle du chargement | `linear` | Durée connue | Avec une valeur inventée |
| **Survol d'un bouton** | 90 ms | `linear` | Bouton, lien | Pendant un autre mouvement |

2 600 ms est la mesure de base. Le passage et l'attente en prennent la moitié.

### Trois règles
1. **Un seul mouvement à la fois.** Pendant qu'un dessin se trace, le fil de la page et l'attente sont immobiles.
2. **La fuchsine est à un seul endroit.** Elle quitte le bouton quand le dessin commence, et y revient à la fin.
3. **Aucun fondu, aucun rebond.** La vitesse constante est voulue : elle imite une table traçante.

## Ce que fait chaque mouvement

### Entrée du logo
Tout le symbole tient dans un seul geste.
1. Un trait fin de 1,5 px part du bout du C. Il a toujours 68 unités d'avance : c'est la distance entre le bout du fil et le haut de la barre.
2. Le trait plein le recouvre. Il dessine le C, la boucle et le B, d'une pièce, sans aucun vide.
3. La main arrive derrière la future barre. Elle monte, fait demi-tour, puis descend. Le fil s'ouvre là où la barre passe devant.

### Passage d'un écran à l'autre
Une feuille de la couleur du fond entre par la droite, recouvre l'écran, puis sort par la gauche. La page change pendant qu'elle est couverte.
- Un seul fil traverse la feuille et fait la boucle du logo autour de la barre.
- Le bout fuchsine avance en tête, le trait noir le suit.
- Recouvrir prend 650 ms, découvrir autant.

### Attente
C'est la boucle du logo, refermée autour de la barre : même rayon (17), même épaisseur (17), même vide au croisement (8,5). Une fois par tour, on lit ¢.
- Elle reste en noir et blanc : elle peut durer, et la fuchsine s'userait.
- Testée à 264, 48 et 24 px de haut. Pas en dessous.
- La retirer dès que le travail est fini : `Fil.attente` renvoie la fonction qui l'efface.

### Progression
C'est la même boucle, déroulée dix fois sur la barre couchée. **Une boucle vaut dix pour cent** : on peut compter les tours.
- Le fil suit la valeur donnée à `p.poser(42)`. Lui donner la vraie valeur, sans jamais la faire reculer.

## Mouvement réduit

| Mouvement | Version calme |
|---|---|
| Entrée | Le logo est là tout de suite |
| Passage | L'écran suivant est affiché d'un coup, sans glissement |
| Attente | Signe fixe, avec sa phrase |
| Progression | Le trait noir suit la valeur, sans bout fuchsine en avance |
