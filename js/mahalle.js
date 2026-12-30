/* Çevrenin ayrıntıları: dallı ve yapraklı ağaçlar, çim, çalı, araç gövdeleri, elektrik direkleri, yakın evlerin balkon ve bacaları.
   Kendi rastgele sayılarını kullanır; öbür dosyalardaki yerleri değiştirmez. */
const mRast = t => () => (t = (t * 16807) % 2147483647) / 2147483647;
/* geometrileri tek parçada toplar: [geometri, renk, matris] */
function birlestirG(l) {
  const p = [], n = [], c = [], C = new THREE.Color(); for (const [g0, renk = '#ffffff', m] of l) { let g = g0.index ? g0.toNonIndexed() : g0.clone(); if (m) g.applyMatrix4(m); if (!g.attributes.normal) g.computeVertexNormals(); C.set(renk); const a = g.attributes.position.array, b = g.attributes.normal.array; for (let i = 0; i < a.length; i++) { p.push(a[i]); n.push(b[i]); } for (let i = 0; i < a.length / 3; i++) c.push(C.r, C.g, C.b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g;
}
const kutuM = (w, h, d, x, y, z, rz = 0) => new THREE.BoxGeometry(w, h, d).applyMatrix4(new THREE.Matrix4().makeRotationZ(rz).setPosition(x, y, z));
/* iki nokta arasında çubuk (yandan görünüşte) */
const cubukM = (x0, y0, x1, y1, e, d, z) => kutuM(Math.hypot(x1 - x0, y1 - y0), e, d, (x0 + x1) / 2, (y0 + y1) / 2, z, Math.atan2(y1 - y0, x1 - x0));

/* ---------- Ağaç ---------- */
let agacYap = null;
/* bir dal ucundaki yaprak kümesi: ortasından kıvrık altı yaprak */
function yaprakKume() {
  const r = mRast(91), l = []; for (let i = 0; i < 6; i++) { const w = .05 + r() * .02, h = .15 + r() * .05, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, w, h * .45, .02, 0, h * .5, -.012, 0, 0, 0, 0, h * .5, -.012, -w, h * .45, .02, w, h * .45, .02, 0, h, .01, 0, h * .5, -.012, 0, h * .5, -.012, 0, h, .01, -w, h * .45, .02], 3)); g.computeVertexNormals(); l.push([g, '#ffffff', new THREE.Matrix4().compose(new THREE.Vector3((r() - .5) * .2, (r() - .5) * .14, (r() - .5) * .2), new THREE.Quaternion().setFromEuler(new THREE.Euler((r() - .5) * 2.4, r() * 6.28, (r() - .5) * 2.4)), new THREE.Vector3(1.15, 1.15, 1.15))]); }
  const g = birlestirG(l), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { n.setXYZ(i, n.getX(i) * .35, n.getY(i) * .35 + .75, n.getZ(i) * .35); } g.deleteAttribute('color'); return g;
}
/* agaclar: [x, z, gövde boyu, taç yarıçapı] ve taçtaki topaklar [x, y, z, yarıçap] */
function agacKur(sahne, agaclar, topak) {
  const r = mRast(5147), odun = [], yer_ = [], V = (x, y, z) => new THREE.Vector3(x, y, z); const dal = (a, b, r0, r1, eg = .2, n = 6) => { const o = a.clone().lerp(b, .5).add(V((r() - .5) * eg, eg * .25, (r() - .5) * eg)), e = new THREE.QuadraticBezierCurve3(a, o, b), g = new THREE.TubeGeometry(e, 5, 1, n), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = Math.floor(i / (n + 1)) / 5, c = e.getPointAt(u), s = (r0 + (r1 - r0) * u) * (1 + .12 * Math.sin(i * 2.4)); p.setXYZ(i, c.x + (p.getX(i) - c.x) * s, c.y + (p.getY(i) - c.y) * s, c.z + (p.getZ(i) - c.z) * s); } g.computeVertexNormals(); odun.push([g, ['#6b5540', '#5f4a37', '#75604a'][Math.floor(r() * 3)]]); };
  agaclar.forEach(([x, z, h, R], a) => { const ust = V(x + (r() - .5) * .2, h * .92, z + (r() - .5) * .2); dal(V(x, -.1, z), ust, .19, .11, .16, 9); for (let i = 0; i < 5; i++) { const t = i * 1.257 + r(); dal(V(x + Math.cos(t) * .08, .02, z + Math.sin(t) * .08), V(x + Math.cos(t) * .42, -.1, z + Math.sin(t) * .42), .1, .03, .05, 5); }
    for (const [tx, ty, tz, tr] of topak[a]) { const m = V(tx, ty, tz); dal(ust, m, .085, .03, .35); for (let k = 0; k < 4; k++) { const d = V(r() - .5, r() * .7 - .15, r() - .5).normalize().multiplyScalar(tr * .8); dal(m.clone().lerp(ust, .3), m.clone().add(d), .03, .008, .2, 4); }
      const n = Math.round(210 * tr * tr); for (let k = 0; k < n; k++) { const u = r() * 2 - 1, f = r() * 6.2832, q = Math.sqrt(1 - u * u), s = tr * (.62 + .43 * Math.sqrt(r())); yer_.push([r(), V(tx + Math.cos(f) * q * s, ty + u * s * .9, tz + Math.sin(f) * q * s), u, s / tr]); } } });
  yer_.sort((a, b) => a[0] - b[0]); const g = new THREE.Mesh(birlestirG(odun), new THREE.MeshStandardMaterial({ vertexColors:true, roughness:1 })); g.castShadow = g.receiveShadow = true;
  const y = new THREE.InstancedMesh(yaprakKume(), new THREE.MeshStandardMaterial({ roughness:.75, side:THREE.DoubleSide, userData:{ tur:12 } }), yer_.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color(), RY = ['#55803a', '#64923f', '#48722f', '#74a04a'];
  yer_.forEach(([, p, u, s], i) => { y.setMatrixAt(i, M.compose(p, Q.setFromEuler(E.set(r() * .9 - .45, r() * 6.28, r() * .9 - .45)), V(1, 1, 1).multiplyScalar(.95 + r() * .5))); y.setColorAt(i, C.set(RY[Math.floor(r() * 4)]).multiplyScalar(Math.min(1.1, .5 + .3 * (u + 1) * .8 + (s - .8) * .6))); });
  y.castShadow = y.receiveShadow = true; y.frustumCulled = false; y.userData.tam = yer_.length; agacYap = y; sahne.add(g, y); return y;
}
function agacKalite(o) { for (const m of [agacYap, cimI]) if (m) m.count = Math.round(m.userData.tam * o); }

