# Piste 3 : les couleurs

**En une phrase** : un jaune et une aubergine échangent leur place, et la marque se lit dans les deux sens.

On voit la palette en situation dans `nuancier.html` (`nuancier.png`, 1440 px). Les calculs se refont avec `atelier/couleurs-mesures.html`.

---

## 1. Ce qui change par rapport à la fiche

**Le jaune passe de #FFC629 à #F7CB43.** Le jaune de départ est, au code près, celui de Bumble ([Brand Color Code](https://www.brandcolorcode.com/bumble), [Mobbin](https://mobbin.com/colors/brand/bumble.md)). Une grande marque ne démarre pas avec la couleur d'une autre.

Écart mesuré avec d'autres jaunes connus (CIEDE2000 : 0 veut dire identique, plus le nombre monte, plus la différence se voit) :

| Marque | Code relevé | Jaune de départ | Bouton-d'or retenu |
|---|---|---|---|
| Bumble | #FFC629 | **0,0** | 3,4 |
| [DHL](https://www.brandcolorcode.com/dhl) | #FFCC00 | 3,0 | 3,5 |
| [Caterpillar](https://www.brandcolorcode.com/caterpillar) | #FFC400 | 1,3 | 4,3 |
| [National Geographic](https://www.brandcolorcode.com/national-geographic) | #FFD800 | 6,7 | 5,3 |
| [IKEA](https://www.brandcolorcode.com/ikea) | #FBDA0C | 7,9 | 6,1 |

- Le nouveau jaune est à égale distance de ses deux plus proches voisins. Il est un peu moins vif, donc plus doux sur un grand fond.
- Il garde son nom : le bouton-d'or est « une nuance de jaune tirant sur l'orangé » ([Wikipédia](https://fr.wikipedia.org/wiki/Bouton_d%27or_(couleur))).
- Il reste assez foncé pour ne pas ressembler de loin au blanc de la piste 4 : 0,142 d'écart de clarté, la répartition en demande 0,14.
- **Aucun jaune n'est vraiment libre.** Ce qui est à nous, c'est le couple jaune et aubergine, et la façon de l'échanger.

**L'aubergine ne change pas.** Huit variantes ont été comparées (`atelier/couleurs-1.png`). Les plus vives rapprochent du violet et or des [Lakers](https://teamcolorcodes.com/los-angeles-lakers-color-codes/) (#552583, #FDB927), une affiliation à éviter.

**Ajouts** : Lilas et Pelure, pour la version sombre. Écorce et Pollen, pour les graphiques seulement.

---

## 2. La palette

| Nom | HEX | RVB | OKLCH | Dosage | Rôle |
|---|---|---|---|---|---|
| **Bouton-d'or** | #F7CB43 | 247 203 67 | 0,858 0,154 90 | 50 % | Fond qui ouvre ; bouton sur Papier |
| **Aubergine** | #2D1232 | 45 18 50 | 0,239 0,068 321 | 30 % | Logo, titres, textes, filets ; fond qui répond |
| **Papier** | #F7F4F9 | 247 244 249 | 0,971 0,007 312 | 10 % | Fond des pages longues |
| **Lilas gris** | #E3DAE7 | 227 218 231 | 0,899 0,020 316 | 4 % | Encadrés, champs de formulaire |
| **Aubergine moyenne** | #6F5574 | 111 85 116 | 0,488 0,058 321 | 2 % | Texte second, le jour |
| **Lilas** | #C09DC6 | 192 157 198 | 0,741 0,070 321 | 2 % | Texte second, le soir |
| **Pelure** | #44254A | 68 37 74 | 0,321 0,075 321 | 2 % | Panneaux, le soir |

Le dosage est un repère pour l'ensemble d'un site ou d'une brochure, pas un calcul à faire page par page. Seule règle fixe : **le jaune couvre au moins la moitié du premier écran ou de la couverture.**

### Bien s'en servir
- **Le jaune porte des titres et des phrases courtes.** Un long texte se lit sur Papier.
- **Les tons clairs s'obtiennent en points**, pas en dégradé. L'aubergine grossit en points jusqu'à devenir le fond.
- **Jaune et Lilas, jamais seuls ensemble** : le duo évoque Pâques.
- **Ne pas illustrer le mot « aubergine » par le légume** : son emoji a un second sens.
- **Erreur, réussite** : une icône et une phrase, dans la couleur du texte. Aucun rouge, aucun vert.

---

## 3. Contrastes

Calculés avec `contraste.mjs`, arrondis vers le bas. Texte courant : 4,5 au moins. Gros titres et icônes : 3 au moins ([W3C, contraste des éléments graphiques](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).

### Paires permises

| Texte | Fond | Contraste | Usage |
|---|---|---|---|
| Aubergine | Papier | 15,48 | Tout |
| Papier | Aubergine | 15,48 | Tout |
| Aubergine | Lilas gris | 12,41 | Tout |
| Papier | Pelure | 11,96 | Tout |
| Aubergine | Bouton-d'or | 10,91 | Tout, textes courts |
| Bouton-d'or | Aubergine | 10,91 | Titres, boutons |
| Bouton-d'or | Pelure | 8,43 | Titres, boutons |
| Lilas | Aubergine | 7,13 | Texte second |
| Aubergine moyenne | Papier | 5,96 | Texte second |
| Lilas | Pelure | 5,51 | Texte second |
| Aubergine moyenne | Lilas gris | 4,78 | Texte second |
| Aubergine moyenne | Bouton-d'or | 4,20 | Gros titres seulement |

### Paires interdites

| Paire | Contraste | Pourquoi |
|---|---|---|
| Bouton-d'or et Papier, dans les deux sens | 1,41 | Illisible |
| Bouton-d'or et blanc | 1,54 | Illisible |
| Bouton-d'or et Lilas gris | 1,13 | Illisible |
| Bouton-d'or et Lilas | 1,52 | Illisible, et évoque Pâques |
| Lilas sur Papier | 2,16 | Trop pâle : le Lilas est réservé aux fonds sombres |
| Aubergine moyenne sur Aubergine | 2,59 | Trop sombre : prendre le Lilas |
| Pelure et Aubergine | 1,29 | Deux fonds, jamais un texte |

Un champ se distingue mal de son fond par sa seule couleur (1,24 le jour, 1,29 le soir). Il porte donc toujours un filet de 4 px, Aubergine le jour, Bouton-d'or le soir.

### Le logo

| Logo | Fond | Contraste | Quand |
|---|---|---|---|
| Aubergine | Bouton-d'or | 10,91 | Version première |
| Bouton-d'or | Aubergine | 10,91 | Version retournée |
| Aubergine | Papier ou blanc | 15,48 et 16,87 | Documents, factures |
| Papier | Aubergine | 15,48 | Si le jaune est déjà ailleurs dans la page |
| Aubergine | Lilas gris | 12,41 | Encadrés |
| Bouton-d'or | Pelure | 8,43 | Panneaux de la version sombre |

Le logo n'a **qu'une couleur à la fois**. Jamais le b d'une autre couleur, jamais de contour, jamais sur une trame de points.

---

## 4. La version sombre : la palette retournée

| Rôle | Le jour | Le soir |
|---|---|---|
| Fond | Papier | Aubergine |
| Panneau | Lilas gris | Pelure |
| Titre, bouton, filet | Aubergine | Bouton-d'or |
| Texte | Aubergine | Papier |
| Texte second | Aubergine moyenne | Lilas |

**Elle ne sert jamais de première image.** Réduite et en gris, elle ressemblerait au bleu nuit de la piste 1 : clarté 0,24 contre 0,21. On la garde pour le confort de lecture et les sections intérieures.

---

## 5. Graphiques et Power BI

### Six couleurs, dans cet ordre

| Ordre | Nom | HEX | Clarté | Sur Papier | Chiffre écrit dedans |
|---|---|---|---|---|---|
| 1 | Aubergine | #2D1232 | 0,24 | 15,48 | Papier |
| 2 | Bouton-d'or | #F7CB43 | 0,86 | 1,41, contour obligatoire | Aubergine |
| 3 | Aubergine moyenne | #6F5574 | 0,49 | 5,96 | Papier |
| 4 | Lilas | #C09DC6 | 0,74 | 2,16, contour obligatoire | Aubergine |
| 5 | Écorce | #4E3C00 | 0,37 | 9,77 | Papier |
| 6 | Pollen | #A28003 | 0,61 | 3,42 | Aubergine |

**Pourquoi elles tiennent** : chaque couleur est à environ 0,12 de clarté de la suivante, et l'ordre alterne foncé et clair. Écorce et Pollen sont le même jaune, en plus sombre.

### Ce que voient les daltoniens

Simulation avec les [matrices de Machado, Oliveira et Fernandes](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html), au degré le plus fort :

| Vue | Paire la plus proche | Écart | Voisines dans l'ordre conseillé, au moins |
|---|---|---|---|
| Normale | Aubergine et Aubergine moyenne | 21,4 | 26,8 |
| Protanopie (sans le rouge) | Aubergine et Aubergine moyenne | 21,3 | 25,6 |
| Deutéranopie (sans le vert) | Aubergine et Aubergine moyenne | 21,4 | 27,6 |
| Tritanopie (sans le bleu) | Aubergine et Écorce | 12,4 | 26,1 |
| En gris | Bouton-d'or et Lilas | 10,3 | 25,7 |

### Règles
- **Contour Aubergine de 2 px** sur Bouton-d'or et Lilas, comme le conseille le [W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) pour une part jaune. Sinon, écrire la valeur à côté.
- **Une seule série compte** : elle prend le Bouton-d'or cerné, les autres passent en Aubergine moyenne.
- **Sur fond Aubergine** : quatre séries au plus, Bouton-d'or, Papier, Lilas, Pollen. En gris, les deux premières se rapprochent : écrire les valeurs.
- **Bon ou mauvais** : toujours un signe ▲ ou ▼ avec la couleur.

### Thème à importer
Les noms de réglages viennent de la [documentation de Microsoft](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom). Les polices sont celles de `police.md`.

```json
{
  "name": "Les cents billions, piste 3",
  "dataColors": ["#2D1232", "#F7CB43", "#6F5574", "#C09DC6", "#4E3C00", "#A28003"],
  "good": "#2D1232",
  "neutral": "#6F5574",
  "bad": "#A28003",
  "maximum": "#2D1232",
  "center": "#C09DC6",
  "minimum": "#E3DAE7",
  "null": "#F7F4F9",
  "firstLevelElements": "#2D1232",
  "secondLevelElements": "#6F5574",
  "thirdLevelElements": "#E3DAE7",
  "fourthLevelElements": "#6F5574",
  "background": "#F7F4F9",
  "secondaryBackground": "#E3DAE7",
  "tableAccent": "#2D1232",
  "textClasses": {
    "callout": { "fontFace": "Georgia", "fontSize": 32, "color": "#2D1232" },
    "title": { "fontFace": "Georgia", "fontSize": 14, "color": "#2D1232" },
    "header": { "fontFace": "Georgia", "fontSize": 12, "color": "#2D1232" },
    "label": { "fontFace": "Cambria", "fontSize": 11, "color": "#2D1232" }
  }
}
```

Le contour des barres n'est pas dans ce fichier : il se règle dans chaque visuel. **Non vérifié** : ce thème n'a pas été importé dans Power BI.

---

## 6. Impression

**Aucun essai papier n'a été fait.** Cette partie prépare la discussion avec l'imprimeur, elle ne la remplace pas.

### Deux encres suffisent
Le bon choix est l'impression en **deux tons directs** : un jaune en aplat, une aubergine imprimée par-dessus. Les tons clairs se font en points d'aubergine.

**Les références se choisissent sur un nuancier réel**, à la lumière du jour, en version couchée et en version non couchée. Aucune n'est donnée ici, car un écran ne permet pas de la choisir. Critères :
- le jaune ne doit tirer ni vers l'orange, ni vers le citron ;
- l'aubergine doit se lire violette à côté d'un vrai noir ;
- vérifier les deux encres l'une sur l'autre, pas côte à côte.

Points d'aubergine à essayer sur papier blanc (calcul sans l'élargissement du point à l'impression, donc à baisser) : Lilas gris 28 %, Aubergine moyenne 90 %.

### CMJN de départ, théorique
Conversion mathématique, sans profil d'imprimeur. **Ne pas envoyer ces valeurs telles quelles.**

| Couleur | C / M / J / N | Ce qui risque de se perdre |
|---|---|---|
| Bouton-d'or | 0 / 18 / 73 / 3 | Peu de perte. Retirer le noir, qui salit le jaune. Le magenta décide de tout : trop, il devient orange |
| Aubergine | 10 / 64 / 0 / 80 | **La plus fragile.** Elle vire au noir ou au brun. Demander moins de noir, plus de cyan et de magenta |
| Aubergine moyenne | 4 / 27 / 0 / 55 | Devient grise |
| Lilas | 3 / 21 / 0 / 22 | Perd sa fraîcheur |
| Lilas gris | 2 / 6 / 0 / 9 | Points très fins, teinte instable d'un tirage à l'autre |
| Papier | 1 / 2 / 0 / 2 | Ne s'imprime pas : c'est la feuille |
| Pelure | 8 / 50 / 0 / 71 | Se confond avec l'Aubergine : réserver à l'écran |

Petit texte en quatre couleurs : les encres se décalent et le bord devient flou. Le tirer en aubergine directe, ou en noir seul.

### Papier et finitions
Conseils de métier, à confirmer avec l'imprimeur.

| Support | Choix |
|---|---|
| Papier | Blanc neutre, mat et lisse. Ni crème, ni ivoire : ils faussent le jaune et sont interdits à cette piste |
| Carte de visite | Recto jaune, verso aubergine. Un seul coin très arrondi, découpé à la forme |
| Version de luxe | Carton teinté aubergine dans la masse, tranche peinte en jaune, b en creux |
| Jaune sur carton sombre | Une couche de blanc d'abord, sinon le jaune disparaît |
| À éviter | Dorure or ou cuivre, vernis en relief, papier brillant |

### Une seule couleur
- **Aubergine** ou **noir** sur clair, **blanc** sur sombre. Jamais le jaune seul : 1,54 sur blanc.
- **Gravure, tampon, broderie** : la matière suffit, sans couleur. Sous 110 mm de large, faire un essai, comme le demande `note.md`.

---

## 7. À copier

```css
:root{
  --or:#F7CB43;--aubergine:#2D1232;--papier:#F7F4F9;--lilas-gris:#E3DAE7;
  --moyenne:#6F5574;--lilas:#C09DC6;--pelure:#44254A;
  --ecorce:#4E3C00;--pollen:#A28003; /* graphiques seulement */

  --fond:var(--papier);--panneau:var(--lilas-gris);--titre-couleur:var(--aubergine);
  --texte-couleur:var(--aubergine);--second:var(--moyenne);
  --bouton:var(--aubergine);--sur-bouton:var(--papier);
}
.soir{
  --fond:var(--aubergine);--panneau:var(--pelure);--titre-couleur:var(--or);
  --texte-couleur:var(--papier);--second:var(--lilas);
  --bouton:var(--or);--sur-bouton:var(--aubergine);
}
```

Sur le jaune, le bouton reste Aubergine et son texte Papier.

---

## 8. Contrôles et limites

**Fait** : trois tours de correction au rendu, en 1440 et 390 px. Polices chargées à chaque rendu. Demi-tour du u vu avant et après.

**Défauts du logo, signalés sans y toucher**
1. En jaune sur aubergine, le nom paraît un peu plus gras qu'en aubergine sur jaune. C'est un effet de l'œil, normal en négatif. À surveiller en petit.
2. À 210 px de large, le vide entre la goutte et le fût du b est bouché, comme l'annonce `note.md`. La couleur n'y change rien.

**Reste à faire**
- **Remplacer #FFC629 par #F7CB43** dans la fiche piste 3 de `repartition.md`. C'est fait dans `specimen.html` et `apercu.html` depuis la relecture.
- Choisir les deux encres sur un nuancier réel et tirer une épreuve.
- Importer le thème dans Power BI.
- Vérifier les couleurs déposées avant tout dépôt de marque : les codes ci-dessus viennent de sites tiers, pas des chartes officielles.
- Le contrôle automatique de `regles-site` n'a pas été lancé : seuls les outils de rendu et de contraste étaient autorisés.
- La copie d'un code au clic est refusée dans le navigateur d'essai. Le code se sélectionne alors tout seul. La copie réussie n'a pas été vue.
- Sur téléphone, le grand graphique se fait glisser sur le côté.
