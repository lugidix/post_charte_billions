# Les cents billions : Le fil

L'identité visuelle choisie pour l'agence. Un seul fil dessine un C, tourne autour d'une barre et finit en B : le C barré est le signe cent, le B est celui de billions.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo/png/horizontal-grand-blanc-1600px.png">
  <img src="logo/png/horizontal-grand-noir-1600px.png" alt="les cents billions" width="600">
</picture>

## Par où commencer

| Besoin | Fichier |
| --- | --- |
| Lire toutes les règles | [charte/charte-le-fil.pdf](charte/charte-le-fil.pdf), ou `charte/index.html` avec les animations |
| Placer le logo | [logo/](logo) |
| Photo de profil, icône de site | [icones/](icones) |
| Couleurs | [couleurs/](couleurs) |
| Polices | [polices/](polices) |
| Animations du logo | [animations/](animations) |
| Carte, devis, présentation, visuels, signature, Power BI | [modeles/](modeles) |

Pour voir les pages HTML avec leurs animations : bouton **Code**, puis **Download ZIP**, et ouvrir le fichier dans un navigateur.

## Quel logo prendre

| Fichier | Quand |
| --- | --- |
| `horizontal-grand` | Le nom fait 56 px ou plus |
| `horizontal` | Version courante, le nom fait 28 à 55 px |
| `horizontal-petit` | Le nom fait 14 à 27 px |
| `vertical` | Couverture, affiche |
| `symbole` | Seul, dès 48 px de haut, si le nom est déjà écrit |
| `symbole-petit` | De 24 à 47 px de haut |

Chaque version existe en noir et en blanc, en SVG (textes en tracés, aucune police à installer) et en PNG transparent. Près d'un montant, toujours mettre le nom avec le symbole.

## Les couleurs

| Nom | Code | Rôle |
| --- | --- | --- |
| feuille | `#FFFFFF` | Le fond, 90 % de la surface ou plus |
| mine | `#0B0B0B` | Le trait, le texte, le logo |
| cote | `#5E5E5E` | Les légendes |
| carreau | `#D4D4D4` | Le quadrillage, jamais un texte |
| fuchsine | `#BC0089` | Un seul bout de fil par écran, jamais le logo |

Sur fond noir : cote de nuit `#9E9E9E`, carreau de nuit `#2E2E2E`, fuchsine de nuit `#FF53C2`.

## Les polices

- **Josefin Sans** pour les titres, en minuscules, dès 40 px.
- **Azeret Mono** pour les textes et les chiffres.

Les deux sont libres, usage commercial compris (licence OFL 1.1, textes dans `polices/`). Dans Word, PowerPoint et Power BI, les modèles utilisent Segoe UI Light et Consolas, déjà présentes sur Windows.

## Les animations

Aucune vidéo, aucune bibliothèque. Ouvrir `animations/index.html` pour les voir.

```html
<link rel="stylesheet" href="animations/fil.css">
<script src="animations/fil.js"></script>
<script>
  Fil.entree(element)                 // entrée du logo
  Fil.attente(element)                // attente, durée inconnue
  const p = Fil.progression(element)  // chargement
  p.poser(42)                         // une boucle vaut dix pour cent
  Fil.passage(changerDePage)          // transition entre deux pages
</script>
```

`entree-noir.svg`, `attente-noir.svg` et leurs versions blanches s'animent seuls dans une balise `<img>`.

## Les modèles

- **carte** : 85 × 55 mm, plus 3 mm de fond perdu. Un recto, quatre versos. Le SVG se modifie (installer les polices avant), le PDF va chez l'imprimeur après avoir remplacé les textes d'exemple.
- **devis** : Word, A4. Montants, taxe et mentions légales à remplir.
- **presentation** : PowerPoint, cinq écrans.
- **reseaux** : 9:16, 16:9, 4:5 et 1:1, en SVG et PNG.
- **signature** : ouvrir, remplacer les textes, copier, coller dans les réglages de la messagerie.
- **power-bi** : Affichage, Thèmes, Rechercher des thèmes.

## Pas encore vérifié

- Aucune recherche de marque n'est faite (INPI, EUIPO, USPTO). À faire avant tout dépôt ou usage important.
- Les encres et la taille minimale imprimée sont calculées, pas essayées. Les PDF sont en RVB : l'imprimeur convertit.
- Le thème Power BI n'a pas encore été importé dans Power BI Desktop.
- Le devis et la présentation ont été contrôlés sans Word ni PowerPoint.
- Pages contrôlées dans Chromium seulement, pas dans Safari ni Firefox.