/* ---------- Çim ve çalı: okul bahçesinin dışında ---------- */
let cimI = null;
function cimKur(sahne, evler, yasak) {
  const r = mRast(8821), M = new THREE.Matrix4(), C = new THREE.Color(), bos = (x, z, p) => !yasak(x, z) && evler.every(([a, b, w, d]) => Math.abs(x - a) > w / 2 + p || Math.abs(z - b) > d / 2 + p), ot = []; for (let i = 0; i < 5; i++) { const g = new THREE.BufferGeometry(), a = i * 1.3, x = Math.cos(a) * .05, z = Math.sin(a) * .05, h = .14 + (i % 3) * .05, e = Math.cos(a) * .06; g.setAttribute('position', new THREE.Float32BufferAttribute([x - .014, 0, z, x + .014, 0, z, x + e, h, z + Math.sin(a) * .06], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); ot.push([g]); }
  const G = birlestirG(ot); G.deleteAttribute('color'); const N = 5200, m = cimI = new THREE.InstancedMesh(G, new THREE.MeshStandardMaterial({ roughness:1, side:THREE.DoubleSide, userData:{ tur:12 } }), N); let n = 0; for (let k = 0; k < N * 6 && n < N; k++) { const x = -42 + r() * 98, z = r() < .82 ? -17.6 - r() * 24 : 36.8 + r() * 10; if (!bos(x, z, .2)) continue; const s = .6 + r() * .9; m.setMatrixAt(n, M.makeRotationY(r() * 6).scale(new THREE.Vector3(s, s, s)).setPosition(x, -.12, z)); m.setColorAt(n++, C.set(['#6f8f3c', '#5d7f34', '#839a4c', '#94a058'][Math.floor(r() * 4)])); } m.count = m.userData.tam = n; m.receiveShadow = true; m.frustumCulled = false; sahne.add(m);
  /* evlerin dibinde çalılar */
  const cg = new THREE.IcosahedronGeometry(1, 2), p = cg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .13 * Math.sin(x * 9 + z * 5) * Math.cos(y * 8 + x * 3); p.setXYZ(i, x * k, y * k, z * k); } cg.computeVertexNormals(); const L = []; for (const [x, z, w, d] of evler) { if (Math.hypot(x - 5, z) > 88) continue; for (let i = 0; i < 4; i++) { const s = r() < .5 ? -1 : 1, a = x + (r() - .5) * w * .9, b = z + s * (d / 2 + .7); if (!yasak(a, b)) L.push([a, b, .45 + r() * .4]); } }
  const c = new THREE.InstancedMesh(cg, new THREE.MeshStandardMaterial({ roughness:1 }), L.length); L.forEach(([x, z, s], i) => { c.setMatrixAt(i, M.makeRotationY(i).scale(new THREE.Vector3(s * 1.25, s, s)).setPosition(x, -.12 + s * .6, z)); c.setColorAt(i, C.set(['#47682f', '#567a38', '#3f5e2e'][i % 3])); }); c.castShadow = c.receiveShadow = true; sahne.add(c);
}

