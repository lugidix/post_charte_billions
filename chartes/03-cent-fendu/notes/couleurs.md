# Piste 2, Trancher : les couleurs

**Une seule pierre, huit tons, aucun accent.** La clarté fait tout le travail : foncé, moyen, clair.

Voir la palette en situation : `nuancier.html` et `nuancier.png` (1440 px).

**Verdict sur l'amorce** : les cinq couleurs de la fiche sont gardées telles quelles. J'en ajoute trois, Éclat, Socle et Strate, pour combler le vide entre Malachite et Veine et pour les graphiques.

---

## 1. La palette

| Nom | Rôle | HEX | RVB | OKLCH | Place, en repère |
|---|---|---|---|---|---|
| **Malachite** | Couvrir : les fonds, le logo sur clair | #1F6A57 | 31 106 87 | `oklch(.473 .079 172)` | 60 % |
| **Malachite profonde** | Porter : seconde masse, boutons, texte sur clair | #0A2A23 | 10 42 35 | `oklch(.259 .040 176)` | 22 % |
| **Poudre** | Écrire sur le foncé ; fond des documents | #E1ECE5 | 225 236 229 | `oklch(.933 .015 158)` | 8 % |
| **Joint** | Séparer : le vide de 6 px entre deux blocs | #C3D6CB | 195 214 203 | `oklch(.859 .025 161)` | 2 % |
| **Veine** | Préciser : texte secondaire sur Malachite profonde | #9CC7B3 | 156 199 179 | `oklch(.793 .054 165)` | 2 % |
| **Éclat** (ajoutée) | Signaler : icônes et repères, sur Poudre comme sur Malachite profonde | #2E896E | 46 137 110 | `oklch(.569 .095 170)` | 2 % |
| **Socle** (ajoutée) | Compter : graphiques seulement | #144B3E | 20 75 62 | `oklch(.373 .061 174)` | 2 % |
| **Strate** (ajoutée) | Compter : graphiques seulement | #65A68D | 101 166 141 | `oklch(.674 .077 168)` | 2 % |

Les places sont des repères, pas des lois. L'ouverture du nuancier les montre en surface réelle.

