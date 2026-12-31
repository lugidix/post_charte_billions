# Piste 5, Sceller : les couleurs

Page à regarder : `nuancier.html`. Images : `nuancier.png` (1440 px) et `nuancier-390.png` (téléphone).
Calculs : `essais/couleurs-serie.html`, `essais/couleurs-impression.html`, `essais/couleurs-lib.js`.

**Mesuré** : calculé ou lu au rendu. **Proposé** : mon choix, pas essayé en vrai. **Non vérifié** : à contrôler avant de s'engager.

---

## 1. Du noir, puis quatre paliers de lumière

**On part du noir. À chaque palier, le contraste est multiplié par 2,14.** Au quatrième, on arrive au blanc. Ce nombre n'est pas choisi au goût : 2,14 multiplié quatre fois par lui-même donne 21, le contraste entre le noir et le blanc.

Cinq cases côte à côte, quatre joints entre elles. Chaque joint est un palier.

| Palier | Nom | HEX | RVB | OKLCH | Contraste avec le noir | Rôle | Colonnes sur 15 |
|---|---|---|---|---|---|---|---|
| départ | **Noir** | #000000 | 0 0 0 | 0 0 0 | 1,00 | Le fond, le calme | 9 |
| 1 | **Filet** | #434343 | 67 67 67 | 0.383 0 0 | 2,12 | Les lignes ; second texte sur gris | ½ |
| 2 | **Retrait** | #757575 | 117 117 117 | 0.562 0 0 | 4,55 | Second texte sur noir ; cadre d'un champ | ½ |
| 3 | **Gris de groupe** | #B1B1B1 | 177 177 177 | 0.760 0 0 | 9,79 | Le sceau, les titres, les textes ; fond des dossiers | 3 |
| 4 | **Blanc** | #FFFFFF | 255 255 255 | 1 0 0 | 21,00 | Une seule chose par écran : le travail du client | 1 |
| hors échelle | **Tôle** | #1F1F1F | 31 31 31 | 0.239 0 0 | 1,27 | Un second plan, sous un objet. Jamais une information | 1 |

**Le dosage est le nombre lui-même.** Cent billions s'écrit avec un seul 1 et quatorze zéros. Quinze colonnes, une seule en blanc. C'est un repère, pas un calcul : un dossier gris ou une facture blanche s'en écartent.

**Trois règles**
1. Pour donner plus de force, on ajoute de la lumière, jamais une couleur.
2. Le blanc n'appartient pas à l'agence. Il désigne le travail du client, un résultat ou un montant.
3. Un état s'écrit avec un mot : « Reçu », « Contrôlé », « Livré ». Jamais avec du vert ou du rouge.

### Pourquoi ces gris
- **Sans aucune teinte.** Posés à côté du projet d'un client, ils ne jurent avec rien. La couleur est laissée aux projets.
- **Le gris de groupe est le gris d'un métal éclairé.** Plus clair, il éteint le blanc : la seule chose blanche ne se voit plus. Plus foncé, le sceau perd sa lumière.
- **Les écarts sont égaux.** Deux niveaux de texte ne se confondent donc pas.
- **Le prix à payer.** Le second texte sur noir n'a que 4,55 de contraste, juste au-dessus du minimum. On ne l'emploie que pour une note, jamais pour une consigne.

---

## 2. Selon le fond : la nuit, le dossier, la feuille

La version sombre est la première. Le dossier gris est la version claire. **Tout s'inverse, sauf le blanc.**

| Rôle | Nuit, première | Dossier, version claire | Feuille du client | Panneau |
|---|---|---|---|---|
| Fond | Noir | Gris de groupe | Blanc | Tôle |
| Sceau | Gris de groupe | Noir | Noir | Gris de groupe |
| Titre et texte | Gris de groupe | Noir | Noir | Gris de groupe |
| Second texte | Retrait | Filet | Filet | Gris de groupe, en 15 px |
| Lignes | Filet | Noir | Noir autour des cases, Gris dans un tableau | Filet |
| Cadre d'un champ | Retrait | Noir | Noir | Retrait |
| La seule chose blanche | un mot, un montant | la feuille | la feuille entière | un mot, un montant |

