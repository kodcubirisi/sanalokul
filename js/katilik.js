/* Kişilere katılık verir: kimse kimsenin içinden geçmez. ogrenci.js bir karedeki bütün kişileri önce buraya yazdırır; yolları çakışanlar yana çekilir, sonra çizilir.
   Yürüyen, duranın çevresinden dolaşır; karşılaşan iki kişi birbirine yol verir; önü açılınca herkes kendi yoluna döner. Duvarın, eşyanın içine kimse itilmez. */
const KATI = { DUR:.52, YURU:.62, SERT:.47, EN:1.0 };      // metre: duranların arası, yürürken bırakılan boşluk, asla inilmeyen aralık, yoldan en çok sapma
const kati = { acik:false, kapali:false, l:new Map(), eski:new Map(), t:null, cift:[],
  bas() { this.l.clear(); this.acik = !this.kapali; },
  al(i, a) { this.l.set(i, { i, a, x:a[1], y:a[2], z:a[3], bx:a[1], bz:a[3], KIS:[KIS.giy, KIS.sem, KIS.elde], ob:this.eski.get(i) }); },
  /* itilen kişi oraya basabilir mi */
  uygun(p, x, z) {
    const ic = p.y > ICY - .3 && z < 8.1 && Math.abs(x) < 29 || p.y < -.3; if (!ic) { if (p.y > .12) return Math.abs(z - p.bz) < .12 && x > 8.2 && x < 11.8; return p.dkapali ??= bahceKapali(p.bx, p.bz, .1), p.dkapali ? Math.abs(z - p.bz) < .9 : !bahceKapali(x, z, .22); }
    if (typeof icHazir === 'undefined' || !icHazir) return Math.abs(z - p.bz) < .5 && Math.abs(x - p.bx) < .5; const y = p.y - ICY; p.icte ??= yurunur(p.bx, p.bz, y); return p.icte ? yurunur(x, z, y) : Math.hypot(x - p.bx, z - p.bz) < .3;
  },
  it(p, dx, dz) { const x = p.x + dx, z = p.z + dz; if (Math.hypot(x - p.bx, z - p.bz) > KATI.EN) return false; if (this.uygun(p, x, z)) { p.x = x; p.z = z; return true; } return false; },
  /* a'yı ve b'yi [nx, nz] boyunca toplam m kadar ayırır; az ağırlıklı olan daha çok çekilir */
  ayir(a, b, nx, nz, m) { const k = a.w / (a.w + b.w), A = m * k, B = m - A; const oa = A > 1e-4 && !this.it(a, nx * A, nz * A), ob = B > 1e-4 && !this.it(b, -nx * B, -nz * B); if (oa && !ob && b.w > .01) this.it(b, -nx * A, -nz * A); else if (ob && !oa && a.w > .01) this.it(a, nx * B, nz * B); },
  coz(ct) {
    const dt = this.t == null ? 9 : ct - this.t, akar = dt > 0 && dt < .35, L = [...this.l.values()], K = new Map(); this.t = ct;
    if (oyuncu_()) L.push({ i:-1, x:sayi.gx, y:sayi.gy, z:sayi.gz, bx:sayi.gx, bz:sayi.gz, w:0, vx:0, vz:0, sabit:true });
    if (S.mod === 'normal') { const e = (i, x, y, z, vx = 0, vz = 0) => L.push({ i, x, y, z, bx:x, bz:z, w:0, vx, vz, hiz:Math.hypot(vx, vz), sabit:true }); if (suruculer.yer) e(-2, ...suruculer.yer); if (S.oz?.p.balon) ozParca.balon.yer.forEach(([x, z], i) => e(-3 - i, x, 0, z)); }      // sürücü ve balonlu çocuklar
    for (const p of L) { const o = p.ob; p.g = o && dt >= 0 && dt < .35 && Math.hypot(p.bx - o.bx, p.bz - o.bz) < 1.2 && Math.abs(p.y - o.y) < .9 ? o : null; if (p.sabit) continue; const gen = p.a[6], yon = p.a[4];
      if (p.g && dt > 0) { const e = Math.min(1, dt * 8); p.vx = o.vx + ((p.bx - o.bx) / dt - o.vx) * e; p.vz = o.vz + ((p.bz - o.bz) / dt - o.vz) * e; } else if (p.g) { p.vx = o.vx; p.vz = o.vz; } else { const v = gen > .3 ? gen * 1.7 : 0; p.vx = Math.sin(yon) * v; p.vz = Math.cos(yon) * v; }
      p.hiz = Math.hypot(p.vx, p.vz); p.w = p.i >= OYUN0 && p.i < SEY0 ? .001 : S.toren && p.hiz < .3 ? .02 : .12 + .88 * Math.min(1, p.hiz / .8); }
    if (dt === 0 && L.every(p => p.sabit || p.g)) { for (const p of L) if (!p.sabit) { p.x += p.g.ox; p.z += p.g.oz; } return this.yaz(L, 0, false); }
    const H = 1.5, an = (x, z) => Math.floor(x / H) * 4096 + Math.floor(z / H); L.forEach((p, n) => { p.n = n; const k = an(p.bx, p.bz); (K.get(k) || K.set(k, []).get(k)).push(p); });
    const C = this.cift; C.length = 0; for (const a of L) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const b of K.get(an(a.bx, a.bz) + i * 4096 + j) || []) if (b.n > a.n && !(a.sabit && b.sabit) && Math.abs(a.y - b.y) < .75 && Math.abs(a.bx - b.bx) < H && Math.abs(a.bz - b.bz) < H) C.push([a, b]);
    for (let tur = 0; tur < 5; tur++) for (const [a, b] of C) {
      const dx = a.x - b.x, dz = a.z - b.z, d = Math.hypot(dx, dz); if (d > KATI.YURU * 2) continue; const vx = a.vx - b.vx, vz = a.vz - b.vz, v = Math.hypot(vx, vz), h = ara01(v, .25, .7);
      if (h > 0) { const ux = vx / v, uz = vz / v, al = dx * ux + dz * uz, A = KATI.YURU * 1.9; if (Math.abs(al) < A) { const nx = -uz, nz = ux, lat = dx * nx + dz * nz, ist = KATI.YURU * (1 - (al / A) ** 2), on = lat + ((a.g?.ox || 0) - (b.g?.ox || 0)) * nx + ((a.g?.oz || 0) - (b.g?.oz || 0)) * nz, s = Math.abs(on) < .015 ? 1 : Math.sign(on), m = ist - lat * s; if (m > .002) this.ayir(a, b, nx * s, nz * s, m * h * .7); } }
      if (h < 1) { const m = KATI.DUR - d; if (m > .002) { const t = d > .02 ? [dx / d, dz / d] : [Math.cos(a.n * 2.4), Math.sin(a.n * 2.4)]; this.ayir(a, b, t[0], t[1], m * (1 - h) * .7); } }
    }
    /* yana çekiliş ve dönüş yumuşaktır */
    for (const p of L) if (p.g && akar && !p.sabit) { const e = 1 - Math.exp(-dt / .14); let ox = (p.x - p.bx - p.g.ox) * e, oz = (p.z - p.bz - p.g.oz) * e; const m = Math.hypot(ox, oz), en = 1.5 * dt; if (m > en) { ox *= en / m; oz *= en / m; } const x = p.bx + p.g.ox + ox, z = p.bz + p.g.oz + oz; if (this.uygun(p, x, z)) { p.x = x; p.z = z; } }
    for (let tur = 0; tur < 6; tur++) { let var_ = false; for (const [a, b] of C) { const dx = a.x - b.x, dz = a.z - b.z, d = Math.hypot(dx, dz), m = KATI.SERT - d; if (m <= .003) continue; var_ = true; const t = d > .02 ? [dx / d, dz / d] : [Math.cos(a.n * 2.4), Math.sin(a.n * 2.4)]; this.ayir(a, b, t[0], t[1], m); } if (!var_) break; }
    /* son sıkışma ayarı da bir karede sıçratmaz */
    if (akar) for (const p of L) if (p.g && !p.sabit) { const ox = p.x - p.bx - p.g.ox, oz = p.z - p.bz - p.g.oz, m = Math.hypot(ox, oz), en = 2.6 * dt; if (m > en) { const x = p.bx + p.g.ox + ox * en / m, z = p.bz + p.g.oz + oz * en / m; if (this.uygun(p, x, z)) { p.x = x; p.z = z; } } }
    this.yaz(L, dt, akar);
  },
  yaz(L, dt, akar) {
    const y = new Map(); for (const p of L) {
      if (p.sabit) continue; const a = p.a, ox = p.x - p.bx, oz = p.z - p.bz, o = { bx:p.bx, bz:p.bz, y:p.y, ox, oz, vx:p.vx, vz:p.vz, don:p.g?.don || 0 }; y.set(p.i, o); let Y = p.y;
      if (Math.abs(ox) + Math.abs(oz) > .01 && p.icte && Y > ICY - 4) Y += yuzey(p.x, p.z, p.y - ICY) - yuzey(p.bx, p.bz, p.y - ICY);
      /* yana çekilirken gittiği yöne döner */
      if (akar && p.g) { let don = 0; if (p.hiz > .5 && a[6] > .3) { const sx = p.vx + (ox - p.g.ox) / dt, sz = p.vz + (oz - p.g.oz) / dt, f = Math.atan2(sx, sz) - Math.atan2(p.vx, p.vz); don = sik(Math.atan2(Math.sin(f), Math.cos(f)), -.5, .5) * .8; } o.don += (don - o.don) * Math.min(1, dt * 7); }
      [KIS.giy, KIS.sem, KIS.elde] = p.KIS; insanYaz(p.i, p.x, Y, p.z, a[4] + o.don, a[5], a[6], a[7], a[8], a[9], a[10]);
    } this.eski = y; KIS.giy = 0; KIS.sem = false; KIS.elde = 0; this.son = L;
  },
  bit(ct) { if (!this.acik) return; this.acik = false; this.coz(ct); } };
const oyuncu_ = () => { const g = S.gezgin; return g && !g.hal && !g.gizli && g.bak === 'arka' && (S.mod === 'normal' || S.mod === 'ic'); };
