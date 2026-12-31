# Piste 1, Tresser : le système de couleurs

**Décision.** Six bleus d'une même teinte tiennent la page. Un cuivre, en deux tons, y passe une seule fois, en **filet** : un trait d'un pixel de haut et de 72 de long, court, droit et couché. Il se pose sur les bleus où il se lit, et il manque sur ceux où il se perdrait.

`nuancier.html` montre la palette en situation, `nuancier.png` son rendu en 1440 px. La page a besoin de `construction/couleurs-outils.js` et de `etoffe.js` : garder les trois ensemble.

## 1. Les huit couleurs

| Nom | Rôle | HEX | RVB | OKLCH |
|---|---|---|---|---|
| **Nuit** | Fond principal ; texte et signe sur fond clair | `#0A1730` | 10, 23, 48 | 0.209 0.053 262 |
| **Nuit claire** | Panneau, champ de formulaire | `#192C54` | 25, 44, 84 | 0.300 0.077 263 |
| **Ardoise** | Texte secondaire sur fond clair | `#3F557F` | 63, 85, 127 | 0.451 0.074 263 |
| **Brume** | Texte secondaire et trait des champs, sur fond sombre | `#8FA0BF` | 143, 160, 191 | 0.703 0.049 262 |
| **Voile** | Encadré sur fond clair, quadrillage de graphique | `#CBD5E7` | 203, 213, 231 | 0.871 0.027 262 |
| **Givre** | Texte et signe sur fond sombre ; fond des documents | `#E6EBF5` | 230, 235, 245 | 0.939 0.015 264 |
| **Cuivre** | Le filet, sur Nuit et Nuit claire | `#D48257` | 212, 130, 87 | 0.685 0.117 48 |
| **Cuivre foncé** | Le même filet, sur Givre et Voile | `#8D481F` | 141, 72, 31 | 0.480 0.108 48 |

Ni noir pur, ni blanc pur, ni gris chaud. Les six bleus restent entre 262° et 264°, les deux cuivres à 48°.

### Ce que je change dans la fiche

| Couleur | Fiche | Ici | Raison mesurée |
|---|---|---|---|
| Nuit claire | #16264A | #192C54 | Le panneau se devinait à peine sur Nuit : 1,19, contre 1,29 |
| Ardoise | #50628A | #3F557F | Illisible en petit sur un encadré Voile : 4,11, contre 5,04 |
| Cuivre | #C9875F | #D48257 | L'ancien tirait vers la couleur peau. Celui-ci est plus rouge et plus soutenu |
| Cuivre foncé | #8A4B2B | #8D481F | Les deux cuivres étaient à 52° et 46° : ils partagent maintenant une teinte |
| Voile | absente | #CBD5E7 | Le fond clair n'avait pas d'encadré |
| Part du cuivre | 2 à 3 % | environ 0,01 % | Un filet de 72 × 1 px couvre 0,006 % d'un écran de 1 440 × 900 ; le trait d'un lien, 0,01 % |

Nuit, Brume et Givre ne bougent pas. `apercu.html` et `specimen.html` portent ces valeurs depuis la relecture de la charte.

## 2. Le dosage

Ce sont des repères, pas des lois. Les deux premières lignes sont mesurées au pixel sur une maquette de 1440 × 900 (`construction/couleurs-calcul-2.html`). Les deux autres sont des points de départ. La maquette mesurée n'a pas d'étoffe : une tresse ou une toile au bord du premier écran y ajoute les six bleus sur environ un tiers de la largeur. Cette part n'a pas été mesurée au pixel.

| Support | Fond | Mots et signe | Autres bleus | Filet |
|---|---|---|---|---|
| Premier écran | Nuit, 98 % hors étoffe | Givre, 1,8 % | Dans l'étoffe seulement | 0,01 % |
| Page de lecture | Givre, 97 % | Nuit, 2,6 % | Voile : un seul encadré, 8 % au plus | 0,01 % |
| Tableau de bord | Givre, environ 85 % | Nuit, 5 % | Série de graphiques, 10 % | La seule courbe à suivre |
| Imprimé | Un seul fond par objet | L'autre extrême | Aucun | Un filet, ou rien |

**Trois gestes interdits** : un aplat de cuivre, deux filets visibles à la fois, un mot écrit en cuivre. Dans le nuancier, le filet est grossi à 14 px pour montrer sa couleur, il revient sur chaque bande où il se lit, et les échantillons de série la répètent. C'est une exception de nuancier.

**Exporter les images en PNG.** Dans mes aperçus compressés, un trait d'un pixel devenait gris alors que le rendu d'origine était juste. Pour une image compressée ou une visioconférence, passer le filet à 2 px.

## 3. Version sombre et version claire

Le sombre ouvre et impressionne : site, couverture, écran d'accueil. Le clair se lit longtemps : devis, compte rendu, rapport.

