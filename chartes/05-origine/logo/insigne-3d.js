/* Insigne du logo D, tout en métal gris. Mêmes tracés que logo.svg, en relief : le cadre domine, les trois ronds taillés sont un cran plus bas, les joints et les jours sont le creux.
   Écrit d'après l'insigne du logo C (même studio : un seul panneau de lumière, en haut à gauche).
   Usage : InsigneD.rendre(canvas, { finition: 'poli' | 'satine' | 'mat', rx, ry, rz, zoom, sol, decalage: [x, y], fin, petit }), angles en degrés. */
(function () {
  const TROIS = 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';
  const TRACES = {
    cadre: 'M0 500A500 500 0 1 1 1000 500A500 500 0 1 1 0 500ZM104 500A396 396 0 1 1 896 500A396 396 0 1 1 104 500Z',
    L: 'M437 141.4A180 180 0 1 0 670.2 251.4C650.9 338.8 618.5 409 534.2 409L437 409Z',
    C: 'M487 515.6A206 206 0 0 1 330.7 427.4A180 180 0 1 0 487 715L487 682.6C451.4 716.1 418.1 736.6 368.2 736.6C324.5 736.6 289 686.6 289 625C289 566.3 324.5 518.8 368.2 518.8C418.1 518.8 451.4 537.6 487 568.3Z',
    B: 'M513 515.6A206 206 0 0 0 669.3 427.4A180 180 0 0 1 836.6 594.4L774 607L836.6 619.6A180 180 0 0 1 513 715ZM604.8 517L667.8 517C705.6 517 730.8 534 730.8 555.7C730.8 577.4 705.6 594.5 667.8 594.5L604.8 594.5ZM604.8 619.5L677.7 619.5C721.4 619.5 750.6 646.1 750.6 679.8C750.6 713.6 721.4 740.2 677.7 740.2L604.8 740.2Z'
  };
  // Dessin de petit.svg : option petit: true, pour 32 px et moins
  const PETIT = {
    cadre: 'M0 500A500 500 0 1 1 1000 500A500 500 0 1 1 0 500ZM94.2 500A405.8 405.8 0 1 1 905.8 500A405.8 405.8 0 1 1 94.2 500Z',
    L: 'M437 144A175 175 0 1 0 664.4 247.4C645.8 330.3 615.3 396.5 535 396.5L437 396.5Z',
    C: 'M478 525.1A219 219 0 0 1 322.7 435.7A175 175 0 1 0 478 719.2L478 679.7C444.4 710.1 413 728.7 366 728.7C317.7 728.7 278.5 683.3 278.5 627.2C278.5 576 317.7 534.5 366 534.5C413 534.5 444.4 549.8 478 574.7Z',
    B: 'M522 525.1A219 219 0 0 0 677.3 435.7A175 175 0 0 1 832.6 592.2L782.8 609.7L832.6 627.2A175 175 0 0 1 522 719.2ZM597.3 529.2L681.3 529.2C714.9 529.2 737.3 542.5 737.3 559.4C737.3 576.3 714.9 589.6 681.3 589.6L597.3 589.6ZM597.3 629.8L690.7 629.8C728.1 629.8 753 653.1 753 682.8C753 712.4 728.1 735.7 690.7 735.7L597.3 735.7Z'
  };
  // cadre, dessin : hauteurs du relief ; creux : couleur, rugosité, part de métal du fond ; bombe, brosse, grain : relief fin des faces
  const FINITIONS = {
    poli:   { gris: 0xc8c8c8, rugosite: .17, reflet: 1,   cadre: .36, dessin: .27, creux: [0x040404, .8, 0, .12], bombe: .27, brosse: 0,   grain: 0,    biseau: .13, biseauDessin: .045 },
    satine: { gris: 0xa9a9a9, rugosite: .42, reflet: .92, cadre: .32, dessin: .22, creux: [0x4a4a4a, .82, 1, .5],  bombe: .09, brosse: .05, grain: .006, biseau: .11, biseauDessin: .04 },
    mat:    { gris: 0x8c8c8c, rugosite: .74, reflet: .78, cadre: .24, dessin: .14, creux: [0x747474, .84, 1, .68], bombe: .05, brosse: 0,   grain: .085, biseau: .04, biseauDessin: .02 }
  };
  let pret = null;

  // Tracé SVG (M L C A Z) → listes de points dans le repère de l'insigne : R = 5 unités
  function points(d) {
    const P = (x, y) => [(x - 500) / 100, (500 - y) / 100], tout = []; let c = null, x = 0, y = 0;
    for (const [, o, a] of d.matchAll(/([MLCAZ])([^MLCAZ]*)/g)) {
      const v = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : [];
      if (o === 'M') { c = [P(v[0], v[1])]; tout.push(c); [x, y] = v; }
      else if (o === 'L') { c.push(P(v[0], v[1])); [x, y] = v; }
      else if (o === 'C') { for (let k = 1; k <= 20; k++) { const t = k / 20, u = 1 - t, f = i => u * u * u * (i ? y : x) + 3 * u * u * t * v[i] + 3 * u * t * t * v[2 + i] + t * t * t * v[4 + i]; c.push(P(f(0), f(1))); } x = v[4]; y = v[5]; }
      else if (o === 'A') { // cercle seulement
        const r = v[0], gd = v[3], sens = v[4], X = v[5], Y = v[6], dx = (X - x) / 2, dy = (Y - y) / 2, q = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, r * r - q * q)), s = gd === sens ? -1 : 1;
        const cx = (x + X) / 2 - s * dy / q * h, cy = (y + Y) / 2 + s * dx / q * h;
        let a1 = Math.atan2(y - cy, x - cx), a2 = Math.atan2(Y - cy, X - cx); if (sens && a2 <= a1) a2 += 2 * Math.PI; if (!sens && a2 >= a1) a2 -= 2 * Math.PI;
        const n = Math.max(3, Math.ceil(Math.abs(a2 - a1) / (r > 300 ? .0125 : .022))); for (let k = 1; k <= n; k++) { const t = a1 + (a2 - a1) * k / n; c.push(P(cx + r * Math.cos(t), cy + r * Math.sin(t))); } x = X; y = Y;
      }
    }
    return tout.map(p => { const a = p[0], z = p[p.length - 1]; if (Math.hypot(a[0] - z[0], a[1] - z[1]) < 1e-3) p.pop(); return p; });
  }
  // Une pointe de moins de 40° ne se moule pas : elle est coupée net à 0,22 unité (0,4 mm sur un insigne de 18 mm). Seule la corne du L est concernée.
  function emousser(p, r = .22) {
    const n = p.length, sens = Math.sign(p.reduce((s, a, i) => s + a[0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * a[1], 0)), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), ici = (a, b, l) => { const t = l / d(a, b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
    for (let i = 0; i < n; i++) {
      const b = p[i], u = p[(i + n - 1) % n], v = p[(i + 1) % n], c = ((u[0] - b[0]) * (v[0] - b[0]) + (u[1] - b[1]) * (v[1] - b[1])) / (d(u, b) * d(v, b)); if (c < Math.cos(40 * Math.PI / 180) || ((b[0] - u[0]) * (v[1] - b[1]) - (b[1] - u[1]) * (v[0] - b[0])) * sens < 0) continue; // un creux, comme l'entaille du B, reste vif
      const cote = s => { let k = i, l = 0; for (;;) { const a = p[k], z = p[(k + s + n) % n], w = d(a, z); if (l + w >= r) return [ici(a, z, r - l), (k + s + n) % n]; l += w; k = (k + s + n) % n; } }, [A, ka] = cote(-1), [B, kb] = cote(1), q = [A, B]; for (let k = kb; ; k = (k + 1) % n) { q.push(p[k]); if (k === ka) break; } return q;
    }
    return p;
  }
  // Contour dans un sens, jours dans l'autre : sinon l'arrondi des jours déborde au lieu de reculer, et rétrécit les ouvertures du B
  const forme = (T, d) => { const [e, ...t] = points(d).map((p, i) => i ? p : emousser(p)).map(p => p.map(q => new T.Vector2(q[0], q[1]))).map((p, i) => T.ShapeUtils.isClockWise(p) === !!i ? p : p.reverse()), s = new T.Shape(e); s.holes = t.map(h => new T.Path(h)); return s; };

  // Normales lissées sur les courbes, franches sur les arêtes : sans cela, le métal poli montre des facettes
  function lisser(T, g, angle = .6) {
    const p = g.attributes.position, n = p.count, N = new Float32Array(n * 3), F = new Float32Array(n), M = new Map(), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), f = [];
    for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); const v = new T.Vector3().crossVectors(b.sub(a), c.sub(a)), l = v.length(); if (l) v.divideScalar(l); f.push(v); F[i / 3] = l;
      for (let k = 0; k < 3; k++) { const q = [0, 1, 2].map(m => Math.round(p.getComponent(i + k, m) * 2e3)).join(); (M.get(q) || M.set(q, []).get(q)).push(i / 3); } }
    const cs = Math.cos(angle), s = new T.Vector3();
    for (let i = 0; i < n; i++) { const q = [0, 1, 2].map(m => Math.round(p.getComponent(i, m) * 2e3)).join(), m = f[Math.floor(i / 3)]; if (Math.abs(m.z) > .999) { N.set([0, 0, Math.sign(m.z)], i * 3); continue; } s.set(0, 0, 0); for (const k of M.get(q)) if (Math.abs(f[k].z) < .999 && f[k].dot(m) > cs) s.addScaledVector(f[k], F[k]); s.lengthSq() ? s.normalize() : s.copy(m); N.set([s.x, s.y, s.z], i * 3); }
    g.setAttribute('normal', new T.BufferAttribute(N, 3)); return g;
  }

  // Le cadre est tourné, comme sur un tour : une seule face lisse, des arrondis aux normales exactes, un bord intérieur sans crénelage.
  // b : arrondi du dehors. Au-dedans, l'arête est à peine cassée : plus large, son reflet dessinerait un second cercle.
  function tourner(T, d, h, b, e = Math.min(b, .012)) {
    const [ro, ri] = points(d).map(p => p.reduce((s, q) => s + Math.hypot(q[0], q[1]), 0) / p.length), n = 720, a = 12, P = [[ri, 0, -1, 0]], p = [], N = [], I = [];
    for (let k = 0; k <= a; k++) { const t = k / a * Math.PI / 2, c = Math.cos(t), s = Math.sin(t); P.push([ri + e - e * c, h - e + e * s, -c, s]); }
    for (let k = 1; k < 5; k++) P.push([ri + e + (ro - ri - e - b) * k / 5, h, 0, 1]);
    for (let k = a; k >= 0; k--) { const t = k / a * Math.PI / 2, c = Math.cos(t), s = Math.sin(t); P.push([ro - b + b * c, h - b + b * s, c, s]); }
    P.push([ro, -.02, 1, 0]); // descend sur le support : aucun jour entre les deux
    for (let i = 0; i <= n; i++) { const t = i / n * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); for (const [r, z, u, v] of P) { p.push(r * c, r * s, z); N.push(u * c, u * s, v); } }
    for (let i = 0; i < n; i++) for (let k = 0; k < P.length - 1; k++) { const q = i * P.length + k, w = q + P.length; I.push(q, q + 1, w + 1, q, w + 1, w); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  }

  // Galbe, brossage et grain calculés dans le nuanceur : aucun palier dans les reflets
  function relief(m, f) {
    m.onBeforeCompile = s => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP,vTx,vTy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vTx=normalMatrix*vec3(1.,0.,0.);vTy=normalMatrix*vec3(0.,1.,0.);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vP,vTx,vTy;
float ha(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y)*2.-1.;}
float br(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{float gx=vP.x/5.*${f.bombe.toFixed(4)},gy=vP.y/5.*${f.bombe.toFixed(4)};
gx+=${f.brosse.toFixed(4)}*(br(vec2(vP.x*70.,vP.y*.5))*.65+br(vec2(vP.x*150.+9.,vP.y*.9))*.35);
gx+=${f.grain.toFixed(4)}*br(vP.xy*62.);gy+=${f.grain.toFixed(4)}*br(vP.yx*62.+31.);
normal=normalize(normal+vTx*gx+vTy*gy);}`);
    };
    m.customProgramCacheKey = () => JSON.stringify([f.bombe, f.brosse, f.grain]); return m;
  }

  async function atelier() {
    const T = await import(TROIS), r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true });
    r.toneMapping = T.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.VSMShadowMap;
    const st = new T.Scene(); st.background = new T.Color(.085, .085, .085);
    const m = new T.Mesh(new T.PlaneGeometry(17, 15), new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { v: { value: 4.2 } },
      vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float v;varying vec2 u;void main(){float a=(1.-smoothstep(.25,1.,abs(u.x)))*(1.-smoothstep(.25,1.,abs(u.y)));gl_FragColor=vec4(vec3(v),a);}' }));
    m.position.set(-5.5, 6, 7); m.lookAt(0, 0, 0); st.add(m);
    return { T, r, env: new T.PMREMGenerator(r).fromScene(st, .01).texture };
  }

  async function rendre(canvas, o = {}) {
    try { pret = pret || atelier(); var { T, r, env } = await pret; }
    catch (e) { console.log('Insigne D : 3D indisponible, ' + e.message); return false; }
    const f = Object.assign({}, FINITIONS[o.finition || 'poli'], o.reglage || {}), L = canvas.width, H = canvas.height, sc = new T.Scene(); sc.environment = env;
    const M = (c, q, m, e) => new T.MeshStandardMaterial({ color: c, roughness: q, metalness: m, envMapIntensity: e });
    const metal = relief(M(f.gris, f.rugosite, 1, f.reflet), f), fond = relief(M(f.creux[0], f.creux[1], f.creux[2], f.creux[3]), { bombe: f.bombe * .6, brosse: 0, grain: .05 }), g = new T.Group();
    const piece = G => { const m = new T.Mesh(G, metal); m.castShadow = true; g.add(m); }; // seuls le creux et le support reçoivent l'ombre
    const taillee = (d, h, b) => lisser(T, new T.ExtrudeGeometry(forme(T, d), { depth: h - b, steps: 1, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 4, curveSegments: 1 }));
    const S = o.petit ? PETIT : TRACES; for (const k in S) piece(k === 'cadre' ? tourner(T, S[k], f.cadre, f.biseau) : taillee(S[k], f.dessin, f.biseauDessin));
    const socle = new T.Mesh(new T.CylinderGeometry(4.998, 4.985, .62, 720), metal); socle.rotation.x = Math.PI / 2; socle.position.z = -.31; socle.castShadow = true; g.add(socle);
    const creux = new T.Mesh(new T.CircleGeometry(4.2, 160), fond); creux.position.z = .004; creux.receiveShadow = true; g.add(creux);
    const R = Math.PI / 180; g.rotation.set((o.rx || 0) * R, (o.ry || 0) * R, (o.rz || 0) * R); sc.add(g);
    if (o.sol !== undefined) { const sol = new T.Mesh(new T.PlaneGeometry(200, 200), M(o.sol, 1, 0, .3)); sol.receiveShadow = true; const q = new T.Group(); q.rotation.copy(g.rotation); sol.position.z = -.62; q.add(sol); sc.add(q); }
    const l = new T.SpotLight(0xffffff, (o.lumiere ?? 1) * 620, 0, .42, 1, 2); l.position.set(-8, 12, 15); l.castShadow = true;
    l.shadow.mapSize.set(o.ombre || 2048, o.ombre || 2048); l.shadow.radius = 4; l.shadow.blurSamples = 16; l.shadow.bias = -.0002; l.shadow.normalBias = .02; l.shadow.camera.near = 6; l.shadow.camera.far = 45; sc.add(l, l.target);
    const cam = new T.PerspectiveCamera(16, L / H, .1, 200); cam.position.set(0, 0, 46 / (o.zoom || 1)); const [dx, dy] = o.decalage || [0, 0]; cam.setViewOffset(L, H, -dx * L, -dy * H, L, H);
    const fin = o.fin || 1; r.setPixelRatio(1); r.setSize(L * fin, H * fin, false); r.setClearColor(0, 0); r.render(sc, cam);
    const c2 = canvas.getContext('2d'); c2.clearRect(0, 0, L, H); c2.imageSmoothingQuality = 'high'; c2.drawImage(r.domElement, 0, 0, L, H);
    if (o.sol !== undefined) { const im = c2.getImageData(0, 0, L, H), d = im.data; let s = 11; for (let k = 0; k < d.length; k += 4) { s = (s * 16807) % 2147483647; const b = (s / 2147483647 - .5) * 3.4; d[k] += b; d[k + 1] += b; d[k + 2] += b; } c2.putImageData(im, 0, 0); }
    sc.traverse(m => m.geometry && m.geometry.dispose()); [metal, fond].forEach(m => m.dispose()); l.shadow.map && l.shadow.map.dispose(); return true;
  }
  window.InsigneD = { rendre, FINITIONS, TRACES, PETIT, points, tourner };
})();