**Un champ, ou un bouton, est un cadre fermé de 2 px.** Un champ et son bouton partagent un filet : trois traits verticaux à eux deux, jamais quatre. Au survol et au clavier, le cadre et le mot passent au blanc.

```css
:root{
  --noir:#000000;--filet:#434343;--retrait:#757575;--gris:#B1B1B1;--blanc:#FFFFFF;--tole:#1F1F1F;
  --surligneur:#DBF350;--copie:#48D1FA;--onglet:#F6850B;--registre:#269A69;--tampon:#E01531;--stylo:#2342EB;
  --fond:var(--noir);--texte:var(--gris);--second:var(--retrait);--trait:var(--filet);--cadre:var(--retrait);--sceau:var(--gris);
}
.dossier{--fond:var(--gris);--texte:var(--noir);--second:var(--filet);--trait:var(--noir);--cadre:var(--noir);--sceau:var(--noir)}
.feuille{
  --fond:var(--blanc);--texte:var(--noir);--second:var(--filet);--trait:var(--noir);--cadre:var(--noir);--sceau:var(--noir);
  --surligneur:#9F970F;--copie:#0F85C1;--onglet:#A95304;--registre:#1B623F;--tampon:#84030C;--stylo:#0E0589;
}
.panneau{--fond:var(--tole);--texte:var(--gris);--second:var(--gris);--trait:var(--filet);--cadre:var(--retrait);--sceau:var(--gris)}

/* Un champ et son bouton : le fond est le cadre, les deux cases sont posées dessus */
.champ{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px;padding:2px;background:var(--cadre)}
.champ>*{height:52px;padding:0 18px;border:0;border-radius:0;background:var(--fond);color:var(--texte);font:inherit}
```

---

## 3. Ce qui se lit

Contrastes calculés avec `contraste.mjs`. Il faut 4,5 pour un texte, 3 pour un très gros titre, une icône ou un cadre.

**La règle à retenir : deux paliers d'écart, et on lit.** Un seul palier d'écart, ce sont deux surfaces, jamais un texte.

| | Noir | Tôle | Filet | Retrait | Gris | Blanc |
|---|---|---|---|---|---|---|
| **Noir** | | 1,27 | 2,12 | 4,55 | 9,79 | 21,00 |
| **Tôle** | 1,27 | | 1,66 | 3,57 | 7,68 | 16,48 |
| **Filet** | 2,12 | 1,66 | | 2,14 | 4,61 | 9,89 |
| **Retrait** | 4,55 | 3,57 | 2,14 | | 2,14 | 4,60 |
| **Gris de groupe** | 9,79 | 7,68 | 4,61 | 2,14 | | 2,14 |
| **Blanc** | 21,00 | 16,48 | 9,89 | 4,60 | 2,14 | |

### Paires permises

| Paire | Contraste | Emploi |
|---|---|---|
| Blanc sur Noir, Noir sur Blanc | 21,00 | La seule chose blanche ; la feuille du client |
| Blanc sur Tôle | 16,48 | La seule chose blanche d'un panneau |
| Filet sur Blanc | 9,89 | Second texte d'une feuille |
| Gris sur Noir, Noir sur Gris | 9,79 | Tous les textes |
| Gris sur Tôle | 7,68 | Tous les textes d'un panneau |
| Filet sur Gris | 4,61 | Second texte d'un dossier, dès 15 px |
| Retrait sur Noir | 4,55 | Une note, dès 15 px |
| Retrait sur Tôle | 3,57 | **Cadre d'un champ seulement**, jamais un texte |

### Paires interdites

| Paire | Contraste | À la place |
|---|---|---|
| Blanc sur Gris, en texte | 2,14 | Noir. La feuille blanche posée sur le gris reste permise : c'est une surface |
| Retrait sur Gris | 2,14 | Filet |
| Filet sur Noir, en texte | 2,12 | Retrait |
| Filet sur Tôle, en texte | 1,66 | Gris de groupe |
| Tôle sur Noir, en information | 1,27 | Gris de groupe |