**Le blanc du papier (#FFFFFF) et le noir (#000000)** sont des supports, pas des couleurs de la marque : feuille blanche, tampon, télécopie, gravure.

### Pourquoi garder ce vert

Six verts ont été comparés, logo posé dessus (`essais/couleurs-verts.png`). Les versions plus vives, plus profondes ou plus vertes se rapprochent toutes du vert attribué à Starbucks, #006241 ([source tierce, non officielle](https://www.brandcolorcode.com/starbucks)).

| Essai | HEX | Écart avec #006241 |
|---|---|---|
| **Malachite, gardée** | #1F6A57 | **5,9** |
| Plus vive | #106A53 | 4,6 |
| Plus profonde | #0A634D | 3,8 |
| Dense et vive | #00644A | 2,6 |
| Plus verte | #106847 | 2,1 |
| Plus bleue | #006758 | 7,0, mais elle devient un bleu canard |

Malachite est un peu grise et un peu bleue : elle évoque une pierre, pas une enseigne. Écart de 7,2 avec le vert du logo Rolex donné par [une source tierce](https://brandpalettes.com/rolex-color-codes/), #1C5E3C. Les codes officiels de ces deux marques n'ont pas pu être ouverts.

*« Écart » désigne partout la formule CIEDE2000 : 0 = même couleur ; plus le nombre monte, plus la différence se voit.*

### La teinte n'est pas fixe, exprès

Elle glisse de 176 (foncé) à 158 (clair). Poudre à teinte 172 serait presque identique : la couleur est trop pâle pour que cela se voie. Refaire quatre codes déjà utilisés n'aurait rien apporté.

---

## 2. Contrastes calculés

Calculés avec `contraste.mjs`, arrondis vers le bas. **Dès 4,5** : tout texte. **De 3 à 4,5** : texte de 24 px et plus, icônes. **Sous 3** : interdit pour lire.

| | Profonde | Socle | Malachite | Éclat | Strate | Veine | Joint | Poudre | Blanc |
|---|---|---|---|---|---|---|---|---|---|
| **Profonde** | | 1,53 | 2,38 | 3,59 | 5,40 | 8,20 | 10,08 | 12,66 | 15,34 |
| **Socle** | 1,53 | | 1,54 | 2,33 | 3,51 | 5,33 | 6,55 | 8,23 | 9,97 |
| **Malachite** | 2,38 | 1,54 | | 1,51 | 2,26 | 3,44 | 4,23 | 5,32 | 6,44 |
| **Éclat** | 3,59 | 2,33 | 1,51 | | 1,50 | 2,28 | 2,80 | 3,52 | 4,26 |
| **Strate** | 5,40 | 3,51 | 2,26 | 1,50 | | 1,51 | 1,86 | 2,34 | 2,84 |
| **Veine** | 8,20 | 5,33 | 3,44 | 2,28 | 1,51 | | 1,22 | 1,54 | 1,86 |
| **Joint** | 10,08 | 6,55 | 4,23 | 2,80 | 1,86 | 1,22 | | 1,25 | 1,52 |
| **Poudre** | 12,66 | 8,23 | 5,32 | 3,52 | 2,34 | 1,54 | 1,25 | | 1,21 |

### Paires permises

| Usage | Texte | Fond | Contraste |
|---|---|---|---|
| Texte courant | Poudre | Malachite | 5,32 |
| Texte courant | Poudre | Malachite profonde | 12,66 |
| Texte courant | Malachite profonde | Poudre | 12,66 |
| Texte courant | Malachite profonde | Joint ; Veine | 10,08 ; 8,20 |
| Texte courant ou titre | Malachite | Poudre ; blanc | 5,32 ; 6,44 |
| Texte secondaire | Veine | Malachite profonde | 8,20 |
| 24 px et plus | Joint ; Veine | Malachite | 4,23 ; 3,44 |
| Icône, repère, 24 px et plus | Éclat | Poudre ; Malachite profonde | 3,52 ; 3,59 |

### Paires interdites

| Paire | Contraste | Le piège |
|---|---|---|
| Malachite profonde sur Malachite, pour un texte | 2,38 | Élégant en grand, illisible en petit |
| Éclat sur Malachite | 1,51 | Le signal disparaît |
| Éclat sur Joint | 2,80 | Juste sous la limite |
| Veine ou Joint sur Poudre | 1,54 ; 1,25 | Texte fantôme |
| Socle sur Malachite ou sur Malachite profonde | 1,54 ; 1,53 | Deux foncés qui se confondent |

### Trois règles qui en découlent

1. **Le vide change de camp.** Entre deux blocs foncés, il est en Joint. Entre deux blocs clairs, il passe en Malachite. Cela corrige le défaut 3 de `police.md`.
2. **Un bouton Malachite profonde sur Malachite** n'a que 2,38 de contraste avec son fond. Son texte en Poudre (12,66) le fait lire : jamais de bouton sans texte ici.
3. **Jamais d'information par la couleur seule.** Erreur, réussite, alerte : une icône et une phrase, dans la couleur du texte. Aucun rouge.

---

## 3. Le logo, couleur par couleur

Le logo est toujours d'un seul ton. **Huit accords, pas un de plus.**

| Logo | Fond | Contraste | Emploi |
|---|---|---|---|
| **Poudre** | Malachite | 5,32 | L'accord principal |
| **Poudre** | Malachite profonde | 12,66 | Version sombre, petites tailles |
| **Malachite** | Poudre | 5,32 | Documents, papeterie |
| **Malachite** | Blanc du papier | 6,44 | Feuille blanche, facture |
| **Malachite profonde** | Poudre | 12,66 | En-tête de page claire, petites tailles |
| **Malachite profonde** | Joint | 10,08 | Aplat clair |
| **Malachite profonde** | Veine | 8,20 | Aplat clair |
| **Noir** | Blanc | 21,00 | Une seule encre |

- **Interdits** : logo en Veine, Joint, Éclat, Socle ou Strate ; logo sur Éclat ou Strate ; deux tons dans le même logo ; fente remplie.
- **Une exception** : Malachite profonde sur Malachite (2,38), immense et coupé par le bord, une fois que le nom a été vu. C'est un décor, pas une signature.

---

## 4. Les trois versions d'écran

La **version Malachite** est la signature. La sombre sert le soir et les outils de travail. La claire sert les documents et les longues lectures.

| Élément | Malachite | Sombre | Claire |
|---|---|---|---|
| Fond | Malachite | Malachite profonde | Poudre |
| Seconde masse | Malachite profonde | Malachite | Malachite |
| Texte | Poudre | Poudre | Malachite profonde |
| Texte secondaire | Poudre | Veine | Malachite |
| Vide entre deux blocs | Joint | Joint | Malachite |
| Champ de formulaire | Poudre | Poudre | Malachite |
| Bouton, puis survol | Profonde, puis Poudre | Poudre, puis Malachite | Profonde, puis Malachite |
| Icône, repère | Poudre | Éclat ou Veine | Éclat ou Malachite |

```css
:root{
  --malachite:#1F6A57;--profonde:#0A2A23;--poudre:#E1ECE5;--joint:#C3D6CB;
  --veine:#9CC7B3;--eclat:#2E896E;--socle:#144B3E;--strate:#65A68D;
  /* version Malachite, la signature */
  --fond:var(--malachite);--masse:var(--profonde);--encre:var(--poudre);--encre-2:var(--poudre);--vide:var(--joint);
  --champ:var(--poudre);--champ-encre:var(--profonde);--bouton:var(--profonde);--bouton-encre:var(--poudre);
}
[data-version="sombre"]{
  --fond:var(--profonde);--masse:var(--malachite);--encre-2:var(--veine);
  --bouton:var(--poudre);--bouton-encre:var(--profonde);
}
[data-version="claire"]{
  --fond:var(--poudre);--masse:var(--malachite);--encre:var(--profonde);--encre-2:var(--malachite);--vide:var(--malachite);
  --champ:var(--malachite);--champ-encre:var(--poudre);
}
```

Dans une masse, le texte repasse toujours en Poudre.

---

## 5. Six couleurs pour les graphiques Power BI

### Le principe : six marches égales

Chaque ton a environ 1,5 fois le contraste du suivant. Les graphiques se lisent donc par la clarté, et la clarté reste visible pour une personne daltonienne.

| Ordre | Fond clair (Poudre) | Contraste avec le fond | Fond foncé (Malachite profonde) | Contraste avec le fond |
|---|---|---|---|---|
| 1 | Malachite #1F6A57 | 5,32 | Strate #65A68D | 5,40 |
| 2 | Veine #9CC7B3 | 1,54 | Socle #144B3E | 1,53 |
| 3 | Malachite profonde #0A2A23 | 12,66 | Poudre #E1ECE5 | 12,66 |
| 4 | Strate #65A68D | 2,34 | Malachite #1F6A57 | 2,38 |
| 5 | Socle #144B3E | 8,23 | Veine #9CC7B3 | 8,20 |
| 6 | Éclat #2E896E | 3,52 | Éclat #2E896E | 3,59 |

L'ordre est mélangé exprès. Deux séries qui se suivent ont toujours au moins 2,28 de contraste entre elles ; sur fond clair, les cinq premières dépassent 3,4.

### Contrôle pour les daltoniens

Simulation avec les [matrices de Machado, Oliveira et Fernandes, 2009](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html), au degré le plus fort.

| Vision | Plus petit écart entre deux tons |
|---|---|
| Ordinaire | 10,2 |
| Sans rouge (protan) | 9,9 |
| Sans vert (deutan) | 9,3 |
| Sans bleu (tritan) | 10,1 |
| En gris | 9,3 |

**À savoir** : sans rouge ou sans vert, toute la marque devient brun-gris. On la reconnaît alors à la forme et au bloc, pas à « son vert ».

### Règles

- **Écrire le nom et le chiffre dans le bloc, ou juste à côté.** Une légende seule ne suffit pas au-delà de quatre séries d'une même teinte.
- **Pourquoi c'est obligatoire** : six tons ne peuvent pas tous avoir 3 de contraste avec le fond et entre eux. La règle d'accessibilité accepte un graphique dont la valeur est aussi écrite ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).
- **Texte dans un bloc** : Poudre sur Malachite profonde, Socle et Malachite ; Malachite profonde sur Strate et Veine. Sur Éclat, 24 px et plus, ou à côté.
- **Courbes** : trois au plus, en tons d'au moins 3 de contraste avec le fond. Nom écrit au bout de chacune.
- **Un vide** entre les blocs, de la couleur du fond.
- **Bon ou mauvais résultat** : une flèche et un mot. Les tons ne jugent pas.

### Thème, fond clair

```json
{
  "name": "Les cents billions, Trancher clair",
  "dataColors": ["#1F6A57", "#9CC7B3", "#0A2A23", "#65A68D", "#144B3E", "#2E896E"],
  "good": "#0A2A23", "neutral": "#2E896E", "bad": "#1F6A57",
  "maximum": "#0A2A23", "center": "#2E896E", "minimum": "#9CC7B3", "null": "#C3D6CB",
  "firstLevelElements": "#0A2A23", "secondLevelElements": "#1F6A57",
  "thirdLevelElements": "#C3D6CB", "fourthLevelElements": "#1F6A57",
  "background": "#E1ECE5", "secondaryBackground": "#C3D6CB", "tableAccent": "#1F6A57"
}
```

### Thème, fond foncé

```json
{
  "name": "Les cents billions, Trancher sombre",
  "dataColors": ["#65A68D", "#144B3E", "#E1ECE5", "#1F6A57", "#9CC7B3", "#2E896E"],
  "good": "#E1ECE5", "neutral": "#65A68D", "bad": "#9CC7B3",
  "maximum": "#E1ECE5", "center": "#65A68D", "minimum": "#1F6A57", "null": "#144B3E",
  "firstLevelElements": "#E1ECE5", "secondLevelElements": "#9CC7B3",
  "thirdLevelElements": "#144B3E", "fourthLevelElements": "#9CC7B3",
  "background": "#0A2A23", "secondaryBackground": "#144B3E", "tableAccent": "#65A68D"
}
```

Les noms des réglages viennent de la [documentation de Microsoft](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom). Elle précise que `background` colore aussi le trait entre les parts d'un anneau ou d'une carte à cases : le vide de la marque s'y fait seul.

- **À compléter** avec le bloc `textClasses` de `police.md`. Pour le thème foncé, y remplacer #0A2A23 par #E1ECE5.
- **Au-delà de six séries**, Power BI fabrique lui-même d'autres teintes (même page) : regrouper le reste dans « Autres ».
- **Non essayé** dans Power BI. Vérifier la couleur de fond de la page, qui se règle peut-être à part.

---

## 6. Impression

### Valeurs CMJN de départ, THÉORIQUES

Ces valeurs sont calculées, jamais imprimées. **Une épreuve est obligatoire.** Elles viennent des mesures d'imprimerie [FOGRA39](https://registry.color.org/cmyk-registry/chardata/FOGRA39.txt) (offset, papier couché), en cherchant le mélange le plus proche de l'écran. Entre deux mesures, le résultat est estimé.

| Couleur | C | M | J | N | Encre totale | Écart prévu, papier couché |
|---|---|---|---|---|---|---|
| Malachite | 90 | 35 | 70 | 25 | 220 % | 0,8 |
| Malachite profonde | 100 | 40 | 70 | 80 | 290 % | 2,7 |
| Poudre | 15 | 3 | 13 | 0 | 31 % | 0,4 |
| Joint | 29 | 8 | 24 | 0 | 61 % | 0,4 |
| Veine | 45 | 7 | 36 | 0 | 88 % | 0,1 |
| Éclat | 80 | 25 | 65 | 10 | 180 % | 0,9 |
| Socle | 85 | 15 | 65 | 70 | 235 % | 0,7 |
| Strate | 65 | 17 | 52 | 0 | 134 % | 0,3 |

La formule rapide des convertisseurs donne 71/0/18/58 pour Malachite. Elle ignore le papier et l'encre : ne pas l'utiliser.

### Ce que l'impression fait perdre

| Couleur | Papier couché | Papier non couché |
|---|---|---|
| **Malachite profonde** | Un peu moins profonde (2,7) | **Devient gris foncé (15)** |
| **Malachite** | Presque fidèle (0,8) | **Perd plus d'un quart de sa vivacité (5,9)** |
| **Poudre, Joint** | Fidèles, mais très peu d'encre : elles virent vite | Non calculé ; teinter le papier dans la masse est plus sûr |

- Le papier non couché est lu dans [FOGRA47](https://registry.color.org/cmyk-registry/chardata/FOGRA47.txt). Le noir pur n'y descend qu'à 31 de clarté, contre 14,6 pour Malachite profonde à l'écran.
- **Malachite est sensible** : 5 points de cyan en moins donnent un écart de 2,4. Demander au conducteur de surveiller le cyan.

### Ton direct

**Malachite en ton direct dès que le budget le permet**, et toujours sur papier non couché. Il évite aussi les points de trame dans la fente du logo.

1. Choisir sur un **nuancier réel**, couché et non couché, à la lumière du jour.
2. Comparer avec l'écran calé, puis avec ces valeurs mesurables : Lab D50 **40 / −28 / 4** pour Malachite, **15 / −14 / 1** pour Malachite profonde.
3. Prendre la référence la plus grise et la plus bleue en cas de doute, jamais la plus vive.
4. Écarter la référence 3425 C : la source tierce citée plus haut l'attribue à Starbucks.
5. Noter ici la référence retenue. **Je n'en donne aucune : je n'ai pas de nuancier sous les yeux.**

### Papier et finitions

| Support | Papier | Finition |
|---|---|---|
| **Carte de visite** | Très épais, couché mat ou lisse, teinte Poudre ou blanc froid | **Tranche teintée en Malachite** : le verbe de la piste, au bord de l'objet |
| **Verso, couverture** | Aplat Malachite en ton direct | Emblème immense en **gaufrage à sec** ou en creux, sans dorure |
| **Dossier, coffret** | Papier vert teinté dans la masse | Sérigraphie Poudre |
| **Papier à lettres** | Non couché, blanc froid | Logo Malachite en ton direct |
| **Enseigne, plaque** | Pierre ou métal peint mat | Emblème creusé, une seule matière |

- **Oui** : mat, creux, tranche, découpe droite. **Non** : dorure, argent, vernis brillant, dégradé, coin arrondi.
- **Papier froid**, jamais crème : il jaunirait Poudre.
- **Grand aplat foncé** : pellicule mate résistante aux traces, et rainage avant tout pli.
- **Logo clair sur fond en quatre encres** : sous 20 mm, prendre `petit.svg` ou un ton direct. Un petit décalage des plaques boucherait les pointes. Cette limite est un repère, à vérifier sur épreuve.

### Version une couleur

- **Une encre au choix** : Malachite, Malachite profonde ou noir, à 100 %, sur papier clair.
- **En négatif** : logo laissé en blanc dans un aplat plein.
- **Sans gris ni trame.** Tampon, gravure, broderie, fax : la forme suffit.

---

## 7. Interdits de couleur

- Une deuxième teinte, un accent, un métal.
- Un dégradé ou une transparence. **Ranger les tons du sombre au clair en bandes fines** fait un faux dégradé, qui ressemble à des tubes de métal : alterner les tons.
- Un filet ou un contour coloré. Exception reprise de `police.md` : le contour de 6 px du champ actif.
- Un vert vif ou brillant : le ¢ évoque déjà la monnaie.
- Des bandes fines, rapprochées et parallèles : elles rappellent un maillot de sport ou un code-barres.
- Une couleur du tableau d'une autre piste.

---

## 8. Contrôles et défauts restants

**Contrôlé** : police chargée, aucun débordement à 1440 et 390 px ; contrastes calculés ; quatre visions simulées ; trois tours de correction regardés à l'image. Les calculs sont dans `essais/couleurs-lib.js`, `couleurs-verts.html`, `couleurs-calcul.html` et `couleurs-impression.html`.

**Défauts restants**

1. **Une seule teinte limite les graphiques.** À six séries, la légende seule ne suffit pas : il faut écrire dans ou près des blocs.
2. **Éclat ne porte aucun petit texte** : 3,52 avec Poudre, 3,59 avec Malachite profonde.
3. **Malachite reste voisine d'autres verts de marque.** C'est la forme qui distingue, pas la couleur.
4. **Version claire** : le champ plein en Malachite peut passer pour un bouton. Le libellé et les coins coupés du bouton font la différence.
5. **Vert et signe ¢** ensemble évoquent l'argent. À surveiller dans les textes et les images.
6. **Défauts du logo, signalés sans y toucher** : immense, il ne se lit plus comme un C si la page coupe son dos ; garder le dos presque entier. Ses pointes et le haut de sa fente sont fins : l'impression en quatre encres peut les boucher en petit.

**Non vérifié** : toute épreuve papier ; le thème dans Power BI ; les codes officiels de Starbucks et de Rolex ; le comportement des teintes très claires sur papier non couché ; le rendu dans Safari et Firefox.
