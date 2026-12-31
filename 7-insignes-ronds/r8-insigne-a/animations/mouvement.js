/* mouvement.js : le mouvement de l'insigne « Les cents billions ».
   Aucune librairie, aucune variable globale, aucune vidéo.

   LA LOI. Trois pièces se rejoignent ; la pierre tourne d'un cran et les verrouille ;
   puis la lumière part d'elle et glisse sur les arêtes.

     <link rel="stylesheet" href="mouvement.css">
     <script src="mouvement.js" data-mv></script>
     <script>
       const { creer } = document.querySelector('script[data-mv]').mouvement;
       const m = creer(document.querySelector('#scene'));
       m.transitionPage(pageA, pageB);
     </script>

   Mode d'emploi : mouvement.md */
(function () {
  'use strict';
  const BALISE = document.currentScript;

  // ═══════════════════════════════ 1. Le dessin : LE SEUL ENDROIT À CHANGER
  // Coller ici, tels quels, les deux fichiers SVG de l'insigne. Centres, rayons, pierre et jeu se mesurent dessus.
  const DESSIN = {
    logo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000" fill="currentColor" fill-rule="evenodd" role="img">
<title>Les cents billions</title>
<path id="cadre" d="M0 500a500 500 0 1 1 1000 0A500 500 0 1 1 0 500ZM72 500a428 428 0 1 0 856 0a428 428 0 1 0-856 0Z"/>
<path id="lame-l" d="M321 303.8a179 179 0 1 1 358 0a179 179 0 1 1-358 0ZM464.6 470.5c40.1 4.2 77.9-14 110.6-37.8 29-21.1 51-50.9 59.1-85.9-17 38.1-50.4 68-91.3 68-39.8 0-62-10.1-62.7-46.5-.6-38.2-1.8-76.4-1.8-114.6 0-27.2 7.7-53.5 17.9-78.7l-85.9 14.3c9.3 22 20.2 44 20.6 68 .7 39.4-.2 78.8-.9 118.1-.5 30.8-3.8 63.7-22.3 50.7-42.1-29.7-66.3-78.5-65.1-130 1.1-52.9 28.8-101.5 73.3-130 45.5-29.2 102.6-33.6 152.2-12.1 50.5 21.9 86.7 67.6 96.7 121.7 10.2 54.9-7.7 111.3-47.7 150.4-40.3 39.4-97.6 56.1-152.7 44.4Z"/>
<path id="lame-c" d="M139 619.1a179 179 0 1 1 358 0a179 179 0 1 1-358 0ZM420.6 483c-29.7-5.8-59.9-7.1-90.1-7.1-72.8 0-128.8 63.3-128.8 137.8 0 75.6 56.8 139.6 130.6 139.6 46 0 86.8-27.6 109.2-68-27.7 25-57.6 51-94.9 51-57.2 0-93-58.6-93-120.8 0-59.7 27.3-119 80.5-119 43.5 0 86.7 11.1 122.3 36.1 29.7 46.4 34.1 104.5 11.7 154.9-22.5 50.8-69.2 86.8-124.1 96-55.3 9.3-111.5-9.9-149.8-51-38.5-41.4-53.5-99.4-40.2-154.3 13.4-55.3 53.8-100.1 107.3-119.3 53.8-19.3 113.6-10.3 159.3 24.1Z"/>
<path id="lame-b" d="M503 619.1a179 179 0 1 1 358 0a179 179 0 1 1-358 0ZM579.5 483c18.5-3.6 37.1-7.1 56-7.1 11.9 0 23.8 0 35.8 0 41.6 0 78.7 28.3 78.7 68 0 30.1-18.2 57.4-46.5 67.1 43.7-6.9 84.1 24.8 84.1 68 0 48.5-53.3 74.3-107.4 74.3-9.6 0-19.2-.8-28.6-2.8l-61.8-14c11.1-17.7 11.7-39.3 11.7-60.1 0-41.8 0-83.6 0-125.3 0-11.9-8.5-22.1-19.7-21.5l-35.1-1.8c-31.5 45.6-37.7 104-16.7 155.3 21.2 51.8 67.2 89.3 122.1 99.8 55.5 10.6 112.5-7.6 151.7-48.3 39.4-40.9 55.5-99.1 42.7-154.5-12.9-55.8-53.1-101.2-106.8-120.9-54-19.7-114.3-10.8-160.2 23.8ZM651.6 492c3 0 5.9 0 8.9 0 24.9 0 39.4 26.3 39.4 53.7 0 30.2-8.5 62.3-35.8 67.1 37.2 5.2 69.8 30.5 69.8 66.2 0 35.9-35.1 60-73.4 60-3 0-5.9 0-8.9 0l0-247Z"/>
<path id="soudures" d="M432.55 465.33l-1.54 3.69a4.5 4.5 0 0 0-4.46 7.73l-2.43 3.18a175 175 0 0 0-41.86-23.63l1.47-3.72a5 5 0 0 0 4.95-8.56l2.49-3.13a175 175 0 0 0 41.38 24.44ZM567.45 465.33l1.54 3.69a4.5 4.5 0 0 1 4.46 7.73l2.43 3.18a175 175 0 0 1 41.86-23.63l-1.47-3.72a5 5 0 0 1-4.95-8.56l-2.49-3.13a175 175 0 0 1-41.38 24.44ZM491.57 596.75l3.97-.51a4.5 4.5 0 0 0 8.92 0l3.97 .51a175 175 0 0 0 .47 48.06l-3.95 .59a5 5 0 0 0-9.9 0l-3.95-.59a175 175 0 0 0 .47-48.06Z"/>
<path id="pierre" d="M544.2 488.5l-88.4 0L500 565Z"/>
</svg>`,
    petit: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000" fill="currentColor" fill-rule="evenodd" role="img">
<title>Les cents billions</title>
<style>@media (max-width:20px){#lettres{display:none}#ronds{display:inline}}</style>
<path id="cadre" d="M0 500a500 500 0 1 1 1000 0A500 500 0 1 1 0 500ZM62.5 500a437.5 437.5 0 1 0 875 0a437.5 437.5 0 1 0-875 0Z"/>
<g id="lettres">
<path id="lame-l" d="M312.5 312.5a187.5 187.5 0 1 1 375 0a187.5 187.5 0 1 1-375 0ZM343.8 312.5a156.25 156.25 0 1 0 312.5 0a156.25 156.25 0 1 0-312.5 0ZM421.9 221.6l93.7-18.7c-7 21.5-15.6 42.9-15.6 65.6 0 22.9 0 45.8 0 68.8 0 19 15.4 34.3 34.4 34.3 30.4 0 55.2-22.2 68.7-50-18.2 40.9-24.5 96.9-68.7 96.9l-118.8 0c9.8-16.9 21.9-33.5 21.9-53.1 0-30.2 0-60.4 0-90.6 0-18.7-8.7-35.9-15.6-53.2Z"/>
<path id="lame-c" d="M125 625a187.5 187.5 0 1 1 375 0a187.5 187.5 0 1 1-375 0ZM156.3 625a156.25 156.25 0 1 0 312.5 0a156.25 156.25 0 1 0-312.5 0ZM398.3 591.4l12.5-62.5c-29.5-13.1-61.6-18.8-93.8-18.8-63.3 0-115.6 49.8-115.6 112.5 0 63.9 51.8 115.7 115.6 115.7 43.2 0 79.5-28.3 106.3-62.5-24.5 20.5-58.7 18.7-90.7 18.7-38.5 0-68.7-32.7-68.7-71.9 0-36.3 24.7-68.7 59.4-68.7 28.9 0 52.8 18.9 75 37.5Z"/>
<path id="lame-b" d="M500 625a187.5 187.5 0 1 1 375 0a187.5 187.5 0 1 1-375 0ZM531.3 625a156.25 156.25 0 1 0 312.5 0a156.25 156.25 0 1 0-312.5 0ZM586.1 516.4l90.7 0c40.9 0 81.2 19.6 81.2 56.2 0 20.9-17.3 36.4-37.5 43.8 31.6-2.2 56.3 26.2 56.3 59.4 0 41.1-49.5 56.2-96.9 56.2-22.9 0-45.9 0-68.8 0L583 722.6c8-15.1 18.8-29.6 18.8-46.8 0-37.5 0-75 0-112.5 0-11.1-5.7-21.9-15.7-21.9l0-25ZM664.3 553.9c3.1 0 6.2 0 9.3 0 13.3 0 25 9.2 25 21.9 0 12.6-11.7 21.8-25 21.8-3.1 0-6.2 0-9.3 0l0-43.7ZM664.3 635.1c4.1 0 8.3 0 12.5 0 19.6 0 37.5 12.8 37.5 31.3 0 17.5-18.3 28.1-37.5 28.1-4.2 0-8.4 0-12.5 0l0-59.4Z"/>
<path id="soudures" d="M458.56 491.26l-.9 3.9a4 4 0 0 0-3.92 6.52l-3.01 2.63a183.5 183.5 0 0 0-96.79-58.07l.9-3.9a4 4 0 0 0 3.92-6.52l3.01-2.63a183.5 183.5 0 0 0 96.79 58.07ZM541.44 491.26l.9 3.9a4 4 0 0 1 3.92 6.52l3.01 2.63a183.5 183.5 0 0 1 96.79-58.07l-.9-3.9a4 4 0 0 1-3.92-6.52l-3.01-2.63a183.5 183.5 0 0 1-96.79 58.07ZM492.17 587.69l3.91-.81a4 4 0 0 0 7.84 0l3.91 .81a183.5 183.5 0 0 0 0 74.62l-3.91 .81a4 4 0 0 0-7.84 0l-3.91-.81a183.5 183.5 0 0 0 0-74.62Z"/>
</g>
<g id="ronds" display="none">
<path id="rond-l" d="M312.5 312.5a187.5 187.5 0 1 1 375 0a187.5 187.5 0 1 1-375 0ZM375 312.5a125 125 0 1 0 250 0a125 125 0 1 0-250 0Z"/>
<path id="rond-c" d="M125 625a187.5 187.5 0 1 1 375 0a187.5 187.5 0 1 1-375 0ZM187.5 625a125 125 0 1 0 250 0a125 125 0 1 0-250 0Z"/>
<path id="rond-b" d="M500 625a187.5 187.5 0 1 1 375 0a187.5 187.5 0 1 1-375 0ZM562.5 625a125 125 0 1 0 250 0a125 125 0 1 0-250 0Z"/>
<path id="soudures-r" d="M461.37 491.89l-.84 3.91a5 5 0 0 0-4.87 8.12l-3.05 2.58a183.5 183.5 0 0 0-101.48-60.89l.84-3.91a5 5 0 0 0 4.87-8.12l3.05-2.58a183.5 183.5 0 0 0 101.48 60.89ZM538.63 491.89l.84 3.91a5 5 0 0 1 4.87 8.12l3.05 2.58a183.5 183.5 0 0 1 101.48-60.89l-.84-3.91a5 5 0 0 1-4.87-8.12L640.11 431a183.5 183.5 0 0 1-101.48 60.89ZM491.23 583.45l3.9-.91a5 5 0 0 0 9.74 0l3.9 .91a183.5 183.5 0 0 0 0 83.1l-3.9 .91a5 5 0 0 0-9.74 0l-3.9-.91a183.5 183.5 0 0 0 0-83.1Z"/>
</g>
</svg>`
  };

  // Les dix chiffres du chargement, taillés de la même main que L, C et B : aucune police à attendre.
  // Repère d'un anneau : rayon 100, centre (0, -4), y vers le bas.
  const CHIFFRES = [
    'M0-81C-35.2-81-55-43-55-4C-55 35-35.2 73 0 73C35.2 73 55 35 55-4C55-43 35.2-81 0-81ZM-5-71C23-71 26-34.6 26-2C26 27.5 31.2 63 5 63C-23 63-26 26.6-26-6C-26-35.5-31.2-71-5-71Z',
    'M-41-46C-20.5-56-.5-67.3 17-82L15-28C15-6 14 16 14 38C14 50.9 21.4 62.3 31 71L-33 73C-23.5 63.2-15 51.6-15 38C-15 8.7-14-20.7-14-50C-23.1-49-32-47.6-41-46Z',
    'M-47-36C-42.7-60.4-24.9-81-1-81C23.9-81 46-63.8 46-40C46-17.2 27.9-.4 12 16C1.6 26.7-6.3 39.6-17 50C-2.6 52 11.6 57.5 26 55C41.7 52.2 53.5 40.1 61 26C56.7 48.1 47 70.9 26 72C0 73.4-26 72-52 72C-36.7 52.5-23.9 31-8 12C4.3-2.6 16-18.9 16-38C16-53.6 8.9-69-5-69C-23.9-69-36.3-51.9-47-36Z',
    'M-44-44C-40.3-65.2-22.4-81-1-81C21.5-81 41-64.8 41-43C41-26 29.3-11.3 13-6C34.9-9.8 54 8.8 54 32C54 58.4 25.4 73-4 73C-27.2 73-50 61.6-53 40C-40.1 54.4-21.4 62-2 62C13.2 62 24 47.9 24 32C24 11.6 3.6-1-18-4C.2-6.6 12-24 12-43C12-55.8 7.2-69-4-69C-20.6-69-34.6-57.9-44-44Z',
    'M36-82L36 19L63 19L56 31L36 31C36 45.9 40.9 60.3 50 72L-6 73C3.3 61 8 46.2 8 31L-58 31L-61 21C-35.3-9.6-9.2-40.1 12-74L36-82ZM8 19L8-48C-7.5-25-22.4-1.6-41 19L8 19Z',
    'M46-89C40.4-72.8 25.1-62 8-62C-1-62-10-62-19-62L-24-24C-16.1-30.2-6.1-33 4-33C32.4-33 55-9.5 55 19C55 49.8 27.7 73-4 73C-26.9 73-50 63.1-53 42C-40.5 55.9-21.8 62-3 62C15.7 62 25 41 25 20C25-.5 16.1-21-2-21C-16.4-21-29.3-13.6-40-4L-32-78C-18.7-76.6-5.4-79.5 8-80C21.4-80.5 35.7-80.3 46-89Z',
    'M45-75C-2.5-58.6-55-37.5-55 10C-55 43.4-31.9 73 0 73C29.3 73 54 50.7 54 22C54-5.3 34.4-29 8-29C-4-29-13.1-19.7-23-13C-14.2-43.8 16.6-59.9 45-75ZM1-18C18.8-18 25 3.5 25 24C25 42.9 20.3 63 4 63C-16.6 63-26 39.4-26 16C-26-1.6-15.4-18 1-18Z',
    'M-50-40C-47.8-52.8-42.9-65-42-78L51-78C29.5-48.4 17.2-13.6 9 22C5.2 38.3 6 55.3 6 72L-27 73C-26.4 57.1-23.8 41.4-20 26C-12.2-5.5 5-33.5 25-59C8-59-9-61.6-26-61C-37.5-60.6-46-51.1-50-40Z',
    'M0-81C-23-81-44-66.5-44-45C-44-30.3-33-18.9-22-9C-37.5 1.5-54 13.6-54 32C-54 57.4-27.7 73 0 73C28.3 73 55 56.9 55 31C55 12.8 36.5 3.1 23-9C34.4-17.9 41-31.6 41-46C41-66.5 21.6-81 0-81ZM3-72C15.7-72 25-60.3 25-47C25-34.9 20.6-22.6 10-17C-2.4-23.6-15-32.4-15-46C-15-59.1-8.7-72 3-72ZM-10 0C5.7 8.3 24 16.8 24 34C24 49.3 15.9 64 2 64C-18.2 64-37 51.8-37 33C-37 17.8-23.8 7.3-10 0Z',
    'M-45 67C2.5 50.6 55 29.5 55-18C55-51.4 31.9-81 0-81C-29.3-81-54-58.7-54-30C-54-2.7-34.4 21-8 21C4 21 13.1 11.7 23 5C14.2 35.8-16.6 51.9-45 67ZM-1 10C-18.8 10-25-11.5-25-32C-25-50.9-20.3-71-4-71C16.6-71 26-47.4 26-24C26-6.4 15.4 10-1 10Z'
  ];
  const CORPS = .84;                                   // taille d'un chiffre dans son anneau
  const JOUR_ZERO = [.218, .563];                      // demi-largeur et demi-hauteur du creux du zéro, en rayons d'anneau

  // ═══════════════════════════════ 2. Les rangs
  // champ, bord et signe viennent du système des rangs. Les listes vont du haut à gauche, éclairé, au bas à droite :
  // signe et facette = les deux pans d'une lettre taillée ; rive et biseau = le plat et le chanfrein du cadre.
  // coeur = le fond uni des trois anneaux, là où les ondes s'arrêtent ; serti = son bord ; arete = le liseré du relief.
  const NOIR = '#0B0B0D', IVOIRE = '#E9E0CD';
  const RANGS = {
    init: { nom: 'Init', phrase: 'On commence.', matiere: 'bille', champ: '#767C83', bord: '#4F555C', trait: '#848A91', texte: NOIR, eclat: '#FFFFFF', arete: '#4F555C', coeur: 'rgba(110,116,123,.92)',
      signe: ['#F1F4F6', '#CDD2D7', '#B8BEC4'], facette: ['#969DA5', '#7F868E'], rive: ['#C2C8CE', '#959CA4', '#7B828A'], biseau: ['#565C64', '#8D949C', '#D3D8DD'], pierre: '#FFFFFF' },
    commit: { nom: 'Commit', phrase: 'On s’engage.', matiere: 'satin', champ: '#C08A2B', bord: '#8A5F14', trait: '#AE7B22', texte: NOIR, eclat: '#FFF3D6', arete: '#F2CB82', coeur: 'rgba(192,138,43,.92)',
      signe: [NOIR, NOIR, NOIR], facette: ['#2E2820', '#1D1915'], rive: ['#EDBD69', '#C9953A', '#A1701F'], biseau: ['#6A470E', '#B07C22', '#F6CF87'], pierre: '#3A3226' },
    core: { nom: 'Core', phrase: 'On est au cœur.', matiere: 'poli', champ: IVOIRE, bord: '#8E8470', trait: '#D0C6B1', texte: NOIR, eclat: '#FFFFFF', arete: '', coeur: NOIR, serti: '#8E8470',
      signe: ['#FFFDF6', IVOIRE, '#D6CCB7'], facette: ['#A89E89', '#7D7462'], rive: ['#FFFDF6', '#DDD3BF', '#B1A792'], biseau: ['#7B725F', '#C4BAA5', '#FFFDF6'], pierre: '#FFFFFF' },
    root: { nom: 'Root', phrase: 'On répond de tout.', matiere: 'email', champ: NOIR, bord: '#8E8470', trait: '#23211E', texte: IVOIRE, eclat: '#FFFFFF', arete: '', coeur: NOIR,
      signe: ['#FFFDF6', IVOIRE, '#D6CCB7'], facette: ['#A89E89', '#7D7462'], rive: ['#FFFDF6', '#E3D9C5', '#B7AD98'], biseau: ['#6F6756', '#BDB39E', '#FFFDF6'], pierre: '#FFFFFF' }
  };
  const ORDRE = ['init', 'commit', 'core', 'root'];

  // ═══════════════════════════════ 3. La loi : temps, courbes, came
  const TEMPS = { forte: 880, breve: 520, palier: 480, final: 980, rang: 1320, entree: 1980, attente: 2400, calme: 220 };
  const RAD = Math.PI / 180, PAS = 1000 / 120;         // une image-clé toutes les 8,3 ms : assez pour un écran à 120 Hz
  const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mele = (a, b, q) => a + (b - a) * q;
  const zoom = (a, b, q) => a * Math.pow(b / a, q);    // un agrandissement régulier à l'œil
  const doux = x => x * x * (3 - 2 * x);
  function bezier(x1, y1, x2, y2) {
    const f = (a, b, s) => 3 * (1 - s) * (1 - s) * s * a + 3 * (1 - s) * s * s * b + s * s * s;
    return x => {
      if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1;
      let a = 0, b = 1, s = x;
      for (let i = 0; i < 26; i++) { const v = f(x1, x2, s); if (Math.abs(v - x) < 1e-5) break; if (v < x) a = s; else b = s; s = (a + b) / 2; }
      return f(y1, y2, s);
    };
  }
  const JOINDRE = bezier(.3, 0, .05, 1);               // part vite, se pose longuement
  const CRAN = bezier(.55, 0, .9, .35);                // accélère jusqu'au bout : arrêt net, sans rebond
  const LUIRE = bezier(.25, .5, .4, 1);                // file, puis s'étale
  const OUVRIR = bezier(.6, 0, .2, 1);                 // s'arrache, traverse, se pose
  const DEFILER = bezier(.5, 0, .2, 1);
  const part = (t, a, b, courbe) => { const q = borne((t - a) / (b - a)); return courbe ? courbe(q) : q; };

  // Un anneau posé sur l'écran : plus épais face à la pierre, plus fin dehors, comme dans le logo.
  const FIN = .048, FORT = .10, TROU = 1 - (FIN + FORT) / 2, DECALE = (FORT - FIN) / 2;
  const GRAND = 1.08;                                  // la page neuve arrive un peu plus grande que l'écran, puis se pose : ses bords ne se voient jamais

  // ═══════════════════════════════ 4. Lire et mesurer l'insigne
  const NS = 'http://www.w3.org/2000/svg';
  const lus = new Map();
  let numero = 0;
  const bloc = (classe, contenu) => { const e = document.createElement('div'); e.className = classe; if (contenu) e.innerHTML = contenu; return e; };
  const cercle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

  function lire(texte) {
    if (lus.has(texte)) return lus.get(texte);
    const racine = new DOMParser().parseFromString(texte, 'image/svg+xml').documentElement;
    const trace = id => { const p = racine.querySelector(`[id="${id}"]`); return p ? p.getAttribute('d') : ''; };
    const [vx, vy, vl, vh] = racine.getAttribute('viewBox').trim().split(/[\s,]+/).map(Number);
    // le banc de mesure : présent le temps de lire les boîtes, jamais visible
    const banc = document.createElementNS(NS, 'svg');
    banc.setAttribute('viewBox', racine.getAttribute('viewBox'));
    banc.setAttribute('style', 'position:absolute;left:0;top:0;width:10px;height:10px;visibility:hidden;pointer-events:none');
    document.body.append(banc);
    const tracer = d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); banc.append(p); return p; };
    const sous = d => d.match(/M[^M]*/g) || [];
    const rond = d => { const b = tracer(d).getBBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, r: Math.max(b.width, b.height) / 2, b }; };

    const [dehors, dedans] = sous(trace('cadre')).map(rond);
    const brut = {}; for (const n of 'lcb') brut[n] = rond(sous(trace('lame-' + n))[0]);
    let J = { x: (brut.l.x + brut.c.x + brut.b.x) / 3, y: (brut.l.y + brut.c.y + brut.b.y) / 3 }, a = 0, s = 0, pointes = [];
    const pierre = trace('pierre');
    if (pierre) {                                      // barycentre, distance aux côtés (a) et aux pointes (s)
      const p = tracer(pierre), L = p.getTotalLength(), N = 360, Q = [];
      for (let i = 0; i < N; i++) { const q = p.getPointAtLength(L * i / N); Q.push([q.x, q.y]); }
      let A = 0, X = 0, Y = 0;
      Q.forEach(([x, y], i) => { const [u, v] = Q[(i + 1) % N], k = x * v - u * y; A += k; X += (x + u) * k; Y += (y + v) * k; });
      J = { x: X / (3 * A), y: Y / (3 * A) };
      const loin = ([x, y]) => Math.hypot(x - J.x, y - J.y), sens = ([x, y]) => Math.atan2(y - J.y, x - J.x), D = Q.map(loin); a = Math.min(...D); s = Math.max(...D);
      const A0 = sens(Q[D.indexOf(s)]); pointes = [0, 1, 2].map(i => Q.reduce((m, q) => Math.cos(sens(q) - A0 - i * 120 * RAD) > .5 && loin(q) > loin(m) ? q : m, [J.x, J.y]));
    }
    banc.remove();
    const anneau = ({ b, r }) => {                     // une portée aplatie rognerait le côté de la pierre : on mesure depuis l'autre
      const cote = (p, l, j) => Math.abs(p + l / 2 - j) < r * .2 ? p + l / 2 : p + l / 2 < j ? p + r : p + l - r;
      const x = cote(b.x, b.width, J.x), y = cote(b.y, b.height, J.y), d = Math.hypot(x - J.x, y - J.y);
      return { x, y, r, d, ux: (x - J.x) / d, uy: (y - J.y) / d };
    };
    const M = { racine, vb: { x: vx, y: vy, l: vl, h: vh }, J, a, s, pointes, l: anneau(brut.l), c: anneau(brut.c), b: anneau(brut.b),
      cadre: { x: dehors.x, y: dehors.y, R: dehors.r, r: dedans ? dedans.r : dehors.r * .85 },
      pieces: { cadre: trace('cadre'), l: trace('lame-l'), c: trace('lame-c'), b: trace('lame-b'), soudures: trace('soudures'), pierre },
      ronds: trace('rond-l') ? { cadre: trace('cadre'), l: trace('rond-l'), c: trace('rond-c'), b: trace('rond-b'), soudures: trace('soudures-r'), pierre: '' } : null };
    // La came. Pointe vers un anneau, la pierre le repousse ; à plat, elle le laisse se fermer. 0° : pointe en haut. 60° : verrouillé.
    const creux = M.l.d - M.l.r, contact = e => Math.max(0, s * Math.cos(e * RAD) + 3 - creux);
    M.jeu = Math.max(s ? contact(0) : 0, .13 * M.l.r);
    M.came = phi => { const q = ((phi % 120) + 120) % 120, e = Math.min(q, 120 - q); return s && contact(0) ? contact(e) / contact(0) : Math.max(0, 1 - e / 55); };
    // la place libre entre un anneau et le cadre
    M.marge = Math.min(...['l', 'c', 'b'].map(n => M.cadre.r - Math.hypot(M[n].x - M.cadre.x, M[n].y - M.cadre.y) - M[n].r));
    lus.set(texte, M);
    return M;
  }

  // ═══════════════════════════════ 5. Les pièces à l'écran
  // g : { W, H, u, O, J, r } = l'écran, l'échelle, l'origine du dessin, la pierre et le rayon d'un anneau en pixels.
  function cadrer(M, W, H, r, dy = 0) {                // le trio au milieu, le cadre peut déborder
    const u = r / M.l.r, haut = (M.J.y - M.l.y + M.l.r) * u, bas = (M.c.y + M.c.r - M.J.y) * u;
    const J = { x: W / 2, y: H / 2 + (haut - bas) / 2 + dy };
    return { W, H, u, r, J, O: { x: J.x - M.J.x * u, y: J.y - M.J.y * u } };
  }
  function centrer(M, W, H, S) {                       // l'insigne entier au milieu
    const u = S / M.vb.l, O = { x: (W - S) / 2 - M.vb.x * u, y: (H - S) / 2 - M.vb.y * u };
    return { W, H, u, S, r: M.l.r * u, O, J: { x: O.x + M.J.x * u, y: O.y + M.J.y * u } };
  }
  const coin = g => Math.max(...[[0, 0], [g.W, 0], [0, g.H], [g.W, g.H]].map(([x, y]) => Math.hypot(x - g.J.x, y - g.J.y)));
  const placer = (e, g, x, y, l, h) => { e.style.cssText = `left:${g.O.x + x * g.u}px;top:${g.O.y + y * g.u}px;width:${l * g.u}px;height:${h * g.u}px`; return e; };
  const dessiner = (g, [x, y, l, h], corps, classe) => placer(bloc('mv-piece ' + classe, `<svg viewBox="${x} ${y} ${l} ${h}" fill-rule="evenodd" aria-hidden="true" focusable="false">${corps}</svg>`), g, x, y, l, h);

  // Un chiffre posé dans son anneau, écrit dans le repère du dessin pour partager le dégradé des autres pièces
  const graves = new Map();
  function graver(c, q) {
    const cle = c + ' ' + q.x + ' ' + q.y; if (graves.has(cle)) return graves.get(cle);
    const k = q.r / 100 * CORPS; let i = 0;
    graves.set(cle, CHIFFRES[c].replace(/-?\d*\.?\d+/g, v => ' ' + +(i++ % 2 ? q.y + k * (+v + 4) : q.x + k * v).toFixed(2)));
    return graves.get(cle);
  }

  // Le grain de chaque métal : une petite tuile fabriquée une seule fois
  const tuiles = {};
  function tuile(genre) {
    if (tuiles[genre]) return tuiles[genre];
    const l = genre === 'satin' ? 256 : 160, h = 160, c = document.createElement('canvas'); c.width = l; c.height = h;
    const x = c.getContext('2d'), I = x.createImageData(l, h); let g = 20261230; const alea = () => (g = g * 16807 % 2147483647) / 2147483647;
    for (let j = 0; j < h; j++) {
      const b = alea() - .5, p1 = alea() * 6.28, p2 = alea() * 6.28;
      for (let i = 0; i < l; i++) {
        const v = genre === 'satin' ? b * (.75 + .25 * Math.sin(i / l * 6.283 + p1) + .2 * Math.sin(i / l * 18.85 + p2)) : alea() - .5, k = (j * l + i) * 4;
        I.data[k] = I.data[k + 1] = I.data[k + 2] = v > 0 ? 255 : 0; I.data[k + 3] = Math.abs(v) * (genre === 'satin' ? 40 : 46);
      }
    }
    x.putImageData(I, 0, 0);
    return tuiles[genre] = `url(${c.toDataURL()})`;
  }
  const MATIERES = {
    bille: c => `${tuile('bille')}, radial-gradient(95% 85% at 26% 0%, rgba(255,255,255,.30), rgba(255,255,255,0) 66%), radial-gradient(115% 100% at 86% 108%, rgba(16,20,26,.38), rgba(16,20,26,0) 64%), ${c}`,
    satin: c => `${tuile('satin')}, linear-gradient(104deg, rgba(84,50,0,.34) 0%, rgba(255,224,146,.34) 31%, rgba(255,214,120,.10) 52%, rgba(74,44,0,.36) 100%), ${c}`,
    poli: c => `linear-gradient(108deg, rgba(255,255,255,.62) 0%, rgba(255,255,255,0) 26%, rgba(122,108,80,.20) 43%, rgba(255,255,255,.50) 58%, rgba(255,255,255,0) 76%, rgba(122,108,80,.26) 100%), ${c}`,
    email: c => `radial-gradient(85% 75% at 24% 0%, rgba(233,224,205,.13), rgba(233,224,205,0) 62%), ${c}`
  };

  // Un insigne complet dans un métal donné, pièces séparées.
  // o.contenu : 'lettres' (par défaut), 'chiffres', ou 'nu' (champ, ondes et cadre seuls) ; o.eclat : la même chose, prise par la lumière ;
  // o.plat : le dessin seul, d'une couleur, sans champ ni ondes.
  function planche(M, g, f, o = {}) {
    const e = 1 / g.u, id = 'mv-d' + (++numero), { J, cadre: K } = M, el = bloc('mv-planche'), p = { el, lames: {}, ecrit: {}, lu: {} }, uni = o.plat || (o.eclat ? f.eclat : '');
    // un seul dégradé pour toutes les pièces, dans le repère du dessin : sinon les soudures ressortent
    const degrade = (n, c) => `<linearGradient id="${id}${n}" gradientUnits="userSpaceOnUse" x1="${K.x - .7 * K.R}" y1="${K.y - .7 * K.R}" x2="${K.x + .7 * K.R}" y2="${K.y + .7 * K.R}">${c.map((v, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
    const teinte = n => uni || `url(#${id}${n})`;
    // une lettre taillée : le pan éclairé, puis la même forme décalée d'un demi-jambage et découpée par elle-même, qui ne garde que l'autre pan
    let coupes = 0;
    const lisere = x => f.arete ? `${x} fill="${f.arete}" transform="translate(${1.2 * e} ${1.8 * e})"/>` : '';
    const tailler = (d, demi, c = '') => {
      const x = `<path${c} d="${d}"`, k = `${id}k${++coupes}`, v = M.l.r * demi; if (uni) return `${x} fill="${uni}"/>`;
      return lisere(x) + `${x} fill="${teinte('s')}"/><clipPath id="${k}">${x} clip-rule="evenodd"/></clipPath><g clip-path="url(#${k})">${x} fill="${teinte('f')}" transform="translate(${v} ${v * .5})"/></g>`;
    };
    // l'anneau d'un chiffre : plus fort face à la pierre, et sa paroi dans l'ombre, en haut à gauche
    const cercler = q => {
      const x = q.x + q.ux * q.r * DECALE, y = q.y + q.uy * q.r * DECALE, r = q.r * TROU, a = `<path d="${cercle(q.x, q.y, q.r) + cercle(x, y, r)}"`; if (uni) return `${a} fill="${uni}"/>`;
      return lisere(a) + `${a} fill="${teinte('s')}"/><path d="${cercle(x, y, r) + cercle(x + .022 * q.r, y + .016 * q.r, r * .973)}" fill="${teinte('f')}"/>`;
    };

    const vue = [M.vb.x, M.vb.y, M.vb.l, M.vb.h];
    if (o.plat) p.decor = dessiner(g, vue, `<path d="${M.pieces.cadre}" fill="${uni}"/>`, 'mv-decor');
    else {
      const plein = o.plein !== false, champ = bloc('mv-champ' + (plein ? '' : ' mv-rond'));
      if (!plein) placer(champ, g, K.x - K.R + 2, K.y - K.R + 2, 2 * K.R - 4, 2 * K.R - 4);
      champ.style.background = MATIERES[f.matiere](f.champ); el.append(champ);
      // quatorze ondes, comme les quatorze zéros du nom : elles naissent à la pierre et finissent au cadre
      const ondes = Array.from({ length: 14 }, (_, i) => { const q = (i + 1) / 14; return `<circle cx="${mele(J.x, K.x, q)}" cy="${mele(J.y, K.y, q)}" r="${mele(M.s || .28 * M.l.r, K.r, q)}"/>`; }).join('');
      // le cadre : un plat éclairé, une gorge fine, un biseau qui prend la lumière à l'envers
      const gorge = mele(K.r, K.R, .36), couronne = (r1, r2, n) => `<path d="${cercle(K.x, K.y, r1) + cercle(K.x, K.y, r2)}" fill="url(#${id}${n})"/>`, trait = (r, l) => `<circle cx="${K.x}" cy="${K.y}" r="${r}" stroke-width="${(uni ? 3 : l) * e}"/>`;
      p.decor = dessiner(g, plein ? [-g.O.x * e, -g.O.y * e, g.W * e, g.H * e] : vue, `<defs>${degrade('s', f.signe)}${degrade('f', f.facette)}${degrade('r', f.rive)}${degrade('b', f.biseau)}</defs>`
        + `<g fill="none" stroke="${uni || f.trait}" stroke-width="${(uni ? 1.6 : 1.3) * e}">${ondes}</g>${couronne(K.R, gorge, 'r')}${couronne(gorge, K.r, 'b')}`
        + `<g fill="none" stroke="${uni || f.bord}">${trait(gorge, 2)}${trait(K.r, 1.4)}${uni ? trait(K.R - e, 0) : ''}</g>`, 'mv-decor');
    }
    el.append(p.decor);

    if (o.contenu !== 'nu') for (const n of 'lcb') {
      const q = M[n], m = q.r * 1.1, rond = (r, c) => c ? `<circle cx="${q.x}" cy="${q.y}" r="${r}" fill="${c}"/>` : ''; let corps = o.plat ? '' : rond(q.r + 5, f.serti) + rond(q.r - 1, f.coeur);
      if (o.contenu === 'chiffres') corps += cercler(q) + `<g class="mv-nombre">${tailler(graver(0, q), .125, ' class="mv-chiffre"')}</g>`;
      else corps += tailler(M.pieces[n], .175);
      p.lames[n] = dessiner(g, [q.x - m, q.y - m, 2 * m, 2 * m], corps, 'mv-lame');
      p.ecrit[n] = [...p.lames[n].querySelectorAll('.mv-chiffre')];
      el.append(p.lames[n]);
    }
    const m = M.l.r, t = (M.s || 40) * 1.3;
    p.soudures = dessiner(g, [J.x - m, J.y - m, 2 * m, 2 * m], M.pieces.soudures ? `<path d="${M.pieces.soudures}" fill="${teinte('s')}"/>` : '', 'mv-soudures');
    // la pierre : une table et trois facettes, chacune sombre sous un voile clair
    const A = M.pointes, T = A.map(([x, y]) => [mele(J.x, x, .42), mele(J.y, y, .42)]), pan = (P, c, k = '') => `<path${k} d="M${P.map(v => v.map(n => n.toFixed(2)).join(' ')).join('L')}Z" fill="${c}"/>`;
    p.pierre = dessiner(g, [J.x - t, J.y - t, 2 * t, 2 * t], !M.pieces.pierre ? '' : `<path d="${M.pieces.pierre}" fill="${uni || f.facette[1]}"/>`
      + (uni ? '' : A.map((a, i) => pan([a, A[(i + 1) % 3], T[(i + 1) % 3], T[i]], f.signe[0], ' class="mv-pan"')).join('') + pan(T, f.pierre)), 'mv-pierre');
    const pans = [...p.pierre.querySelectorAll('.mv-pan')];
    if (o.contenu !== 'nu') el.append(p.soudures, p.pierre);

    p.lame = (n, jeu) => `translate(${(M[n].ux * jeu).toFixed(2)}px,${(M[n].uy * jeu).toFixed(2)}px)`;
    p.tour = phi => `rotate(${(phi - 60).toFixed(2)}deg)`;
    // la lumière vient toujours d'en haut à gauche et la pierre tourne dessous : un tiers de tour, et l'image est la même
    const voile = (i, phi) => { const a = A[i], b = A[(i + 1) % 3]; return +(.5 + .5 * Math.cos(Math.atan2((a[1] + b[1]) / 2 - J.y, (a[0] + b[0]) / 2 - J.x) + (phi - 60 + 135) * RAD)).toFixed(3); };
    p.rouler = (avant = () => '') => [[p.pierre, x => ({ transform: avant(x) + p.tour(x.phi) })], ...pans.map((v, i) => [v, x => ({ opacity: voile(i, x.phi) })])];
    p.poser = (jeu, phi) => { for (const n in p.lames) p.lames[n].style.transform = p.lame(n, jeu); p.pierre.style.transform = p.tour(phi); pans.forEach((v, i) => { v.style.opacity = voile(i, phi); }); p.soudures.style.opacity = jeu < .4 ? 1 : 0; return p; };
    p.ecrire = v => {                                  // centaine dans L, dizaine dans C, unité dans B ; les zéros de tête restent éteints
      const c = { l: v >= 100 ? 1 : 0, c: Math.floor(v / 10) % 10, b: v % 10 }, vif = { l: v >= 100, c: v >= 10, b: true };
      for (const n in c) {
        const cle = c[n] + (vif[n] ? '+' : '-'); if (p.lu[n] === cle || !p.lames[n]) continue; p.lu[n] = cle;
        const d = graver(c[n], M[n]); for (const x of p.ecrit[n]) x.setAttribute('d', d);
        p.lames[n].querySelector('.mv-nombre').setAttribute('opacity', vif[n] ? 1 : .2);
      }
      return p;
    };
    return p;
  }

  // Une fenêtre ronde : elle voyage et change de taille, ce qu'elle montre garde sa place et sa netteté.
  function fenetre(R, W, H, fond = '') {
    const el = bloc('mv-fenetre'), vue = bloc('mv-vue'), joint = bloc('mv-jante'), taille = r => `width:${2 * r}px;height:${2 * r}px;margin:${-r}px 0 0 ${-r}px;`;
    el.style.cssText = taille(R) + (fond && `background:${fond}`); // le fond de la page remplit le cercle
    joint.style.cssText = taille(R * 1.006) + 'background:rgba(11,11,13,.36)'; // un filet d'ombre au bord du métal, à glisser sous toutes les fenêtres
    vue.style.cssText = `width:${W}px;height:${H}px`;
    el.append(vue); return { el, vue, joint };
  }
  const n3 = v => +v.toFixed(3), n6 = v => +v.toFixed(6);
  const css = (x, y, kx, ky = kx) => `translate(${n3(x)}px,${n3(y)}px) scale(${n6(kx)},${n6(ky)})`;
  // le milieu de la page va en (cx, cy), à l'échelle s, quelle que soit la fenêtre qui la montre
  const contre = (x, y, kx, ky, s, cx, cy, W, H) => css((cx - s * W / 2 - x) / kx, (cy - s * H / 2 - y) / ky, s / kx, s / ky);

  // La lumière : deux fenêtres qui se suivent depuis la pierre. Entre les deux, l'éclat ; derrière la seconde, l'état d'après.
  function lumiere(g, R, eclat, apres) {
    const { x, y } = g.J, mini = .02, els = [], pistes = [];
    for (const [quoi, rayon] of [[eclat, p => p.front], [apres, p => p.front - p.bande]]) {
      const f = fenetre(R, g.W, g.H), k = p => borne(rayon(p) / R, mini, 1.001); f.vue.append(quoi); els.push(f.el);
      pistes.push([f.el, p => ({ transform: css(x, y, k(p)), opacity: rayon(p) / R > mini && !p.eteint ? 1 : 0 })], [f.vue, p => ({ transform: css(-x / k(p), -y / k(p), 1 / k(p)) })]);
    }
    return { els, pistes };
  }
  const front = (q, r0, R) => { const bande = mele(.05, .2, q) * R; return { front: q <= 0 ? 0 : mele(r0, R * 1.001 + bande, q), bande }; };

  // ═══════════════════════════════ 6. La partition : une fonction « instant → position », jouée par le navigateur
  class Partition {
    constructor(duree, pose, pistes, tours = 1) {
      const n = Math.max(1, Math.round(duree / PAS)), P = Array.from({ length: n + 1 }, (_, i) => pose(duree * i / n));
      this.duree = duree;
      this.anims = pistes.map(([el, f]) => { const a = el.animate(P.map(f), { duration: duree, easing: 'linear', fill: 'both', iterations: tours }); a.pause(); return a; });
    }
    jouer() { for (const a of this.anims) a.play(); return Promise.all(this.anims.map(a => a.finished)).then(() => true, () => false); }
    aller(t) { for (const a of this.anims) { a.pause(); a.currentTime = t; } }
    figer() { for (const a of this.anims) if (a.playState === 'running') a.pause(); }
    reprendre() { for (const a of this.anims) if (a.playState === 'paused') a.play(); }
    arreter() { for (const a of this.anims) a.cancel(); }
  }

  // ═══════════════════════════════ 7. La photo d'une page : une copie muette, à sa place exacte
  function photographier(source, repere, nombre) {
    const r = source.getBoundingClientRect(), { left, top, k } = repere, copies = [];
    let fond = '', n = source; const vide = c => !c || c === 'transparent' || /^rgba\(.*,\s*0\)$/.test(c);
    while (n && n.nodeType === 1 && vide(fond)) { fond = getComputedStyle(n).backgroundColor; n = n.parentElement; }
    // une copie perd ses animations et ses défilements : on relève où chacun en est
    const tous = e => [e, ...e.querySelectorAll('*')], T = tous(source), copiees = [];
    const animes = [...new Set(source.getAnimations({ subtree: true }).map(x => T.indexOf(x.effect.target)))].filter(i => i >= 0).map(i => { const s = getComputedStyle(T[i]); return [i, s.transform, s.opacity]; });
    const defile = T.map((e, i) => [i, e.scrollLeft, e.scrollTop]).filter(d => d[1] || d[2]);
    for (let i = 0; i < nombre; i++) {
      const c = source.cloneNode(true), jeton = 'mv' + (++numero) + '-', C = tous(c); copiees.push(C);
      for (const [j, transform, opacity] of animes) Object.assign(C[j].style, { transform, opacity });
      for (const e of c.querySelectorAll('script,noscript,iframe,.mv-calque,.mv-etiquette')) e.remove();
      const noms = new Set([c, ...c.querySelectorAll('[id]')].map(e => e.id).filter(Boolean));
      if (noms.size) for (const e of [c, ...c.querySelectorAll('*')]) for (const a of [...e.attributes]) { // les références internes suivent leur copie
        if (a.name === 'id') a.value = jeton + a.value;
        else if (a.value.includes('#')) a.value = a.value.replace(/url\((["']?)#([^)"']+)\1\)/g, (t, _, x) => noms.has(x) ? `url(#${jeton}${x})` : t).replace(/^#(.+)$/, (t, x) => noms.has(x) ? '#' + jeton + x : t);
      }
      for (const e of c.querySelectorAll('input[type=radio]')) e.removeAttribute('name');
      const A = source.querySelectorAll('canvas'); c.querySelectorAll('canvas').forEach((t, j) => { try { t.getContext('2d').drawImage(A[j], 0, 0); } catch (_) { /* toile protégée : elle reste vide */ } });
      c.hidden = false;
      Object.assign(c.style, { position: 'absolute', inset: 'auto', left: (r.left - left) / k + 'px', top: (r.top - top) / k + 'px', width: r.width / k + 'px', height: r.height / k + 'px', margin: 0 });
      const b = bloc('mv-photo'); b.inert = true; b.setAttribute('aria-hidden', 'true'); b.append(c); copies.push(b);
    }
    const caler = () => { for (const C of copiees) for (const [i, x, y] of defile) { C[i].scrollLeft = x; C[i].scrollTop = y; } };
    return { copies, fond, caler };
  }

  // ═══════════════════════════════ 8. Les trajectoires
  // Après le verrou, C et B gonflent, se fondent et couvrent l'écran ; L, poussé par contact, sort par le haut.
  function ouverture(M, g) {
    const { W, H, r, J, u } = g, fin = { a: W / 4, y: H / 2, r: Math.hypot(W / 4, H / 2) * 1.02 / TROU };
    const a0 = M.b.ux * M.b.d * u, y0 = J.y + M.b.uy * M.b.d * u, yl = J.y + M.l.uy * M.l.d * u;
    const suivre = q => {
      const a = mele(a0, fin.a, q), y = mele(y0, fin.y, q), R = zoom(r, fin.r, q);
      return { c: { x: W / 2 - a, y, r: R }, b: { x: W / 2 + a, y, r: R }, l: { x: W / 2, y: Math.min(yl, y - Math.sqrt((r + R) ** 2 - a * a)), r } };
    };
    suivre.R = fin.r; return suivre;
  }

  // Le passage fort. L emporte l'ancienne page, C et B apportent la nouvelle ; la pierre les verrouille ; C et B s'ouvrent.
  function poseForte(M, g) {
    const { W, H, r, J, u } = g, jeu = M.jeu * u, R0 = Math.hypot(W, H) / 2 * 1.03 / TROU, suite = ouverture(M, g);
    const reduit = borne(2 * r / Math.min(W, H) * 1.03, .3, 1);
    const hors = n => Math.min((W / 2 + 1.3 * r) / Math.abs(M[n].ux), (H - J.y + 1.3 * r) / M[n].uy); // juste hors de l'écran
    const D = { c: hors('c'), b: hors('b') };
    const pose = t => {
      const phi = 60 * part(t, 370, 510, CRAN), k = M.came(phi) * jeu, e = part(t, 0, 400, JOINDRE), q = part(t, 510, TEMPS.forte, OUVRIR), s = q > 0 ? suite(q) : null;
      const l = s ? { ...s.l, s: reduit, d: 1 } : { x: mele(W / 2, J.x + M.l.ux * (M.l.d * u + k), e), y: mele(H / 2, J.y + M.l.uy * (M.l.d * u + k), e), r: zoom(R0, r, e), s: Math.pow(reduit, e), d: e };
      const p = { t, phi, k, q, l, tour: mele(-70, 40, part(t, 0, 520, JOINDRE)) + 150 * q, cadre: q > 0 ? mele(1, 1.45, q) : mele(1.4, 1, part(t, 0, 480, JOINDRE)) };
      for (const n of 'cb') {
        if (s) { p[n] = { ...s[n], s: mele(GRAND, 1, q), dx: 0, dy: 0, d: 1 - q }; continue; }
        const a = M[n], v = part(t, n === 'c' ? 10 : 40, 400, JOINDRE), R = r * mele(1.3, 1, v), S = l.r + R + k;
        // jamais l'un sur l'autre : C et B suivent L au contact
        const x = J.x - l.x, y = J.y - l.y, h = a.ux * x + a.uy * y, contact = Math.sqrt(Math.max(0, h * h - x * x - y * y + S * S)) - h;
        const d = Math.max(mele(D[n], a.d * u + k, v), contact), ecart = (d - a.d * u) * .5;
        p[n] = { x: J.x + a.ux * d, y: J.y + a.uy * d, r: R, s: GRAND, dx: a.ux * ecart, dy: a.uy * ecart, d: 1 };
      }
      return p;
    };
    pose.R = { l: R0, c: suite.R, b: suite.R }; return pose;
  }

  // Le passage bref. Un travelling sur le logo agrandi : L et l'ancienne partie s'en vont, le joint et la pierre passent, C et B arrivent.
  function poseBreve(M, W, H, sens) {
    const A = W / 4, RB = Math.hypot(A, H / 2) * 1.02 / TROU, RL = Math.hypot(W, H) / 2 * 1.03 / TROU, T = TEMPS.breve;
    const corde = a => Math.sqrt((RL + RB) ** 2 - a * a);
    const creux = (yl, yb, a) => { let h = yl + RL, b = yb; for (let i = 0; i < 28; i++) { const m = (h + b) / 2; if (m - yl - RL < Math.hypot(a, yb - m) - RB) h = m; else b = m; } return { y: h, r: h - yl - RL }; };
    const ku = creux(0, corde(RB), RB).r / (M.l.d - M.l.r), jeu = M.jeu * ku, depart = H / 2 + corde(RB) + (sens > 0 ? jeu : 0);
    const pose = t => {
      const e = part(t, 0, T, DEFILER), v = sens > 0 ? e : 1 - e, phi = 60 * part(t, .30 * T, .56 * T, CRAN), k = M.came(phi) * jeu;
      const a = mele(RB + .87 * k, A, part(v, .42, 1, doux)), yb = mele(depart, H / 2, v), yl = yb - corde(Math.min(a, RB)) - k;
      const cb = { y: yb, r: RB, s: 1, dx: 0, dy: (yb - H / 2) * .62, d: 0 };
      return { t, phi, k, q: 0, j: { x: W / 2, y: creux(yl, yb, a).y }, l: { x: W / 2, y: yl, r: RL, s: 1, dx: 0, dy: (yl - H / 2) * .62, d: 0 },
        c: { x: W / 2 - a, ...cb }, b: { x: W / 2 + a, ...cb }, tour: sens * mele(-60, 80, e) };
    };
    pose.R = { l: RL, c: RB, b: RB }; pose.u = ku; return pose;
  }

  // ═══════════════════════════════ 9. Le module
  function creer(conteneur, options = {}) {
    const o = Object.assign({ rang: 'root', repos: 3200, seuil: .5 }, options);
    const M = lire(o.logo || DESSIN.logo), P = lire(o.petit || DESSIN.petit);
    const fixe = o.fixe === undefined ? conteneur === document.body : o.fixe;
    const requete = matchMedia('(prefers-reduced-motion: reduce)');
    const calme = () => o.calme === undefined ? requete.matches : !!o.calme;
    if (!fixe && getComputedStyle(conteneur).position === 'static') conteneur.classList.add('mv-hote');

    let acte = null, gele = false, tour = 0, vu = false, pause = null, nom = null;
    const boucles = new Set(), minuteries = new Set();
    const lieu = () => fixe ? { W: document.documentElement.clientWidth, H: innerHeight } : { W: conteneur.clientWidth, H: conteneur.clientHeight };
    const repere = () => { if (fixe) return { left: 0, top: 0, k: 1 }; const r = conteneur.getBoundingClientRect(), k = r.width / conteneur.offsetWidth || 1; return { left: r.left + conteneur.clientLeft * k, top: r.top + conteneur.clientTop * k, k }; };
    const couche = classe => { const c = bloc(`mv-calque ${classe}${fixe ? ' mv-fixe' : ''}`); if (o.plan) c.style.zIndex = o.plan; conteneur.append(c); return c; };
    const vider = () => { for (const v of conteneur.querySelectorAll(':scope > .mv-insigne, :scope > .mv-logo')) v.remove(); };

    // Un seul mouvement à la fois. En ouvrir un autre, ou tout arrêter, range d'abord celui qui joue sur son état final.
    const clore = () => { if (acte) acte.clore(false); };
    function ouvrirActe(ranger) {
      clore();
      let dire;
      const a = { parties: new Set(), vivant: true, promesse: new Promise(r => { dire = r; }),
        clore(fini) { if (!a.vivant) return; a.vivant = false; if (acte === a) acte = null; for (const p of a.parties) p.arreter(); ranger(fini); dire(fini); } };
      return acte = a;
    }
    async function jouer(a, p) {
      a.parties.add(p);
      if (o.figer !== undefined) { p.aller(Math.min(o.figer, p.duree)); return new Promise(() => {}); } // planches de contrôle
      const fin = p.jouer(); if (gele) p.figer();
      const ok = await fin; a.parties.delete(p); return ok && a.vivant;
    }
    const jouerSeul = async (a, p) => { if (await jouer(a, p)) a.clore(true); return a.promesse; };
    const eteindre = (a, calque, duree) => jouerSeul(a, new Partition(duree, t => 1 - t / duree, [[calque, q => ({ opacity: q })]]));

    const taillePosee = (e, { W, H }) => e.taille || o.taille || Math.round(Math.min(580, .62 * Math.min(W, H)));
    const encre = () => getComputedStyle(conteneur).color;
    const portee = g => (M.cadre.R + Math.hypot(M.J.x - M.cadre.x, M.J.y - M.cadre.y)) * g.u * 1.01; // de la pierre au bord le plus loin

    // ─── Entrée du logo
    function entree(e = {}) {
      clore(); vider();
      const { W, H } = lieu(), S = taillePosee(e, { W, H }), g = centrer(M, W, H, S), calque = couche('mv-entree');
      const a = ouvrirActe(() => {                     // l'image finale : le fichier du logo, et rien d'autre
        const b = bloc('mv-logo'), s = document.importNode(M.racine, true); b.style.cssText = `width:${S}px;height:${S}px`;
        s.removeAttribute('width'); s.removeAttribute('height'); for (const p of s.querySelectorAll('[id]')) { p.dataset.piece = p.id; p.removeAttribute('id'); }
        b.append(s); conteneur.append(b); calque.remove();
      });
      const teinte = encre(), clair = (teinte.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).reduce((s, v) => s + +v, 0) > 380, dessin = plat => planche(M, g, null, { plat }).poser(0, 60), ombre = dessin(teinte), vive = dessin(teinte);
      ombre.el.classList.add('mv-ombre'); ombre.pierre.remove(); calque.append(ombre.el, vive.pierre); // tout arrive dans l'ombre, sauf la pierre
      if (calme()) return jouerSeul(a, new Partition(420, t => t / 420, [[ombre.el, q => ({ opacity: mele(.42, 1, q) })]]));

      const R = portee(g), L = lumiere(g, R, dessin(clair ? '#FFFFFF' : '#9A8F7C').el, dessin(teinte).el); calque.append(...L.els);
      // le cadre part d'assez loin pour que les trois pièces, posées contre lui, soient hors de l'écran ; il se resserre et les pousse vers la pierre
      const jeu = M.jeu * g.u, creux = M.cadre.r * g.u, loin = coin(g) + 4.4 * g.r, retard = { l: 0, c: 70, b: 140 }, ex = (M.J.x - M.cadre.x) * g.u, ey = (M.J.y - M.cadre.y) * g.u;
      const pose = t => {
        const phi = 60 * part(t, 1070, 1230, CRAN), k = M.came(phi), p = { phi, k, ...front(part(t, 1220, 1960, LUIRE), M.a * g.u, R), cadre: zoom(loin / creux, 1.03, part(t, -80, 1040, JOINDRE)) - .03 * (1 - k) };
        for (const n of 'lcb') {
          const { ux, uy, d } = M[n], v = part(t, retard[n] - 40, 1000 + retard[n] * .4, JOINDRE), z = zoom(2.1, 1, v), h = ux * ex + uy * ey, l = p.cadre * creux - g.r * z;
          const contact = Math.sqrt(Math.max(0, h * h - ex * ex - ey * ey + l * l)) - h; p[n] = { z, d: Math.max(k * jeu, Math.min(mele(loin, k * jeu, v), contact - d * g.u)) };
        }
        return p;
      };
      const pistes = [...L.pistes, ...vive.rouler(), [ombre.decor, p => ({ transform: `scale(${n6(p.cadre)})` })], [ombre.soudures, p => ({ opacity: p.k > .02 ? 0 : 1 })]];
      for (const n of 'lcb') pistes.push([ombre.lames[n], p => ({ transform: `${ombre.lame(n, p[n].d)} scale(${n6(p[n].z)})` })]);
      return jouerSeul(a, new Partition(TEMPS.entree, pose, pistes));
    }

    // ─── Passages plein écran
    function passer(avant, apres, e, forme) {
      const { W, H } = lieu(), f = RANGS[e.rang || o.rang], sens = e.sens || 1, foyer = avant.contains(document.activeElement) ? document.activeElement : null;
      const A = photographier(avant, repere(), calme() || sens > 0 ? 1 : 2);
      e.basculer();
      const calque = couche('mv-passage'), a = ouvrirActe(() => {
        calque.remove();
        if (foyer && !foyer.offsetParent) { if (!apres.hasAttribute('tabindex')) apres.tabIndex = -1; apres.focus({ preventScroll: true }); }
      });
      if (calme()) { calque.style.background = A.fond; calque.append(A.copies[0]); A.caler(); return eteindre(a, calque, TEMPS.calme); }

      const B = photographier(apres, repere(), sens > 0 ? 2 : 1), fort = forme === 'forte', plan = cadrer(M, W, H, Math.min(.285 * H, .36 * W));
      const pose = fort ? poseForte(M, plan) : poseBreve(M, W, H, sens), pistes = [], jantes = [], joints = [], vitres = [];
      const g = fort ? plan : { W, H, u: pose.u, O: { x: -M.J.x * pose.u, y: -M.J.y * pose.u } }; // au passage bref, la pierre part de (0, 0)
      const fond = planche(M, g, f, { contenu: 'nu' });
      const photos = sens > 0 ? { l: A.copies[0], c: B.copies[0], b: B.copies[1] } : { l: B.copies[0], c: A.copies[0], b: A.copies[1] };
      for (const n of 'lcb') {
        const R = pose.R[n], j = bloc('mv-jante'), w = fenetre(R * TROU, W, H, (n === 'l') === (sens > 0) ? A.fond : B.fond), q = M[n];
        j.style.cssText = `width:${2 * R}px;height:${2 * R}px;margin:${-R}px 0 0 ${-R}px;background:radial-gradient(closest-side,rgba(255,255,255,0) 96.8%,rgba(255,255,255,.6) 97.2%,rgba(255,255,255,0) 98%,rgba(11,11,13,.45) 99.7%),conic-gradient(from 200deg,${[f.signe[1], f.signe[0], f.eclat, f.signe[0], f.signe[1], f.facette[0], f.signe[1], f.signe[0], f.signe[2], f.facette[0], f.signe[1]].map((c, i) => `${c} ${[0, 9, 13, 17, 27, 45, 60, 68, 78, 90, 100][i]}%`)})`;
        w.vue.append(photos[n]); jantes.push(j); joints.push(w.joint); vitres.push(w.el);
        const place = p => { const v = p[n]; return { x: v.x + q.ux * v.r * DECALE * v.d, y: v.y + q.uy * v.r * DECALE * v.d, k: v.r / R }; }, trou = p => { const v = place(p); return { transform: css(v.x, v.y, v.k) }; };
        pistes.push([j, p => ({ transform: `translate(${n3(p[n].x)}px,${n3(p[n].y)}px) scale(${n6(p[n].r / R)}) rotate(${n3(n === 'b' ? -p.tour : p.tour)}deg)` })], [w.joint, trou], [w.el, trou]);
        pistes.push([w.vue, p => { const v = place(p), z = p[n], [cx, cy] = z.dx === undefined ? [v.x, v.y] : [W / 2 + z.dx, H / 2 + z.dy]; return { transform: contre(v.x, v.y, v.k, v.k, z.s, cx, cy, W, H) }; }]);
      }
      calque.append(fond.el, ...jantes, ...joints, fond.soudures, fond.pierre, ...vitres); A.caler(); B.caler();
      if (fort) {
        fond.decor.style.transformOrigin = `${g.J.x}px ${g.J.y}px`;
        pistes.push(...fond.rouler(), [fond.decor, p => ({ transform: `scale(${n6(p.cadre)})` })], [fond.soudures, p => ({ opacity: p.k < .4 && p.q < .02 ? 1 : 0 })]);
      } else {
        fond.decor.style.visibility = 'hidden'; fond.soudures.remove();
        pistes.push(...fond.rouler(p => `translate(${n3(p.j.x)}px,${n3(p.j.y)}px) `));
      }
      return jouerSeul(a, new Partition(TEMPS[forme], pose, pistes));
    }
    function transitionPage(ancien, nouveau, e = {}) {
      clore();
      if (!ancien || !nouveau || ancien === nouveau) return Promise.resolve(false);
      return passer(ancien, nouveau, { ...e, sens: 1, basculer: e.basculer || (() => { ancien.hidden = true; nouveau.hidden = false; }) }, 'forte');
    }
    function transitionPartie(ancienne, nouvelle, e = {}) {
      clore();
      const ouverte = ancienne || [...conteneur.querySelectorAll('[data-mv-partie]')].find(p => !p.closest('[hidden]'));
      if (!ouverte) return Promise.resolve(false);
      const soeurs = [...ouverte.parentElement.children].filter(p => p.hasAttribute('data-mv-partie')), vers = nouvelle || soeurs[(soeurs.indexOf(ouverte) + 1) % soeurs.length];
      if (!vers || vers === ouverte) return Promise.resolve(false);
      const sens = e.sens || (ouverte.compareDocumentPosition(vers) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : -1), page = e.page || ouverte.closest('[data-mv-page]') || ouverte;
      return passer(page, page === ouverte ? vers : page, { ...e, sens, basculer: e.basculer || (() => { ouverte.hidden = true; vers.hidden = false; }) }, 'breve');
    }

    // ─── Chargement de 0 à 100
    let charge = null, fait = false, promis = Promise.resolve(false);
    // plus la valeur monte, plus les trois pièces se rapprochent : à 100, elles touchent les pointes de la pierre
    const ecart = c => c.jeu * mele(2.7, 1, c.vue / 100);
    function feuille(c, k, eclat) {                    // l'écran entier dans le métal du rang k
      const f = RANGS[ORDRE[k]], p = planche(M, c.g, f, { contenu: 'chiffres', eclat }), l = bloc('mv-rang', `<b>${f.nom}</b><span>${f.phrase}</span>`);
      l.style.color = f.texte; p.el.append(l); p.legende = l; return p.ecrire(Math.max(0, c.n)).poser(ecart(c), c.phi);
    }
    function commencer(e = {}) {
      clore();
      const { W, H } = lieu(), large = W / H > 1.45, r = large ? Math.min(.235 * H, .2 * W) : Math.min(.235 * W, .2 * H), g = cadrer(M, W, H, r, large ? 0 : -.055 * H);
      const page = e.page || conteneur.querySelector('[data-mv-page]:not([hidden])'), calque = couche('mv-chargement' + (large ? ' mv-large' : ''));
      if (e.ancien) e.ancien.hidden = true;
      if (page) { page.hidden = false; page.setAttribute('aria-busy', 'true'); }
      const c = { g, page, calque, barre: bloc('mv-dit'), dit: bloc('mv-dit'), vue: 0, cible: 0, n: -1, rang: 0, phi: 0, crans: [], horloge: 0, retenue: 0, arret: 0, planches: [], jeu: M.jeu * g.u, loin: coin(g) };
      for (const [k, v] of Object.entries({ role: 'progressbar', 'aria-label': e.texte || 'Chargement', 'aria-valuemin': 0, 'aria-valuemax': 100 })) c.barre.setAttribute(k, v);
      c.dit.setAttribute('role', 'status');
      let dire; promis = new Promise(x => { dire = x; });
      c.acte = ouvrirActe(fini => { cancelAnimationFrame(c.rappel); calque.remove(); if (page) page.removeAttribute('aria-busy'); if (charge === c) charge = null; fait = true; dire(fini); });
      charge = c; c.planches.push(feuille(c, 0)); calque.append(c.barre, c.dit, c.planches[0].el);
      if (o.figer !== undefined) { montrerValeur(c, o.valeur || 0); return api.chargement; }
      suivre(c);
      const image = t => { if (!c.acte.vivant || c.fini) return; avancerImage(c, t); c.rappel = requestAnimationFrame(image); };
      c.rappel = requestAnimationFrame(image);
      return api.chargement;
    }
    function suivre(c) {                               // écrit la valeur partout où elle se lit
      const n = Math.floor(c.vue + 1e-6), pose = ecart(c), change = n !== c.n; c.n = n;
      for (const p of c.planches) { p.poser(pose, c.phi); if (change) p.ecrire(n); }
      if (!change) return;
      c.barre.setAttribute('aria-valuenow', n); c.barre.setAttribute('aria-valuetext', `${n} %, rang ${RANGS[ORDRE[c.rang]].nom}`);
      if (n % 25 === 0) c.dit.textContent = n === 100 ? 'Chargement terminé.' : `Chargement : ${n} %.`; // la voix ne dit que les paliers
    }
    function avancerImage(c, t) {
      const dt = Math.min(34, t - (c.avant || t)); c.avant = t; if (gele) return;
      const h = c.horloge += dt;
      if (h >= c.retenue && c.vue < c.cible) {         // au plus un point par image : aucun nombre n'est sauté, aucun ne recule
        const v = borne((c.cible - c.vue) * 3.4, 12, 62), palier = (c.rang + 1) * 25;
        c.vue = Math.min(c.cible, c.vue + Math.min(1, v * dt / 1000)); c.arret = h;
        if (c.rang < 3 && c.vue >= palier) { c.vue = palier; c.retenue = h + 140; c.crans.push(h); c.rang++; suivre(c); reveler(c, c.rang); }
      }
      let phi = 0; for (const d of c.crans) phi += 120 * part(h, d, d + 300, OUVRIR); c.phi = phi % 120;
      if (c.vue < 100 && h - c.arret > 1300 && !c.lueur) { c.lueur = true; reveler(c, c.rang).then(() => { c.arret = c.horloge; c.lueur = false; }); } // la valeur stagne : la lumière repasse
      suivre(c);
      if (c.vue >= 100 && h > c.retenue + 60 && c.planches.length === 1) terminer(c);
    }
    async function reveler(c, k) {                     // le métal suivant part de la pierre, derrière un front de lumière
      const suivante = feuille(c, k);
      if (calme()) { c.calque.append(suivante.el); c.planches.push(suivante); await jouer(c.acte, new Partition(TEMPS.calme, t => t / TEMPS.calme, [[suivante.el, q => ({ opacity: q })]])); return oublier(c, suivante); }
      const eclat = feuille(c, k, true), L = lumiere(c.g, c.loin, eclat.el, suivante.el);
      c.calque.append(...L.els); c.planches.push(eclat, suivante);
      await jouer(c.acte, new Partition(TEMPS.palier, t => front(part(t, 0, TEMPS.palier, LUIRE), M.a * c.g.u, c.loin), L.pistes));
      oublier(c, suivante);
    }
    function oublier(c, garde) {                       // ce qui est entièrement recouvert s'en va
      const i = c.planches.indexOf(garde); if (i < 1) return;
      for (const p of c.planches.splice(0, i)) (p.el.closest('.mv-fenetre') || p.el).remove();
    }
    async function terminer(c) {
      c.fini = true; const { g, page, calque, loin } = c, { W, H } = g, a = c.acte, base = c.planches[c.planches.length - 1];
      if (calme() || !page) { await jouer(a, new Partition(260, () => 0, [[c.dit, () => ({})]])); if (a.vivant) eteindre(a, calque, TEMPS.calme); return; }
      const de = { vue: 100, n: 100, phi: 60, jeu: 0, g }, L = lumiere(g, loin, feuille(de, 3, true).el, feuille(de, 3).el), B = photographier(page, repere(), 2), suite = ouverture(M, g), pistes = [...L.pistes], vitres = [];
      const chez = n => ({ x: g.J.x + M[n].ux * M[n].d * g.u, y: g.J.y + M[n].uy * M[n].d * g.u, r: g.r }), lieux = { l: chez('l'), c: chez('c'), b: chez('b') };
      const pose = t => { const phi = 60 * part(t, 0, 160, CRAN), l = part(t, 150, 560, LUIRE), q = part(t, 590, TEMPS.final, OUVRIR); return { phi, k: M.came(phi) * c.jeu, ...front(l, M.a * g.u, loin), eteint: l >= 1, jour: part(t, 340, 430, LUIRE), o: part(t, 410, 610, OUVRIR), q, s: q > 0 ? suite(q) : lieux }; };
      for (const n of 'lcb') pistes.push([base.lames[n], p => ({ transform: p.q > 0 ? `translate(${n3(p.s[n].x - lieux[n].x)}px,${n3(p.s[n].y - lieux[n].y)}px) scale(${n6(p.s[n].r / g.r)})` : base.lame(n, p.k) + ' scale(1)' })]);
      pistes.push(...base.rouler(), [base.soudures, p => ({ opacity: p.k < .4 && p.q === 0 ? 1 : 0 })], [base.legende, p => ({ opacity: 1 - part(p.q, 0, .1) })]);
      ['c', 'b'].forEach((n, i) => {                   // les deux zéros s'ouvrent : leur creux devient la fenêtre
        const w = fenetre(suite.R * TROU, W, H, B.fond), q = M[n]; w.vue.append(B.copies[i]); vitres.push(w.el);
        const place = p => { const v = p.s[n], d = DECALE * p.o * (1 - p.q) * v.r, k = v.r / suite.R; return { x: v.x + q.ux * d, y: v.y + q.uy * d, kx: Math.max(.004, k * mele(JOUR_ZERO[0] / TROU * p.jour, 1, p.o)), ky: Math.max(.004, k * mele(JOUR_ZERO[1] / TROU * p.jour, 1, p.o)) }; };
        pistes.push([w.el, p => { const v = place(p); return { transform: css(v.x, v.y, v.kx, v.ky), opacity: p.jour > 0 ? 1 : 0 }; }], [w.vue, p => { const v = place(p); return { transform: contre(v.x, v.y, v.kx, v.ky, mele(.94, 1, p.q), W / 2, H / 2, W, H) }; }]);
      });
      calque.append(...L.els, ...vitres); B.caler();
      jouerSeul(a, new Partition(TEMPS.final, pose, pistes));
    }
    function montrerValeur(c, v) {                     // planches de contrôle : une valeur, sans attendre
      c.planches.pop().el.remove(); c.rang = Math.min(3, Math.floor(v / 25)); c.vue = v; if (o.palier) c.phi = 120 * part(o.figer, 0, 300, OUVRIR);
      suivre(c); c.planches.push(feuille(c, c.rang)); c.calque.append(c.planches[0].el);
      if (o.palier) reveler(c, c.rang + 1); else if (v >= 100) terminer(c);
    }
    function avancer(v) {
      v = +v; if (!(v >= 0)) return api.chargement;
      if (!charge) { if (fait && v > 0) return api.chargement; commencer(); }
      charge.cible = Math.max(charge.cible, borne(v) * 100); return api.chargement;
    }

    // ─── Attente, durée inconnue
    function attente(taille = 'plein', e = {}) {
      const T = TEMPS.attente, sage = calme(), vague = t => .5 - .5 * Math.cos(t / T * 2 * Math.PI);
      const cran = t => 60 + 60 * part(t, 0, 170, CRAN) + 60 * part(t, 800, 970, CRAN); // un cran : libres ; un cran : verrouillés
      let el, pistes, pose;
      if (taille === 'plein') {
        const { W, H } = lieu(), g = centrer(M, W, H, Math.min(620, .66 * Math.min(W, H))), f = RANGS[e.rang || o.rang], R = coin(g), dit = bloc('mv-dit');
        const base = planche(M, g, f).poser(0, 60), eclat = planche(M, g, f, { eclat: true }).poser(0, 60);
        el = couche('mv-attente'); el.setAttribute('role', 'status'); dit.textContent = e.texte || 'Chargement en cours.';
        if (sage) { el.append(base.el, eclat.el, dit); pose = vague; pistes = [[eclat.el, q => ({ opacity: .5 * q })]]; }
        else {
          const L = lumiere(g, R, eclat.el, planche(M, g, f).poser(0, 60).el); el.append(base.el, ...L.els, dit);
          pose = t => { const phi = cran(t); return { phi, k: M.came(phi) * M.jeu * g.u, ...front(part(t, 960, 2360, LUIRE), M.a * g.u, R) }; };
          pistes = [...L.pistes, ...base.rouler(), [base.soudures, p => ({ opacity: p.k < .4 ? 1 : 0 })]];
          for (const n of 'lcb') pistes.push([base.lames[n], p => ({ transform: base.lame(n, p.k) })]);
        }
      } else {
        const D = taille > 64 ? M : P, pieces = taille <= 32 && D.ronds || D.pieces, u = taille / D.vb.l, g = { u, O: { x: -D.vb.x * u, y: -D.vb.y * u } }, Q = {};
        el = document.createElement('span'); el.className = 'mv-attente-petite'; el.style.cssText = `width:${taille}px;height:${taille}px`;
        if (e.texte) { const dit = bloc('mv-dit'); dit.textContent = e.texte; el.setAttribute('role', 'status'); el.append(dit); } else el.setAttribute('aria-hidden', 'true');
        for (const n of ['cadre', 'l', 'c', 'b', 'soudures', 'pierre']) if (pieces[n]) el.append(Q[n] = dessiner(g, [D.vb.x, D.vb.y, D.vb.l, D.vb.h], `<path d="${pieces[n]}" fill="currentColor"/>`, 'mv-' + n));
        if (Q.pierre) Q.pierre.style.transformOrigin = `${(D.J.x - D.vb.x) * u}px ${(D.J.y - D.vb.y) * u}px`;
        const jeu = Math.min(Math.max(D.jeu, 1.7 / u), D.marge) * u;
        // la lumière gagne la pierre, puis les anneaux, puis le cadre
        const lueur = (t, d) => mele(.38, 1, sage ? vague(t - (d - 900) * .5) : part(t, d, d + 150, LUIRE) * (1 - part(t, d + 420, d + 1000, doux)));
        pose = t => { const phi = cran(t); return { t, phi, k: sage ? 0 : M.came(phi) * jeu }; };
        pistes = [[Q.cadre, p => ({ opacity: lueur(p.t, 1200) })]];
        for (const n of 'lcb') pistes.push([Q[n], p => ({ opacity: lueur(p.t, 990), transform: `translate(${n3(D[n].ux * p.k)}px,${n3(D[n].uy * p.k)}px)` })]);
        if (Q.soudures) pistes.push([Q.soudures, p => ({ opacity: p.k < .02 ? lueur(p.t, 990) : 0 })]);
        if (Q.pierre) pistes.push([Q.pierre, p => ({ opacity: lueur(p.t, 900), transform: `rotate(${sage ? 0 : n3(p.phi - 60)}deg)` })]);
        (e.dans || conteneur).append(el);
      }
      const x = sage ? new Partition(2 * T, t => pose(t / 2), pistes, Infinity) : new Partition(T, pose, pistes, Infinity);
      const b = { element: el, figer: () => x.figer(), reprendre: () => x.reprendre(), arreter() { x.arreter(); boucles.delete(b); el.remove(); },
        async fin(page) {                              // presse le pas jusqu'au prochain verrou, puis laisse la place ; plein écran : s'ouvre sur la page donnée
          if (x.anims[0].playState === 'running') {
            const n = Math.floor(x.anims[0].currentTime / x.duree) + 1; for (const y of x.anims) { y.effect.updateTiming({ iterations: n }); y.updatePlaybackRate(2.4); }
            await Promise.allSettled(x.anims.map(y => y.finished));
          }
          if (!boucles.has(b)) return false;           // arrêtée entre-temps
          if (page && taille === 'plein') return transitionPage(el, page, { rang: e.rang, basculer() { page.hidden = false; b.arreter(); } });
          b.arreter(); return true;
        } };
      boucles.add(b);
      if (o.figer !== undefined) x.aller(o.figer); else { x.jouer(); if (gele || (veilleur && !vu)) x.figer(); }
      return b;
    }

    // ─── Passage de rang
    function badge(nom, e, eclat) {                    // un rang, ou le logo tel qu'il est dessiné ('dessin')
      const { W, H } = lieu(), S = taillePosee(e, { W, H }), g = centrer(M, W, H, S), f = RANGS[nom], p = planche(M, g, f, { plein: false, eclat, plat: f ? '' : encre() }).poser(0, 60); p.g = g;
      if (e.legende && f) { const l = bloc('mv-nom', `<b>${f.nom}</b><span>${f.phrase}</span>`); l.style.top = `${g.O.y + S + 24}px`; p.el.append(l); p.legende = l; }
      return p;
    }
    function montrerRang(nom, e = {}) {                // l'insigne posé, sans mouvement
      vider(); const b = bloc('mv-insigne'); b.setAttribute('role', 'img'); b.setAttribute('aria-label', `Insigne du rang ${RANGS[nom].nom}`); b.append(badge(nom, e).el); conteneur.append(b); return b;
    }
    function monterRang(de, vers, e = {}) {
      clore();
      if (!(RANGS[de] || de === 'dessin') || !RANGS[vers]) return Promise.resolve(false);
      const cible = montrerRang(vers, e), calque = couche('mv-montee'), a = ouvrirActe(() => { calque.remove(); cible.classList.remove('mv-cache'); }), base = badge(de, e), g = base.g;
      calque.append(base.el);
      if (calme()) return eteindre(a, calque, 420);
      cible.classList.add('mv-cache');
      const R = Math.max(portee(g), e.legende ? g.O.y + g.S + 124 - g.J.y : 0), L = lumiere(g, R, badge(vers, e, true).el, badge(vers, e).el);
      calque.append(...L.els);
      const pose = t => { const phi = 60 + 60 * part(t, 0, 170, CRAN) + 60 * part(t, 340, 510, CRAN); return { t, phi, k: M.came(phi) * M.jeu * g.u, ...front(part(t, 500, TEMPS.rang - 20, LUIRE), M.a * g.u, R) }; };
      const pistes = [...L.pistes, ...base.rouler(), [base.soudures, p => ({ opacity: p.k < .4 ? 1 : 0 })]];
      if (base.legende) pistes.push([base.legende, p => ({ opacity: 1 - part(p.t, 0, 170) })]); // l'ancien nom s'efface au premier cran, la lumière écrit le nouveau
      for (const n of 'lcb') pistes.push([base.lames[n], p => ({ transform: base.lame(n, p.k) })]);
      return jouerSeul(a, new Partition(TEMPS.rang, pose, pistes));
    }

    // ─── Arrêt, pause, scène qui se lance seule
    function arreter() { tour++; gele = false; if (pause) pause.textContent = 'Pause'; clore(); for (const b of [...boucles]) b.arreter(); for (const m of [...minuteries]) m.cancel(); }
    function suspendre() { gele = true; if (acte) for (const p of acte.parties) p.figer(); for (const b of boucles) b.figer(); for (const m of minuteries) m.pause(); }
    function reprendre() { gele = false; if (acte) for (const p of acte.parties) p.reprendre(); for (const b of boucles) b.reprendre(); for (const m of minuteries) m.play(); }
    const attendre = ms => { const m = conteneur.animate([], { duration: ms }); minuteries.add(m); if (gele) m.pause(); return m.finished.then(() => true, () => false).finally(() => minuteries.delete(m)); };

    const ARRET = {};
    const titre = t => { if (nom) nom.textContent = t; };
    function lancer() {
      arreter(); if (!o.auto) return; titre(o.titre);
      const moi = tour, verifier = v => { if (tour !== moi) throw ARRET; return v; }, garder = f => async (...x) => { verifier(); return verifier(await f(...x)); }, droit = f => (...x) => { verifier(); return f(...x); };
      const s = { conteneur, calme, chargement: api.chargement, titre: droit(titre), montrerRang: droit(montrerRang), attente: droit(attente) };
      for (const [n, f] of Object.entries({ entree, transitionPage, transitionPartie, monterRang, attendre })) s[n] = garder(f);
      (async () => { try { do { await o.auto(s); await s.attendre(o.repos); } while (!calme()); } catch (x) { if (x !== ARRET) throw x; } })();
    }
    if (o.titre) {
      const b = bloc('mv-etiquette', '<span></span><button type="button">Revoir</button><button type="button">Pause</button>'), [r, p] = b.querySelectorAll('button');
      nom = b.firstChild; titre(o.titre); r.onclick = lancer; pause = p;
      p.onclick = () => { if (gele) reprendre(); else suspendre(); p.textContent = gele ? 'Reprendre' : 'Pause'; };
      conteneur.append(b);
    }
    const veilleur = o.figer === undefined && 'IntersectionObserver' in window ? new IntersectionObserver(L => {
      const x = L[L.length - 1], assez = x.intersectionRatio >= o.seuil || (x.rootBounds && x.intersectionRect.height > .5 * x.rootBounds.height);
      if (assez && !vu) { vu = true; if (o.auto) lancer(); else if (!gele) for (const b of boucles) b.reprendre(); }
      else if (x.intersectionRatio < .04 && vu) { vu = false; if (o.auto) arreter(); else for (const b of boucles) b.figer(); }
    }, { threshold: [0, .04, .25, o.seuil, .75, 1] }) : null;
    if (veilleur) veilleur.observe(conteneur);

    const api = { entree, transitionPage, transitionPartie, monterRang, montrerRang, attente, attendre, arreter, suspendre, reprendre, rejouer: lancer, calme,
      chargement: { commencer, avancer, get valeur() { return charge ? charge.vue / 100 : 0; }, get fini() { return promis; } },
      detruire() { arreter(); if (veilleur) veilleur.disconnect(); vider(); for (const e of conteneur.querySelectorAll(':scope > .mv-etiquette')) e.remove(); conteneur.classList.remove('mv-hote'); } };
    return api;
  }

  const MOUVEMENT = { creer, RANGS, ORDRE, TEMPS, DESSIN };
  if (BALISE) BALISE.mouvement = MOUVEMENT;            // aucune variable globale : le module se lit sur sa propre balise
  else document.dispatchEvent(new CustomEvent('mouvement', { detail: MOUVEMENT }));
})();