---

## 4. Le sceau, couleur par couleur

Une seule couleur à la fois, posée à plat. Les trois lettres et le cadre ont toujours la même. Le joint et les ouvertures n'en ont aucune : on y voit le fond. Aucun dégradé, aucune teinte, aucun or.

| Sceau | Fond | Contraste | Emploi |
|---|---|---|---|
| **Gris de groupe** | Noir | 9,79 | La version première, partout |
| Noir | Gris de groupe | 9,79 | Dossiers, devis, bilans |
| Gris de groupe | Tôle | 7,68 | Panneaux |
| Noir | Blanc | 21,00 | Facture, tampon, fax |
| Blanc | Noir | 21,00 | Quand il n'y a qu'une encre claire, ou pour une icône |
| Retrait | Noir | 4,55 | Pied de page, à côté du nom |
| Filet | Gris de groupe | 4,61 | Pied de dossier |
| Noir ou Blanc | Couleur d'un client | 4,58 au moins | Prendre celui des deux qui contraste le plus (mesuré sur toutes les clartés possibles) |
| Tôle | Noir | 1,27 | Fin de document, **à partir de 96 px**, et après que le nom a été lu ailleurs. Ne compte jamais comme signature unique |

**Refusés**
- Le sceau dans une couleur prêtée aux données.
- Une lettre d'une couleur et les autres d'une autre, même en gris.
- Un joint teinté, ou une ouverture remplie.
- Le sceau sur une photo sans aplat.
- Le sceau sur un fond de sa propre couleur : il disparaît en entier.

---

## 5. Prêté : six couleurs pour les données

Un client a ses couleurs : on prend les siennes. Sinon, on lui prête celles-ci. Elles portent des noms de fournitures de bureau et **ne sortent jamais d'un graphique** : ni bouton, ni titre, ni fond, ni sceau.

| Nom | Sur Noir | RVB | OKLCH | Contraste | Texte dedans | Sur feuille blanche | RVB | OKLCH | Contraste | Texte dedans |
|---|---|---|---|---|---|---|---|---|---|---|
| **Copie** | #48D1FA | 72 209 250 | 0.804 0.128 222 | 11,77 | Noir | #0F85C1 | 15 133 193 | 0.588 0.130 240 | 4,08 | Noir |
| **Tampon** | #E01531 | 224 21 49 | 0.578 0.225 23 | 4,32 | Blanc | #84030C | 132 3 12 | 0.387 0.156 27 | 10,50 | Blanc |
| **Surligneur** | #DBF350 | 219 243 80 | 0.918 0.183 117 | 16,94 | Noir | #9F970F | 159 151 15 | 0.662 0.138 106 | 3,04 | Noir |
| **Registre** | #269A69 | 38 154 105 | 0.611 0.126 160 | 5,90 | Noir | #1B623F | 27 98 63 | 0.443 0.091 157 | 7,32 | Blanc |
| **Stylo** | #2342EB | 35 66 235 | 0.489 0.252 267 | 3,05 | Blanc | #0E0589 | 14 5 137 | 0.294 0.191 268 | 14,98 | Blanc |
| **Onglet** | #F6850B | 246 133 11 | 0.728 0.174 57 | 8,27 | Noir | #A95304 | 169 83 4 | 0.539 0.136 53 | 5,34 | Blanc |

Toutes dépassent 3 sur leur fond. **Jamais sur Tôle** (Stylo n'y fait plus qu'environ 2,4) **ni directement sur Gris** (Surligneur, environ 1,4) : un graphique se pose sur du Noir ou sur une feuille blanche.

### Pour les daltoniens

Plus petit écart entre deux couleurs (CIEDE2000). Zéro voudrait dire identiques. Les vues sont simulées avec les matrices de [Machado, Oliveira et Fernandes](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html), au degré le plus fort.

