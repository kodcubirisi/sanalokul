/* Öğrenci sergisi: yüklenen resimler 3. kat koridorundaki çerçevelere asılır. Çerçeveye dokununca eser büyür. 1. kattaki şövaleler Dijital Sergi'dedir (dijital.js); eskiden şövaleye konmuş resimler oraya kendiliğinden geçer.
   Liste tarayıcıda saklanır; herkesin görmesi için js/sergi-veri.js dosyasına yazılır. */

/* Çerçeve yerleri: [x, duvar]; 1 ön duvar (bahçe tarafı), -1 arka duvar. Kapıların ve levhaların arasındaki boşluklar */
const SERGI_YER = [[8.7, 1], [9.95, 1], [7.4, 1], [3.7, -1], [3.9, 1], [2.3, -1], [2.5, 1], [.9, -1], [1.1, 1], [-.5, -1], [-.3, 1], [-1.9, -1], [-3.3, -1], [-3.2, 1], [-4.5, 1], [-5.8, 1], [-7.1, -1], [-8.5, -1], [-9.4, 1], [-9.9, -1], [-10.8, 1], [-11.3, -1], [-12.2, 1], [-12.7, -1], [-13.6, 1], [-14.1, -1], [-18.2, 1], [-19.6, 1], [-21, 1], [-22.4, 1], [-23.8, 1], [-25.2, 1], [-22.2, -1], [-23.6, -1]].sort((a, b) => b[0] - a[0]).concat([[16.2, -1]]), SOVALE0 = SERGI_YER.length;      // eski kayıtlarda bu sayıdan büyük yerler şövaledir
/* bir yerin karşısında durulacak nokta: [x, z, yükseklik, bakış yönü] */
const sergiBak = i => { const [x, d] = SERGI_YER[i]; return [x, -d * .75, 3 * KOT, d > 0 ? 180 : 0]; }, sergiYerAd = i => `3. kat ${i + 1}`;

/* resmi küçültüp JPEG yapar; en: en uzun kenar */
async function resimHazirla(dosya, en) {
  let k; try { k = await createImageBitmap(dosya, { imageOrientation:'from-image' }); } catch { k = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('açılamadı')); i.src = URL.createObjectURL(dosya); }); }
  const o = Math.min(1, en / Math.max(k.width, k.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(k.width * o)); c.height = Math.max(1, Math.round(k.height * o)); const z = c.getContext('2d'); z.fillStyle = '#fff'; z.fillRect(0, 0, c.width, c.height); z.drawImage(k, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .84);
}
/* saklanan görüntüler: kimlik -> yüklenmiş resim. Dosyadan gelenlerin verisi kaydın içindedir (r) */
const gorseller = { m:new Map(),
  al(q) { let s = this.m.get(q.id); if (!s) { s = (async () => { const u = q.r || await sesAl('g-' + q.id); if (!u) return null; const i = new Image(); i.src = u; await i.decode(); return i; })().catch(() => null); this.m.set(q.id, s); } return s; },
  async koy(id, u) { const i = new Image(); i.src = u; await i.decode(); this.m.set(id, Promise.resolve(i)); await sesKoy('g-' + id, u); } };
async function gorselSil(id) { gorseller.m.delete(id); try { const d = await sesDepo(); d.transaction('ses', 'readwrite').objectStore('ses').delete('g-' + id); } catch { /* depo yoksa silinecek bir şey de yok */ } }

/* eserin altındaki isim kartı */
const eserEtiket = (ad, sinif, baslik) => cizim(560, 176, (c, W, H) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, W, H); c.strokeStyle = '#7a4a28'; c.lineWidth = 6; c.strokeRect(3, 3, W - 6, H - 6); c.fillStyle = '#17231c'; c.textAlign = 'center'; c.textBaseline = 'middle'; const u = [ad || baslik, [sinif, ad ? baslik : ''].filter(Boolean).join(' · ')].filter(Boolean); c.font = '800 66px Figtree,Arial,sans-serif'; c.fillText(u[0], W / 2, u[1] ? 58 : H / 2, W - 36); if (u[1]) { c.font = '700 52px Figtree,Arial,sans-serif'; c.fillText(u[1], W / 2, 126, W - 36); } });

