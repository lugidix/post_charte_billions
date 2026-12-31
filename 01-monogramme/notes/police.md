# Piste 1, Tresser : le système de polices

**Décision.** Ortica Linear annonce. Apfel Grotezk explique. Ronzino range les montants et prête son italique, deux choses qu'Apfel ne sait pas faire. Les trois viennent de la même fonderie, Collletttivo.

`specimen.html` montre le système en vraie page, `specimen.png` son rendu en 1440 px. Le rendu en 390 px et les mesures sont dans `construction/`.

## 1. Ce que j'ai vérifié

### Licence

| Police | Dessin | Licence lue dans son texte |
|---|---|---|
| [Ortica Linear](https://www.collletttivo.it/typefaces/ortica) | Benedetta Bovani | [SIL Open Font 1.1](https://cdn.jsdelivr.net/npm/@fontsource/ortica-linear@6.0.0/LICENSE), aucun nom réservé |
| [Apfel Grotezk](https://www.collletttivo.it/typefaces/apfel-grotezk) | Luigi Gorlero | [SIL Open Font 1.1](https://cdn.jsdelivr.net/npm/@fontsource/apfel-grotezk@6.0.0/LICENSE), aucun nom réservé |
| [Ronzino](https://www.collletttivo.it/typefaces/ronzino) | Luigi Gorlero et Nunzio Mazzaferro | [SIL Open Font 1.1](https://cdn.jsdelivr.net/npm/@fontsource/ronzino@6.0.0/LICENSE), aucun nom réservé |

| Usage | Réponse | Source |
|---|---|---|
| Commercial | Oui, « on any printed and digital media » | [Page de licence de la fonderie](https://www.collletttivo.it/licensing) |
| Logo | Oui | [Questions officielles, 1.1](https://openfontlicense.org/ofl-faq/) |
| Site web | Oui, avec `@font-face` | [Question 2.1](https://openfontlicense.org/ofl-faq/) |
| PDF | Oui, la police peut y être incorporée. Le document garde sa propre licence | [Questions 1.12 et 1.13](https://openfontlicense.org/ofl-faq/) |
| Vendre la police seule | Non | [Texte de la licence, condition 1](https://openfontlicense.org/open-font-license-official-text/) |
| Citer les auteurs | La fonderie [le demande](https://www.collletttivo.it/licensing) ; la licence [ne l'impose pas](https://openfontlicense.org/ofl-faq/) (question 1.1.2) | Je le fais : une ligne en bas de page |

### Graisses, signes, chiffres

Mesures faites sur les fichiers du CDN (`police-mesures.png`, `police-tableaux.png` et `police-signes.png`, dans `construction/`).

| | Ortica Linear | Apfel Grotezk | Ronzino |
|---|---|---|---|
| Graisses | [300, 400, 700](https://fontsource.org/fonts/ortica-linear/about) | [400, 500, 700, 900](https://fontsource.org/fonts/apfel-grotezk/about) | [400, 500, 700](https://fontsource.org/fonts/ronzino/about) |
| Italique | Non | Non | Oui, pour chaque graisse |
| Français | [Listé](https://fontsource.org/fonts/ortica-linear/about) | [Listé](https://fontsource.org/fonts/apfel-grotezk/about) | [Listé](https://fontsource.org/fonts/ronzino/about) |
| é è à ç œ Œ « » ’ € ¢ | Tous présents | Tous présents | Tous présents, italique comprise |
| Absents du fichier de base | ‰ ≥ ≤ → | ‰ ≥ ≤ → et Ÿ | ‰ ≥ ≤ → |
| Largeur des chiffres, en millièmes | 465 à 627 | **288 à 632** | **620 pour tous**, avec `tnum` |

**Le défaut trouvé.** Dans Apfel, le 1 est deux fois plus étroit que le 0. Les colonnes de montants ne s'alignent pas, et l'option `tnum` n'y change rien.

**La correction.** Je garde Apfel pour le texte et j'ajoute Ronzino, avec un rôle fermé. Elle n'est ni dans les autres fiches, ni dans la liste refusée. Elle est un peu plus grande qu'Apfel (capitale de 688 contre 656) : le CSS la réduit à 95 % et les deux se suivent sans écart visible.

## 2. Les rôles

| Rôle | Police | Bureau | Téléphone | Interligne | Approche |
|---|---|---|---|---|---|
| Phrase de chapitre | Ortica 300, bas de casse | 7,5 rem, 120 px | 2,75 rem, 44 px | 1,06 | -0,015 em |
| Chiffre | Ortica 400 | 7 rem, 112 px | 4 rem, 64 px | 1 | 0 |
| Titre 1 | Ortica 400, initiale 300 | 5,25 rem, 84 px | 2,5 rem, 40 px | 1,5 | 0,08 em |
| Titre 2 | Ortica 400, initiale 300 | 2,75 rem, 44 px | 1,75 rem, 28 px | 1,5 | 0,08 em |
| Titre 3 | Ortica 400, initiale 300 | 1,625 rem, 26 px | 1,375 rem, 22 px | 1,5 | 0,08 em |
| Chapô | Apfel 400 | 1,5 rem, 24 px | 1,25 rem, 20 px | 1,55 | 0 |
| Texte | Apfel 400 | 1,125 rem, 18 px | 1,125 rem, 18 px | 1,7 | 0,01 em |
| Petit texte | Apfel 500 | 1 rem, 16 px | 0,875 rem, 14 px | 1,55 | 0,02 em |
| Montant | Ronzino 400, total en 500 | Taille du texte | Taille du texte | Celui du tableau | 0 |

Entre 390 px et 1440 px de large, les tailles grandissent en continu. Deux tailles grandissent encore après : le titre 1 jusqu'à 1615 px de large (il mesure 78 px à 1440 px), et la phrase de chapitre jusqu'à 1743 px (103 px à 1440 px).

**Graisses interdites** : 700 et 900, partout. Pas de faux gras ni de faux italique : `font-synthesis:none` les bloque.

### Les titres

- Tout en capitales, sauf la phrase qui ouvre un chapitre. La première lettre du titre mesure 1,38 fois les autres, en graisse 300.
- L'épaisseur du trait est de 79 millièmes en 300 et de 103 en 400. Agrandie 1,38 fois, l'initiale atteint 109 : l'œil voit la même épaisseur.
- **Une seule grande lettre**, au début du titre. Elle revient aux noms propres et aux sigles : « Le rapport Power BI », « Plans 3D ». Une grande lettre à chaque mot est un usage anglais.
- **La phrase de chapitre** fait exception : elle est en bas de casse, en 300, sans point final. Six mots environ. Elle se pose sur l'étoffe ou à côté, et change de place à chaque chapitre. Aucune ligne ne la traverse.
- Au téléphone, un mot de plus de neuf lettres passe en titre 2, sinon il déborde.
- Les paires creuses se resserrent à la main :

| Initiale | Correction | Classe |
|---|---|---|
| V, W, Y | -0,09 em | `v` |
| T | -0,075 em | `t` |
| P, F | -0,055 em | `p` |
| L, A | -0,025 em | `l` |
| A, V, W, Y en début de ligne | +0,05 em à gauche | `bord` |

### La longueur de ligne

52 signes au plus, donc `max-width:22.5em`. **Ne pas écrire `52ch`** : cette unité prend la largeur du zéro, très large dans Apfel. On obtiendrait environ 76 signes par ligne.

### Les chiffres

- Un chiffre qui parle seul : Ortica 400, chiffres alignés (`lnum`).
- Un chiffre dans une phrase : Apfel.
- Un chiffre dans une colonne : Ronzino avec `tabular-nums`, aligné à droite, avec le même nombre de décimales partout.

### La typographie française

- Capitales accentuées, toujours : À, Ç, É, Œ.
- Espace insécable (`&nbsp;`) avant `: ; ? ! €` et à l'intérieur des guillemets. Celle d'Apfel est déjà étroite (0,22 em) : pas besoin d'espace fine.
- Milliers séparés par une espace insécable, virgule décimale : `1 234,50 €`.
- Apostrophe courbe `’`, guillemets « ». Exposant pour 1<sup>er</sup>.
- Italique de Ronzino pour le titre d'un document cité ou un mot étranger. Jamais pour insister.

## 3. Le nom et le signe

Le nom s'écrit de deux façons, jamais une troisième.

| Situation | Forme |
|---|---|
| Signature | « Les cents billions » en Ortica, tout en capitales : seul le L est grand |
| Dans une phrase | « Les cents billions » en Apfel 400, avec une seule majuscule, sans gras |

**Sur une ligne, le nom suit le B du monogramme.** Il en prend la hauteur et la ligne de base. Tout se calcule depuis H, la hauteur du signe :

| | Sur une ligne | Sur trois lignes |
|---|---|---|
| Corps du nom | 0,379 × H | 0,19 × H |
| Lignes de base, depuis le haut du signe | 0,681 × H | 0,323, 0,589 et 0,854 × H |
| Vide entre le signe et le nom | 0,333 × H | 0,25 × H |
| Repère | Hauteur du B | Hauteur du C |

- Une signature sur une ligne est 5,8 fois plus large que haute. H ne descend pas sous 48 px, soit 280 px de large. Plus petit : `petit.svg`, sans le nom.
- Garder autour un vide d'au moins un tiers de H.
- Aucun cercle, aucun blason, aucun filet de cuivre dans la signature.

## 4. CSS prêt à copier

```css
/* Ortica Linear, Apfel Grotezk, Ronzino : © Collletttivo, SIL Open Font License 1.1 */
@font-face{font-family:"Ortica Linear";font-weight:300;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource/ortica-linear@6.0.0/files/ortica-linear-latin-300-normal.woff2) format("woff2")}
@font-face{font-family:"Ortica Linear";font-weight:400;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource/ortica-linear@6.0.0/files/ortica-linear-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Apfel Grotezk";font-weight:400;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource/apfel-grotezk@6.0.0/files/apfel-grotezk-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Apfel Grotezk";font-weight:500;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource/apfel-grotezk@6.0.0/files/apfel-grotezk-latin-500-normal.woff2) format("woff2")}
@font-face{font-family:"Ronzino";font-weight:400;font-display:swap;size-adjust:95%;src:url(https://cdn.jsdelivr.net/npm/@fontsource/ronzino@6.0.0/files/ronzino-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Ronzino";font-weight:500;font-display:swap;size-adjust:95%;src:url(https://cdn.jsdelivr.net/npm/@fontsource/ronzino@6.0.0/files/ronzino-latin-500-normal.woff2) format("woff2")}
@font-face{font-family:"Ronzino";font-weight:400;font-style:italic;font-display:swap;size-adjust:95%;src:url(https://cdn.jsdelivr.net/npm/@fontsource/ronzino@6.0.0/files/ronzino-latin-400-italic.woff2) format("woff2")}
/* Secours réglés sur les mêmes mesures : la page bouge peu pendant le chargement */
@font-face{font-family:"Ortica secours";src:local("Palatino Linotype"),local("Palatino"),local("Georgia");size-adjust:103%;ascent-override:99%;descent-override:31%;line-gap-override:0%}
@font-face{font-family:"Apfel secours";src:local("Segoe UI");size-adjust:96.6%;ascent-override:96.5%;descent-override:29%;line-gap-override:0%}

:root{
  --titres:"Ortica Linear","Ortica secours","Palatino Linotype",Georgia,serif;
  --texte:"Apfel Grotezk","Apfel secours","Segoe UI",Arial,sans-serif;
  --montants:"Ronzino","Apfel secours","Segoe UI",Arial,sans-serif;
  --t-phrase:clamp(2.75rem,1.4rem + 5.6vw,7.5rem);
  --t-chiffre:clamp(4rem,2.886rem + 4.571vw,7rem);
  --t-1:clamp(2.5rem,1.625rem + 3.592vw,5.25rem);
  --t-2:clamp(1.75rem,1.379rem + 1.524vw,2.75rem);
  --t-3:clamp(1.375rem,1.282rem + .381vw,1.625rem);
  --t-chapo:clamp(1.25rem,1.157rem + .381vw,1.5rem);
  --t-texte:1.125rem;
  --t-petit:clamp(.875rem,.82rem + .225vw,1rem);
}
body{font:400 var(--t-texte)/1.7 var(--texte);letter-spacing:.01em;font-kerning:normal;font-synthesis:none}
/* La phrase qui ouvre un chapitre : la seule en bas de casse */
.phrase{font:300 var(--t-phrase)/1.06 var(--titres);letter-spacing:-.015em;font-variant-numeric:lining-nums;text-wrap:balance}
.titre{font-family:var(--titres);font-weight:400;line-height:1.5;letter-spacing:.08em;text-transform:uppercase}
.titre span{display:inline-block}
/* Une seule grande lettre, au premier mot ; .np la redonne à un nom propre, .sigle grandit un sigle entier */
.titre>span:first-child::first-letter,.titre .np::first-letter{font-size:1.38em;font-weight:300;line-height:0;margin-right:var(--k,0)}
.titre .v{--k:-.09em}.titre .t{--k:-.075em}.titre .p{--k:-.055em}.titre .l{--k:-.025em}
.titre .bord{margin-left:.05em}
.titre b{font-weight:400;white-space:nowrap}
.t1{font-size:var(--t-1)}.t2{font-size:var(--t-2)}.t3{font-size:var(--t-3)}
.chapo{font-size:var(--t-chapo);line-height:1.55;letter-spacing:0;max-width:24em;text-wrap:balance}
.texte{max-width:22.5em;text-wrap:pretty}
.petit{font-weight:500;font-size:var(--t-petit);line-height:1.55;letter-spacing:.02em}
.chiffre{font:400 var(--t-chiffre)/1 var(--titres);font-feature-settings:"lnum";letter-spacing:0}
.montant{font-family:var(--montants);font-variant-numeric:tabular-nums;letter-spacing:0;text-align:right}
em{font-family:var(--montants);font-style:italic;letter-spacing:0}
sup{font-size:.62em;line-height:0;vertical-align:baseline;position:relative;top:-.52em}
```

```html
<h2 class="titre t2"><span>Des</span> outils <b>à l’unisson</b></h2>
<h2 class="titre t2"><span class="l">Le</span> rapport <span class="np p">Power</span> <b class="sigle">BI</b></h2>
```

Le mot reste entier dans le code : il se copie et se lit normalement. La ponctuation se met dans le `span`, sinon elle peut passer seule à la ligne. `<b>` garde ensemble l'élision et son mot.

**Pour un signe rare** (Ÿ, ‰, ≥, →), ajouter le second fichier, [décrit par Fontsource](https://cdn.jsdelivr.net/npm/@fontsource/apfel-grotezk@6.0.0/scss/metadata.scss) et vu au rendu (`construction/police-signes.png`) :

```css
@font-face{font-family:"Apfel Grotezk";font-weight:400;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource/apfel-grotezk@6.0.0/files/apfel-grotezk-extra-400-normal.woff2) format("woff2");unicode-range:U+178,U+2030,U+2190,U+2192,U+2264-2265}
```

## 5. Office et Power BI

Vue côte à côte dans `construction/police-secours.png` : **Palatino Linotype** est la plus proche d'Ortica. Un même titre y est 3 % plus court et le trait reste fin. Georgia est plus lourde et ses chiffres dansent sur la ligne. **Segoe UI** remplace Apfel et Ronzino : ses chiffres ont tous la même largeur.

| Où | Ce qui est possible | Réglage |
|---|---|---|
| Word, PowerPoint | Microsoft [permet d'incorporer les polices](https://support.microsoft.com/en-us/office/fonts/benefits-of-embedding-custom-fonts) dans le fichier et conseille les formats .otf ou .ttf. Les dépôts [Ortica](https://data.jsdelivr.com/v1/packages/gh/collletttivo/ortica@main?structure=flat), [Apfel](https://data.jsdelivr.com/v1/packages/gh/collletttivo/apfel-grotezk@main?structure=flat) et [Ronzino](https://data.jsdelivr.com/v1/packages/gh/collletttivo/ronzino@main?structure=flat) donnent des .otf | Ortica et Apfel incorporées. Sinon Palatino Linotype et Segoe UI, toutes deux [dans la liste des polices d'Office](https://support.microsoft.com/en-us/office/cloud-fonts-in-office-f7b009fe-037f-45ed-a556-b5fe6ede6adb) |
| Fichier envoyé à un client | Le plus sûr | Un PDF, avec les vraies polices |
| Rapport Power BI | Le thème accepte [une police par type de texte](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom). Aucune page de Microsoft trouvée ne garantit une police personnelle chez le lecteur | Polices de secours seulement |
| Rapport paginé Power BI | Polices personnelles [non prises en charge](https://learn.microsoft.com/en-us/power-bi/paginated-reports/paginated-reports-faq). L'export PDF accepte [seulement la liste de Windows 11](https://learn.microsoft.com/en-us/power-bi/paginated-reports/report-builder/export-pdf-file-report-builder) | Palatino Linotype et Segoe UI y [figurent](https://learn.microsoft.com/en-us/typography/fonts/windows_11_font_list) |
| Power BI lu sur Mac | Segoe UI [peut manquer](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-browsers) | Vérifier sur un Mac avant de livrer |

**Tailles pour Word**, calculées et non testées dans Word :

| Rôle | Initiale / reste | Espacement | Interligne |
|---|---|---|---|
| Titre 1 | 36 / 26 pt | Étendu de 2,1 pt | 39 pt |
| Titre 2 | 25 / 18 pt | Étendu de 1,4 pt | 27 pt |
| Texte | 11 pt | Normal | 18 pt |
| Petit texte | 9 pt | Normal | 14 pt |

**Thème Power BI**, partie polices. La structure suit [l'exemple de Microsoft](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom) ; le fichier n'a pas été importé.

```json
{
  "name": "Les cents billions, piste 1",
  "textClasses": {
    "callout": { "fontFace": "Palatino Linotype", "fontSize": 36, "color": "#0A1730" },
    "title":   { "fontFace": "Palatino Linotype", "fontSize": 14, "color": "#0A1730" },
    "header":  { "fontFace": "Segoe UI Semibold", "fontSize": 11, "color": "#0A1730" },
    "label":   { "fontFace": "Segoe UI",          "fontSize": 10, "color": "#0A1730" }
  }
}
```

Écrire les titres de rapport en capitales d'une seule taille. Si Palatino Linotype est refusée : Georgia pour `title`, Segoe UI Light pour `callout`.

## 6. Ce que je change dans la fiche de répartition

| Fiche | Ici | Raison, vue au rendu |
|---|---|---|
| Interligne des titres 1,2 | 1,5 | À 1,2, l'accent d'une grande initiale É coupe la ligne du dessus (`construction/police-titres.png`) |
| Initiale de chaque mot | Une seule, au début du titre ; puis les noms propres et les sigles | Une grande lettre à chaque mot est un usage anglais. Demandé par le directeur artistique |
| Petit texte à 14 px partout | De 14 px au téléphone à 16 px au bureau | Légendes et repères de marge trop petits à 1280 px |
| `clamp(40px, 5.2vw, 84px)` | Mêmes bornes, formule en rem | Le texte suit alors le zoom du navigateur |
| Deux polices | Ronzino en renfort | Montants et italique |

## 7. Contrôles et rendus

- Les polices sont réellement chargées en 1440 et 390 px : leur état et leur largeur ont été comparés à ceux d'une police de remplacement, puis ce code de contrôle a été retiré du spécimen. Ronzino 500 n'est pas utilisée dans le spécimen ; elle a été chargée et vue dans `construction/police-tableaux.png`.
- Aucun débordement horizontal à 390, 820, 1000 et 1440 px.

| Tour | Vu | Corrigé |
|---|---|---|
| 1 | Courbes du téléphone affichées sur ordinateur, signature hors de la page à 390 px | Affichage par largeur, signature calculée sur la place disponible |
| 2 | Notes de marge décalées | Notes sur la ligne du texte |
| 3 | V qui sort de la marge | Classe `bord`, marge élargie |
| 4 | Un mot géant en capitales, traversé d'une ligne : le principe d'une autre piste | Une phrase en bas de casse, posée sur la toile |
| 5 | Au téléphone, cette phrase était coupée à droite. « B » seul sur sa ligne | Phrase sur quatre lignes, coupe du titre choisie |

## 8. Défauts restants

- **Logo, non modifié.** À 56 px de haut et moins, le pied du L paraît détaché du fût. À côté du nom, le signe est environ 2,5 fois plus gras : l'écart est voulu, mais il se voit surtout en petit.
- Ronzino et Apfel se ressemblent. Hors des montants et de l'italique, les mélanger passerait pour une erreur.
- Apfel a un 1 très étroit : une date ou un numéro de téléphone y paraît serré. En liste, passer à Ronzino.
- Le survol du lien (le filet monte derrière le mot et se pose au-dessus) a été vu dans Chromium seulement. Firefox et Safari : non vérifié.
- Le spécimen ne contient pas de photo de fibres : la soie et la toile sont dessinées par le code.
- Rien n'a été essayé dans Word, dans Power BI, ni sur papier.