| Vue | Deux couleurs quelconques, sur Noir | Deux voisines, sur Noir | Deux couleurs quelconques, sur Blanc | Deux voisines, sur Blanc |
|---|---|---|---|---|
| Ordinaire | 29,2 | 35,6 | 21,3 | 35,9 |
| Sans rouge | 14,1 | 29,2 | 11,9 | 27,4 |
| Sans vert | 14,3 | 29,3 | 13,1 | 31,2 |
| Sans bleu | 14,8 | 21,2 | 15,0 | 20,8 |
| Photocopie | 8,7 | 18,0 | 7,5 | 15,6 |

**L'ordre du tableau est l'ordre à garder.** Onglet, Registre et Tampon sont les trois que le daltonisme rapproche : ils ne se suivent jamais. Dans des barres empilées, on peut aussi ranger du plus foncé au plus clair, comme dans le nuancier ; l'écart daltonien le plus faible tombe alors à 14,1.

**Règles**
- Le nom est écrit au bout de la barre ou de la courbe. Sur téléphone, où la place manque, il passe sous le graphique, à côté de sa couleur.
- Entre deux morceaux d'une barre, un seul filet de la couleur du fond.
- Au-delà de six séries, regrouper dans « Autres », en Retrait.
- Une seule série à lire ? Tout en gris, et elle seule en couleur, ou en Blanc sur Noir.

### Les deux thèmes Power BI

Un pour l'écran, un pour la feuille. Il n'y en a pas d'autre dans la piste. Écrits d'après la [documentation de Microsoft](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom). **Non essayés dans Power BI.**

```json
{
  "name": "Les cents billions, écran",
  "dataColors": ["#48D1FA", "#E01531", "#DBF350", "#269A69", "#2342EB", "#F6850B"],
  "good": "#B1B1B1", "neutral": "#757575", "bad": "#FFFFFF",
  "maximum": "#B1B1B1", "center": "#757575", "minimum": "#434343", "null": "#1F1F1F",
  "firstLevelElements": "#B1B1B1",
  "secondLevelElements": "#B1B1B1",
  "thirdLevelElements": "#434343",
  "fourthLevelElements": "#757575",
  "background": "#000000",
  "secondaryBackground": "#1F1F1F",
  "tableAccent": "#757575",
  "textClasses": {
    "title":   { "fontFace": "Times New Roman", "fontSize": 18, "color": "#B1B1B1" },
    "callout": { "fontFace": "Times New Roman", "fontSize": 28, "color": "#FFFFFF" },
    "header":  { "fontFace": "Arial", "fontSize": 12, "color": "#B1B1B1" },
    "label":   { "fontFace": "Arial", "fontSize": 11, "color": "#B1B1B1" }
  }
}
```

```json
{
  "name": "Les cents billions, feuille",
  "dataColors": ["#0F85C1", "#84030C", "#9F970F", "#1B623F", "#0E0589", "#A95304"],
  "good": "#434343", "neutral": "#757575", "bad": "#000000",
  "maximum": "#000000", "center": "#757575", "minimum": "#B1B1B1", "null": "#FFFFFF",
  "firstLevelElements": "#000000",
  "secondLevelElements": "#434343",
  "thirdLevelElements": "#B1B1B1",
  "fourthLevelElements": "#757575",
  "background": "#FFFFFF",
  "secondaryBackground": "#B1B1B1",
  "tableAccent": "#000000",
  "textClasses": {
    "title":   { "fontFace": "Times New Roman", "fontSize": 18, "color": "#000000" },
    "callout": { "fontFace": "Times New Roman", "fontSize": 28, "color": "#000000" },
    "header":  { "fontFace": "Arial", "fontSize": 12, "color": "#000000" },
    "label":   { "fontFace": "Arial", "fontSize": 11, "color": "#434343" }
  }
}
```