/* ---------- Araç gövdeleri: ileri yön +x ---------- */
const ARAC_G = {}; let PARK_ARAC = null;      // park eden araçlar: cevre.js doldurur, suruculer.js oynatır
function aracG_(tip) {
  if (ARAC_G[tip]) return ARAC_G[tip]; if (OZEL_ARAC[tip]) return ARAC_G[tip] = ozelAracG(tip); const cam = '#161d23', siyah = '#17191b', gri = '#9aa0a3', S = tip === 'servis', mb = S || tip === 'minibus', u = mb ? 6 : 4.2, h = u / 2, tk = u * .31, en = mb ? 1.96 : 1.74, yari = en / 2;
  const yan = (nokta, dl) => { const s = new THREE.Shape(); nokta.forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); return new THREE.ExtrudeGeometry(s, { depth:dl - .14, bevelEnabled:true, bevelThickness:.07, bevelSize:.06, bevelSegments:3, curveSegments:10 }).translate(0, 0, -(dl - .14) / 2); };
  const alt = [[-h + .06, .34]]; for (const m of [-tk, tk]) for (let i = 0; i <= 10; i++) { const a = Math.PI - i / 10 * Math.PI; alt.push([m + Math.cos(a) * .4, .34 + Math.sin(a) * .4]); } alt.push([h - .06, .34]);
  const g = [], d = [];
  if (mb) { g.push([yan([...alt, [h - .06, 1.0], [h - .3, 1.2], [h - .95, 2.2], [h - 1.15, 2.3], [-h + .2, 2.3], [-h + .06, 2.15]], en)]);
    d.push([cubukM(h - .24, 1.22, h - .9, 2.14, .03, en - .34, 0).translate(.075, .02, 0), cam], [kutuM(.03, .6, en - .5, -h - .005, 1.75, 0), cam]);
    for (const s of [-1, 1]) { const z = s * (yari + .004); for (const [a, b] of S ? [[-2.75, -1.75], [-1.65, -.65], [-.55, .45], [.55, 1.35]] : [[-2.7, -1.1], [-1, .3], [.42, 1.4]]) d.push([kutuM(b - a, .62, .02, (a + b) / 2, 1.72, z), cam]); d.push([kutuM(.5, .5, .02, 1.72, 1.66, z), cam], [kutuM(.012, 1.5, .02, .48, 1.2, z), '#6f7678'], [kutuM(.012, 1.5, .02, 1.42, 1.2, z), '#6f7678'], [kutuM(.14, .03, .03, .6, 1.12, z), siyah], [kutuM(u - .4, .1, .03, 0, .5, z), siyah]); if (S) d.push([kutuM(u - .3, .17, .024, 0, 1.12, z), '#e3a81c']); }
    if (S) d.push([kutuM(1.5, .2, 1, .2, 2.46, 0), '#e3a81c']); }
  else { g.push([yan([...alt, [h - .05, .62], [h - .2, .74], [.98, .9], [-1.35, .94], [-h + .12, .88], [-h + .05, .6]], en)]); d.push([yan([[-1.72, .92], [-1.18, 1.36], [.32, 1.38], [1.0, .9]], en - .26), cam]); g.push([kutuM(1.42, .05, en - .34, -.44, 1.455, 0)]);
    for (const s of [-1, 1]) { const z = s * (yari - .125), z2 = s * (yari + .004); for (const q of [[-1.78, .95, -1.2, 1.44], [-1.2, 1.44, .34, 1.45], [.34, 1.45, 1.06, .93], [-.42, .95, -.42, 1.44]]) g.push([cubukM(...q, .065, .05, z)]); d.push([kutuM(.012, .52, .02, -.42, .68, z2), '#4b5154'], [kutuM(.012, .52, .02, .62, .66, z2), '#4b5154'], [kutuM(.012, .4, .02, -1.12, .7, z2), '#4b5154'], [kutuM(.14, .025, .03, -.28, .8, z2), gri], [kutuM(.14, .025, .03, -1.0, .8, z2), gri], [kutuM(1.7, .07, .03, 0, .38, z2), siyah]); g.push([kutuM(.13, .1, .16, .78, .99, s * (yari + .06))]); } }
  for (const a of [-tk, tk]) for (const s of [-1, 1]) { const w = new THREE.CylinderGeometry(.33, .33, .22, 20).rotateX(Math.PI / 2).translate(a, .33, s * (yari - .1)); d.push([w, siyah], [new THREE.CylinderGeometry(.2, .2, .23, 14).rotateX(Math.PI / 2).translate(a, .33, s * (yari - .1)), gri], [new THREE.CylinderGeometry(.06, .06, .24, 8).rotateX(Math.PI / 2).translate(a, .33, s * (yari - .1)), '#3a3f42']); }
  const oy = mb ? .82 : .66; for (const s of [-1, 1]) d.push([kutuM(.06, .15, .36, h + .0, oy, s * (yari - .3)), '#f3f1e4'], [kutuM(.05, mb ? .4 : .15, mb ? .14 : .34, -h - .005, mb ? 1.05 : .74, s * (yari - (mb ? .16 : .28))), '#b3181c']);
  for (const s of [-1, 1]) d.push([kutuM(.06, .13, en - .2, s * (h + .01), .42, 0), '#2b2f31'], [kutuM(.02, .11, .5, s * (h + .045), .45, 0), '#f0f0ec']); d.push([kutuM(.04, .09, .7, h + .005, oy, 0), siyah]);
  return ARAC_G[tip] = { govde:birlestirG(g), ayrinti:birlestirG(d), u };
}
/* aynı türden araçlar iki çizimde: boyalı gövde ve ayrıntılar */
function aracTopla(liste) {
  const G = new THREE.Group(), tur = {}, C = new THREE.Color(); liste.forEach((a, i) => (tur[a.tip] ??= []).push([a, i])); const D = [], K = [];
  for (const t in tur) { const g = aracG_(t), l = tur[t], b = new THREE.InstancedMesh(g.govde, new THREE.MeshStandardMaterial({ roughness:.3, metalness:.3, side:THREE.DoubleSide }), l.length), d = new THREE.InstancedMesh(g.ayrinti, new THREE.MeshStandardMaterial({ roughness:.35, vertexColors:true }), l.length); l.forEach(([a], j) => b.setColorAt(j, C.set(a.renk))); for (const m of [b, d]) { m.frustumCulled = false; m.castShadow = m.receiveShadow = true; G.add(m); } l.forEach(([, i], j) => { K[i] = [[b, j], [d, j]]; }); D.push(b, d);
    if (t === 'servis') { const y = cizim(512, 72, (c, w, h) => { c.fillStyle = '#e3a81c'; c.fillRect(0, 0, w, h); c.fillStyle = '#14181b'; c.font = '800 56px Figtree,Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('OKUL TAŞITI', w / 2, h / 2 + 4); }), p = birlestirUV([new THREE.PlaneGeometry(1.4, .19).translate(.2, 2.46, .51), new THREE.PlaneGeometry(1.4, .19).rotateY(Math.PI).translate(.2, 2.46, -.51), new THREE.PlaneGeometry(.95, .17).rotateY(Math.PI / 2).translate(.96, 2.46, 0)]), m = new THREE.InstancedMesh(p, new THREE.MeshStandardMaterial({ map:y, roughness:.6 }), l.length); m.frustumCulled = false; G.add(m); l.forEach(([, i], j) => K[i].push([m, j])); D.push(m); } }
  return { G, koy:(i, M) => { for (const [m, j] of K[i]) m.setMatrixAt(j, M); }, bitti:() => D.forEach(m => { m.instanceMatrix.needsUpdate = true; }) };
}
function birlestirUV(l) { const p = [], n = [], u = []; for (const g0 of l) { const g = g0.toNonIndexed(); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); u.push(...g.attributes.uv.array); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); return g; }

/* ---------- Karşı kaldırımda elektrik direkleri ve sarkan teller ---------- */
function direkKur(sahne, z, sokak) {
  const X = [], p = []; for (let x = -118; x <= 130; x += 31) { let a = x; for (const s of sokak) if (Math.abs(a - s) < 9) a = s + (a < s ? -9 : 9); X.push(a); }
  for (const x of X) { kutu('mat', x, 4.1, z, .2, 8.2, .2, '#8d8f8b'); kutu('mat', x, .25, z, .34, .5, .34, '#a5a6a1'); for (const y of [7.9, 7.4]) { kutu('mat', x, y, z, .09, .09, 1.7, '#73675a'); for (const k of [-.75, -.25, .25, .75]) kutu('mat', x, y + .1, z + k, .06, .14, .06, '#d9dcd6'); } }
  for (let i = 1; i < X.length; i++) for (const [y, sk] of [[8.06, .75], [7.56, .95]]) for (const k of [-.75, .75]) for (let j = 0; j < 14; j++) for (const u of [j / 14, (j + 1) / 14]) p.push(X[i - 1] + (X[i] - X[i - 1]) * u, y - sk * 4 * u * (1 - u), z + k);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color:'#23272a', transparent:true, opacity:.4 })); m.frustumCulled = false; sahne.add(m);
}

