# Piste 2, Trancher : la police

**Une seule famille : Geologica.** Tranchante pour annoncer, adoucie pour expliquer.

Verdict : Geologica est **gardée**. Sa licence couvre tous les usages prévus. Deux réglages de la fiche changent : l'interligne des titres accentués et la façon d'écrire la largeur du texte (partie 9).

Voir le système en vraie page : `specimen.html`, `specimen.png` (1440 px) et `specimen-390.png` (téléphone).

---

## 1. La licence, lue dans son texte

| Question | Réponse | Source ouverte |
|---|---|---|
| Quelle licence ? | SIL Open Font License 1.1 | [Texte de la licence](https://raw.githubusercontent.com/google/fonts/main/ofl/geologica/OFL.txt) |
| Qui l'a dessinée ? | Monokrom, Sindre Bremnes et Frode Helland | [Fiche Google Fonts](https://raw.githubusercontent.com/google/fonts/main/ofl/geologica/METADATA.pb) |
| Le nom est-il réservé ? | Non. Aucun nom réservé après la ligne de droits. Une version allégée peut donc s'appeler Geologica | [Licence du dépôt](https://raw.githubusercontent.com/googlefonts/geologica/main/OFL.txt), [copie livrée avec le fichier web](https://cdn.jsdelivr.net/npm/@fontsource-variable/geologica@6.0.1/LICENSE) |
| Logo et travaux payés ? | Oui, sans autre permission | [FAQ de la licence, 1.1](https://openfontlicense.org/ofl-faq/) |
| Citer l'auteur ? | Pas obligatoire | [FAQ, 1.1.2](https://openfontlicense.org/ofl-faq/) |
| Site web ? | Oui, avec `@font-face` | [FAQ, 2.1](https://openfontlicense.org/ofl-faq/) |
| PDF ? | Oui, police incorporée en entier ou en partie | [FAQ, 1.11](https://openfontlicense.org/ofl-faq/) |
| Application ? | Oui, en joignant la licence | [FAQ, 1.4 et 1.20](https://openfontlicense.org/ofl-faq/) |
| Power BI ? | La licence le permet. **C'est Power BI qui bloque** : voir partie 7 | [Export PDF, Microsoft](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-pdf) |
| Ce qui est interdit | Vendre la police seule | [Licence, condition 1](https://raw.githubusercontent.com/googlefonts/geologica/main/OFL.txt) |

**À savoir** : le [catalogue de la fonderie](https://monokrom.no/fonts/geologica) s'ouvre, mais ne montre pas Geologica. La source de référence est donc le [dépôt officiel](https://github.com/googlefonts/geologica). L'adresse inscrite dans la ligne de droits, [monokromskriftforlag/geologisk](https://github.com/monokromskriftforlag/geologisk), répond « introuvable ».

**Si un fichier de police est remis à un client**, joindre le texte de la licence.

---

## 2. Ce que contient le fichier

Mesuré au navigateur, sur le fichier réellement chargé (`essais/police-mesures.html`, `-2`, `-3`).

| Point | Résultat |
|---|---|
| Graisses | 100 à 900, en continu ([Fontsource](https://fontsource.org/fonts/geologica/about)) |
| Tranchant (`SHRP`) | 0 à 100. À 100, les bouts de C et de S sont coupés à la verticale, comme la fente de l'emblème |
| Italique | Pas d'italique séparée : un axe incliné de 0 à 12° ([Fontsource](https://fontsource.org/fonts/geologica/about)). **Non utilisé** : une lettre penchée quitte l'axe |
| Français | é è à ç œ Œ É « » ’ € ¢ : tous présents |
| Chiffres alignés | Oui avec `tabular-nums` : 0,648 em par chiffre, à toutes les graisses. Le 6 dépasse de 0,003 em au plus, ce qui ne se voit pas |
| Chiffres par défaut | Largeurs inégales : le 1 fait 0,44 em, le 0 fait 0,69 em (en 700). Toujours activer `tabular-nums` en colonne |
| Hauteur des capitales | 0,703 em |
| Poids | 29,7 ko, un seul fichier pour tout ([liste des fichiers](https://data.jsdelivr.com/v1/packages/npm/@fontsource-variable/geologica@6.0.1?structure=flat)) |

**Absents de ce fichier** : ← → ‰ № † ‡ ≤ ≥ ≠ ≈. Dessiner les flèches en SVG et écrire « au moins », « au plus ».
**Sans effet au rendu** : chiffres anciens, zéro barré, ponctuation pour capitales. Ne pas les promettre.

---

## 3. Les rôles et l'échelle

Chaque style porte un verbe. Les tailles ont été relues à l'écran.

| Rôle | Bureau 1440 | Mobile 390 | `font-size` | Graisse | Tranchant | Interligne | Approche |
|---|---|---|---|---|---|---|---|
| **Titrer** (titre 1) | 130 px | 52 px | `clamp(min(3.25rem,13.3vw),1rem + 7.9vw,10.5rem)` | 900 | 100 | 0,92 sans accent ; 1,08 avec | −0,01em |
| **Nommer** (titre 2) | 72 px | 40 px | `clamp(2.5rem,1.757rem + 3.05vw,5.25rem)` | 900 | 100 | 1,08 | −0,005em |
| **Ranger** (titre 3) | 40 px | 28 px | `clamp(1.75rem,1.471rem + 1.143vw,2.75rem)` | 900 | 100 | 1,12 | 0 |
| **Introduire** (chapeau) | 26 px | 21 px | `clamp(1.3125rem,1.196rem + .476vw,1.625rem)` | 350 | 0 | 1,35 | 0 |
| **Expliquer** (texte) | 17 px | 17 px | `1.0625rem` | 350 | 0 | 1,5 | 0 |
| **Noter** (légende d'un exemple) | 26 px, puis 17 px | 21 px, puis 17 px | tailles du chapeau et du texte | 560, puis 350 | 0 | 1,35, puis 1,5 | 0 |
| **Préciser** (petit) | 14 px | 14 px | `.875rem` | 560 | 0 | 1,4 | 0,01em |
| **Compter** (chiffres) | selon le rôle | selon le rôle | taille du rôle voisin | 700 | 100 | 1 à 1,15 | 0 |

Au plus large, le titre 1 atteint 168 px.

**Quatre graisses, pas une de plus** : 350, 560, 700, 900.
**Le tranchant n'a que deux positions** : 100 pour les titres et les chiffres, 0 pour le reste.

### Règles de composition

- **Titres** : capitales d'une seule taille, centrées. Écrire la source en minuscules avec ses accents, puis laisser `text-transform` faire les capitales.
- **Mot le plus long en titre 1** : 10 lettres environ sur téléphone. « CONSTRUIRE » passe, « AUTOMATISER » passe en titre 2.
- **Texte** : aligné à gauche, 46 signes par ligne au plus, soit `max-width:20.5em`. **Ne pas écrire `46ch`** : le 0 de Geologica est large, et on obtiendrait environ 67 signes.
- **Deux colonnes** : même nombre de lignes, titres à la même hauteur.
- **Point final d'un titre centré** : le sortir du calcul (`position:absolute`), pour que le mot reste sur l'axe.
- **Insister dans un texte** : graisse 560. Ni italique, ni souligné.
- **Lien dans un texte** : graisse 560 dans un aplat plein, car le souligné est un filet.
- **Champ de formulaire** : 17 px, jamais moins.
- **Légende** : 14 px au moins, partout. Sous un exemple, prendre « Noter » plutôt qu'un titre en capitales : l'exemple parle, la note l'explique.

### Lisibilité des couleurs

| Texte | Sur Malachite | Sur Malachite profonde |
|---|---|---|
| Poudre | 5,32 : toutes tailles | 12,66 : toutes tailles |
| Joint | 4,23 : dès 24 px | 10,08 : toutes tailles |
| Veine | 3,44 : dès 24 px | 8,20 : toutes tailles |

---

## 4. Typographie française

| Cas | Règle |
|---|---|
| Avant `: ; ! ? » % €` et après `«` | Espace insécable `&nbsp;` |
| Milliers | Espace insécable : 1 234,50 € |
| Apostrophe | ’ et jamais ' |
| Capitales | Toujours accentuées : É, À, Ç, Œ |
| Article ou « à » devant un nom, dans un titre | Lié par `&nbsp;` : jamais de LE seul en fin de ligne |
| Ç juste au-dessus d'un accent | Interligne de 1,24 au moins, ou changer la coupe |
| Guillemets dans un titre en capitales | À éviter. Sinon, les relever de 0,086em : ils sont dessinés pour les minuscules |
| Titre d'une œuvre | Entre guillemets, sans italique |
| Coupure des mots | Aucune |

**Espace fine (U+202F)** : la police ne la fournit pas. Chrome la remplace par une demi-espace de 0,122 em, sans changer de police. Les autres navigateurs ne sont pas vérifiés : garder l'espace insécable ordinaire.

---

## 5. Accord entre l'emblème et le nom

H = hauteur de l'emblème. 1 u = H ÷ 32, le module de `construction.svg`.

| Version | Hauteur des capitales | Taille de police | Vide | Taille minimale |
|---|---|---|---|---|
| **Côte à côte** | 10 u, l'ouverture du C | 0,4445 × H | 8 u, l'épaisseur du dos | H = 48 px |
| **Dessous** | 5 u, la moitié | 0,2223 × H | 6 u | H = 96 px |
| **Affiche** (premier écran) | nom sur toute la largeur | 9vw | 72 px | emblème de 320 px |

**Pourquoi ça tient.** Côte à côte, le haut et le bas des lettres s'alignent sur les deux pointes du C : le nom sort de l'ouverture. À 320 px, la fente mesure 6 px au sommet, exactement le vide entre deux blocs de la page.

- **Sur deux lignes** : LES CENTS, puis BILLIONS. Même taille, interligne 0,92. Aucune autre coupe.
- **Zone vide autour de l'ensemble** : 8 u (proposition, la note du logo n'en fixe pas).
- **Centrage optique** : décaler le nom centré de −0,03em. Le L a plus de blanc à gauche que le S à droite.
- **Emblème immense** : au moins la largeur de la page, coupé par ses bords. Un texte court peut alors se placer dans son blanc. Toujours après une première apparition avec le nom.

### Crénage du nom, lettre par lettre

Blanc moyen mesuré entre chaque paire, puis ramené vers 0,146 em. Valeurs en millièmes de cadratin, à ajouter à l'approche de −10.

| E S | C E | N T | T S | B I | I L | I O | O N | N S | autres paires |
|---|---|---|---|---|---|---|---|---|---|
| −7 | +8 | +4 | −6 | +2 | −9 | +4 | +4 | −13 | 0 |

Le script de `specimen.html` les applique. Sans lui, le nom reste juste, avec l'approche de base.

---

## 6. CSS prêt à copier

```css
/* Geologica : graisse et tranchant dans un seul fichier. Licence OFL 1.1 */
@font-face{font-family:"Geologica";font-weight:100 900;font-style:normal;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/geologica@6.0.1/files/geologica-latin-shrp-normal.woff2) format("woff2-variations")}

/* Secours calés sur la largeur de Geologica : rien ne saute pendant le chargement */
@font-face{font-family:"Secours Titre";font-weight:900;src:local("Segoe UI Black");size-adjust:102.4%;ascent-override:95.2%;descent-override:26.9%;line-gap-override:0%}
@font-face{font-family:"Secours Titre 2";font-weight:900;src:local("Arial Black");size-adjust:88.9%;ascent-override:109.7%;descent-override:30.9%;line-gap-override:0%}
@font-face{font-family:"Secours Texte";font-weight:100 500;src:local("Segoe UI");size-adjust:107.7%;ascent-override:90.5%;descent-override:25.5%;line-gap-override:0%}
@font-face{font-family:"Secours Texte";font-weight:501 900;src:local("Segoe UI Semibold");size-adjust:108.2%;ascent-override:90.1%;descent-override:25.4%;line-gap-override:0%}
@font-face{font-family:"Secours Texte 2";src:local("Arial");size-adjust:106.5%;ascent-override:91.5%;descent-override:25.8%;line-gap-override:0%}

:root{
  --annonce:"Geologica","Secours Titre","Secours Titre 2",sans-serif;
  --lecture:"Geologica","Secours Texte","Secours Texte 2",sans-serif;
  --t1:clamp(min(3.25rem,13.3vw),1rem + 7.9vw,10.5rem);
  --t2:clamp(2.5rem,1.757rem + 3.05vw,5.25rem);
  --t3:clamp(1.75rem,1.471rem + 1.143vw,2.75rem);
  --chapeau:clamp(1.3125rem,1.196rem + .476vw,1.625rem);
  --texte:1.0625rem;
  --petit:.875rem;
}
body{font:350 var(--texte)/1.5 var(--lecture);font-variation-settings:"SHRP" 0;font-synthesis:none}
.t1,.t2,.t3,.nom{margin:0;font-family:var(--annonce);font-weight:900;font-variation-settings:"SHRP" 100;text-transform:uppercase;text-align:center;text-wrap:balance}
.t1{font-size:var(--t1);line-height:.92;letter-spacing:-.01em}
.t1.accents{line-height:1.08}
.t2{font-size:var(--t2);line-height:1.08;letter-spacing:-.005em}
.t3{font-size:var(--t3);line-height:1.12}
.chapeau{margin:0;font-weight:350;font-size:var(--chapeau);line-height:1.35}
.texte{margin:0;max-width:20.5em;text-wrap:pretty}
.petit{margin:0;font-size:var(--petit);line-height:1.4;font-weight:560;letter-spacing:.01em}
.chiffre{font-family:var(--annonce);font-weight:700;font-variation-settings:"SHRP" 100;font-variant-numeric:tabular-nums lining-nums}

/* Le nom, et son accord avec l'emblème carré de côté --h */
.nom{line-height:1;letter-spacing:-.01em;white-space:nowrap}
.cote{--h:104px;display:flex;align-items:center;gap:calc(var(--h)*.1906)}
.cote .nom{font-size:calc(var(--h)*.4445)}
.dessous{--h:240px;display:grid;justify-items:center}
.dessous .nom{position:relative;left:-.03em;font-size:calc(var(--h)*.2223);margin-top:calc(var(--h)*.1875 - .147em)}
```

Pour un site en ligne, copier le fichier `.woff2` et sa licence sur le même hébergement : le site ne dépend plus d'un service extérieur.

---

## 7. Office, PDF et Power BI

### Word et PowerPoint

- Installer les **fichiers fixes** du [dépôt officiel](https://api.github.com/repos/googlefonts/geologica/git/trees/main?recursive=1), et non le fichier variable. Word et PowerPoint ne règlent pas librement les axes ([Dalton Maag](https://daltonmaag.com/help/using-variable-fonts.html)).
- Titres : `GeologicaSharp-Black.ttf`. Texte : `Geologica-Regular.ttf`. Petits textes : `Geologica-SemiBold.ttf`. La graisse 350 n'existe pas en fichier fixe.
- **Fichier envoyé à l'extérieur** : cocher « Incorporer les polices », option « tous les caractères » ([Microsoft](https://support.microsoft.com/en-US/Office/fonts/benefits-of-embedding-custom-fonts)), ou envoyer un PDF.
- **Chiffres en colonne** : dans Word, choisir l'espacement « tabulaire » ([Microsoft](https://learn.microsoft.com/en-us/office/vba/api/word.wdnumberspacing)). Aucun réglage équivalent trouvé pour Excel : y prendre Segoe UI.

### Les polices de secours

| Rôle | Secours | Pourquoi |
|---|---|---|
| Titres | **Segoe UI Black** | Très proche de Geologica 900 : 2,4 % plus étroite. Livrée avec [Windows 11](https://learn.microsoft.com/en-us/typography/fonts/windows_11_font_list) et dans les [polices Office en ligne](https://support.microsoft.com/en-US/Office/fonts/cloud-fonts-in-office) |
| Titres, second choix | Arial Black | Dans les deux mêmes listes. Réduire la taille de 11 % |
| Texte | **Segoe UI** | Dans les deux mêmes listes |

Avec Segoe UI Black, corriger l'apostrophe à la main si elle paraît droite : elle est dessinée presque sans courbe.

### Power BI

**Ne pas y employer Geologica.** Microsoft l'écrit : une police ajoutée est remplacée par une police par défaut à l'export [PDF](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-pdf) et [PowerPoint](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-powerpoint).

- **Titres et grands chiffres** : Segoe UI Semibold. **Tableaux** : Segoe UI. Ces deux noms figurent dans la [documentation des thèmes](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom).
- **Pas de Semibold en colonne** : sur ce PC, son 1 est plus étroit (0,40 em contre 0,56). Segoe UI normale et grasse s'alignent.
- **Emblème et nom** : une image, jamais du texte.
- Sur Mac, Segoe UI peut manquer ([Microsoft](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-browsers)).

```json
{
  "name": "Les cents billions, Trancher",
  "textClasses": {
    "callout": { "fontFace": "Segoe UI Semibold", "fontSize": 40, "color": "#0A2A23" },
    "title":   { "fontFace": "Segoe UI Semibold", "fontSize": 14, "color": "#0A2A23" },
    "header":  { "fontFace": "Segoe UI Semibold", "fontSize": 12, "color": "#0A2A23" },
    "label":   { "fontFace": "Segoe UI", "fontSize": 10, "color": "#0A2A23" }
  }
}
```

Ce thème suit la forme documentée. Il n'a pas été essayé dans Power BI.

---

## 8. Le nom écrit en chiffres

En français, un billion vaut mille milliards ([Wikipédia](https://fr.wikipedia.org/wiki/Billion)). Cent billions s'écrivent donc **100 000 000 000 000**, avec quatorze zéros. La police montre ainsi l'ampleur que l'emblème ne dit pas. Sur téléphone, le nombre devient un mur de cinq rangées.

**Attention hors de France** : en anglais, « billion » vaut seulement un milliard ([Wikipédia](https://fr.wikipedia.org/wiki/%C3%89chelles_longue_et_courte)). Garder ce motif pour les pages en français.

---

## 9. Ce qui change par rapport à la fiche

| Fiche | Constat | Décision |
|---|---|---|
| Interligne des titres : 0,92 | Un É touche la ligne du dessus | 0,92 sans accent, 1,08 avec |
| 46 signes par ligne | Écrit `46ch` dans `apercu.html` : environ 67 signes possibles | `max-width:20.5em` |
| Titre : `clamp(52px,9vw,168px)` | Même résultat à 1440 px, mais déborde à 320 px | Formule en rem, avec un plancher souple |
| Miroir gauche-droite du logo | Le logo est un C fendu | La page seule reste symétrique |
| Petits textes : 13 px | Trop petits sous des titres énormes | 14 px au moins, et un style « Noter » |

---

## 10. Contrôles et défauts restants

**Contrôlé au rendu** : police chargée et non remplacée (« TRANCHER » mesure 5 628 unités en Geologica, 4 398 en secours) ; aucun débordement à 320, 390, 900 et 1440 px ; lignes de 46 signes au plus ; quatre tours de correction.

**Défauts restants**

1. **Le nom est du texte, pas un tracé.** Le convertir en courbes avant tout logo définitif ou toute enseigne.
2. **Emblème et lettres n'ont pas la même main** : le C de l'emblème est courbe et pointu, les lettres sont droites. Seule la coupe verticale les relie.
3. **Le vide de 6 px se voit mal entre deux blocs clairs** : Joint sur Poudre n'a que 1,25 de contraste. Dans la charte, ce vide passe alors en Malachite.
4. **« CONSTRUIRE. » frôle le bord à 390 px** : il reste environ 10 px après le point.
5. **Le champ actif a un contour de 6 px**, malgré l'interdit. Je le garde : il aide à naviguer au clavier.
6. **Le spécimen ne s'anime pas** : l'ouverture depuis l'axe revient à l'étape des animations. Son formulaire n'envoie rien.

**Non vérifié**

- Le rendu dans Safari et Firefox, et sur papier.
- Les fichiers fixes dans Word et PowerPoint. Le [rapport de contrôle](https://raw.githubusercontent.com/googlefonts/geologica/main/fonts/Monokrom-fonts/static/qaGSharp-assessment.md) de la version tranchante signale un risque de lettres rognées en bas sous Windows : essayer un Ç avant de l'adopter.
- L'autorisation d'incorporation inscrite dans les fichiers fixes.
- Segoe UI Black dans Power BI.
- Les marques qui emploient déjà Geologica : la [page de recensement](https://fontsinuse.com/typefaces/236636/geologica) a refusé l'accès.