/* sergi-veri.js yalnız sitede bulunur, zip'te yoktur */
const SERGI_V = typeof SERGI_VERI === 'undefined' ? null : SERGI_VERI;
const sergi = { l:depo.al('sergi', null) || SERGI_V?.eserler || [], g:null, hedef:[], no:0,
  /* dosyadan gelen sergi ilk değişiklikte bu cihaza kopyalanır */
  async sakla() { for (const q of this.l) if (q.r) { await sesKoy('g-' + q.id, q.r); delete q.r; } depo.koy('sergi', this.l); depo.koy('etkinlikT', Date.now()); if (this.tasindi && !dijital.yerel) dijital.sakla(); },
  bosYer() { return SERGI_YER.findIndex((_, i) => !this.l.some(q => q.yer === i)); },
  /* eski şövale resimlerini Dijital Sergi'ye verir: [sıra, eser] */
  sovaleler() { const l = this.l.filter(q => q.yer >= SOVALE0); if (l.length) { this.l = this.l.filter(q => !l.includes(q)); this.tasindi = true; } return l.map(q => [q.yer - SOVALE0, q]); },
  sirali() { return this.l.filter(q => SERGI_YER[q.yer]).sort((a, b) => a.yer - b.yer); },
  async ekle(dosyalar) {
    let n = 0; for (const d of dosyalar) { const yer = this.bosYer(); if (yer < 0) { mesaj(`Koridorda ${SERGI_YER.length} çerçeve yeri var, hepsi dolu.`); break; } try { const u = await resimHazirla(d, 1000), id = yeniNo(); await gorseller.koy(id, u); this.l.push({ id, yer, ad:'', sinif:'', baslik:'' }); n++; } catch { mesaj(`${d.name} açılamadı. JPG ya da PNG deneyin.`); } }
    await this.sakla(); await this.as(); return n;
  },
  async sil(q) { this.l = this.l.filter(e => e !== q); gorselSil(q.id); await this.sakla(); await this.as(); },
  async tasi(q, yer) { const o = this.l.find(e => e.yer === yer); if (o) o.yer = q.yer; q.yer = yer; await this.sakla(); return this.as(); },

  /* çerçeveleri yeniden asar */
  async as() {
    if (!icHazir) return; const no = ++this.no, res = await Promise.all(this.l.map(q => gorseller.al(q))); if (no !== this.no) return;
    if (this.g) { this.g.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } }); icG.remove(this.g); } const g = this.g = new THREE.Group(); this.hedef = []; icG.add(g); const Y = ICY + 3 * KOT;
    this.l.forEach((q, i) => {
      const r = res[i], yer = SERGI_YER[q.yer]; if (!r || !yer) return; const p = new THREE.Group(), o = r.width / r.height, b = Math.min(.92, 1.06 / o), w = b * o, k = (a, h, d, z, renk, y = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, h, d), new THREE.MeshStandardMaterial({ color:renk, roughness:.55 })); m.position.set(0, y, z); p.add(m); return m; };
      k(w + .17, b + .17, .035, .018, '#7a4a28'); k(w + .1, b + .1, .012, .037, '#fbfaf5'); const t = new THREE.Texture(r); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, b), new THREE.MeshStandardMaterial({ map:t, roughness:.6, emissive:'#fff', emissiveMap:t, emissiveIntensity:.22 })); m.position.z = .046; p.add(m); m.userData.eser = q; this.hedef.push(m);
      if (q.ad || q.sinif || q.baslik) { const E = eserEtiket(q.ad, q.sinif, q.baslik), e = new THREE.Mesh(new THREE.PlaneGeometry(.62, .195), new THREE.MeshStandardMaterial({ map:E, roughness:.6, emissive:'#fff', emissiveMap:E, emissiveIntensity:.2 })); e.position.set(0, -b / 2 - .215, .012); p.add(e); e.userData.eser = q; this.hedef.push(e); }
      p.position.set(yer[0], Y + 1.78, yer[1] * (DZ - .083)); if (yer[1] > 0) p.rotation.y = Math.PI; g.add(p);
    }); BOLUMLER.film?.boz?.();
  },
  /* ekrandaki noktada bir eser varsa açar */
  tikla(x, y) {
    if (!this.hedef.length || S.mod !== 'ic') return false; const k = tuval.getBoundingClientRect(), r = new THREE.Raycaster(); r.far = 9; r.setFromCamera(new THREE.Vector2((x - k.left) / k.width * 2 - 1, 1 - (y - k.top) / k.height * 2), kamera); const h = r.intersectObjects(this.hedef, false)[0]; if (!h) return false; this.ac(h.object.userData.eser); return true;
  },
  async ac(q) {
    const d = $('#eserD'), l = this.sirali(), i = l.indexOf(q), r = await gorseller.al(q); basili.clear(); d.innerHTML = `<img alt="${kac(q.baslik || 'Öğrenci çalışması')}"><div class="eserAlt"><div><strong>${kac(q.ad || q.baslik || 'Öğrenci çalışması')}</strong><span>${kac([q.sinif, q.ad ? q.baslik : ''].filter(Boolean).join(' · '))}</span></div><div class="sira"><button data-e="-1"${i ? '' : ' disabled'}>Önceki</button><button data-e="1"${i < l.length - 1 ? '' : ' disabled'}>Sonraki</button><button data-e="0" class="ana">Kapat</button></div></div>`; if (r) d.querySelector('img').src = r.src;
    d.onclick = o => { const e = o.target.dataset.e; if (o.target === d || e === '0') d.close(); else if (e) { const n = l[i + +e]; if (n) { this.ac(n); if (bolum === 'etkinlik') BOLUMLER.etkinlik.eser(n, true); } } }; if (!d.open) d.showModal();
  } };