/* ---------- Yakın evler: balkon, saçak, baca, kapı, güneş enerjisi. Uzaktakiler sade kalır ---------- */
function evSusle(evler) {
  const r = mRast(3301), s_ = a => a[Math.floor(r() * a.length)];
  for (const [x, z, w, d, h] of evler) {
    const uz = Math.hypot(x - 5, z); if (uz > 105) continue; const on = z > 0 ? -1 : 1, bal = r() < .7, k0 = s_([-.32, 0, .32]), br = s_(['#e9e4d6', '#d9d3c4', '#c8b89c', '#efeeea']), kor = r() < .5;
    kutu('mat', x, h + .02, z, w + .9, .16, d + .9, '#d9d4c8'); kutu('mat', x, .3, z, w + .08, .72, d + .08, s_(['#8f8a80', '#9b8f7d', '#7d8083'])); kutu('mat', x + s_([-.24, .2]) * w, h + 2, z + .12 * d, .62, 1.7, .62, s_(['#a5583f', '#c9c2b4', '#96705c'])); kutu('mat', x + .06 * w, 1.05, z + on * (d / 2 + .03), 1.15, 2.1, .09, s_(['#5b3a26', '#3f4a50', '#6d2a26']));
    if (uz < 75) { for (let y = 1.6; y < h - 1; y += 2.8) for (const k of [-.32, 0, .32]) { kutu('mat', x + k * w, y - .68, z + on * (d / 2 + .06), 1.5, .07, .16, '#efece4'); if (bal && k === k0 && y > 2.5) { const zb = z + on * (d / 2 + .6), xb = x + k * w; kutu('mat', xb, y - .98, zb, 2.5, .13, 1.2, br); if (kor) kutu('mat', xb, y - .5, zb + on * .57, 2.5, .85, .08, br); else { kutu('mat', xb, y - .1, zb + on * .57, 2.5, .05, .05, '#3d4347'); for (let q = -5; q <= 5; q++) kutu('mat', xb + q * .24, y - .5, zb + on * .57, .025, .8, .025, '#3d4347'); } for (const q of [-1, 1]) kutu('mat', xb + q * 1.22, y - .5, zb, .05, .85, 1.12, kor ? br : '#3d4347'); } }
      if (r() < .45) { const a = x - .2 * w, b = z - on * .1; kutu('mat', a, h + 1.95, b, 1.7, .1, .55, '#26394a'); kutu('mat', a, h + 2.35, b - on * .4, 1.8, .45, .45, '#d7dadb'); }
      for (const q of [-1, 1]) kutu('mat', x + q * (w / 2 - .1), h / 2, z + on * (d / 2 + .06), .1, h, .1, '#cfcbc0'); }
  }
}