| Rôle | Sombre | Clair |
|---|---|---|
| Fond | Nuit | Givre |
| Panneau, encadré, champ | Nuit claire | Voile |
| Texte, titres, signe | Givre | Nuit |
| Texte secondaire, trait des champs | Brume | Ardoise |
| Filet | Cuivre | Cuivre foncé |

```css
:root{
  --nuit:#0A1730; --nuit-claire:#192C54; --ardoise:#3F557F;
  --brume:#8FA0BF; --voile:#CBD5E7; --givre:#E6EBF5;
  --cuivre:#D48257; --cuivre-fonce:#8D481F;
}
.sombre{--fond:var(--nuit);--panneau:var(--nuit-claire);--texte-1:var(--givre);--texte-2:var(--brume);--trait:var(--cuivre)}
.claire{--fond:var(--givre);--panneau:var(--voile);--texte-1:var(--nuit);--texte-2:var(--ardoise);--trait:var(--cuivre-fonce)}
```

- **Champ de formulaire** : le panneau ne suffit pas à le délimiter (1,29 en sombre, 1,23 en clair). Toujours ajouter un trait dessous, Brume ou Ardoise. [La règle d'accessibilité](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) demande 3 pour ce qui permet de reconnaître un contrôle.
- **Erreur** : une icône et une phrase, dans la couleur du texte. Aucun rouge.
- **Lien** : souligné par le filet, jamais signalé par la couleur seule.

## 4. Contrastes calculés

Calculés avec `contraste.mjs`, arrondis vers le bas. Seuils : 4,5 pour un texte, 3 pour un trait utile ou un gros titre.

### Paires permises

| Dessus | Dessous | Contraste | Usage |
|---|---|---|---|
| Givre | Nuit | 14,91 | Texte, titres, signe |
| Givre | Nuit claire | 11,48 | Texte d'un panneau, signe |
| Givre | Ardoise | 6,23 | Texte court |
| Voile | Nuit | 12,06 | Texte |
| Voile | Nuit claire | 9,29 | Légende |
| Brume | Nuit | 6,74 | Texte secondaire, signe discret |
| Brume | Nuit claire | 5,19 | Aide dans un champ |
| Nuit | Givre | 14,91 | Texte, titres, signe |
| Nuit | Voile | 12,06 | Texte d'un encadré, signe |
| Nuit | Brume | 6,74 | Texte court |
| Ardoise | Givre | 6,23 | Texte secondaire, signe discret |
| Ardoise | Voile | 5,04 | Note dans un encadré |
| Cuivre | Nuit | 6,05 | Le filet |
| Cuivre | Nuit claire | 4,66 | Le filet |
| Cuivre foncé | Givre | 5,70 | Le filet |
| Cuivre foncé | Voile | 4,61 | Le filet |

### Paires interdites

| Dessus | Dessous | Contraste | À la place |
|---|---|---|---|
| Cuivre | Givre | 2,46 | Cuivre foncé |
| Cuivre | Voile | 1,99 | Cuivre foncé |
| Cuivre foncé | Nuit | 2,61 | Cuivre |
| Cuivre foncé | Nuit claire | 2,01 | Cuivre |
| Cuivre, Cuivre foncé | Brume | 1,11 et 2,58 | Pas de filet |
| Cuivre, Cuivre foncé | Ardoise | 2,53 et 1,09 | Pas de filet |
| Ardoise | Nuit | 2,39 | Brume |
| Ardoise | Nuit claire | 1,84 | Brume |
| Brume | Givre | 2,21 | Ardoise |
| Brume | Voile | 1,78 | Ardoise |
| Brume | Ardoise | 2,82 | Givre |

## 5. Le signe

Une seule couleur à la fois, posée à plat. Six versions, visibles au bas du nuancier :

| Version | Usage |
|---|---|
| Givre sur Nuit | La version principale |
| Nuit sur Givre | La version des documents |
| Givre sur Nuit claire | Panneau |
| Nuit sur Voile | Encadré |
| Brume sur Nuit | Discrète : pied de page, liste de partenaires, dès 48 px de haut |
| Ardoise sur Givre | Discrète, mêmes conditions |

**Jamais** de cuivre dans le signe, ni deux couleurs, ni dégradé, ni ombre, ni cercle ou cadre autour. Jamais sur une photo, sauf dans une zone calme et presque unie.

## 6. Six couleurs pour les graphiques Power BI

Cinq bleus comparent, le cuivre désigne. De simples nuances d'un seul bleu tombaient à 8,3 d'écart entre voisines. J'alterne donc des bleus francs et des bleus presque gris, toujours dans la teinte de la marque.

| Ordre | Série | Sur Givre | Contraste | Sur Nuit | Contraste | Repère de forme |
|---|---|---|---|---|---|---|
| 1 | Outremer | `#405B9E` | 5,47 | `#4F79CE` | 4,20 | Rond |
| 2 | Nuit, ou Givre | `#0A1730` | 14,91 | `#E6EBF5` | 14,91 | Carré |
| 3 | Cendre | `#6F7585` | 3,85 | `#8D94A4` | 5,86 | Losange |
| 4 | Azur | `#6983CE` | 3,06 | `#9EBBFF` | 9,34 | Triangle |
| 5 | Fumée | `#404755` | 7,80 | `#5F6575` | 3,05 | Triangle inversé |
| 6 | Cuivre | `#8D481F` | 5,70 | `#D48257` | 6,05 | Aucun : c'est la courbe à suivre |

**Daltonisme.** Plus petit écart entre deux couleurs de la série (mesure CIEDE2000), simulé avec les [matrices de Machado, Oliveira et Fernandes](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html) :

| Vue | Sur Givre | Sur Nuit |
|---|---|---|
| Normale | 15,2 | 17,4 |
| Protanopie | 15,4 | 17,3 |
| Deutéranopie | 15,9 | 17,3 |
| Tritanopie | 15,2 | 17,3 |
| Noir et blanc | **0,7** | **0,7** |

- **En noir et blanc, la série ne tient pas** : le cuivre y a le même gris qu'un bleu. Écrire le nom de chaque série au bout de sa courbe, et activer les repères de forme.
- Microsoft range [« blue and grey »](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports) parmi les paires difficiles à distinguer. Mes écarts sont mesurés, mais personne de daltonien ne les a essayés : garder les noms et les repères.
- Au-delà de six séries, regrouper en « Autres ». Power BI [invente sinon ses propres couleurs](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom).
- Le cuivre se pose à la main, sur une courbe ou un contour. Une barre pleine reste bleue.
- Placer les graphiques sur Givre ou sur Nuit, pas sur Voile ni Nuit claire : Azur y tombe à 2,47 et Fumée à 2,35.

**Thème Power BI**, partie couleurs, à fusionner avec la partie polices de `police.md`. Les noms de champs viennent de [la page de Microsoft](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom). **Fichier non importé dans Power BI.**

```json
{
  "name": "Les cents billions, piste 1, clair",
  "dataColors": ["#405B9E", "#0A1730", "#6F7585", "#6983CE", "#404755", "#8D481F"],
  "good": "#405B9E", "neutral": "#6F7585", "bad": "#0A1730",
  "minimum": "#CBD5E7", "center": "#8FA0BF", "maximum": "#0A1730", "null": "#6F7585",
  "firstLevelElements": "#0A1730",
  "secondLevelElements": "#3F557F",
  "thirdLevelElements": "#CBD5E7",
  "fourthLevelElements": "#3F557F",
  "background": "#E6EBF5",
  "secondaryBackground": "#CBD5E7",
  "tableAccent": "#3F557F"
}
```

Version sombre, valeurs à remplacer :

```json
{
  "name": "Les cents billions, piste 1, sombre",
  "dataColors": ["#4F79CE", "#E6EBF5", "#8D94A4", "#9EBBFF", "#5F6575", "#D48257"],
  "good": "#4F79CE", "neutral": "#8D94A4", "bad": "#E6EBF5",
  "minimum": "#192C54", "center": "#8FA0BF", "maximum": "#E6EBF5", "null": "#5F6575",
  "firstLevelElements": "#E6EBF5",
  "secondLevelElements": "#8FA0BF",
  "thirdLevelElements": "#192C54",
  "fourthLevelElements": "#8FA0BF",
  "background": "#0A1730",
  "secondaryBackground": "#192C54",
  "tableAccent": "#8FA0BF"
}
```

En sombre, passer aussi la couleur des quatre classes de texte à `#E6EBF5`. Un résultat bon ou mauvais se dit avec une flèche et un mot : `good` et `bad` sont deux bleus, exprès.

## 7. Impression

### CMJN de départ, théorique

Ces valeurs sortent d'une formule, sans profil d'imprimeur. Elles servent à ouvrir la discussion, **pas à lancer un tirage**.

| Couleur | C / M / J / N théorique | Ce qu'elle risque en quadrichromie |
|---|---|---|
| Nuit | 79 / 52 / 0 / 81 | **Forte perte** : bleu terne ou noir verdi, surtout sur papier non couché |
| Nuit claire | 70 / 48 / 0 / 67 | Perte : se confond avec Nuit |
| Ardoise | 50 / 33 / 0 / 50 | Peut virer au violet ou au gris |
| Brume | 25 / 16 / 0 / 25 | Instable : un léger écart d'encrage la fait virer |
| Voile | 12 / 8 / 0 / 9 | Points de trame visibles |
| Givre | 6 / 4 / 0 / 4 | **Ne pas l'imprimer** : choisir un papier de ce ton |
| Cuivre | 0 / 39 / 59 / 17 | **Perd son éclat** : devient un orangé mat, haché en trait fin |
| Cuivre foncé | 0 / 49 / 78 / 45 | Vire au brun |

La dernière colonne est un jugement de métier, non vérifié sur épreuve. L'encre totale de Nuit est de 212 %, sous les [300 % conseillés par un imprimeur](https://help.tradeprint.co.uk/ink-coverage). L'imprimeur peut donc ajouter de l'encre pour la rendre plus profonde.

### Encres et filet

- **Nuit en ton direct**, c'est-à-dire une encre préparée. La choisir sur un nuancier réel, à la lumière du jour, sur le papier du projet : une version pour papier couché, une pour non couché. Viser un bleu qui reste bleu à côté d'un noir. Je ne donne aucune référence, car je n'ai pas eu de nuancier en main.
- **Le filet en dorure à chaud cuivre**, satinée, plutôt rouge que dorée. Épaisseur de départ : 0,25 mm. Un imprimeur demande [au moins 0,18 mm et 3 mm entre la dorure et le bord](https://aura-print.com/uk/foil-artwork-setup-guide). Le filet est court et loin du bord : il respecte cette distance.
- **Toile gaufrée** : sur la carte, une toile en creux, à sec, ton sur ton. À valider avec l'imprimeur : aucun essai n'a été fait.
- **Sans dorure** : une seconde encre en ton direct. Jamais le filet en quadrichromie : trois trames superposées sur un trait si fin le hachent.
- **Petit texte** : en Nuit pleine. Pas de texte de moins de 9 points en Ardoise ou en Brume, sauf avec leur propre encre.

### Papier et finitions

| Support | Papier | Finition |
|---|---|---|
| Carte | Blanc froid non couché, épais, sans grain marqué ; ou papier teinté bleu nuit dans la masse | Un filet doré, ou une tranche cuivre. Pas les deux |
| Lettre, devis | Blanc froid non couché, 100 à 120 g | Aucune |
| Couverture, étui | Bleu nuit teinté dans la masse | Signe en blanc à chaud ou gaufré à sec |

Refuser le papier crème, le brillant et le vernis sur le signe. Avec un papier teinté, le signe s'imprime en blanc opaque : l'encre Nuit n'y sert plus.

### Version en une couleur

- **Nuit seule** : signe, texte et filet en Nuit sur papier blanc. Le filet reste, sans son cuivre.
- **Blanc seul** : signe, texte et filet en blanc sur fond sombre.
- **Sans encre** : gaufrage à sec du signe, dès 20 mm de haut. Plus petit, partir de `petit.svg`.
- **Télécopie, tampon, gravure** : noir ou matière, `petit.svg` sous 20 mm.

## 8. Rendus et corrections

| Tour | Vu | Corrigé |
|---|---|---|
| 1 | La toile ressemblait à un mur de briques grises. Le signe de la carte était trop près du bord de son motif | Toile redessinée, signe écarté |
| 2 | Reflets bruns sur les bleus sombres, ratios mal alignés | Reflets gardés dans la teinte, chiffres en Ronzino |
| 3 | Au téléphone, les codes se touchaient. Le verso de la carte aurait été tramé | Colonnes écartées, texte du verso en Nuit |
| 4 | Le trait vertical continu ressemblait à celui d'une autre piste | Retiré. Une toile en volume le remplace : chaque rang prend la couleur de sa bande |

Largeurs regardées après le tour 4 : 1440 et 390 px, sans débordement visible. Les polices sont chargées. La toile est calculée par la page : ce n'est pas une photo. Les courbes sont des formes d'exemple, sans données.

## 9. Défauts restants

- **Bleu nuit et cuivre** est un accord fréquent dans le luxe. Ce qui le distingue ici est l'étoffe, vue de très près, et la rareté du filet. Si le filet se multiplie, l'identité devient banale.
- **Nuit claire** reste discrète sur Nuit (1,29). Sur un mauvais écran ou en plein soleil, le panneau peut disparaître : d'où le trait obligatoire sous les champs.
- **Azur sur Givre et Fumée sur Nuit** passent le seuil de 3 de justesse (3,06 et 3,05).
- **Logo, non modifié.** En version discrète, à 56 px de haut, les traits fins pâlissent et le pied du L semble se détacher. En signe gravé ou brodé sous 20 mm, prendre `petit.svg`.
- Le contrôle automatique de `regles-site` n'a pas été lancé : la mission n'autorisait que l'outil de rendu et le calcul de contraste. Contrôle fait à l'œil.
- Rien n'a été imprimé, importé dans Power BI, ni montré à une personne daltonienne.
