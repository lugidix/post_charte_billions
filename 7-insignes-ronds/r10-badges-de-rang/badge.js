/* badge.js : les badges de rang en métal, calculés par lancer de rayons. Aucune dépendance, aucun réseau.
   Suite de piste-5/insigne-d.js : même appel, même lumière en haut à gauche, mêmes bruits de brossage. Le calcul, lui, est neuf.
   Mode d'emploi : moteur.md.  Badge.rendre(canvas, { logo, rang, domaine, vue })  ·  Badge.scene(canvas, { logo, pieces, … }) */
(function () {
  'use strict';
  // Unité : le rayon du badge. 1 = 10 mm, donc 0,1 = 1 mm.
  const RANGS = {
    init: {
      nom: 'Init', no: 0, epaisseur: .15, chanfrein: .034, bombe: .010, gorges: 0, echelle: .74, coeur: 0,
      metal: [.625, .645, .670], rugosite: .42, fini: 'grain', force: 1, voile: 0, rayures: 0,
      poli: [.71, .73, .755], rugositePoli: .10, email: [.012, .012, .014], rugositeEmail: .05
    },
    commit: {
      nom: 'Commit', no: 1, epaisseur: .17, chanfrein: .034, bombe: .010, gorges: 1, echelle: .78, coeur: 0,
      metal: [.86, .53, .175], rugosite: .24, fini: 'droit', force: 1, voile: 0, rayures: .15,
      poli: [.95, .62, .23], rugositePoli: .07, email: [.010, .010, .011], rugositeEmail: .16
    },
    core: {
      nom: 'Core', no: 2, epaisseur: .19, chanfrein: .034, bombe: .016, gorges: 2, echelle: .82, coeur: .60,
      metal: [.89, .835, .735], rugosite: .03, fini: 'poli', force: 1, voile: .06, rayures: .36,
      poli: [.92, .875, .785], rugositePoli: .05, email: [.008, .008, .010], rugositeEmail: .008
    },
    root: {
      nom: 'Root', no: 3, epaisseur: .23, chanfrein: .030, bombe: .045, gorges: 3, facette: .20, echelle: .86, coeur: 1,
      metal: [.89, .835, .735], rugosite: .05, fini: 'poli', force: 1, voile: .06, rayures: .3,
      poli: [.93, .885, .80], rugositePoli: .055, email: [.007, .007, .009], rugositeEmail: .007
    }
  };
  const DOMAINES = { aucun: 0, web: 1, plans: 2, donnees: 3, visuels: 4 };
  const FINIS = { poli: 0, droit: 1, soleil: 2, cercle: 3, grain: 4 };
  const ATTACHE = { hauteur: .36, rayon: .40 };

  // ------------------------------------------------------------------ Le signe : un SVG quelconque → une carte de distances
  const DEMI = 1.1, cache = new Map();

  function tracer(d, tol) { // toutes les commandes SVG, y compris relatives ; courbes ramenées à de très courts segments
    const T = [], J = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g) || [];
    let i = 0, o = '', x = 0, y = 0, X = 0, Y = 0, cx = 0, cy = 0, p = '', c = null;
    const n = () => +J[i++], va = (a, b) => { c.push(a, b); x = a; y = b; };
    const cub = (a, b, e, f, g, h) => { const k = Math.max(Math.hypot(x - 2 * a + e, y - 2 * b + f), Math.hypot(a - 2 * e + g, b - 2 * f + h)), m = Math.min(400, Math.max(2, Math.ceil(Math.sqrt(.75 * k / tol)))), x0 = x, y0 = y; for (let s = 1; s <= m; s++) { const t = s / m, u = 1 - t, A = u * u * u, B = 3 * u * u * t, C = 3 * u * t * t, D = t * t * t; va(A * x0 + B * a + C * e + D * g, A * y0 + B * b + C * f + D * h); } };
    const arc = (rx, ry, phi, gd, sens, a, b) => {
      rx = Math.abs(rx); ry = Math.abs(ry); if (!rx || !ry || (a === x && b === y)) return va(a, b);
      const R = phi * Math.PI / 180, co = Math.cos(R), si = Math.sin(R), dx = (x - a) / 2, dy = (y - b) / 2, u = co * dx + si * dy, v = -si * dx + co * dy, l = u * u / rx / rx + v * v / ry / ry; if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
      const q = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * v * v - ry * ry * u * u) / (rx * rx * v * v + ry * ry * u * u))) * (gd === sens ? -1 : 1), ux = q * rx * v / ry, uy = -q * ry * u / rx, mx = co * ux - si * uy + (x + a) / 2, my = si * ux + co * uy + (y + b) / 2;
      let a1 = Math.atan2((v - uy) / ry, (u - ux) / rx), da = Math.atan2((-v - uy) / ry, (-u - ux) / rx) - a1; if (sens && da < 0) da += 2 * Math.PI; if (!sens && da > 0) da -= 2 * Math.PI;
      const m = Math.max(2, Math.ceil(Math.abs(da) / (2 * Math.acos(1 - Math.min(.5, tol / Math.max(rx, ry)))))); for (let s = 1; s <= m; s++) { const t = a1 + da * s / m, e = rx * Math.cos(t), f = ry * Math.sin(t); s === m ? va(a, b) : va(mx + co * e - si * f, my + si * e + co * f); }
    };
    while (i < J.length) {
      if (/[a-zA-Z]/.test(J[i])) o = J[i++]; const r = o === o.toLowerCase(), O = o.toUpperCase(), bx = r ? x : 0, by = r ? y : 0;
      if (O === 'M') { const a = n() + bx, b = n() + by; c = []; T.push(c); va(a, b); X = a; Y = b; o = r ? 'l' : 'L'; }
      else if (O === 'Z') { if (c) { x = X; y = Y; } c = null; if (i < J.length && !/[mM]/.test(J[i])) { c = [X, Y]; T.push(c); } p = O; continue; }
      else if (O === 'L') va(n() + bx, n() + by); else if (O === 'H') va(n() + bx, y); else if (O === 'V') va(x, n() + by);
      else if (O === 'C') { const a = n() + bx, b = n() + by, e = n() + bx, f = n() + by, g = n() + bx, h = n() + by; cub(a, b, e, f, g, h); cx = e; cy = f; }
      else if (O === 'S') { const a = /[CS]/.test(p) ? 2 * x - cx : x, b = /[CS]/.test(p) ? 2 * y - cy : y, e = n() + bx, f = n() + by, g = n() + bx, h = n() + by; cub(a, b, e, f, g, h); cx = e; cy = f; }
      else if (O === 'Q' || O === 'T') { let a, b; if (O === 'Q') { a = n() + bx; b = n() + by; } else { a = /[QT]/.test(p) ? 2 * x - cx : x; b = /[QT]/.test(p) ? 2 * y - cy : y; } const g = n() + bx, h = n() + by; cub(x + (a - x) * 2 / 3, y + (b - y) * 2 / 3, g + (a - g) * 2 / 3, h + (b - h) * 2 / 3, g, h); cx = a; cy = b; }
      else if (O === 'A') { const a = n(), b = n(), e = n(), f = n(), g = n(); arc(a, b, e, !!f, !!g, n() + bx, n() + by); }
      else break;
      p = O;
    }
    return T.filter(t => t.length > 5);
  }

  function contours(svg, sans) { // → un groupe de contours par forme pleine, dans le repère du badge (rayon 500 → 1, y vers le haut)
    let e = svg, perdus = 0; if (typeof svg === 'string') { // en-tête d'export ou espace de noms oublié : on s'en accommode
      let t = svg.slice(Math.max(0, svg.search(/<svg[\s>]/))); if (!/^<svg[^>]*\sxmlns=/.test(t)) t = t.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      e = new DOMParser().parseFromString(t, 'image/svg+xml').documentElement; if (e.nodeName !== 'svg' || e.querySelector('parsererror')) throw new Error('Badge : le logo n’est pas un SVG lisible'); }
    const cache = f => { for (let q = f; q && q !== e; q = q.parentNode) if ((q.style && q.style.display) === 'none' || q.getAttribute('display') === 'none') return true; return false; }; // la racine peut être masquée dans la page : ses pièces comptent quand même
    const vide = f => { for (let q = f; q; q = q === e ? null : q.parentNode) { const c = (q.style && q.style.fill) || q.getAttribute('fill'); if (c) return c === 'none'; } return false; }; // sans remplissage : la déclaration la plus proche l'emporte
    const vb =(e.getAttribute('viewBox') || '0 0 1000 1000').split(/[\s,]+/).map(Number), k = 1000 / Math.max(vb[2], vb[3]), ox = vb[0] - (1000 / k - vb[2]) / 2, oy = vb[1] - (1000 / k - vb[3]) / 2, F = [];
    for (const f of e.querySelectorAll('path,circle,ellipse,rect,polygon,polyline,line,text,use,image')) {
      if (f.closest('defs,clipPath,mask,symbol') || cache(f) || (sans.length && f.closest(sans.map(s => '#' + CSS.escape(s)).join(',')))) continue;
      if (/^(polyline|line|text|use|image)$/.test(f.nodeName) || vide(f)) { perdus++; continue; }
      const v = (a, b = 0) => +(f.getAttribute(a) ?? b); let d = f.getAttribute('d') || '';
      if (f.nodeName === 'circle' || f.nodeName === 'ellipse') { const x = v('cx'), y = v('cy'), a = v('r') || v('rx'), b = v('r') || v('ry'); d = `M${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}Z`; }
      if (f.nodeName === 'rect') d = `M${v('x')} ${v('y')}h${v('width')}v${v('height')}h${-v('width')}Z`;
      if (f.nodeName === 'polygon') d = 'M' + f.getAttribute('points') + 'Z';
      let m = new DOMMatrix(); for (let q = f, L = []; ; q = q.parentNode) { const t = q.transform && q.transform.baseVal && q.transform.baseVal.consolidate(); if (t) L.unshift(t.matrix); if (q === e || !q.parentNode) { for (const a of L) m = m.multiply(new DOMMatrix([a.a, a.b, a.c, a.d, a.e, a.f])); break; } }
      const g = tracer(d, .006 / k).map(t => { const r = new Float64Array(t.length); for (let i = 0; i < t.length; i += 2) { const x = m.a * t[i] + m.c * t[i + 1] + m.e, y = m.b * t[i] + m.d * t[i + 1] + m.f; r[i] = ((x - ox) * k - 500) / 500; r[i + 1] = -((y - oy) * k - 500) / 500; } return r; });
      if (g.length) F.push(g);
    }
    if (perdus) console.log('Badge : ' + perdus + ' élément(s) du logo ignoré(s). Seuls les tracés pleins comptent : ni trait, ni texte, ni image');
    return F;
  }

  function distances(F, n) { // distance exacte au bord le plus proche, positive dans le plein ; transmise de voisin en voisin
    const pas = 2 * DEMI / n, plein = new Uint8Array(n * n), P = i => (i + .5) * pas - DEMI, I = v => (v + DEMI) / pas - .5, NB = 256, bande = y => Math.max(0, Math.min(NB - 1, Math.floor((y + DEMI) / (2 * DEMI) * NB)));
    const pieces = F.map(g => {
      const L = Array.from({ length: n }, () => []), B = Array.from({ length: NB }, () => []), S = [];
      for (const t of g) for (let i = 0; i < t.length; i += 2) {
        const j = (i + 2) % t.length, ax = t[i], ay = t[i + 1], bx = t[j], by = t[j + 1]; if (ax === bx && ay === by) continue; S.push([ax, ay, bx, by]); if (ay === by) continue;
        for (let r = bande(Math.min(ay, by)), f = bande(Math.max(ay, by)); r <= f; r++) B[r].push(ax, ay, bx, by);
        for (let r = Math.max(0, Math.ceil(I(Math.min(ay, by)))), f = Math.min(n - 1, Math.floor(I(Math.max(ay, by)))); r <= f; r++) { const y = P(r); if ((ay <= y) !== (by <= y)) L[r].push(ax + (y - ay) / (by - ay) * (bx - ax)); }
      }
      L.forEach((l, r) => { l.sort((a, b) => a - b); for (let i = 0; i + 1 < l.length; i += 2) for (let x = Math.max(0, Math.ceil(I(l[i]))), f = Math.min(n - 1, Math.floor(I(l[i + 1]))); x <= f; x++) plein[r * n + x] = 1; });
      return { S, B };
    });
    // Un bord noyé dans une autre pièce n'est pas un bord, et une fente plus fine qu'un point de la carte (0,01 mm) se referme. Test exact, par petits bouts
    const dans = (B, x, y) => { const L = B[bande(y)]; let r = false; for (let i = 0; i < L.length; i += 4) if ((L[i + 1] <= y) !== (L[i + 3] <= y) && x < L[i] + (y - L[i + 1]) / (L[i + 3] - L[i + 1]) * (L[i + 2] - L[i])) r = !r; return r; }, est = (x, y) => pieces.some(p => dans(p.B, x, y)), G = [];
    for (const { S } of pieces) for (const [ax, ay, bx, by] of S) {
      const l = Math.hypot(bx - ax, by - ay), m = Math.ceil(l / .003), dx = (bx - ax) / m, dy = (by - ay) / m, u = -dy * m / l * pas, v = dx * m / l * pas;
      for (let i = 0; i < m; i++) { const x = ax + dx * (i + .5), y = ay + dy * (i + .5); if (est(x + u, y + v) && est(x - u, y - v)) continue; G.push(ax + dx * i, ay + dy * i, dx, dy, m * m / (l * l)); }
    }
    const Q = new Float32Array(G), D = new Float32Array(n * n).fill(1e9), K = new Int32Array(n * n).fill(-1);
    const essai = (q, s, x, y) => { const a = x - Q[s], b = y - Q[s + 1]; let t = (a * Q[s + 2] + b * Q[s + 3]) * Q[s + 4]; t = t < 0 ? 0 : t > 1 ? 1 : t; const e = a - t * Q[s + 2], f = b - t * Q[s + 3], d = e * e + f * f; if (d < D[q]) { D[q] = d; K[q] = s; } };
    for (let s = 0; s < Q.length; s += 5) { const x0 = Math.min(Q[s], Q[s] + Q[s + 2]), x1 = Math.max(Q[s], Q[s] + Q[s + 2]), y0 = Math.min(Q[s + 1], Q[s + 1] + Q[s + 3]), y1 = Math.max(Q[s + 1], Q[s + 1] + Q[s + 3]); for (let r = Math.max(0, Math.floor(I(y0)) - 1), rf = Math.min(n - 1, Math.ceil(I(y1)) + 1); r <= rf; r++) for (let x = Math.max(0, Math.floor(I(x0)) - 1), xf = Math.min(n - 1, Math.ceil(I(x1)) + 1); x <= xf; x++) essai(r * n + x, s, P(x), P(r)); }
    const de = (q, v, x, y) => { const s = K[v]; if (s >= 0 && s !== K[q]) essai(q, s, x, y); };
    for (let r = 0; r < n; r++) { const y = P(r); for (let x = 0; x < n; x++) { const q = r * n + x, X = P(x); if (x) de(q, q - 1, X, y); if (r) { de(q, q - n, X, y); if (x) de(q, q - n - 1, X, y); if (x < n - 1) de(q, q - n + 1, X, y); } } for (let x = n - 2; x >= 0; x--) de(r * n + x, r * n + x + 1, P(x), y); }
    for (let r = n - 1; r >= 0; r--) { const y = P(r); for (let x = n - 1; x >= 0; x--) { const q = r * n + x, X = P(x); if (x < n - 1) de(q, q + 1, X, y); if (r < n - 1) { de(q, q + n, X, y); if (x) de(q, q + n - 1, X, y); if (x < n - 1) de(q, q + n + 1, X, y); } } for (let x = 1; x < n; x++) de(r * n + x, r * n + x - 1, P(x), y); }
    for (let q = n + 1; q < D.length - n - 1; q++) if (!plein[q] && D[q] > 2.3 * pas * pas && (plein[q - 1] && plein[q + 1] || plein[q - n] && plein[q + n] || plein[q - n - 1] && plein[q + n + 1] || plein[q - n + 1] && plein[q + n - 1])) plein[q] = 1; // le vide d'une fente refermée
    for (let q = 0; q < D.length; q++) D[q] = K[q] < 0 ? -1 : Math.sqrt(D[q]) * (plein[q] ? 1 : -1);
    return D;
  }

  // Rayon du cœur noir : celui qui coupe le signe franchement, sans laisser de copeau le long d'un cercle du logo
  function coeurAuto(s, e, vise = .60) {
    let m = [1e9, vise]; for (let r = .52; r <= .681; r += .005) { let c = 0; const N = 720; for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, u = Math.cos(a), v = Math.sin(a), f = q => lire(s, u * q / e, v * q / e) * e, d = f(r), g = (f(r + .004) - f(r - .004)) / .008; if (Math.abs(d) < .03 && Math.abs(g) > .75) c += (1 - Math.abs(d) / .03) * (Math.abs(g) - .75) * 4; } const n = c / N * 6 + Math.abs(r - vise) * 1.2; if (n < m[0]) m = [n, r]; } return Math.round(m[1] * 1000) / 1000;
  }
  const lire = (s, x, y) => { const n = s.n, a = (x + DEMI) / (2 * DEMI) * n - .5, b = (y + DEMI) / (2 * DEMI) * n - .5, i = Math.max(0, Math.min(n - 2, Math.floor(a))), j = Math.max(0, Math.min(n - 2, Math.floor(b))), f = Math.min(1, Math.max(0, a - i)), g = Math.min(1, Math.max(0, b - j)), q = j * n + i, d = s.d; return (d[q] * (1 - f) + d[q + 1] * f) * (1 - g) + (d[q + n] * (1 - f) + d[q + n + 1] * f) * g; };

  async function signe(logo, o = {}) {
    if (logo && logo.d && logo.n) return logo;
    if (typeof logo === 'string' && !/</.test(logo)) { const el = /^#/.test(logo) && document.querySelector(logo); logo = el || await (await fetch(logo)).text(); }
    const n = o.finesse || 2048, sans = o.sans || [], txt = typeof logo === 'string' ? logo : new XMLSerializer().serializeToString(logo), cle = n + sans.join() + txt; if (cache.has(cle)) return cache.get(cle);
    const F = contours(logo, sans); if (!F.length) throw new Error('Badge : aucun tracé plein dans ce logo'); const s = { n, d: distances(F, n), formes: F.length }; cache.set(cle, s); return s;
  }

  // ------------------------------------------------------------------ Les traces d'usage : rayures fines et brossage, en pentes
  function usure(n = 1024) {
    const t = new Float32Array(n * n * 4); let g = 7919; const al = () => (g = (g * 48271) % 2147483647) / 2147483647, m = v => ((v % n) + n) % n;
    for (let k = 0; k < 900; k++) { let x = al() * n, y = al() * n, a = al() * 6.283; const l = 20 + al() * al() * 420, c = (al() - .5) * .006, f = .25 + al() * al() * 1.1; for (let s = 0; s < l; s += .6) { x += Math.cos(a) * .6; y += Math.sin(a) * .6; a += c * .6; const e = f * Math.min(1, 4 * Math.min(s, l - s) / l), u = -Math.sin(a), v = Math.cos(a); for (const w of [-1.1, -.45, .45, 1.1]) { const q = (m(Math.round(y + v * w)) * n + m(Math.round(x + u * w))) * 4, h = w < 0 ? -e : e; t[q] += u * h * .3; t[q + 1] += v * h * .3; } } }
    for (let k = 0; k < 15000; k++) { const x = Math.floor(al() * n), y = al() * n, l = 40 + al() * al() * 900, f = (al() - .5) * 1.5; for (let s = 0; s < l; s++) { const e = f * Math.min(1, 5 * Math.min(s, l - s) / l), r = m(Math.round(y + s)) * n; t[(r + x) * 4 + 2] += e; t[(r + m(x + 1)) * 4 + 2] -= e; } }
    return t;
  }

  // ------------------------------------------------------------------ Le calcul de lumière
  const SOMMET = `#version 300 es
layout(location=0) in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
  const RAYONS = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DArray;
const int NP=8,NL=6;const float PI=3.14159265359;
layout(location=0) out vec4 sortie;
uniform sampler2D uAvant,uUsure;uniform sampler2DArray uSigne;
uniform vec2 uTaille;uniform int uPasse,uNP,uNL,uSol;uniform vec4 uSuite[8];
uniform vec3 uCam,uCx,uCy,uCz,uOpt;
uniform mat3 uRot[NP];uniform vec3 uPos[NP];
uniform vec4 uForme[NP],uCote[NP],uPlus[NP],uMetal[NP],uFini[NP],uPoli[NP],uEmail[NP];
uniform vec3 uLc[NL],uLu[NL],uLv[NL],uLe[NL];uniform vec2 uLs[NL];
uniform vec3 uAmbH,uAmbB;uniform vec4 uSolC,uSolS;

// Hasard : une suite régulière par dimension, décalée pour chaque pixel ; le bruit fond plus vite qu'au hasard pur
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
int gK;uvec2 gPx;
float alea(){int k=gK++;if(k<32){float u=float(pcg(uvec3(gPx,uint(k)+977u)).x>>8)/16777216.;return fract(u+uSuite[k>>2][k&3]);}return float(pcg(uvec3(gPx,uint(k)+uint(uPasse)*131u+4096u)).y>>8)/16777216.;}
float ha(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float br(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y)*2.-1.;}

// ---- La forme. Pièce en cours : gF rang, domaine, échelle, couche ; gC épaisseur, chanfrein, cœur, gorges ; gG bombé, attache
vec4 gF,gC,gG;
void charge(int i){gF=uForme[i];gC=uCote[i];gG=uPlus[i];}
float cime(){return gF.x>2.5?gG.x+.030:.008;}
// Repère de domaine : une encoche en bas du bord. 1 carrée, 2 en V, 3 en escalier, 4 ronde
float encoche(vec2 p){vec2 q=vec2(p.x,p.y+1.);int d=int(gF.y+.5);
 if(d==1){vec2 w=abs(q)-vec2(.080,.084);return max(w.x,w.y);}
 if(d==2)return (abs(q.x)*.707+q.y*.707)-.068;
 if(d==3){vec2 a=abs(q-vec2(-.048,0.))-vec2(.062,.048),b=abs(q-vec2(.055,0.))-vec2(.055,.096);return min(max(a.x,a.y),max(b.x,b.y));}
 return length(q)-.090;}
float contour(vec2 p){float e=length(p)-1.;if(gF.y>.5&&p.y<-.8)e=max(e,-encoche(p));return e;}
float signe(vec2 p){return gF.w<-.5?-1.:texture(uSigne,vec3(p/gF.z/${(2 * DEMI).toFixed(2)}+.5,gF.w)).r*gF.z;}
float bosse(float a,float k){return a>k?a:a<-k?0.:(a+k)*(a+k)/(4.*k);} // max(0,a) à l'arête à peine cassée
// Relevé de la face avant : hm, dessus du métal ; hf, fond (émail, ou siège vide) ; gS, distance au métal, positive au-dehors. Entre les deux, des murs droits
float hm,hf,gS,gT;
void releve(vec2 p,float e){
 float d=-e,r2=dot(p,p),c=gC.y,h=-gG.x*r2-bosse(c-d,.0042);int g=int(gF.x+.5);
 if(g==3){float b=d-c-.018,s=signe(p),em=gG.x*(1.-r2)-.016;gS=min(-s,b); // tout est noir, sauf le fil du bord et le signe
  hm=b<-s?-bosse(c-d,.0042)-bosse(.003+b,.001):em+.016+min(gG.w*s,.020)-bosse(.003-s,.001); // le signe : un mur, puis un toit à deux pentes douces, une claire et une sombre
  hf=em+.0045*exp(-max(gS,0.)/.007);return;}
 float s=signe(p);if(g==2){float q=gC.z-sqrt(r2);s=min(max(s,q),-min(s,q));} // l'un ou l'autre, jamais les deux : le signe change de camp au passage du cœur
 gS=s;hm=h-bosse(.003+s,.001);hf=h-(g==0?.0040:g==1?.0065:.0012)-(g==0?0.:g==1?.0055:.0006)*(1.-exp(-max(s,0.)/.006));} // à peine frappé, gravé profond, ou à fleur
float dessus(float z){return min((z-hf)*.84,max((z-hm)*.70,gS));}
float gorge(float z){int n=int(gC.w+.5);if(n==0)return 0.;float a=(-gC.y-gC.x+.012)*.5-.004,o=0.;for(int k=0;k<n;k++){float y=a+(float(k)-float(n-1)*.5)*.047;o=max(o,.020*smoothstep(.0125,.0085,abs(z-y)));}return o;}
float attache(vec3 p){float r=length(p.xy),z=-gC.x;float tige=max(r-.075,max(p.z-z,z-gG.y-.06-p.z));float ec=max(r-gG.z,max(p.z-(z-.10),(z-gG.y)-p.z));ec=max(ec,(r-gG.z+(z-gG.y)-p.z+.03)*.7071);return min(tige,ec);}
float corps(vec3 p){float e=contour(p.xy),z=p.z+gC.x,d=max(max(e+gorge(p.z),-z),(e-z+.014)*.7071);
 if(p.z>gT)d=max(d,p.z-gT+.004);
 else if(p.z>-.09){releve(p.xy,min(e,0.));d=max(d,dessus(p.z));}
 return gG.y>0.?min(d,attache(p)):d;}
float marche(vec3 o,vec3 d,float tm){
 float b=dot(o,d),bas=-gC.x-(gG.y>0.?gG.y+.07:0.);vec2 xy=d.xy;float A=dot(xy,xy),B=dot(o.xy,xy),C=dot(o.xy,o.xy)-1.0005,t0=0.,t1=tm;
 if(A>1e-9){float D=B*B-A*C;if(D<0.)return -1.;D=sqrt(D);t0=max(t0,(-B-D)/A);t1=min(t1,(-B+D)/A);}else if(C>0.)return -1.;
 gT=cime();if(abs(d.z)>1e-7){float u=(gT-o.z)/d.z,v=(bas-o.z)/d.z;t0=max(t0,min(u,v));t1=min(t1,max(u,v));}else if(o.z>gT||o.z<bas)return -1.;
 if(t0>t1)return -1.;float t=t0,s=0.;
 for(int k=0;k<96;k++){s=corps(o+d*t);if(s<2.5e-5)return t;t+=s;if(t>t1)return -1.;}
 return s<2e-3?t:-1.;}

// ---- Le revers d'une veste : le drap de la veste, puis le revers et le col, deux épaisseurs aux bords roulés. Boutonnière au centre
int gV;float gTe,gBo; // où l'on est (0 veste, 1 revers, 2 col), clarté du fil, soie de la boutonnière
float dalle(float d,float z){vec2 q=vec2(d+.085,abs(z)-.005);return length(max(q,0.))+min(max(q.x,q.y),0.)-.085;}
vec3 coupe(vec2 q){return vec3(length(q-vec2(-37.10,22.43))-45.,dot(q-vec2(3.,2.),vec2(.423,.906)),dot(q-vec2(-.26,3.52),vec2(.819,-.574)));} // distances au bord du revers, à la couture du col, au bout du col
float coin(vec2 u){return length(max(u,0.))+min(max(u.x,u.y),0.);}
float onde(vec2 q){return .055*sin(q.x*.42+q.y*.23+1.)+.040*sin(q.y*.61-q.x*.20);}
float drap(vec3 p){vec3 k=coupe(p.xy);float z=p.z-onde(p.xy),a=dalle(coin(k.xy),z-.150),b=dalle(coin(vec2(.012-k.y,k.z)),z-.165);gV=0;float s=z;if(a<s){s=a;gV=1;}if(b<s){s=b;gV=2;}return s;}
float tisse(vec3 o,vec3 d,float tm){float t0=0.,t1=tm;if(abs(d.z)>1e-7){float u=(.37-o.z)/d.z,v=(-.10-o.z)/d.z;t0=max(t0,min(u,v));t1=min(t1,max(u,v));}else if(o.z>.37||o.z<-.10)return -1.;if(t0>t1)return -1.;float t=t0,s=1.;for(int k=0;k<72;k++){s=drap(o+d*t);if(s<5e-4)return t;t+=s*.93;if(t>t1)return -1.;}return s<5e-3?t:-1.;}
float trame(vec2 p){ // sergé 2 et 2 : chaque fil passe sur deux, sous deux ; un cran de décalage par rang donne la diagonale
 float an=gV==1?-.471:gV==2?.62:0.,c=cos(an),s=sin(an);vec2 q=vec2(c*p.x+s*p.y,-s*p.x+c*p.y)/.029+.35*vec2(br(p*1.7),br(p*1.7+9.)),i=floor(q),f=2.*(q-i)-1.;
 float a=.55*cos(1.5708*(q.y-i.x))+.9*sqrt(max(0.,1.-f.x*f.x)),b=.55*cos(1.5708*(q.x-i.y-3.))+.9*sqrt(max(0.,1.-f.y*f.y));bool w=a>b;float l=w?q.y:q.x,r=w?i.x:i.y+517.;
 gTe=(w?1.12:.70)*(.72+.56*ha(vec2(r,3.)))*(.82+.36*br(vec2(l*.8,r*7.3)))*(.45+.55*smoothstep(-.1,1.35,max(a,b)));float h=.0105*max(a,b)+.0016*sin(3.2*l+5.*(w?f.x:f.y));gBo=0.;
 vec3 k=coupe(p);float dedans=gV==1?coin(k.xy):gV==2?coin(vec2(-k.y,k.z)):1.;
 if(gV==1){float al=k.x>k.y?atan(p.y-22.43,p.x+37.10)*45.:dot(p,vec2(.906,-.423)),t=abs(fract(al/.33)-.5)*.33;h-=.010*exp(-pow((dedans+.30)/.055,2.))+.016*exp(-pow((dedans+.30)/.026,2.))*smoothstep(.055,.030,t); // piqûre à la main, à 3 mm du bord
  vec2 u=vec2(dot(p,vec2(-.906,.423)),dot(p,vec2(.423,.906)));float b=length(vec2(u.y,u.x-clamp(u.x,-.35,1.95)));if(b<.16){float m=smoothstep(.150,.120,b);gBo=m;float g=.034*exp(-pow((b-.070)/.036,2.))+.0035*sin(u.x*230.+u.y*40.);h=mix(h,g,m);gTe=mix(gTe,(b<.016?.10:1.25)*(.85+.15*sin(u.x*230.+u.y*40.)),m);}}
 return h;}

// ---- La scène
struct Choc{float t;int i;vec3 p;};
bool lancer(vec3 o,vec3 d,float tm,bool ombre,out Choc c){
 c.t=tm;c.i=-1;
 if(uSol==2){float t=tisse(o,d,tm);if(t>=0.&&t<c.t){c.t=t;c.i=100;c.p=o+d*t;if(ombre)return true;}}
 else if(uSol>0&&d.z<-1e-6){float t=-o.z/d.z;if(t>1e-4&&t<c.t){c.t=t;c.i=100;c.p=o+d*t;if(ombre)return true;}}
 for(int i=0;i<NP;i++){if(i>=uNP)break;
  vec3 w=o-uPos[i];float b=dot(w,d);if(dot(w,w)-b*b>1.35||(b>0.&&dot(w,w)>1.35))continue;
  charge(i);vec3 q=w*uRot[i],v=d*uRot[i];float t=marche(q,v,c.t);
  if(t>=0.&&t<c.t){c.t=t;c.i=i;c.p=q+v*t;if(ombre)return true;}}
 return c.i>=0;}

// ---- La matière
struct Mat{vec3 n,ng,t;int g;vec3 f0,dif;vec2 a;float voile;};
Mat matiere(Choc c,vec3 vue){Mat s;s.voile=0.;s.dif=vec3(0);s.t=vec3(1,0,0);
 if(c.i==100&&uSol==2){vec3 p=c.p;vec2 h=vec2(3e-3,0.),a=p.xy;vec3 n=normalize(vec3(drap(p+h.xyy)-drap(p-h.xyy),drap(p+h.yxy)-drap(p-h.yxy),drap(p+h.yyx)-drap(p-h.yyx)));drap(p);float q=.0035;vec2 g=vec2(trame(a+vec2(q,0))-trame(a-vec2(q,0)),trame(a+vec2(0,q))-trame(a-vec2(0,q)))/(2.*q);trame(a);vec4 u=texture(uUsure,a*.42),w=texture(uUsure,a*.93+.4);float poil=clamp(abs(u.x)+abs(u.y)+.6*(abs(w.x)+abs(w.y)),0.,1.)*(1.-gBo);
  vec3 x=normalize(vec3(1,0,0)-n*n.x),y=cross(n,x);s.g=1;s.ng=n;s.n=normalize(n-x*(g.x+.22*u.x)-y*(g.y+.22*u.y));if(dot(s.n,vue)<.05)s.n=normalize(s.n+vue*(.05-dot(s.n,vue))*1.05);s.dif=uSolC.rgb*(gTe+.55*poil);s.f0=vec3(uSolS.x);s.a=vec2(mix(uSolS.y,.34,gBo));return s;}
 if(c.i==100){vec2 p=c.p.xy;s.g=1;s.ng=vec3(0,0,1);float k=uSolS.w;vec3 n=vec3(k*(br(p*38.)+.6*br(p*91.+5.)),k*(br(p*38.+17.)+.6*br(p*91.+29.)),1.);s.n=normalize(n);s.dif=uSolC.rgb*(1.+1.6*k*br(p*24.));s.f0=vec3(uSolS.x);s.a=vec2(uSolS.y);return s;}
 charge(c.i);vec3 p=c.p;float e=contour(p.xy),z=p.z+gC.x;vec3 n,t=vec3(0,1,0);vec4 M=uMetal[c.i],P=uPoli[c.i],E=uEmail[c.i],F=uFini[c.i];
 float dA=gG.y>0.?attache(p):1.,co=max(e+gorge(p.z),max(-z,(e-z+.014)*.7071));
 if(dA<min(1e-3,abs(co))&&z<-1e-4){vec2 h=vec2(1e-3,0.);n=vec3(attache(p+h.xyy)-attache(p-h.xyy),attache(p+h.yxy)-attache(p-h.yxy),attache(p+h.yyx)-attache(p-h.yyx));s.g=0;s.f0=vec3(.42);s.a=vec2(.25);s.n=s.ng=normalize(uRot[c.i]*normalize(n));return s;}
 releve(p.xy,min(e,0.));float df=p.z-hf,dh=p.z-hm,sg=gS,m;
 if(p.z>-.09&&min(df,max(dh,sg))>=co-1e-4){ // la face : trois cas, le fond, un mur, ou le dessus du métal
  float q=.0011;vec2 a=p.xy;vec3 A,B,C,D;releve(a+vec2(q,0),min(contour(a+vec2(q,0)),0.));A=vec3(hm,hf,gS);releve(a-vec2(q,0),min(contour(a-vec2(q,0)),0.));B=vec3(hm,hf,gS);releve(a+vec2(0,q),min(contour(a+vec2(0,q)),0.));C=vec3(hm,hf,gS);releve(a-vec2(0,q),min(contour(a-vec2(0,q)),0.));D=vec3(hm,hf,gS);vec3 X=(A-B)/(2.*q),Y=(C-D)/(2.*q);int g=int(gF.x+.5);
  if(df<=max(dh,sg)){n=vec3(-X.y,-Y.y,1.);m=g==0?4.:1.;}else if(sg>dh){n=vec3(X.z,Y.z,.02);m=3.;}else{n=vec3(-X.x,-Y.x,1.);m=(g==3||-e<gC.y||sg>-.0035&&g!=2)?3.:0.;}
  s.ng=normalize(n);
  if(m>.5&&m<1.5){s.g=1;s.f0=vec3(.043);s.dif=E.rgb;s.a=vec2(E.a);n.xy+=.0022*vec2(br(a*5.+3.),br(a*5.+41.))+.0010*vec2(br(a*19.),br(a*19.+7.));}
  else if(m>2.5&&m<3.5){s.g=0;s.f0=P.rgb;s.a=vec2(P.a);s.voile=.10;vec4 u=texture(uUsure,a*.9+.37);n.xy+=u.xy*.05*max(F.w,.25);}
  else{s.g=0;s.f0=M.rgb;s.a=vec2(M.a);s.voile=F.z;int k=int(F.x+.5);if(m>3.5){k=1;s.a=vec2(M.a*.62);}vec4 u=texture(uUsure,a*.83);
   if(k==0){n.xy+=.0032*F.y*vec2(br(a*3.1+3.),br(a*3.1+41.))+.0012*vec2(br(a*11.),br(a*11.+7.))+u.xy*.085*F.w;}
   else if(k==4){n.xy+=.10*F.y*(vec2(br(a*233.),br(a*233.+31.))+.9*vec2(br(a*409.+9.),br(a*409.+57.))+.22*vec2(br(a*71.+3.),br(a*71.+19.)));}
   else{vec2 dir=k==1?vec2(0,1):k==2?normalize(a+1e-5):normalize(vec2(-a.y,a.x)+1e-5),ac=vec2(dir.y,-dir.x);vec2 v=k==1?a:k==2?vec2(atan(a.y,a.x)*1.3,length(a)*.7):vec2(length(a),atan(a.y,a.x)*.5);
    float b=.6*texture(uUsure,v*vec2(1.,.62)).z+.8*texture(uUsure,v*vec2(.53,.31)+.31).z+1.1*texture(uUsure,v*vec2(.27,.16)+.13).z;n.xy+=ac*b*.045*F.y+u.xy*.05*F.w;t=vec3(dir,0.);s.a=vec2(s.a.y*.28,s.a.y);}}
 }else{ // le flanc et le dos
  vec2 q=vec2(6e-4,0.);vec2 g=vec2(contour(p.xy+q)-contour(p.xy-q),contour(p.xy+q.yx)-contour(p.xy-q.yx))/(2.*q.x);float gz=(gorge(p.z+q.x)-gorge(p.z-q.x))/(2.*q.x);
  if(-z>e+gorge(p.z)-1e-4)n=vec3(0,0,-1);else if((e-z+.014)*.7071>e+gorge(p.z)-1e-5)n=vec3(g,-1.);else n=vec3(g,gz);
  s.ng=normalize(n);s.g=0;s.f0=P.rgb;float w=texture(uUsure,vec2(p.z*1.9,atan(p.y,p.x)*.6)).z;s.a=vec2(.10,.24);t=vec3(-p.y,p.x,0.);n.z+=w*.03;}
 s.n=normalize(uRot[c.i]*normalize(n));s.ng=normalize(uRot[c.i]*s.ng);s.t=normalize(uRot[c.i]*t);if(dot(s.n,vue)<.02)s.n=normalize(s.n+vue*(.02-dot(s.n,vue))*1.02);return s;}

// ---- Reflets : microfacettes GGX, étirées le long du brossage ; tirage des facettes visibles (Heitz, 2018)
float lam(vec3 v,vec2 a){vec2 q=v.xy*a;return .5*(sqrt(1.+dot(q,q)/max(v.z*v.z,1e-8))-1.);}
float dis(vec3 h,vec2 a){vec3 q=vec3(h.xy/a,h.z);float k=dot(q,q);return 1./(PI*a.x*a.y*k*k);}
vec3 facette(vec3 v,vec2 a,vec2 u){vec3 w=normalize(vec3(a*v.xy,v.z));float l=dot(w.xy,w.xy);vec3 x=l>1e-9?vec3(-w.y,w.x,0.)/sqrt(l):vec3(1,0,0),y=cross(w,x);float r=sqrt(u.x),f=2.*PI*u.y,p=r*cos(f),q=r*sin(f),s=.5*(1.+w.z);q=(1.-s)*sqrt(max(0.,1.-p*p))+s*q;vec3 n=p*x+q*y+sqrt(max(0.,1.-p*p-q*q))*w;return normalize(vec3(a*n.xy,max(1e-5,n.z)));}
vec3 fres(vec3 f,float c){return f+(1.-f)*pow(clamp(1.-c,0.,1.),5.);}
vec3 lobe(vec3 v,vec3 l,vec2 a,vec3 f0,out float pdf){vec3 h=normalize(v+l);float D=dis(h,a),lv=lam(v,a),ll=lam(l,a);pdf=D/((1.+lv)*4.*v.z);return fres(f0,dot(v,h))*D/((1.+lv+ll)*4.*v.z);}
float partSpec(Mat s,float c){float f=fres(s.f0,c).g,d=max(s.dif.r,max(s.dif.g,s.dif.b))*(1.-f);return clamp(f/(f+d+1e-5),.2,.9);}
vec3 evaluer(Mat s,vec3 v,vec3 l,out float pdf){pdf=0.;if(l.z<=1e-4||v.z<=1e-4)return vec3(0);
 if(s.g==0){float p1,p2;vec3 a=lobe(v,l,s.a,s.f0,p1);if(s.voile<=0.){pdf=p1;return a;}vec3 b=lobe(v,l,vec2(.30),s.f0,p2);pdf=mix(p1,p2,s.voile);return mix(a,b,s.voile);}
 float p,k=partSpec(s,v.z);vec3 f=lobe(v,l,s.a,s.f0,p);pdf=mix(l.z/PI,p,k);return f+s.dif*(1.-fres(s.f0,v.z))*(1.-fres(s.f0,l.z))*l.z/PI;}
vec3 tirer(Mat s,vec3 v,float c,vec2 u){
 if(s.g==0){vec2 a=c<s.voile?vec2(.30):s.a;return reflect(-v,facette(v,a,u));}
 if(c<partSpec(s,v.z))return reflect(-v,facette(v,s.a,u));
 float r=sqrt(u.x),f=2.*PI*u.y;return vec3(r*cos(f),r*sin(f),sqrt(max(0.,1.-u.x)));}

// ---- La lumière : des panneaux d'atelier, au bord adouci
float doux(float x,float s){return 1.-smoothstep(1.-s,1.,abs(x));}
vec3 panneau(int j,vec3 o,vec3 d,float tm,out float pdf){pdf=0.;vec3 n=cross(uLu[j],uLv[j]);float A=length(n);n/=A;float k=dot(d,n);if(k<=1e-5)return vec3(0);float t=dot(uLc[j]-o,n)/k;if(t<1e-3||t>tm)return vec3(0);vec3 q=o+d*t-uLc[j];float a=dot(q,uLu[j])/dot(uLu[j],uLu[j]),b=dot(q,uLv[j])/dot(uLv[j],uLv[j]);if(abs(a)>1.||abs(b)>1.)return vec3(0);pdf=uLs[j].y*t*t/(k*4.*A);return uLe[j]*doux(a,uLs[j].x)*doux(b,uLs[j].x);}
vec3 ambiance(vec3 d){return mix(uAmbB,uAmbH,smoothstep(-.4,1.,d.z));}

vec4 chemin(vec3 o,vec3 d){vec3 L=vec3(0),T=vec3(1);float pd=-1.,couvert=0.;
 for(int k=0;k<6;k++){Choc c;bool ok=lancer(o,d,1e4,false,c);
  if(k>0)for(int j=0;j<NL;j++){if(j>=uNL)break;float pl;vec3 e=panneau(j,o,d,c.t,pl);if(pl>0.){float w=pd<0.?1.:pd*pd/(pd*pd+pl*pl);L+=min(T*e*w,vec3(12));}}
  if(!ok){if(k>0)L+=T*ambiance(d);else if(uSol>0)L+=ambiance(d);break;}
  if(k==0)couvert=1.;
  Mat s=matiere(c,-d);vec3 P=o+d*c.t+s.ng*(c.i==100?(uSol==2?3e-3:2e-4):4e-4),x=normalize(s.t-s.n*dot(s.n,s.t)),y=cross(s.n,x);mat3 R=mat3(x,y,s.n);vec3 v=-d*R;v.z=max(v.z,1e-3);v=normalize(v);
  bool net=max(s.a.x,s.a.y)<.03&&s.g==0&&s.voile<=0.;
  if(!net&&uNL>0){float u=alea(),q=0.;int j=0;for(int i=0;i<NL;i++){if(i>=uNL)break;j=i;q+=uLs[i].y;if(u<q)break;}
   vec2 e=vec2(alea(),alea())*2.-1.;vec3 S=uLc[j]+uLu[j]*e.x+uLv[j]*e.y,w=S-P;float r2=dot(w,w),r=sqrt(r2);w/=r;vec3 N=cross(uLu[j],uLv[j]);float A=length(N),kl=dot(w,N/A);vec3 l=w*R;float em=doux(e.x,uLs[j].x)*doux(e.y,uLs[j].x);
   if(kl>1e-4&&l.z>1e-4&&dot(w,s.ng)>1e-4&&em>0.){float pb,pl=uLs[j].y*r2/(kl*4.*A);vec3 f=evaluer(s,v,l,pb);if(max(f.r,max(f.g,f.b))>1e-6){Choc z;if(!lancer(P,w,r-1e-3,true,z)){float m=pl*pl/(pl*pl+pb*pb);L+=min(T*f*uLe[j]*em*m/pl,vec3(12));}}}}
  float a=alea();vec2 u=vec2(alea(),alea());vec3 l=tirer(s,v,a,u);if(l.z<=1e-4)break;float pb;vec3 f=evaluer(s,v,l,pb);if(pb<=0.)break;T*=f/pb;pd=net?-1.:pb;d=normalize(R*l);if(dot(d,s.ng)<=0.)break;o=P;
  if(k>1){float q=min(.95,max(T.r,max(T.g,T.b)));if(alea()>q)break;T/=q;}
 }
 return vec4(L,couvert);}
float tente(float u){return u<.5?sqrt(2.*u)-1.:1.-sqrt(2.-2.*u);}
void main(){gPx=uvec2(gl_FragCoord.xy);gK=0;
 vec2 q=(gl_FragCoord.xy+vec2(tente(alea()),tente(alea()))*.85-.5*uTaille)/uTaille.y*2.;
 vec3 d=normalize(uCx*q.x*uOpt.x+uCy*q.y*uOpt.x+uCz),f=uCam+d*uOpt.z/dot(d,uCz);float r=sqrt(alea())*uOpt.y,a=alea()*2.*PI;vec3 o=uCam+(uCx*cos(a)+uCy*sin(a))*r;d=normalize(f-o);
 vec4 c=chemin(o,d);if(any(isnan(c))||any(isinf(c)))c=vec4(0);
 sortie=texelFetch(uAvant,ivec2(gl_FragCoord.xy),0)+c;}`;
  // Tirage : exposition, halo de l'objectif, courbe de film douce, tramage contre les bandes
  const TIRAGE = `#version 300 es
precision highp float;uniform sampler2D uImage;uniform vec2 uTaille;uniform vec4 uReg;out vec4 sortie; // exposition, halo, grain, contraste
float ha(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 film(vec3 x){x=max(x,0.);float m=max(x.r,max(x.g,x.b));if(m<1e-6)return vec3(0);float d=.62,n=m<d?m:d+(1.-d)*(1.-exp(-(m-d)/(1.-d)));vec3 c=x*n/m;float g=1.-1./(.30*max(0.,m-n)+1.);return mix(c,vec3(n),g);}
vec3 srgb(vec3 v){return mix(12.92*v,1.055*pow(max(v,1e-6),vec3(1./2.4))-.055,step(.0031308,v));}
void main(){vec2 u=gl_FragCoord.xy/uTaille;vec4 s=textureLod(uImage,u,0.);vec3 c=s.rgb;
 if(uReg.y>0.){vec3 b=vec3(0);for(int i=2;i<7;i++)b+=textureLod(uImage,u,float(i)).rgb;c+=max(b/5.-.0,0.)*uReg.y;c/=1.+uReg.y;}
 float a=clamp(s.a,0.,1.);if(a>1e-3)c/=a;c=film(c*uReg.x);c=pow(c,vec3(uReg.w));c=srgb(c);
 c+=(ha(gl_FragCoord.xy)+ha(gl_FragCoord.xy+71.7)-1.)*uReg.z/255.;sortie=vec4(clamp(c,0.,1.)*a,a);}`;

  let atelier = null;
  function ouvrir() {
    const cv = document.createElement('canvas'), g = cv.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!g) throw new Error('WebGL 2 absent'); if (!g.getExtension('EXT_color_buffer_float')) throw new Error('tampons flottants absents'); g.getExtension('OES_texture_float_linear');
    const prog = f => { const P = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, SOMMET], [g.FRAGMENT_SHADER, f]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); g.attachShader(P, x); } g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(P)); const u = {}; for (let i = 0, n = g.getProgramParameter(P, g.ACTIVE_UNIFORMS); i < n; i++) { const a = g.getActiveUniform(P, i); u[a.name.replace(/\[0\]$/, '')] = g.getUniformLocation(P, a.name); } return { P, u }; };
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    const us = g.createTexture(); g.bindTexture(g.TEXTURE_2D, us); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, 1024, 1024, 0, g.RGBA, g.FLOAT, usure()); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.REPEAT], [g.TEXTURE_WRAP_T, g.REPEAT]]) g.texParameteri(g.TEXTURE_2D, a, b);
    return { cv, g, rayons: prog(RAYONS), tirage: prog(TIRAGE), us };
  }

  // ------------------------------------------------------------------ Repères et poses
  const V = { add: (a, b) => a.map((v, i) => v + b[i]), sub: (a, b) => a.map((v, i) => v - b[i]), mul: (a, k) => a.map(v => v * k), dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm: a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); } };
  const RAD = Math.PI / 180;
  function pose(p, r) { // → axes x, y, z du badge et position du centre de sa face
    const T = r.epaisseur, [x = 0, y = 0] = p.en || [], s = (p.tour || 0) * RAD; let Z, Y;
    if (p.pose === 'appuye') { // posé sur son écrou et sur son bord, comme un vrai insigne lâché sur une table ; « vers » = côté où il penche, 0 = vers nous
      const a = (p.vers || 0) * RAD, A = [Math.sin(a), -Math.cos(a), 0], t = Math.atan(ATTACHE.hauteur / (1 - ATTACHE.rayon)); Z = V.add(V.mul(A, Math.sin(t)), [0, 0, Math.cos(t)]); const Y0 = V.add(V.mul(A, -Math.cos(t)), [0, 0, Math.sin(t)]), X0 = V.cross(Y0, Z); Y = V.add(V.mul(Y0, Math.cos(s)), V.mul(X0, Math.sin(s))); return { X: V.cross(Y, Z), Y, Z, P: [x, y, Math.sin(t) + T * Math.cos(t) + (p.z || 0)] };
    }
    const a = (p.rx || 0) * RAD, b = (p.ry || 0) * RAD; Z = [Math.sin(b) * Math.cos(a), -Math.sin(a), Math.cos(b) * Math.cos(a)]; const Y0 = V.norm(V.sub([0, 1, 0], V.mul(Z, Z[1]))), X0 = V.cross(Y0, Z); Y = V.add(V.mul(Y0, Math.cos(s)), V.mul(X0, Math.sin(s))); return { X: V.cross(Y, Z), Y, Z, P: [x, y, p.z ?? T + (p.pose === 'revers' ? .275 : 0)] }; // au revers, l'écrou est derrière le drap
  }
  const panneau = l => { const N = V.norm(V.sub(l.vers || [0, 0, 0], l.pos)), h = Math.abs(N[2]) > .98 ? [0, 1, 0] : [0, 0, 1]; let U = V.norm(V.cross(N, h)), W = V.cross(U, N); if (l.roulis) { const c = Math.cos(l.roulis * RAD), s = Math.sin(l.roulis * RAD); [U, W] = [V.add(V.mul(U, c), V.mul(W, s)), V.add(V.mul(U, -s), V.mul(W, c))]; } U = V.mul(U, l.taille[0] / 2); W = V.mul(W, l.taille[1] / 2); if (V.dot(V.cross(U, W), V.sub(l.pos, l.vers || [0, 0, 0])) < 0) U = V.mul(U, -1); const e = l.teinte || [1, 1, 1]; return { C: l.pos, U, W, E: e.map(v => v * l.force), s: l.bord ?? .5, w: Math.sqrt(l.taille[0] * l.taille[1]) * l.force }; };

  // Un panneau réglé sur le reflet : là où l'objectif le verrait dans la face polie, puis décalé vers la gauche et le haut de l'image
  const regleeSur = (l, po, oeil, haut) => { const v = V.norm(V.sub(oeil, po.P)), r = V.sub(V.mul(po.Z, 2 * V.dot(po.Z, v)), v), h = V.norm(V.sub(haut, V.mul(r, V.dot(haut, r)))), d = V.cross(h, r), [a, b] = l.decalage || [0, 0]; return Object.assign({}, l, { pos: V.add(po.P, V.add(V.mul(r, l.distance || 12), V.add(V.mul(d, a), V.mul(h, b)))), vers: po.P }); };

  const SOLS = { laine: { teinte: [.195, .197, .206], reflet: .030, rugosite: .55, grain: 0, drap: true }, ardoise: { teinte: [.052, .052, .055], reflet: .040, rugosite: .30, grain: .10 }, papier: { teinte: [.82, .82, .81], reflet: .035, rugosite: .55, grain: .012 }, noir: { teinte: [.008, .008, .009], reflet: .04, rugosite: .22, grain: .05 } };
  const VUES = {
    // Partout la même règle : une seule lumière franche, en haut à gauche. « miroir » règle un panneau sur le reflet de la pièce indiquée
    face: { camera: { oeil: [0, 0, 24], vers: [0, 0, 0], champ: 5.9 }, pieces: [{}],
      lumieres: [
        { miroir: 0, distance: 12, decalage: [-2.5, 2.5], taille: [8.6, 8.6], force: 1.4, bord: .16 }, // le grand panneau : son bord net traverse le métal poli et l'émail en diagonale
        { pos: [-7, 7, 2.6], vers: [0, 0, .2], taille: [11, 5], force: 1.3, bord: .5 }, // debout, pour les biseaux
        { miroir: 0, distance: 12, decalage: [5.0, -4.4], taille: [7.6, 7.6], force: .46, bord: .8 }, // carton faible à l'opposé : l'or blanc reste blanc dans l'ombre
        { pos: [-9, 11, 13], vers: [0, 0, 0], taille: [1.6, 1.6], force: 30, bord: .3 }, // petite source dure : ombre nette, éclats
        { miroir: 0, distance: 12, decalage: [-1.25, 1.25], taille: [6.4, .30], roulis: 45, force: 4.2, bord: .2 }, // le reflet de verre sur l'émail
        { pos: [8, -8, 2.2], vers: [0, 0, .2], taille: [9, 3], force: .34, bord: .8 }] }, // retour très faible, pour le biseau du bas
    'trois-quarts': { camera: { oeil: [0, -18.5, 7.6], vers: [0, -.05, .42], champ: 6.6 }, pieces: [{ pose: 'appuye', vers: 32, tour: -8 }],
      lumieres: [
        { miroir: 0, distance: 11, decalage: [-2.4, 2.4], taille: [8.6, 8.6], force: 1.4, bord: .16 },
        { pos: [-8, 4, 2.4], vers: [0, 0, .3], taille: [9, 4.5], force: 1.3, bord: .5 },
        { pos: [3, -13, 1.6], vers: [0, 0, .3], taille: [9, 2.6], force: 1.1, bord: .6 }, // bas, devant nous : il ouvre le flanc et ses gorges
        { pos: [-10, 5, 13], vers: [0, 0, 0], taille: [1.5, 1.5], force: 36, bord: .3 },
        { miroir: 0, distance: 11, decalage: [4.8, -4.2], taille: [7.6, 7.6], force: .46, bord: .8 },
        { miroir: 0, distance: 11, decalage: [-1.2, 1.2], taille: [6, .30], roulis: 45, force: 4.2, bord: .2 }] },
    porte: { sol: 'laine', camera: { oeil: [2.4, -9.0, 21], vers: [.35, .45, .3], haut: [0, 1, 0], champ: 19.5, ouverture: .25, net: 23 }, pieces: [{ pose: 'revers', rx: 2, ry: -2 }],
      lumieres: [
        { miroir: 0, distance: 12, decalage: [-2.5, 2.5], taille: [8.6, 8.6], force: 1.4, bord: .16 },
        { pos: [-9, 9, 3.4], vers: [0, 0, .4], taille: [12, 5], force: 1.6, bord: .5 }, // rasante : elle fait lever le grain du drap
        { pos: [-11, 12, 12], vers: [0, 0, 0], taille: [1.9, 1.9], force: 70, bord: .3 },
        { miroir: 0, distance: 12, decalage: [-1.25, 1.25], taille: [6.4, .30], roulis: 45, force: 4.2, bord: .2 },
        { pos: [9, -9, 3], vers: [0, 0, .2], taille: [9, 4], force: .25, bord: .8 }] }
  };

  let file = Promise.resolve();
  const scene = (canvas, o = {}) => (file = file.catch(() => 0).then(() => calculer(canvas, o)));

  async function calculer(canvas, o) {
    let A; try { A = atelier || (atelier = ouvrir()); } catch (e) { console.log('Badge : calcul impossible, ' + e.message); return false; }
    const { g, cv, rayons, tirage, us } = A, W = canvas.width, H = canvas.height, vue = VUES[o.vue] || {}, t0 = performance.now();
    const pieces = (o.pieces || vue.pieces || [{}]).slice(0, 8), logos = [], couche = new Map();
    const P = []; for (const p of pieces) {
      const r = Object.assign({}, RANGS[p.rang || o.rang || 'commit'], o.reglage || {}, p.reglage || {}), l = p.logo || o.logo; let c = 0;
      if (l) { const s = await signe(l, { sans: p.sans || o.sans, finesse: o.finesse }); if (!couche.has(s)) { couche.set(s, logos.length); logos.push(s); } c = couche.get(s); if (r.no === 2 && !(p.reglage || {}).coeur && !(o.reglage || {}).coeur) r.coeur = coeurAuto(s, r.echelle, r.coeur); }
      if (!l) { c = -1; r.coeur = 0; } // sans logo : le corps seul
      P.push({ p, r, c, vide: !l, dom: DOMAINES[p.domaine || o.domaine || 'aucun'] || 0, po: pose(p, r) });
    }
    if (!logos.length) logos.push({ n: 2, d: new Float32Array(4).fill(-1) });
    const n = logos[0].n; let ts = A.ts; if (A.cleSigne !== logos.map(l => l).length + '|' + n || A.logos.some((l, i) => l !== logos[i])) {
      if (ts) g.deleteTexture(ts); ts = A.ts = g.createTexture(); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D_ARRAY, ts); g.pixelStorei(g.UNPACK_ALIGNMENT, 4); g.texImage3D(g.TEXTURE_2D_ARRAY, 0, g.R16F, n, n, logos.length, 0, g.RED, g.FLOAT, null); logos.forEach((l, i) => g.texSubImage3D(g.TEXTURE_2D_ARRAY, 0, 0, 0, i, n, n, 1, g.RED, g.FLOAT, l.d)); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D_ARRAY, a, b); A.logos = logos; A.cleSigne = logos.length + '|' + n;
    }
    cv.width = W; cv.height = H;
    const tampon = (f, m) => { const t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, m ? Math.floor(Math.log2(Math.max(W, H))) + 1 : 1, f, W, H); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, m ? g.LINEAR_MIPMAP_LINEAR : g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, m ? g.LINEAR : g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); const b = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, b); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); return { t, b }; };
    let a = tampon(g.RGBA32F), b = tampon(g.RGBA32F); const fin = tampon(g.RGBA16F, true);
    const cam = Object.assign({ champ: 8, ouverture: 0, haut: [0, 0, 1], roulis: 0 }, vue.camera, o.camera), Z = V.norm(V.sub(cam.vers, cam.oeil)), ht = Math.abs(Z[2]) > .995 ? [0, 1, 0] : cam.haut, X = V.norm(V.cross(Z, ht)), Y = V.cross(X, Z), L = (o.lumieres || vue.lumieres || VUES.face.lumieres).slice(0, 6).map(l => l.miroir === undefined ? l : regleeSur(l, P[l.miroir].po, cam.oeil, Y)).map(panneau), poids = L.reduce((s, l) => s + l.w, 0);
    const sol = o.sol === null ? null : typeof o.sol === 'object' ? Object.assign({}, SOLS.ardoise, o.sol) : SOLS[o.sol || vue.sol || 'ardoise'], u = rayons.u, plat = f => new Float32Array(P.flatMap(f));
    const regler = () => { g.useProgram(rayons.P); g.viewport(0, 0, W, H); g.uniform1i(u.uAvant, 0); g.uniform1i(u.uUsure, 1); g.uniform1i(u.uSigne, 2); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, us); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D_ARRAY, ts);
      g.uniform2f(u.uTaille, W, H); g.uniform1i(u.uNP, P.length); g.uniform1i(u.uNL, L.length); g.uniform1i(u.uSol, sol ? sol.drap ? 2 : 1 : 0); g.uniform3fv(u.uCam, cam.oeil); g.uniform3fv(u.uCx, X); g.uniform3fv(u.uCy, Y); g.uniform3fv(u.uCz, Z); g.uniform3f(u.uOpt, Math.tan(cam.champ / 2 * RAD), cam.ouverture, cam.net || V.dot(V.sub(cam.vers, cam.oeil), Z));
      g.uniformMatrix3fv(u.uRot, false, plat(q => [...q.po.X, ...q.po.Y, ...q.po.Z])); g.uniform3fv(u.uPos, plat(q => q.po.P)); g.uniform4fv(u.uForme, plat(q => [q.vide && q.r.no < 3 ? 0 : q.r.no, q.dom, q.r.echelle, q.c])); g.uniform4fv(u.uCote, plat(q => [q.r.epaisseur, q.r.chanfrein, q.r.coeur, q.r.gorges])); g.uniform4fv(u.uPlus, plat(q => [q.r.bombe, q.p.pose === 'appuye' ? ATTACHE.hauteur : 0, ATTACHE.rayon, q.r.facette ?? .2]));
      g.uniform4fv(u.uMetal, plat(q => [...q.r.metal, q.r.rugosite])); g.uniform4fv(u.uFini, plat(q => [FINIS[q.r.fini], q.r.force, q.r.voile, q.r.rayures])); g.uniform4fv(u.uPoli, plat(q => [...q.r.poli, q.r.rugositePoli])); g.uniform4fv(u.uEmail, plat(q => [...q.r.email, q.r.rugositeEmail]));
      const pl = f => new Float32Array(L.flatMap(f)); if (L.length) { g.uniform3fv(u.uLc, pl(l => l.C)); g.uniform3fv(u.uLu, pl(l => l.U)); g.uniform3fv(u.uLv, pl(l => l.W)); g.uniform3fv(u.uLe, pl(l => l.E)); g.uniform2fv(u.uLs, pl(l => [l.s, l.w / poids])); }
      const am = o.ambiance || vue.ambiance || [[.05, .05, .052], [.012, .012, .012]]; g.uniform3fv(u.uAmbH, am[0]); g.uniform3fv(u.uAmbB, am[1]); if (sol) { g.uniform4f(u.uSolC, ...sol.teinte, 0); g.uniform4f(u.uSolS, sol.reflet, sol.rugosite, 0, sol.grain); } };
    const montrer = N => { g.useProgram(tirage.P); g.viewport(0, 0, W, H); g.disable(g.SCISSOR_TEST); g.bindFramebuffer(g.READ_FRAMEBUFFER, a.b); // moyenne → image à niveaux, pour le halo
      g.bindFramebuffer(g.FRAMEBUFFER, fin.b); g.useProgram(copie.P); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, a.t); g.uniform1i(copie.u.uImage, 0); g.uniform1f(copie.u.uN, N); g.drawArrays(g.TRIANGLES, 0, 3); g.bindTexture(g.TEXTURE_2D, fin.t); g.generateMipmap(g.TEXTURE_2D);
      g.bindFramebuffer(g.FRAMEBUFFER, null); g.useProgram(tirage.P); g.uniform1i(tirage.u.uImage, 0); g.uniform2f(tirage.u.uTaille, W, H); g.uniform4f(tirage.u.uReg, o.exposition ?? 1.12, o.halo ?? .035, o.grain ?? 1.2, o.contraste ?? 1.18); g.drawArrays(g.TRIANGLES, 0, 3); const c = canvas.getContext('2d'); c.clearRect(0, 0, W, H); c.drawImage(cv, 0, 0); };
    const copie = A.copie || (A.copie = (() => { const f = `#version 300 es
precision highp float;uniform sampler2D uImage;uniform float uN;out vec4 s;void main(){s=min(texelFetch(uImage,ivec2(gl_FragCoord.xy),0)/uN,vec4(6.e4));}`, P = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, SOMMET], [g.FRAGMENT_SHADER, f]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); g.attachShader(P, x); } g.linkProgram(P); return { P, u: { uImage: g.getUniformLocation(P, 'uImage'), uN: g.getUniformLocation(P, 'uN') } }; })());
    const passes = o.passes || 200, budget = (o.budget || 60) * 1000, premiers = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131].map(q => Math.sqrt(q) % 1), px = new Uint8Array(4), pause = () => new Promise(r => setTimeout(r));
    regler(); let N = 0, bande = o.bande || 128, vu = performance.now(); g.enable(g.SCISSOR_TEST);
    for (; N < passes; N++) {
      const M = N + (o.depart || 0); g.uniform1i(u.uPasse, M); g.uniform4fv(u.uSuite, new Float32Array(premiers.map(q => (M * q) % 1))); // « depart » : plusieurs pages calculent chacune une part de la même suite, puis on fait la moyenne
      for (let y = 0, h; y < H; y += h) { const t = performance.now(); h = Math.min(bande, H - y); g.bindFramebuffer(g.FRAMEBUFFER, b.b); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, a.t); g.scissor(0, y, W, h); g.drawArrays(g.TRIANGLES, 0, 3); g.readPixels(0, y, 1, 1, g.RGBA, g.FLOAT, new Float32Array(4)); const d = performance.now() - t; if (!o.bande) { if (d < 12) bande = Math.min(H, bande * 2); else if (d > 220 && bande > 16) bande = bande >> 1; } if (performance.now() - vu > 180) { await pause(); vu = performance.now(); } }
      [a, b] = [b, a]; if (o.surPasse && (N + 1) % (o.tous || 16) === 0) { montrer(N + 1); o.surPasse(N + 1); regler(); g.enable(g.SCISSOR_TEST); }
      if (performance.now() - t0 > budget) { N++; break; }
    }
    montrer(N); for (const q of [a, b, fin]) { g.deleteTexture(q.t); g.deleteFramebuffer(q.b); }
    console.log(`Badge : ${canvas.id || 'image'} ${W}×${H}, ${N} passes, ${((performance.now() - t0) / 1000).toFixed(1)} s${P.some(q => q.r.no === 2) ? ', cœur ' + P.find(q => q.r.no === 2).r.coeur : ''}`); return N;
  }

  const rendre = (canvas, o = {}) => { const v = VUES[o.vue || 'face']; return scene(canvas, Object.assign({}, o, { vue: o.vue || 'face', pieces: [Object.assign({}, v.pieces[0], { rang: o.rang, domaine: o.domaine }, o.piece)] })); };
  window.Badge = { rendre, scene, signe, lire, coeurAuto, contours, RANGS, DOMAINES, VUES, SOLS, ATTACHE, attendre: () => file };
})();
