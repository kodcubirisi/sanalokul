/* Kodla bölümünün okul içindeki görevlerinin sahnesi: kişiler, eşyalar, konuşma balonları, konfeti ve kamera.
   Görevlerin kendisi kodgorev.js'te, çalıştırıcı kodla.js'tedir. Hepsi KS.t saatine göre canlanır. */
const KS = { g:null, kis:new Map(), ak:[], bal:[], ck:[], t:0, rob:{ y:0, ex:0, ez:0 }, cam:null, bak:{ a:0, e:0, r:1 }, kesme:null, ekler:{},
  kur() { this.temiz(); if (!this.g) { this.g = new THREE.Group(); this.g.name = 'kodSahne'; } icG.add(this.g); this.g.visible = true; },
  /* sahnedeki her şeyi kaldırır; kişiler bölümden çıkana kadar bellekte bekler */
  temiz() {
    this.t = 0; this.ak = []; this.ck = []; this.kesme = null; Object.assign(this.rob, { y:0, ex:0, ez:0 }); this.bal.forEach(b => b.el.remove()); this.bal = [];
    for (const k in this.ekler) this.ekler[k].visible = false; if (!this.g) return;
    for (const p of this.kis.values()) this.g.remove(p.g); this.g.traverse(o => { if (o.geometry && !o.userData.ortak) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } }); this.g.clear();
  },
  kapat() { this.temiz(); for (const p of this.kis.values()) kisiAt(p); this.kis.clear(); if (this.g) { this.g.visible = false; this.g.removeFromParent(); } this.cam = null; Object.assign(this.bak, { a:0, e:0, r:1 }); },

  /* ---- eşya ---- */
  esya(geo, renk, x = 0, y = 0, z = 0, o = {}, ana = this.g) { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color:renk, roughness:.55, ...o })); m.position.set(x, y, z); ana.add(m); return m; },
  grup(x, y, z, ana = this.g) { const g = new THREE.Group(); g.position.set(x, y, z); ana.add(g); return g; },
  /* robotun üstüne takılanlar (tepsi, şapka, çarşaf) bir kez yapılır */
  ek(ad) {
    if (this.ekler[ad]) { this.ekler[ad].visible = true; return this.ekler[ad]; } const g = this.ekler[ad] = new THREE.Group(), C = (a, b, h, n = 24) => new THREE.CylinderGeometry(a, b, h, n), e = (geo, r, x, y, z, o) => this.esya(geo, r, x, y, z, o, g); robotG.add(g);
    if (ad === 'tepsi') { for (const s of [-1, 1]) { const k = e(C(.055, .055, .62, 10), '#8b9498', s * .42, 1.16, .78); k.rotation.x = Math.PI / 2 - .12; } e(C(.56, .5, .05, 32), '#d3d9dc', 0, 1.22, .98, { metalness:.5, roughness:.25 });
      const b = g.userData.bardak = new THREE.Group(); b.position.set(0, 1.25, .98); g.add(b); const E = (geo, r, y, o) => this.esya(geo, r, 0, y, 0, o, b); E(C(.24, .2, .03), '#fafaf5', .02); E(C(.13, .1, .3, 20), '#a5281a', .19, { roughness:.2, transparent:true, opacity:.92 }); E(C(.155, .115, .4, 20), '#e6f1f3', .23, { roughness:.08, transparent:true, opacity:.35 });
      g.userData.buhar = [0, 1, 2].map(i => this.esya(new THREE.SphereGeometry(.07, 10, 8), '#ffffff', 0, .5, 0, { transparent:true, opacity:.4, depthWrite:false }, b)); }
    if (ad === 'sapka') { const k = '#8a6a44'; e(new THREE.SphereGeometry(.5, 24, 12, 0, 6.3, 0, 1.57).scale(1, .72, 1), k, 0, 1.92, .04, { roughness:.9 }); e(C(.52, .54, .1, 28), '#5a4026', 0, 1.95, .04, { roughness:.9 }); for (const s of [-1, 1]) e(new THREE.SphereGeometry(.36, 20, 8, 0, 6.3, 0, 1.2).scale(1, .22, .9), k, 0, 1.9, .04 + s * .46, { roughness:.9 });
      const m = e(new THREE.TorusGeometry(.2, .035, 10, 26), '#caa53a', .62, 1.35, .62, { metalness:.5, roughness:.3 }); m.rotation.y = .3; e(C(.19, .19, .01, 24).rotateX(Math.PI / 2), '#cfeaf5', .62, 1.35, .62, { transparent:true, opacity:.45 }).rotation.y = .3; e(C(.035, .035, .4, 10), '#5a4026', .62, .98, .62); }
    if (ad === 'papyon') for (const s of [-1, 1]) e(new THREE.ConeGeometry(.13, .24, 14).rotateZ(s * Math.PI / 2), '#d7263d', s * .12, 1.24, .64);
    if (ad === 'carsaf') { const c = new THREE.LatheGeometry([[.02, 2.5], [.3, 2.42], [.52, 2.15], [.62, 1.7], [.78, 1], [.98, .06]].map(p => new THREE.Vector2(...p)), 60), p = c.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + Math.sin(a * 11) * .07 * sik((2.1 - p.getY(i)) / 2, 0, 1); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } c.computeVertexNormals(); e(c, '#7a1526', 0, 0, 0, { side:THREE.DoubleSide, roughness:.85 }); for (const s of [-1, 1]) { e(new THREE.SphereGeometry(.13, 16, 12).scale(1, 1.3, .5), '#ffffff', s * .19, 1.92, .53); e(new THREE.SphereGeometry(.06, 12, 10), '#111111', s * .19, 1.9, .6); } }
    if (ad === 'donme') g.userData.y = [0, 1, 2, 3, 4].map(() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .07 : .17, a = i * Math.PI / 5 + Math.PI / 2; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return e(new THREE.ExtrudeGeometry(s, { depth:.04, bevelEnabled:false }), '#ffd23f', 0, 2.6, 0, { emissive:'#ffb300', emissiveIntensity:.5 }); });
    g.traverse(o => o.userData.ortak = true); return g;
  },
  ekSil(ad) { if (this.ekler[ad]) this.ekler[ad].visible = false; },

  /* ---- kişi ---- */
  kisi(id, x, y, z, yon = 0) { let p = this.kis.get(id); if (!p) { p = kisiYap(id); p.g.traverse(o => o.userData.ortak = true); this.kis.set(id, p); } this.g.add(p.g); p.g.visible = true; const a = { p, id, x, y, z, a:yon * R, hy:yon * R, yol:[], hiz:1.5, faz:0, guc:0, d:{ gul:.5 }, boy:1.76 * kisiBoy(id) }; this.ak.push(a); this.kisiKoy(a, 0); return a; },
  kisiKoy(a, dt) {
    if (a.yol.length) { const [x, z] = a.yol[0], dx = x - a.x, dz = z - a.z, d = Math.hypot(dx, dz), v = a.hiz * dt; if (d <= Math.max(v, .02)) { a.x = x; a.z = z; a.yol.shift(); if (!a.yol.length) { const f = a.son; a.son = null; f?.(); } } else { a.x += dx / d * v; a.z += dz / d * v; a.hy = Math.atan2(dx, dz); } a.guc += (Math.min(1.3, a.hiz / 1.6) - a.guc) * Math.min(1, dt * 9); a.faz += dt * (2.6 + a.hiz * 3); } else { a.guc *= Math.max(0, 1 - dt * 9); a.faz += dt * 4 * a.guc; }
    const f = ((a.hy - a.a) % 6.2832 + 9.4248) % 6.2832 - 3.1416; a.a += f * Math.min(1, dt * 8 || 1); if (a.mer) a.y = ICY + yuzey(a.x, a.z, a.y - ICY); a.p.g.position.set(a.x, a.y, a.z); a.p.g.rotation.y = a.a; const kon = this.bal.some(b => b.sahip === a && this.t < b.son);
    kisiPoz(a.p, this.t, { agiz:kon ? { ac:.25 + .3 * Math.abs(Math.sin(this.t * 11)), en:.25, yu:.15 * Math.abs(Math.sin(this.t * 7)), dis:0 } : undefined, enerji:kon ? .8 : 0, ...a.d, yuru:a.guc > .02 ? [a.faz, a.guc] : undefined });
  },
  kisiGit(a, yol, hiz, son) { a.yol = yol.map(q => [...q]); a.hiz = hiz || 1.5; a.son = son; },
  kisiSil(a) { this.g.remove(a.p.g); this.ak = this.ak.filter(q => q !== a); this.bal.forEach(b => { if (b.sahip === a) b.son = 0; }); },

  /* ---- konuşma balonu: sahip bir kişi, robot ya da nokta ---- */
  balon(sahip, yazi, sure = 2.6) { this.bal.forEach(b => { if (b.sahip === sahip) b.son = 0; }); let k = $('#kodBalon'); if (!k) { k = document.createElement('div'); k.id = 'kodBalon'; $('#alan').insertBefore(k, $('#yonerge')); } const el = document.createElement('div'); el.className = 'kbal' + (sahip === 'robot' ? ' rbt' : ''); el.textContent = yazi; k.append(el); this.bal.push({ el, sahip, son:this.t + sure }); },
  balonKoy() {
    const W = $('#alan').clientWidth, H = $('#alan').clientHeight; this.bal = this.bal.filter(b => { if (this.t < b.son) return true; b.el.remove(); return false; });
    const dolu = []; for (const b of [...this.bal].reverse()) { const q = b.sahip, s = robotG.scale.y; if (q === 'robot') v.set(robotG.position.x, robotG.position.y + 2.5 * s, robotG.position.z); else if (Array.isArray(q)) v.set(...q); else v.set(q.x, q.y + (q.boy || 1.6) + .12, q.z); v.project(kamera); const w = b.el.offsetWidth, h = b.el.offsetHeight; b.el.style.visibility = v.z < 1 ? '' : 'hidden'; const x = sik((v.x + 1) / 2 * W - w / 2, 6, Math.max(6, W - w - 6)); let y = sik((1 - v.y) / 2 * H - h - 12, 60, Math.max(60, H - h - 90)); for (const d of dolu) if (Math.abs(d[0] + d[2] / 2 - x - w / 2) < (d[2] + w) / 2 + 4 && Math.abs(d[1] + d[3] / 2 - y - h / 2) < (d[3] + h) / 2 + 6) y = d[1] - h - 12 < 58 ? d[1] + d[3] + 10 : d[1] - h - 12; dolu.push([x, y, w, h]); b.el.style.transform = `translate(${x}px,${y}px)`; }      /* balonlar üst üste binmesin */
  },

  /* ---- uçuşanlar: konfeti, defter, toz ---- */
  sac(x, y, z, n = 90, o = {}) {
    const R0 = o.renk || ['#e63946', '#ffca3a', '#2a9d8f', '#3a86ff', '#ff7ab8', '#f4f4f4'], b = o.boy || .035, m = new THREE.InstancedMesh(new THREE.PlaneGeometry(b * (o.en || 1), b * 1.5), new THREE.MeshBasicMaterial({ side:THREE.DoubleSide }), n), c = new THREE.Color(), l = []; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, h = Math.random() * (o.guc || 1.1); l.push({ x, y, z, vx:Math.cos(a) * h, vz:Math.sin(a) * h, vy:(o.yuk || 2.6) * (.5 + Math.random() * .6), r:Math.random() * 6, s:2 + Math.random() * 7 }); m.setColorAt(i, c.set(R0[i % R0.length])); }
    m.frustumCulled = false; this.g.add(m); const d = new THREE.Object3D(), t0 = this.t, yer = o.yer ?? y - 1; let u = this.t; const f = () => { const dt = this.t - u; u = this.t; l.forEach((p, i) => { if (p.y > yer + .01 || p.vy > 0) { p.vy = Math.max(p.vy - 5 * dt, o.agir ? -6 : -1.1); p.x += p.vx * dt; p.y = Math.max(yer + .008, p.y + p.vy * dt); p.z += p.vz * dt; p.vx *= 1 - dt * .8; p.vz *= 1 - dt * .8; p.r += p.s * dt; d.rotation.set(p.r, p.r * .7, p.r * .4); } else d.rotation.set(-Math.PI / 2, 0, p.r); d.position.set(p.x, p.y, p.z); d.updateMatrix(); m.setMatrixAt(i, d.matrix); }); m.instanceMatrix.needsUpdate = true; return this.t - t0 < 12; }; f(); this.ck.push(f);
  },
  /* her karede çalışacak iş; false dönünce biter */
  her(f) { this.ck.push(f); },
  async ses(k, g = .5) { try { const c = sesBaglam(); c.resume(); const b = await tampon('hazir:' + k), s = c.createBufferSource(), q = c.createGain(); q.gain.value = g; s.buffer = b; s.connect(q).connect(anaSes()); s.start(); return s; } catch { /* ses yoksa sessiz sürer */ } },

  kare(dt) {
    this.t += dt; for (const a of this.ak) this.kisiKoy(a, dt); this.ck = this.ck.filter(f => f() !== false);
    const d = this.ekler.donme; if (d?.visible) d.userData.y.forEach((m, i) => { const a = this.t * 4 + i * 1.2566; m.position.set(Math.cos(a) * .75, 2.55 + Math.sin(this.t * 6 + i) * .07, Math.sin(a) * .75); m.rotation.y = this.t * 3; });
    const b = this.ekler.tepsi; if (b?.visible) b.userData.buhar.forEach((m, i) => { const u = (this.t * .5 + i / 3) % 1; m.position.set(Math.sin(this.t * 2 + i * 2) * .05, .5 + u * .6, 0); m.scale.setScalar(.5 + u); m.material.opacity = .38 * (1 - u); });
    this.balonKoy();
  },
  /* kamera: g.kam {p, h, k} verir; k değişince kesme olur, sürükleyince çevresinde biraz dönülür */
  kamera(q, dt) {
    q = this.kesme || q; const c = this.cam; if (!c || c.k !== q.k) this.cam = { k:q.k, p:[...q.p], h:[...q.h] }; else { const s = 1 - Math.exp(-dt * 3.2); for (let i = 0; i < 3; i++) { c.p[i] += (q.p[i] - c.p[i]) * s; c.h[i] += (q.h[i] - c.h[i]) * s; } }
    const { p, h } = this.cam, dx = p[0] - h[0], dy = p[1] - h[1], dz = p[2] - h[2], yat = Math.hypot(dx, dz), b = this.bak; Object.assign(hedef, { a:Math.atan2(dx, dz) / R + b.a, e:sik(Math.atan2(dy, yat) / R + b.e, 3, 80), r:Math.hypot(dx, dy, dz) * b.r, h:[...h] });
  } };