- « Bad » ne veut pas dire mauvais : c'est ce qui demande un regard. Il prend le blanc sur l'écran, le noir sur la feuille, avec un mot écrit : « En retard de deux jours ».
- Un seul chiffre `callout` par page : c'est la chose blanche.
- Après six couleurs, Power BI en invente d'autres à partir des nôtres (même page). D'où la règle de six séries au plus.

---

## 6. Imprimé : une seule encre, le noir

**Le gris n'est pas imprimé : c'est le papier. Le blanc non plus : c'est la feuille du client.**

### Si l'on doit imprimer un gris : valeurs THÉORIQUES

Calculées à partir de mesures publiques : [FOGRA39](https://registry.color.org/cmyk-registry/chardata/FOGRA39L.txt) pour un papier couché, [FOGRA52](https://registry.color.org/cmyk-registry/chardata/FOGRA52.txt) pour un papier non couché. Rien n'a été imprimé. Une épreuve est obligatoire.

| Couleur | Couché, C M J N | Non couché, C M J N |
|---|---|---|
| Noir, textes et sceau | 0 0 0 100 | 0 0 0 100 |
| Filet | 0 0 0 90 | **hors d'atteinte** |
| Retrait | 0 0 0 69 | 0 0 0 74 |
| Gris de groupe | 0 0 0 41 | 0 0 0 39 |
| Tôle | ne pas imprimer | ne pas imprimer |

- **Toujours la seule encre noire.** Un gris fait de quatre encres vire au rose ou au vert au moindre écart de presse.
- **Ne pas prendre la conversion rapide d'un logiciel** : pour le gris de groupe, la formule simple donne 31 au lieu de 41. Il sortirait trop clair.
- **Grand aplat noir** : le noir seul peut paraître gris foncé. Le mélange se règle avec l'imprimeur.

### Les six couleurs prêtées, sur papier couché : valeurs THÉORIQUES

L'écart se lit ainsi : sous 2, l'œil le voit peu. La vivacité est ce qui reste de l'éclat de l'écran.

| Couleur, version feuille | C M J N | Écart | Vivacité gardée |
|---|---|---|---|
| Surligneur | 15 5 100 40 | 0,6 | 100 % |
| Copie | 80 30 0 10 | 0,9 | 96 % |
| Registre | 75 0 70 60 | 1,6 | 89 % |
| Onglet | 0 65 100 40 | 2,6 | 87 % |
| Tampon | 0 100 100 55 | 3,7 | 82 % |
| **Stylo** | 100 100 0 40 | **11,2** | **46 %** |

### Ce que l'impression fait perdre

- **Stylo** : la plus fragile. Son bleu vire au violet gris. Un mélange avec moins de noir (100 100 0 10) serait un peu plus fidèle (9,8), mais il se confondrait avec Tampon en photocopie (3,5 au lieu de 6,2).
- **Les couleurs d'écran** : ne jamais les imprimer. Le Stylo d'écran, #2342EB, garde moins de la moitié de sa vivacité.
- **Tôle et Filet** : sur papier non couché, le noir n'est pas assez profond pour les distinguer. L'échelle perd ses deux paliers les plus sombres. Remplacer Filet par un trait noir plus fin.
- **Non couché, six couleurs** : non calculé.

### Ton direct

Deux usages seulement. **Je ne donne aucune référence, car je n'ai vu aucun nuancier réel.** À choisir sur le papier définitif, à la lumière du jour, au plus près de ces cibles (Lab, D50).

| Usage | Cible | Consigne |
|---|---|---|
| Gris de groupe, sur une feuille blanche | 72 / 0 / 0 | Refuser tout gris qui tire vers le bleu, le vert ou le beige |
| Stylo, si un graphique est souvent imprimé | 14 / 41 / −68 | Prendre le bleu le plus profond, pas le plus violet |

### Papiers, proposés

| Pièce | Papier | Marquage |
|---|---|---|
| Chemise, dossier | Gris neutre teinté dans la masse, mat, proche de 72 en clarté | Une encre noire |
| Feuille du client | Blanc neutre et lisse. Ni crème, ni ivoire | Une encre noire |
| Carte, 85 × 55 mm | Noir teinté dans la masse, épais, tranche noire. Trois cases : le sceau, le nom, la personne | Sceau à chaud en **gris satiné** ; nom en blanc opaque ; le reste en gris |
| Facture | La feuille blanche ordinaire du bureau | Une encre noire |

### Version en une couleur

Noir sur la matière, ou la matière dans le noir. Jamais de gris tramé pour un tampon, une gravure ou un fax. **Sous 8 mm, prendre `petit.svg`** : les mêmes lettres, avec un joint et des ouvertures plus larges, que l'encre ne bouche pas.

---

## 7. Le métal

Plaque et insigne sont en **métal gris**, sans dorure. La plaque n'est jamais noire : le gris est la matière, le noir est le creux.

| Surface | Creux | Effet | Emploi | Rang, nom proposé |
|---|---|---|---|---|
| **Poli** | noirci | Les trois lettres sautent aux yeux | Un seul objet à la fois, petit | Commit |
| **Satiné** | gris | On le lit de près | La surface courante : cartes, plaques | Core |
| **Mat** | du même gris | Seule la lumière le montre | La pièce la plus importante : plus c'est important, moins ça brille | Root |

- **Relief.** Le cadre domine, les trois lettres sont un cran plus bas, le joint et les ouvertures sont le creux.
- **Aucun émail.** Le creux est du métal patiné, assombri par la matière elle-même.
- **La lumière est franche et vient d'un seul côté.** Sur la même pièce, on va du blanc au presque noir. Un métal éclairé partout devient du plastique gris.
- **Refusés** : or, cuivre, chrome façon miroir, vernis brillant, pelliculage brillant, bleu marine, émail noir.
- **À confirmer avec un graveur** : la finesse. Sur un insigne de 18 mm, le cadre fait 1,87 mm, le joint 0,47 mm, en creux, et la partie la plus fine des lettres 0,45 mm. La pointe du L fait exception : elle est coupée net, à 0,21 mm de large.

---

## 8. Réserves

1. **Retrait est à la limite** : 4,55 sur Noir pour un minimum de 4,5. Sur un mauvais écran, une note peut fatiguer.
2. **Le noir absolu** (#000000) peut laisser une légère traînée au défilement sur certains écrans. Non essayé sur un vrai téléphone.
3. **Le gris de groupe est calme, presque sévère.** Une page sans métal ni chose blanche deviendrait terne : il en faut toujours une des deux.
4. **Trois couleurs prêtées voisinent avec d'autres pistes** : Registre et l'Éclat de la piste 2 (écart 7,7), Copie et le Dégel de la piste 6 (8,0), Stylo et l'Outremer de la piste 1 (9,7). Aucun code n'est commun, et chez nous elles restent dans les graphiques.
5. **Nos gris ressemblent à ceux de la piste 4** (4,3 entre Retrait et sa Mine HB). C'est inévitable entre gris neutres. La différence vient du fond : noir chez nous, blanc chez elle.
6. **Le sceau en Tôle sur Noir ne se lit presque plus.** C'est voulu en fin de document, et seulement là.
7. **Un nuancier montre du blanc plus souvent qu'une page courante** : il doit bien exposer la couleur. La règle d'une seule chose blanche vaut pour les pages de travail.

### Contrôles
**Regardé au rendu** : la page entière à 390 et 1440 px, le haut de la page à 1024 px, l'ouverture animée à trois instants. **Mesuré** à 360, 390, 820, 1024, 1440 et 1920 px, en mouvement réduit : aucun débordement, aucun texte sous 14 px, aucun texte hors de sa case, aucune image cassée, aucun message de console, les deux polices chargées.

**Non vérifié** : Safari, Firefox, vrai téléphone ; le champ et son bouton au survol et au clavier ; l'allumage au défilement regardé image par image ; impression, tons directs, papiers, marquage à chaud, métal ; import dans Power BI ; avis de vraies personnes daltoniennes. Le contrôle automatique `verifier.mjs` n'a pas été lancé, car la commande n'était pas autorisée ici.
