/* Sergiyi gezenler: panoların, LED ekranların ve şövalelerin önünde duran öğrenciler, öğretmenler ve veliler.
   Her eserin önünde bir, iki ya da üç kişi olur; bakar, gösterir, konuşur, sonra başka esere geçer ya da koridorda biraz dolaşır.
   Kim ne zaman nerede: tohumlu bir sıra ile hesaplanır, yalnız sayi.ct'ye bağlıdır; kliplerde aynı görüntü yeniden çizilir. */
/* sahneye çıkma sırası: öğretmen ve veliler öğrencilerin arasına karışır */
const SEY_SIRA = [0, 15, 1, 20, 2, 3, 16, 4, 21, 5, 6, 17, 7, 22, 8, 9, 18, 10, 23, 11, 12, 19, 13, 14];
const seyirci = { key:null, kat:[], T0:0, T1:0, yolB:new Map(), var_:false,
  uzak:{ sovale:1.2, pano:1.45, led:1.5 },
  /* bir eserin önünde durulacak yerler */
  yerler(q) { const A = q.a * R, D = this.uzak[q.t] + (q.t === 'led' ? .3 * Math.max(q.en, q.boy) : 0), l = []; for (const [s, d] of [[0, 0], [-.64, .1], [.64, .06], [-1.15, .3], [1.15, .3], [0, .65], [-.6, .7], [.6, .7]]) { const x = q.x + Math.sin(A) * (D + d) + Math.cos(A) * s, z = q.z + Math.cos(A) * (D + d) - Math.sin(A) * s; if (l.length < 4 && yurunur(x, z, q.y) && l.every(e => Math.hypot(e.x - x, e.z - z) > .56)) l.push({ x, z }); } return l; },
  /* iki nokta arasında duvarlara ve eşyalara çarpmayan yol */
  yol(a, b, y) {
    const k = [a.x, a.z, b.x, b.z, y].map(v => v.toFixed(2)).join(); let s = this.yolB.get(k); if (s) return s; const acik = (p, q) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .12); for (let i = 1; i < n; i++) if (!yurunur(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, y)) return false; return true; }, A = [a.x, a.z], B = [b.x, b.z]; let l = null;
    if (acik(A, B)) l = [A, B]; else {
      const H = .28, x0 = Math.min(a.x, b.x) - 3.5, z0 = Math.min(a.z, b.z) - 3.5, nx = Math.ceil((Math.max(a.x, b.x) + 3.5 - x0) / H), nz = Math.ceil((Math.max(a.z, b.z) + 3.5 - z0) / H), no = (x, z) => Math.round((x - x0) / H) + Math.round((z - z0) / H) * nx, P = i => [x0 + (i % nx) * H, z0 + Math.floor(i / nx) * H], g = new Float32Array(nx * nz).fill(1e9), once = new Int32Array(nx * nz).fill(-1), son = no(...B), ilk = no(...A), kova = [[]]; g[ilk] = 0; kova[0].push(ilk); let bul = false;
      for (let f = 0; f < kova.length && !bul; f++) for (const i of kova[f] || []) { if (i === son) { bul = true; break; } if (g[i] < 0) continue; const c = g[i], ix = i % nx, iz = Math.floor(i / nx); for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dz || ix + dx < 0 || ix + dx >= nx || iz + dz < 0 || iz + dz >= nz) continue; const j = i + dx + dz * nx, w = c + H * Math.hypot(dx, dz); if (w >= g[j] - 1e-5) continue; const p = P(j); if (j !== son && !yurunur(p[0], p[1], y)) continue; g[j] = w; once[j] = i; const t = Math.floor(w / .2); (kova[t] ??= []).push(j); } }
      if (bul) { const h = [B]; for (let i = once[son]; i > 0 && i !== ilk; i = once[i]) h.push(P(i)); h.push(A); h.reverse(); l = [h[0]]; for (let i = 0; i < h.length - 1;) { let j = h.length - 1; while (j > i + 1 && !acik(h[i], h[j])) j--; l.push(h[j]); i = j; } }
    }
    if (l) { const u = [0]; for (let i = 1; i < l.length; i++) u.push(u[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1])); s = { l, u, L:u.at(-1) }; } else s = { L:-1 }; if (this.yolB.size > 1500) this.yolB.clear(); this.yolB.set(k, s); return s;
  },
  /* sergi değişince herkes yeniden dağıtılır */
  kur(ct) {
    this.kat = []; this.yolB.clear(); this.T0 = this.T1 = Math.floor(ct / 600) * 600; const es = new Map(); for (const q of dijital.l) if (!q.gizli) { const s = this.yerler(q); if (s.length) { const k = Math.round(q.y * 100); if (!es.has(k)) es.set(k, []); es.get(k).push({ q, s }); } }
    const HED = [2, 1, 3, 1, 2, 3, 1, 2], tum = [...es.values()].flat(), pay = tum.map((_, i) => Math.min(HED[i % 8], tum[i].s.length)); while (pay.reduce((a, b) => a + b, 0) > SEYIR) { const i = pay.indexOf(Math.max(...pay)); if (pay[i] < 2) { for (let j = pay.length - 1; j >= 0; j--) if (pay[j]) { pay[j] = 0; break; } } else pay[i]--; }
    let no = 0, t = 77; const r = () => (t = (t * 16807) % 2147483647) / 2147483647; r();
    for (const [k, l] of es) {
      const y = l[0].q.y, F = { y, l, r, k:[], gez:[] }, orta = l.reduce((a, e) => a + e.q.x, 0) / l.length; for (const d of Object.values(DUGUM)) if (Math.abs((d[2] ?? 0) - y) < .1 && l.some(e => Math.hypot(d[0] - e.q.x, d[1] - e.q.z) < 11) && yurunur(d[0], d[1], y) && !merdivende(d[0], d[1], y) && Math.abs(d[1]) < 1.6 && l.every(e => Math.hypot(d[0] - e.q.x, d[1] - e.q.z) > 1.7)) F.gez.push({ x:d[0], z:d[1] });
      l.forEach(e => { const n = pay[tum.indexOf(e)]; for (let i = 0; i < n; i++) { const s = this.bos(F, e)[0]; if (!s) break; F.k.push({ no:no++, yer:s, e, son:this.T0 + 4 + r() * 26, kisi:SEY_SIRA[no - 1], seg:[{ t0:-1e9, t1:0, dur:s, e }] }); F.k.at(-1).seg[0].t1 = F.k.at(-1).son; } }); this.kat.push(F); }
    this.n = no;
  },
  /* bir eserin önündeki boş yerler; yan yana iki esere bakanlar birbirine girmesin */
  bos(F, e, ben) { return e.s.filter(s => F.k.every(p => p === ben || Math.hypot(p.yer.x - s.x, p.yer.z - s.z) > .55)); },
  /* sırayı T anına kadar uzatır */
  ilerlet(T) {
    for (const F of this.kat) for (let tur = 0; tur < 6000; tur++) {
      const p = F.k.reduce((a, b) => b.son < a.son ? b : a, F.k[0]); if (!p || p.son > T) break; const { r } = F, t = p.son, kac_ = e => F.k.filter(k => k.e === e).length, dur = u => { p.seg.push({ t0:t, t1:t + u, dur:p.yer, e:p.e }); p.son = t + u; };
      let e = null, s = null; if (p.pesi && p.pesi.e) { e = p.pesi.e; s = this.bos(F, e, p)[0]; if (kac_(e) > 2) s = null; } p.pesi = null;
      if (!s && F.gez.length && r() < (p.e ? .2 : 0)) { e = null; s = F.gez.filter(g => F.k.every(k => Math.hypot(k.yer.x - g.x, k.yer.z - g.z) > .8))[Math.floor(r() * F.gez.length)] || null; }
      if (!s) { const a = F.l.filter(q => q !== p.e && kac_(q) < 3 && this.bos(F, q, p).length).map(q => [q, [9, 2, .9][kac_(q)] / (1 + .1 * Math.hypot(q.q.x - p.yer.x, q.q.z - p.yer.z))]); let u = r() * a.reduce((x, q) => x + q[1], 0); for (const [q, w] of a) if ((u -= w) <= 0) { e = q; break; } if (e) { const b = this.bos(F, e, p); s = b[Math.floor(r() * Math.min(2, b.length))]; } }
      if (!s) { dur(7 + r() * 8); continue; } const Y = this.yol(p.yer, s, F.y); if (Y.L < 0) { dur(7 + r() * 8); continue; }
      /* yanındaki arkadaşı da peşinden gelebilir */
      if (e && p.e && r() < .45) { const es = F.k.find(k => k !== p && k.e === p.e && k.son > t + 1.5 && k.seg.at(-1).dur && t - k.seg.at(-1).t0 > 6); if (es) { es.seg.at(-1).t1 = es.son = t + .5 + r() * .7; es.pesi = { e }; } }
      const v = .82 + ((p.no * 7) % 5) * .06, T_ = Y.L / v; p.seg.push({ t0:t, t1:t + T_, Y, v }, { t0:t + T_, t1:t + T_ + (e ? 13 + r() * 21 : 4 + r() * 6), dur:s, e }); p.yer = s; p.e = e; p.son = p.seg.at(-1).t1;
    }
    this.T1 = T;
  },
  temizle() { if (!this.var_) return; this.var_ = false; for (let i = 0; i < SEYIR; i++) insanYok(SEY0 + i); },
  koy(ct) {
    const G = S.gezgin, uygun = icHazir && dijital.l && dijital.seyir !== false && S.ogr !== 0 && !S.robot && !S.rota && !S.toren && (S.mod === 'ic' || (G && kamera.position.y > ICY + .4 && kamera.position.x < 20)); if (!uygun) return this.temizle();
    const an = performance.now(); if (!(an < this.bak) || mesgul) { this.bak = an + 700; const k = dijital.l.map(q => [q.t, q.x, q.z, q.y, q.a, q.en, q.gizli ? 1 : 0].join()).join('|'); if (k !== this.key) { if (this.key == null || mesgul || k === this.aday) { this.key = k; this.kur(ct); } else this.aday = k; } }
    if (ct < this.T0 || ct > this.T1 + 1500) this.kur(ct); if (ct > this.T1 - 20) this.ilerlet(ct + 40); this.var_ = true; const cx = kamera.position.x, cz = kamera.position.z, ky = kamera.position.y - ICY, D = bolum === 'dsergi' && admin.girdi && !oynatim && !mesgul && dijital.sec, cizili = new Set(); kamera.getWorldDirection(cVec); const bx = cVec.x, bz = cVec.z;
    for (const F of this.kat) { if (Math.abs(ky - F.y - 1.5) > 2.2) continue; for (const p of F.k) {
      if (p.seg.length > 40 && ct > p.seg[20].t1 && !mesgul && !oynatim) p.seg.splice(1, 8); let a = 0, b = p.seg.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (p.seg[m].t0 <= ct) a = m; else b = m - 1; } const g = p.seg[a], i = SEY0 + p.kisi, boy = SEY_BOY[p.kisi], buyuk = p.kisi > 14; let x, z, yon, faz = p.no, gen = 0, el = 0, yan = 0, dev = 0; if (D && g.e?.q.id === D) continue;
      if (g.Y) { const s = Math.min(g.Y.L, (ct - g.t0) * g.v), { l, u } = g.Y; let j = 1; while (j < u.length - 1 && u[j] < s) j++; const w = (s - u[j - 1]) / Math.max(1e-6, u[j] - u[j - 1]); x = l[j - 1][0] + (l[j][0] - l[j - 1][0]) * w; z = l[j - 1][1] + (l[j][1] - l[j - 1][1]) * w; const yn = k => Math.atan2(l[k][0] - l[k - 1][0], l[k][1] - l[k - 1][1]), don = (A, B, w) => A + (mod_(B - A + Math.PI, 2 * Math.PI) - Math.PI) * w; yon = yn(j); if (j < l.length - 1) yon = don(yon, yn(j + 1), .5 * ara01(s, u[j] - .35, u[j])); if (j > 1) yon = don(yon, yn(j - 1), .5 * (1 - ara01(s, u[j - 1], u[j - 1] + .35))); gen = .78 * ara01(ct, g.t0, g.t0 + .25) * (1 - ara01(ct, g.t1 - .25, g.t1)); faz = s * ADIM(.78, boy) + p.no; }
      else {
        ({ x, z } = g.dur); const q = g.e?.q, once = p.seg[a - 1]?.Y, tt = ct - g.t0, son = once ? Math.atan2(once.l.at(-1)[0] - once.l.at(-2)[0], once.l.at(-1)[1] - once.l.at(-2)[1]) : null, bk = q ? Math.atan2(q.x - x, q.z - z) : (son ?? 0) + .8 * Math.sin((ct - g.t0) * .8), f = ct / 6 + p.no * .618, n = Math.floor(f), w = f - n, h = rast(p.no * 13.7 + n * 3.1), E = ara01(w, .06, .2) * (1 - ara01(w, .74, .92)) * ara01(tt, .8, 1.6) * (1 - ara01(ct, g.t1 - 1.2, g.t1 - .3)); yon = bk + .07 * Math.sin(ct * .7 + p.no * 2);
        if (q) { const kom = F.k.find(k => k !== p && k.e === g.e && k.seg.at(-1) && Math.hypot(k.yer.x - x, k.yer.z - z) < 1.5);
          if (h < .2) { const s = p.no % 2; el = [0, 0]; el[s] = (buyuk ? 1.32 : 1.42) * E; }      /* eseri gösterir */
          else if (h < .36) { const A = bk; x += Math.sin(A) * .24 * E; z += Math.cos(A) * .24 * E; dev = .09 * E; }      /* yaklaşıp inceler */
          else if (h < .62 && kom) { const A = Math.atan2(kom.yer.x - x, kom.yer.z - z), d = mod_(A - bk + Math.PI, 2 * Math.PI) - Math.PI; yon = bk + sik(d, -1.05, 1.05) * .8 * E; el = [(.34 + .2 * Math.sin(ct * 3.1 + p.no)) * E, (.2 + .16 * Math.sin(ct * 2.3 + p.no)) * E]; }      /* yanındakiyle konuşur */
          else if (h < .72) { el = [.62 * E, .62 * E]; yan = -.2 * E; }      /* ellerini önünde birleştirir */
          else if (h < .8 && buyuk) { el = [(.75 + .25 * Math.sin(ct * 2.6)) * E, (.55 + .25 * Math.sin(ct * 2.1 + 1)) * E]; yan = .12 * E; } }      /* anlatır */
        if (son != null && tt < .7) yon = son + (mod_(yon - son + Math.PI, 2 * Math.PI) - Math.PI) * ara01(tt, 0, .7);
        /* ziyaretçi bir esere yaklaşınca önünü açar, iki yana çekilir */
        if (q) { const dx = cx - q.x, dz = cz - q.z, L = Math.hypot(dx, dz), on = (q.x - cx) * bx + (q.z - cz) * bz, W = (1 - ara01(L, 3, 4.2)) * ara01(on / Math.max(.1, L), .55, .8); if (W > 0 && L > .5) { const nx = dx / L, nz = dz / L, il = (x - q.x) * nx + (z - q.z) * nz, yn = (x - q.x) * nz - (z - q.z) * nx, hed = .5 + q.en / 2 + .12 * (p.no % 3); if (il > .1 && il < L + .5 && Math.abs(yn) < hed) { const k = (hed - Math.abs(yn)) * (yn || p.no % 2 - .5 >= 0 ? Math.sign(yn || p.no % 2 - .5) : -1) * W, X = x + nz * k, Z = z - nx * k; if (yurunur(X, Z, F.y)) { x = X; z = Z; } else { const k2 = -(hed + Math.abs(yn)) * Math.sign(yn || 1) * W; if (yurunur(x + nz * k2, z - nx * k2, F.y)) { x += nz * k2; z -= nx * k2; } else if (Math.abs(yn) < .4) continue; } yon = Math.atan2(q.x - x, q.z - z); } } }
      }
      /* burnunun dibine gelen kameradan kenara çekilir */
      { const dx = x - cx, dz = z - cz, L = Math.hypot(dx, dz); if ((bolum === 'film' || bolum === 'tanitim') && L < 2.3 && Math.abs(ky - F.y - 1.4) < 1) continue; if (Math.abs(ky - F.y - 1.4) < 1 && L < 1.1) { const k = 1.1 / Math.max(.05, L), X = cx + dx * k, Z = cz + dz * k; if (L < .3 || !yurunur(X, Z, F.y)) continue; x = X; z = Z; } }
      KIS.giy = 0; KIS.sem = false; KIS.elde = 0; insanCiz(i, x, ICY + F.y, z, yon, faz, gen, boy, el, yan, dev); cizili.add(p.kisi);
    } }
    for (let i = 0; i < SEYIR; i++) if (!cizili.has(i)) insanYok(SEY0 + i);
  } };
