/* Dijital Sergi'nin yazıları: girişte tavandan asılı tema panosu ve 1. katta müdür odası kapısının üstündeki yazı.
   Düzen, sergiyle birlikte js/dijital-veri.js dosyasına yazılır: yazi:{ tema, kapi }. Yazısı boş olan ziyaretçiye görünmez.
   Bir yazı: { metin, font, renk, boy:harf boyu (cm), en, yuk:panonun boyu (m), zemin, cerceve, panosuz, gizli } */
const SY_ILK = { tema:{ metin:'', font:'montserrat', renk:'#ffffff', boy:20, en:3, yuk:.55, zemin:'#7a1a2e', cerceve:'#d9a441', panosuz:false, gizli:false }, kapi:{ metin:'', font:'montserrat', renk:'#17231c', boy:16, en:2.4, yuk:.42, zemin:'#fbfaf5', cerceve:'#7a4a28', panosuz:false, gizli:false } };
const SY_YER = { tema:{ ad:'Girişteki tema panosu', x:9.6, z:2.25, y:0, a:0, ust:2.86, en:[1.2, 4.2], yuk:[.3, .85], bak:[9.6, 5.7, 0, 0, 5], ornek:'Serginin teması' }, kapi:{ ad:'Müdür kapısının üstü', x:YMK, z:DZ - .1, y:KOT, a:180, alt:2.24, en:[.8, 3.6], yuk:[.2, .72], bak:[YMK, -.95, KOT, 180, 12], ornek:'Kapı üstü yazısı' } };
const SY_RENK = ['#ffffff', '#17231c', '#c4262d', '#7a1a2e', '#1c62c4', '#1f6b45', '#ffc21f', '#6a3fb0'], SY_ZEMIN = ['#7a1a2e', '#14467c', '#1f6a45', '#33393e', '#6a3fb0', '#ffc21f', '#fbfaf5', '#ffffff'], SY_CERCEVE = ['#d9a441', '#7a4a28', '#33393e', '#c9ced1', '#ffffff', '#7a1a2e'];
const sergiYazi = { v:null, g:new THREE.Group(), n:{}, sec:null, kucuk:{},
  al(y) { this.v = Object.fromEntries(Object.entries(SY_ILK).map(([k, d]) => [k, { ...d, ...(y?.[k] || {}) }])); icG.add(this.g); for (const k in this.v) this.yap(k); },
  /* hazır yazı yerini yalnız Dijital Sergi'yi düzenleyen görür */
  duzen() { return admin.girdi && bolum === 'dsergi' && !oynatim && !kayit && !mesgul; },
  goster() { if (!this.v) return; const d = this.duzen(); for (const k in this.v) { const q = this.v[k], n = this.n[k]; if (n) n.g.visible = q.metin.trim() ? !q.gizli || d : d; } },
  boz(k) { const n = this.n[k]; if (!n) return; n.g.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); n.t.dispose(); this.g.remove(n.g); delete this.n[k]; },
  yap(k) {
    this.boz(k); const q = this.v[k], Y = SY_YER[k], g = new THREE.Group(), c = document.createElement('canvas'), s = Math.min(560, 2000 / q.en); c.width = Math.round(q.en * s); c.height = Math.round(q.yuk * s); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const y = Y.ust ? Y.ust - q.yuk / 2 : Y.alt + q.yuk / 2, K = (a, b, d, X, y_, z, r, o) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, d), new THREE.MeshStandardMaterial({ color:r, roughness:.5, ...o })); m.position.set(X, y_, z); g.add(m); }, kal = k === 'tema' ? .05 : .03, yalin = k === 'kapi' && q.panosuz;
    if (!yalin) { K(q.en + .06, q.yuk + .06, kal, 0, y, 0, q.cerceve); if (k === 'tema') for (const x of [-1, 1]) K(.014, TAV - .1 - Y.ust, .014, x * (q.en / 2 - .2), (TAV - .1 + Y.ust) / 2, 0, '#9aa1a6', { metalness:.6, roughness:.35 }); }
    const m = new THREE.MeshStandardMaterial({ map:t, roughness:.7, emissive:'#fff', emissiveMap:t, emissiveIntensity:.3, transparent:yalin, alphaTest:yalin ? .02 : 0 }); for (const d of k === 'tema' ? [1, -1] : [1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(q.en, q.yuk), m); p.position.set(0, y, d * (kal / 2 + .003)); if (d < 0) p.rotation.y = Math.PI; g.add(p); }
    g.traverse(o => o.userData.sy = k); g.position.set(Y.x, ICY + Y.y, Y.z); g.rotation.y = Y.a * R; this.g.add(g); this.n[k] = { g, c, t, s }; this.boya(k); this.goster();
  },
  async boya(k) {
    const q = this.v[k], n = this.n[k], F = p => `700 ${p}px ${yaziAile(q.font)}`; await document.fonts.load(F(40).split(',')[0], 'ĞŞİığş').catch(() => 0); if (this.n[k] !== n) return;
    const z = n.c.getContext('2d'), W = n.c.width, H = n.c.height, bos = !q.metin.trim(), l = (bos ? SY_YER[k].ornek : q.metin.trim()).split('\n').map(s => s.trim()).slice(0, 3), tip = YAZITIPI[q.font]?.[2] || 1, ara = 1.2; z.clearRect(0, 0, W, H); if (!(k === 'kapi' && q.panosuz)) { z.fillStyle = q.zemin; z.fillRect(0, 0, W, H); }
    let p = q.boy / 100 * n.s * 1.38; z.font = F(p * tip); const ol = l.map(s => z.measureText(s)), en = Math.max(1, ...ol.map(e => Math.max(e.width, e.actualBoundingBoxLeft + e.actualBoundingBoxRight))), ust = ol[0].actualBoundingBoxAscent, tam = ust + (l.length - 1) * p * ara + ol.at(-1).actualBoundingBoxDescent, o = Math.min(1, W * .94 / en, H * .88 / tam); p *= o; this.kucuk[k] = o < .985; z.font = F(p * tip); z.textAlign = 'center'; z.textBaseline = 'alphabetic'; z.fillStyle = q.renk; z.globalAlpha = bos ? .45 : 1;
    l.forEach((s, i) => { z.fillText(s, W / 2, H / 2 - tam * o / 2 + ust * o + i * p * ara); }); z.globalAlpha = 1; n.t.needsUpdate = true; const u = $('#syNot'); if (u && this.sec === k) u.hidden = !this.kucuk[k];
  },
  isabet(x, y) { const k = tuval.getBoundingClientRect(), r = new THREE.Raycaster(); r.far = 12; r.setFromCamera(new THREE.Vector2((x - k.left) / k.width * 2 - 1, 1 - (y - k.top) / k.height * 2), kamera); return r.intersectObjects(this.g.children.filter(g => g.visible), true)[0]?.object.userData.sy || null; },
  bak(k) { const [x, z, y, a, e] = SY_YER[k].bak, B = BOLUMLER.dsergi; Object.assign(B, { x, z, y, a, e, yol:null, son:null }); B.koy(); },
  ac(k, bak) { const B = BOLUMLER.dsergi, y = this.sec === k && bak ? null : k; dijital.sec = dijital.csec = null; this.sec = y; if (y && bak) this.bak(y); B.ciz(); if (y) $('#syAlan')?.scrollIntoView({ block:'nearest' }); },

  /* ---- panel ---- */
  html(kay) {
    const k = this.sec, q = k && this.v[k], Y = k && SY_YER[k], cm = v => Math.round(v * 100) + ' cm';
    return `<h3>Serginin yazıları</h3><div class="dsList">${Object.entries(SY_YER).map(([i, e]) => `<button data-sy="${i}" aria-pressed="${i === k}">${e.ad}${this.v[i].metin.trim() ? this.v[i].gizli ? ' (gizli)' : '' : ' (boş)'}</button>`).join('')}</div>${!k ? '' : `<div id="syAlan"><label class="alan">Yazı (en çok 3 satır)<textarea id="syMetin" rows="2" maxlength="140" placeholder="${k === 'tema' ? 'Örnek: Doğa ve Renkler' : 'Örnek: Öğrencilerimizin Eserleri'}">${kac(q.metin)}</textarea></label>
      ${yaziTipiSec('syFont', q.font)}${kay('syBoy', 'Yazı büyüklüğü', 5, 45, 1, q.boy, v => v + ' cm')}<p class="kucuk" id="syNot"${this.kucuk[k] ? '' : ' hidden'}>Yazı panoya sığmadığı için küçültüldü. Daha büyük istersen panoyu büyüt ya da yazıyı satırlara böl.</p>
      <p class="ozAd">Yazının rengi</p>${renkSec('syRenk', SY_RENK, q.renk)}${k === 'kapi' ? `<label class="kontrol"><input type="checkbox" id="syPano"${q.panosuz ? '' : ' checked'}> Yazının arkasında pano olsun</label>` : ''}
      ${k === 'kapi' && q.panosuz ? '' : `<p class="ozAd">Panonun rengi</p>${renkSec('syZemin', SY_ZEMIN, q.zemin)}<p class="ozAd">Çerçevenin rengi</p>${renkSec('syCerceve', SY_CERCEVE, q.cerceve)}`}
      <div class="ikili">${kay('syEn', q.panosuz ? 'Yazı alanının eni' : 'Panonun eni', ...Y.en, .05, q.en, cm)}${kay('syYuk', q.panosuz ? 'Yazı alanının boyu' : 'Panonun boyu', ...Y.yuk, .01, q.yuk, cm)}</div><label class="kontrol"><input type="checkbox" id="syGor"${q.gizli ? '' : ' checked'}> Bunu herkes görsün</label><div class="sira"><button data-syis="bak">Karşısına geç</button><button data-syis="sil">Yazıyı sil</button></div></div>`}`;
  },
  sakla() { clearTimeout(this.bekle); this.bekle = setTimeout(() => dijital.sakla(), 400); },
  /* panel olayları; kendi alanıysa true */
  tik(b) { const d = b.dataset, q = this.sec && this.v[this.sec]; if (d.sy) { this.ac(d.sy, true); return true; } if (!q) return false; if (d.syis === 'bak') { this.bak(this.sec); return true; } if (d.syis === 'sil') { const m = q.metin, k = this.sec; q.metin = ''; this.yap(k); this.sakla(); BOLUMLER.dsergi.ciz(); if (m) mesaj('Yazı silindi.', 'Geri al', () => { this.v[k].metin = m; this.yap(k); this.sakla(); if (bolum === 'dsergi') BOLUMLER.dsergi.ciz(); }); return true; } return !!(d.r && this.renk(d.renk, d.r, true)); },
  renk(ad, r, ciz) { const a = { syRenk:'renk', syZemin:'zemin', syCerceve:'cerceve' }[ad]; if (!a || !this.sec) return false; this.v[this.sec][a] = r; this.yap(this.sec); this.sakla(); if (ciz) BOLUMLER.dsergi.ciz(); return true; },
  olay(e, bitti) {
    const k = this.sec, q = k && this.v[k]; if (!q) return false; if (e.dataset.renk) return this.renk(e.dataset.renk, e.value, bitti); if (!/^sy/.test(e.id)) return false;
    if (e.id === 'syMetin') { q.metin = e.value; this.boya(k); this.goster(); } else if (e.id === 'syFont') { q.font = e.value; this.boya(k); } else if (e.id === 'syBoy') { q.boy = +e.value; this.boya(k); $('#syBoyO').textContent = q.boy + ' cm'; } else if (e.id === 'syEn' || e.id === 'syYuk') { q[e.id === 'syEn' ? 'en' : 'yuk'] = +e.value; this.yap(k); $('#' + e.id + 'O').textContent = Math.round(e.value * 100) + ' cm'; } else if (bitti && e.id === 'syPano') { q.panosuz = !e.checked; this.yap(k); BOLUMLER.dsergi.ciz(); } else if (bitti && e.id === 'syGor') { q.gizli = !e.checked; this.goster(); BOLUMLER.dsergi.ciz(); }
    this.sakla(); return true;
  } };
const yaziTipiSec = (id, v) => `<label class="alan">Yazı tipi<select id="${id}">${[...new Set(Object.values(YAZITIPI).map(f => f[1]))].map(g => `<optgroup label="${g}">${Object.entries(YAZITIPI).filter(([, f]) => f[1] === g).map(([k, f]) => `<option value="${k}"${k === v ? ' selected' : ''} style="font-family:${yaziAile(k).replace(/"/g, '')}">${f[0]}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
