/* Outils de calcul de couleur. Daltonisme : matrices de Machado, Oliveira et Fernandes (2009), force 1, appliquées en RVB linéaire. */
const T = {
  rgb: h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255),
  lin: v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4,
  gam: v => v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055,
  hex: c => '#' + c.map(v => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase(),
  Y(h) { const [r, g, b] = T.rgb(h).map(T.lin); return .2126 * r + .7152 * g + .0722 * b },
  contraste(a, b) { const [x, y] = [T.Y(a), T.Y(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) },
  /* OKLCH vers RVB linéaire ; renvoie null hors du sRVB */
  oklch(L, C, H) {
    const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180);
    const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
    const c = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s];
    return c.some(v => v < -.0005 || v > 1.0005) ? null : T.hex(c.map(v => T.gam(Math.max(0, v))));
  },
  versOklch(h) {
    const [r, g, b] = T.rgb(h).map(T.lin);
    const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    const A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s;
    return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360];
  },
  M: {
    protanopie: [.152286, 1.052583, -.204868, .114503, .786281, .099216, -.003882, -.048116, 1.051998],
    'deutéranopie': [.367322, .860646, -.227968, .280085, .672501, .047413, -.01182, .04294, .968881],
    tritanopie: [1.255528, -.076749, -.178779, -.078411, .930809, .147602, .004733, .691367, .3039]
  },
  vue(h, v) {
    if (v === 'normale') return h;
    const c = T.rgb(h).map(T.lin);
    if (v === 'gris') { const y = .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; return T.hex([y, y, y].map(T.gam)) }
    const m = T.M[v]; return T.hex([0, 3, 6].map(i => T.gam(Math.min(1, Math.max(0, m[i] * c[0] + m[i + 1] * c[1] + m[i + 2] * c[2])))));
  },
  lab(h) {
    const [r, g, b] = T.rgb(h).map(T.lin);
    const f = t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116;
    const x = f((.4124564 * r + .3575761 * g + .1804375 * b) / .95047), y = f(.2126729 * r + .7151522 * g + .072175 * b), z = f((.0193339 * r + .119192 * g + .9503041 * b) / 1.08883);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  },
  /* Écart CIEDE2000 */
  de(h1, h2) {
    const [L1, a1, b1] = T.lab(h1), [L2, a2, b2] = T.lab(h2), R = Math.PI / 180;
    const c = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2, G = .5 * (1 - Math.sqrt(c ** 7 / (c ** 7 + 25 ** 7)));
    const A1 = a1 * (1 + G), A2 = a2 * (1 + G), C1 = Math.hypot(A1, b1), C2 = Math.hypot(A2, b2);
    const ang = (b, a) => a === 0 && b === 0 ? 0 : (Math.atan2(b, a) / R + 360) % 360, H1 = ang(b1, A1), H2 = ang(b2, A2);
    let dh = H2 - H1; if (C1 * C2 === 0) dh = 0; else if (dh > 180) dh -= 360; else if (dh < -180) dh += 360;
    const dH = 2 * Math.sqrt(C1 * C2) * Math.sin(dh * R / 2), Lm = (L1 + L2) / 2, Cm = (C1 + C2) / 2;
    let Hm = H1 + H2; if (C1 * C2 !== 0) Hm = Math.abs(H1 - H2) <= 180 ? Hm / 2 : (Hm + (Hm < 360 ? 360 : -360)) / 2;
    const t = 1 - .17 * Math.cos((Hm - 30) * R) + .24 * Math.cos(2 * Hm * R) + .32 * Math.cos((3 * Hm + 6) * R) - .2 * Math.cos((4 * Hm - 63) * R);
    const Sl = 1 + .015 * (Lm - 50) ** 2 / Math.sqrt(20 + (Lm - 50) ** 2), Sc = 1 + .045 * Cm, Sh = 1 + .015 * Cm * t;
    const Rt = -2 * Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)) * Math.sin(60 * R * Math.exp(-(((Hm - 275) / 25) ** 2)));
    const x = (L2 - L1) / Sl, y = (C2 - C1) / Sc, z = dH / Sh;
    return Math.sqrt(x * x + y * y + z * z + Rt * y * z);
  },
  VUES: ['normale', 'protanopie', 'deutéranopie', 'tritanopie'],
  /* Plus petit écart de la série, toutes vues confondues */
  pire(s, vues = T.VUES) {
    let min = [1e9]; for (const v of vues) { const x = s.map(h => T.vue(h, v)); for (let i = 0; i < x.length; i++) for (let j = i + 1; j < x.length; j++) { const d = T.de(x[i], x[j]); if (d < min[0]) min = [d, v, i + 1, j + 1] } } return min;
  }
};
