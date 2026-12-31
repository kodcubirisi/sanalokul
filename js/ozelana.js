/* Özel Etkinlik'in ana sayfada gösterilmesi, hazır kutlamalar ve bölümün yeni ayar panelleri.
   Herkese görünen hâli js/ozel-veri.js dosyasındadır (Siteye gönder yazar); dosya yoksa ya da acik:false ise okul her zamanki gibidir.
   v = { acik, zaman:'ayni'|'gunduz'|'aksam'|'gece', ses, sec:[ana sayfada görünecekler] }; ayarları ozelAyar'da durur. */
const OZ_PAKET = {
  ekim:{ ad:'29 Ekim', zaman:'aksam', sec:['cati', 'havai', 'balon', 'pankart'], a:{ cati:{ yazi:'29 Ekim Kutlu Olsun', renk:'#e30a17', kenar:'#ffffff', kenarli:true }, havai:{ renk:'kb', ay:true, sik:'orta' }, balon:{ renk:'kb', ay:true }, pankart:{ yazi:'29 Ekim Cumhuriyet Bayramı kutlu olsun', cesit:'ay', renk:'#c4162a', yrenk:'#ffffff' } } },
  nisan:{ ad:'23 Nisan', zaman:'gunduz', sec:['cati', 'balon', 'konfeti', 'pankart'], a:{ cati:{ yazi:'23 Nisan Kutlu Olsun', renk:'#e30a17', kenar:'#ffffff', kenarli:true }, balon:{ renk:'karisik', ay:true }, konfeti:{ renk:'karisik' }, pankart:{ yazi:'23 Nisan kutlu olsun', cesit:'ay', renk:'#14467c', yrenk:'#ffffff' } } },
  mayis:{ ad:'19 Mayıs', zaman:'gunduz', sec:['cati', 'balon', 'ucak', 'havai'], a:{ cati:{ yazi:'19 Mayıs Kutlu Olsun', renk:'#e30a17', kenar:'#ffffff', kenarli:true }, balon:{ renk:'kb', ay:true }, ucak:{ n:3, ne:'konfeti', duman:true }, havai:{ renk:'kb', ay:true, sik:'az' } } },
  agustos:{ ad:'30 Ağustos', zaman:'aksam', sec:['cati', 'havai', 'asker', 'ucak'], a:{ cati:{ yazi:'30 Ağustos Zafer Bayramı', renk:'#e30a17', kenar:'#ffffff', kenarli:true }, havai:{ renk:'kb', ay:true, sik:'orta' }, asker:{ n:12 }, ucak:{ n:3, ne:'gul', duman:true } } },
  karne:{ ad:'Karne ve mezuniyet', zaman:'aksam', sec:['cati', 'konfeti', 'fener', 'drone'], a:{ cati:{ yazi:'Yolunuz Açık Olsun', renk:'#ffd23f', kenar:'#7a1a2e', kenarli:true }, konfeti:{ renk:'karisik' }, drone:{ sira:[{ f:'kep' }, { y:'Tebrikler', r:'#ffd23f' }, { f:'kalp' }] } } },
  hosgeldin:{ ad:'Hoş geldiniz', zaman:'gunduz', sec:['cati', 'balon', 'konfeti'], a:{ cati:{ yazi:'Okulumuza Hoş Geldiniz', renk:'#1c62c4', kenar:'#ffffff', kenarli:true }, balon:{ renk:'karisik', ay:false }, konfeti:{ renk:'karisik' } } } };
const OZ_ADLAR = () => ({ ...OZ_TUR, ...OZ_PARCA }), OZ_GECE = new Set(['drone', 'havai', 'fener', 'isik']);
Object.assign(OZ_KAM, {
  cati:{ on:['Önden', { a:10, e:9, r:74, h:[0, 21, 2] }], sol:['Soldan', { a:-42, e:16, r:80, h:[0, 20, 0] }], sag:['Sağdan', { a:48, e:16, r:80, h:[2, 20, 0] }], arka:['Arkadan', { a:180, e:14, r:80, h:[0, 20, 0] }], yakin:['Yakından', { a:14, e:6, r:44, h:[0, 27, 2] }] },
  havai:{ on:['Önden', { a:18, e:1, r:104, h:[2, 30, 0] }], alt:['Bahçeden', { a:30, e:-14, r:66, h:[2, 31, 4] }], yan:['Yandan', { a:62, e:6, r:104, h:[2, 30, 0] }] },
  balon:{ on:['Önden', { a:16, e:9, r:52, h:[8, 8, 8] }], yakin:['Yakından', { a:12, e:6, r:15, h:[-6, 3, 16] }], sag:['Sağ bahçe', { a:38, e:8, r:20, h:[34, 3.4, 13] }], uzak:['Uzaktan', { a:30, e:14, r:88, h:[4, 16, 2] }] },
  konfeti:{ on:['Önden', { a:6, e:8, r:38, h:[10, 7, 12] }], yakin:['Yakından', { a:-24, e:6, r:20, h:[10, 4, 13] }], uzak:['Uzaktan', { a:28, e:14, r:70, h:[8, 10, 6] }] },
  fener:{ on:['Önden', { a:24, e:2, r:84, h:[8, 20, 2] }], alt:['Bahçeden', { a:36, e:-10, r:50, h:[14, 18, 4] }], uzak:['Uzaktan', { a:-28, e:12, r:100, h:[4, 20, 0] }] },
  isik:{ on:['Önden', { a:16, e:2, r:108, h:[0, 32, 0] }], yan:['Yandan', { a:58, e:6, r:108, h:[0, 30, 0] }], uzak:['Uzaktan', { a:-34, e:14, r:120, h:[0, 26, 0] }] } });

const ozelAna = { v:{ acik:false, zaman:'ayni', ses:true, sec:[] }, t:0, yerel:false, gizle:false,
  async dosya() {
    if (/^http/.test(location.protocol)) { try { const c = await fetch('js/ozel-veri.js', { cache:'no-cache' }); if (c.ok) { const s = await c.text(), i = s.indexOf('window.OZEL_VERI'); if (i >= 0) return JSON.parse(s.slice(s.indexOf('=', i) + 1).trim().replace(/;$/, '')); } } catch { /* dosya yok */ } return null; }
    if (!('OZEL_VERI' in window)) await new Promise(ok => { const e = document.createElement('script'); e.src = 'js/ozel-veri.js'; e.onload = e.onerror = ok; document.head.append(e); }); return window.OZEL_VERI || null;
  },
  temiz(v) { const A = OZ_ADLAR(); return { acik:!!v?.acik, zaman:['gunduz', 'aksam', 'gece'].includes(v?.zaman) ? v.zaman : 'ayni', ses:v?.ses !== false, sec:(Array.isArray(v?.sec) ? v.sec : []).filter((k, i, l) => A[k] && l.indexOf(k) === i) }; },
  /* bu cihazdaki ile sitedekinden yeni olanı */
  yukle() { return this.soz ??= (async () => { const D = await this.dosya().catch(() => null), y = depo.al('ozelAna', null); this.yerel = !!y && (y.t || 0) >= (D?.t || 0); const s = this.yerel ? y : D; this.t = s?.t || 0; this.v = this.temiz(s); if (!this.yerel && D?.ayar) { for (const k in D.ayar) if (OZEL0[k]) ozelAyar[k] = ozelTemiz(k, D.ayar[k]); this.yukleniyor = true; BOLUMLER.ozel.sakla(); this.yukleniyor = false; } this.uygula(); if (bolum === 'ozel') BOLUMLER.ozel.ciz(); })(); },
  sakla() { this.yerel = true; this.t = Math.max(Date.now(), this.t + 1); depo.koy('ozelAna', { t:this.t, ...this.v }); },
  async hazirla() { const t = Math.max(Date.now(), this.t + 1), ayar = Object.fromEntries(this.v.sec.map(k => [k, ozelAyar[k]])); return [new Blob([`/* Ana sayfada gösterilen özel etkinlik. Admin panelindeki Özel Etkinlik bölümü yeniden üretir. */\nwindow.OZEL_VERI = ${JSON.stringify({ t, ...this.v, ayar })};\n`], { type:'text/javascript' }), t]; },
  gonderildi(t) { this.t = t; const y = depo.al('ozelAna', null); if (y) depo.koy('ozelAna', { ...y, t }); },
  parcalar(l) { const p = {}; for (const k of l) if (OZ_PARCA[k]) p[k] = structuredClone(ozelAyar[k]); return Object.keys(p).length ? p : null; },
  acikMi() { return this.v.acik && !this.gizle && this.v.sec.length > 0; },
  /* ana sayfayı ya da bölümün önizlemesini kurar */
  uygula() {
    const L = $('#ozelAcL'); if (L) { L.hidden = !(this.v.acik && this.v.sec.length); $('#ozelAc').checked = !this.gizle; }
    if (bolum === 'ozel') { const t = BOLUMLER.ozel.tur, p = this.parcalar([...new Set([...(OZ_PARCA[t] ? [t] : []), ...(this.v.acik ? this.v.sec : [])])]); return this.koy(p); }
    if (bolum !== 'gez') return; if (!this.acikMi()) { this.kapa(); return; }
    if (this.v.zaman !== 'ayni' && !this.z0) { this.z0 = S.zaman; if (S.zaman !== this.v.zaman) degis({ zaman:this.v.zaman }); } this.koy(this.parcalar(this.v.sec));
  },
  koy(p) { if (!p) { if (S.oz) degis({ oz:null }); return; } const im = JSON.stringify(p); if (S.oz && im === JSON.stringify(S.oz.p)) return; degis({ oz:{ t0:S.oz?.t0 ?? sayi.ct, p } }); },
  kapa() { if (S.oz || (S.goster && bolum === 'gez')) degis({ oz:null, goster:null }); if (this.z0) { degis({ zaman:this.z0 }); this.z0 = null; } },
  /* ana sayfada helikopter, asker, uçak ve drone gösterileri sırayla oynar */
  SURE:{ pankart:() => 42, asker:a => askSon(a.n) + 24, ucak:() => 46, drone:a => 12 + a.sira.length * (a.sn + isikli.GEC) },
  tik(ct) {
    if (oynatim || mesgul || bolum !== 'gez' || !this.acikMi()) return; const l = this.v.sec.filter(k => OZ_TUR[k] && (k !== 'drone' || ozelAyar.drone.sira.length)), g = S.goster; if (!l.length) return;
    if (g) { if (g.bit == null) { if (ct - g.t0 > this.SURE[g.tur](g.a)) queueMicrotask(() => S.goster === g && degis({ goster:{ ...g, bit:sayi.ct } })); } else if (ozelBitti(g)) { this.sonra = ct + 5; queueMicrotask(() => S.goster === g && degis({ goster:null })); } return; }
    if (this.sonra == null || this.sonra - ct > 60) this.sonra = ct + 3; if (ct < this.sonra) return; this.no = ((this.no ?? -1) + 1) % l.length; const k = l[this.no]; this.sonra = ct + 5; queueMicrotask(() => { if (!S.goster && bolum === 'gez') degis({ goster:{ tur:k, t0:sayi.ct, bit:null, ses:this.v.ses, a:structuredClone(ozelAyar[k]) } }); });
  },

  /* ---- panel ---- */
  kutu(t) {
    const v = this.v, A = OZ_ADLAR(), var_ = v.sec.includes(t), http = /^http/.test(location.protocol);
    return `<details class="ozPak"${this.pakAcik ? ' open' : ''}><summary>Hazır kutlamalar</summary><div class="dyer">${Object.entries(OZ_PAKET).map(([k, p]) => `<button data-pak="${k}">${p.ad}</button>`).join('')}</div><p class="kucuk">Birine basınca yazılar, renkler ve gösteriler o güne göre hazırlanır. Sonra istediğini değiştir.</p></details>
      <section class="ozAna"><h3>Ana sayfa</h3><label class="kontrol"><input type="checkbox" id="oaBu"${var_ ? ' checked' : ''}> ${A[t]} ana sayfada görünsün</label>
      <p class="oaDurum${v.acik && v.sec.length ? ' acik' : ''}">${!v.sec.length ? 'Ana sayfa için henüz bir şey seçmedin.' : `${v.acik ? 'Ana sayfada gösteriliyor' : 'Kapalı. Seçtiklerin'}: ${v.sec.map(k => A[k]).join(', ')}`}</p>
      ${v.sec.length ? `<button data-oa="ac" class="${v.acik ? '' : 'ana'}">${v.acik ? 'Özel etkinliği kapat, okul normal hâline dönsün' : 'Özel etkinliği aç'}</button>` : ''}
      <label class="alan">Ana sayfada günün saati<select id="oaZaman">${[['ayni', 'Değişmesin'], ['gunduz', 'Gündüz'], ['aksam', 'Akşam'], ['gece', 'Gece']].map(([k, n]) => `<option value="${k}"${k === v.zaman ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <div class="sira"><button data-oa="gor">Ana sayfada gör</button><button data-oa="gonder" class="ana">Siteye gönder</button></div><p class="kucuk">Yaptıkların şimdi yalnız bu cihazda. Açtığında da kapattığında da Siteye gönder’e bas, 1-2 dakika sonra herkes aynısını görür.</p>${http ? '' : '<button data-oa="dosya">Dosya olarak kaydet (ozel-veri.js)</button>'}</section>`;
  },
  tik_(b) {
    const d = b.dataset, B = BOLUMLER.ozel; if (d.pak) { const p = OZ_PAKET[d.pak]; for (const k in p.a) ozelAyar[k] = ozelTemiz(k, { ...ozelAyar[k], ...p.a[k] }); this.v = { ...this.v, acik:true, zaman:p.zaman, sec:[...p.sec] }; B.sakla(); this.sakla(); this.pakAcik = true; B.turSec(p.sec[0], p.zaman); mesaj(`${p.ad} hazır. İstediğini değiştir, sonra siteye gönder.`); return true; }
    if (d.tur) { if (d.tur !== B.tur) B.turSec(d.tur); return true; } if (!d.oa) return false; if (d.oa === 'ac') { this.v.acik = !this.v.acik; this.sakla(); this.uygula(); B.ciz(); mesaj(this.v.acik ? 'Özel etkinlik açıldı. Herkes görsün diye siteye gönder.' : 'Özel etkinlik kapandı. Herkes için kapansın diye siteye gönder.'); }
    if (d.oa === 'gor') { this.gizle = false; bolumAc('gez'); if (!this.acikMi()) mesaj('Ana sayfada gösterilecek bir etkinlik açık değil.'); } if (d.oa === 'gonder') yayin.ac('ozel'); if (d.oa === 'dosya') this.hazirla().then(([b]) => dosyaVer(b, 'ozel-veri.js')); return true;
  },
  degis_(e) {
    const B = BOLUMLER.ozel; if (e.id === 'oaBu') { const s = this.v.sec, i = s.indexOf(B.tur); if (e.checked && i < 0) { s.push(B.tur); this.v.acik = true; } else if (!e.checked && i >= 0) { s.splice(i, 1); if (!s.length) this.v.acik = false; } this.sakla(); this.uygula(); B.ciz(); return true; }
    if (e.id === 'oaZaman') { this.v.zaman = e.value; this.sakla(); if (e.value !== 'ayni') { B.otoGece = false; degis({ zaman:e.value }); } B.ciz(); return true; } return false;
  } };

/* ---------- Bölümün yeni paneli ---------- */
{
  const B = BOLUMLER.ozel, ciz0 = B.ciz, gir0 = B.gir, cik0 = B.cik, uygula0 = B.uygula, kapat0 = B.kapat;
  Object.assign(B, {
    gir() { ozelAna.kapa(); gir0.call(this); tipleriYukle(); this.turSec(this.tur, null, true); },
    cik() { degis({ oz:null }); cik0.call(this); },
    uygula(c) { if (OZ_PARCA[this.tur]) this.sakla(); if (ozelAna.v.sec.includes(this.tur)) ozelAna.sakla(); ozelAna.uygula(); if (OZ_PARCA[this.tur]) { if (c) this.ciz(); } else uygula0.call(this, c); },
    turSec(t, zaman, ilk) { this.tur = t; this.kam = OZ_PARCA[t] ? 'on' : 'oto'; if (S.goster) degis({ goster:null }); if (zaman && zaman !== 'ayni') { this.otoGece = false; degis({ zaman }); } else if (OZ_GECE.has(t) && S.zaman === 'gunduz') { degis({ zaman:t === 'havai' ? 'aksam' : 'gece' }); this.otoGece = true; } else if (this.otoGece && !OZ_GECE.has(t)) { this.otoGece = false; degis({ zaman:'gunduz' }); } git(OZ_PARCA[t] ? OZ_KAM[t].on[1] : ACI.genel); ozelAna.uygula(); $('#panel').scrollTop = 0; if (!ilk || t !== 'pankart') this.ciz(); else this.ciz(); },
    ciz() {
      const p = $('#panel'), ust_ = p.scrollTop, t = this.tur; if (OZ_PARCA[t]) this.parcaCiz(p); else ciz0.call(this);
      const g = p.querySelector('.ozTur'); g.innerHTML = Object.entries(OZ_ADLAR()).map(([k, n]) => `<button data-tur="${k}" aria-pressed="${k === t}">${n}${ozelAna.v.sec.includes(k) ? '<i title="Ana sayfada"></i>' : ''}</button>`).join(''); g.insertAdjacentHTML('afterend', ozelAna.kutu(t)); p.scrollTop = ust_; p.querySelector('.ozPak').ontoggle = e => { ozelAna.pakAcik = e.target.open; };
      const tik = p.onclick, deg = p.onchange; p.onclick = o => { const b = o.target.closest('button'); if (b && ozelAna.tik_(b)) return; tik?.(o); }; p.onchange = o => { if (ozelAna.degis_(o.target)) return; deg?.(o); };
    },
    parcaCiz(p) {
      const t = this.tur, a = ozelAyar[t], kay = (id, ad, mn, mx, st, v, y) => `<label class="alan"><span>${ad}: <output id="${id}O">${y(v)}</output></span><input type="range" id="${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"></label>`, sec = (id, ad, l, v) => `<label class="alan">${ad}<select id="${id}">${l.map(([k, n]) => `<option value="${k}"${String(k) === String(v) ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`, kon = (id, ad, v) => `<label class="kontrol"><input type="checkbox" id="${id}"${v ? ' checked' : ''}> ${ad}</label>`, renkler = l => sec('opRenk', 'Renkler', l.map(k => [k, OZ_RENKLER[k][0]]), a.renk);
      const ic = { cati:() => `<h3>Çatıdaki yazı</h3><label class="alan">Yazı (en çok 2 satır)<textarea id="opYazi" rows="2" maxlength="70">${kac(a.yazi)}</textarea></label>${yaziTipiSec('opFont', a.font)}${kay('opBoy', 'Yazı büyüklüğü', 1.5, 9, .1, a.boy, v => (+v).toFixed(1).replace('.', ',') + ' metre')}<p class="ozAd">Yazının rengi</p>${renkSec('opYrenk', ['#e30a17', '#ffffff', '#ffd23f', '#1c62c4', '#1f6b45', '#7a1a2e', '#6a3fb0', '#17231c'], a.renk)}${kon('opKenarli', 'Harflerin çevresinde kenar olsun', a.kenarli)}${a.kenarli ? `<p class="ozAd">Kenarın rengi</p>${renkSec('opKenar', ['#ffffff', '#17231c', '#e30a17', '#ffd23f', '#7a1a2e', '#14467c'], a.kenar)}` : ''}
          <h3>Yeri ve yönü</h3>${kay('opAci', 'Sağa sola çevir', -180, 180, 1, a.aci, v => v + '°')}<div class="sira">${[[-45, '45° sola'], [0, 'Yola baksın'], [45, '45° sağa']].map(([v, n]) => `<button data-op="aci" data-v="${v}">${n}</button>`).join('')}</div>${kay('opX', 'Sağa sola kaydır', -17, 17, .5, a.x, v => v + ' m')}${kay('opZ', 'Öne arkaya kaydır', -7, 7, .5, a.z, v => v + ' m')}${kon('opDoner', 'Yazı kendi çevresinde yavaşça dönsün', a.doner)}${kon('opIsik', 'Gece ışıklı yansın', a.isikli)}<p class="kucuk">Yazı okulun çatısında durur. Bakış açını değiştirince okulla birlikte döner, arkadan bakınca da düz okunur.</p>`,
        havai:() => `<h3>Havai fişek</h3>${sec('opSik', 'Ne kadar sık?', [['az', 'Ara sıra'], ['orta', 'Orta'], ['cok', 'Çok']], a.sik)}${renkler(['kb', 'karisik', 'altin', 'mavi'])}${kon('opAy', 'Arada gökyüzünde ay yıldız patlasın', a.ay)}${kon('opSes', 'Patlama sesi', a.ses)}<p class="kucuk">En güzel akşam ve gece görünür. Gündüz de patlar ama ışığı azdır.</p>`,
        balon:() => `<h3>Balon uçuran çocuklar</h3>${sec('opN', 'Her çocukta kaç balon olsun?', [[1, '1 balon'], [2, '2 balon'], [4, '4 balon']], a.n)}${sec('opRenk', 'Balonların rengi', [['kb', 'Kırmızı'], ['karisik', 'Rengârenk'], ['mavi', 'Mavi beyaz'], ['altin', 'Altın sarısı']], a.renk)}${kon('opAy', 'Üzerlerinde ay yıldız olsun', a.ay)}<p class="kucuk">Bahçedeki 18 çocuk balonlarını hep birlikte bırakır, el sallar, sonra yenisini alır.</p>`,
        konfeti:() => `<h3>Konfeti topu</h3>${renkler(['kb', 'karisik', 'altin', 'mavi'])}<p class="kucuk">Giriş merdiveninin iki yanındaki toplar 8 saniyede bir konfeti patlatır.</p>`,
        fener:() => `<h3>Dilek fenerleri</h3>${sec('opN', 'Kaç fener uçsun?', [[30, '30 fener'], [60, '60 fener'], [110, '110 fener']], a.n)}<p class="kucuk">Bahçeden gökyüzüne yavaşça yükselir. Akşam ve gece için uygundur.</p>`,
        isik:() => `<h3>Işık huzmeleri</h3>${renkler(['kb', 'karisik', 'altin', 'mavi'])}<p class="kucuk">Çatıdaki yedi büyük lamba gökyüzünü tarar. Gece görünür.</p>` }[t]();
      p.oninput = p.onchange = null; p.innerHTML = `<h2>Özel Etkinlik</h2><div class="ozTur" role="group" aria-label="Gösteri"></div><div id="ozel_" class="etkinlik"><div class="sira" role="group" aria-label="Günün saati">${[['gunduz', 'Gündüz'], ['aksam', 'Akşam'], ['gece', 'Gece']].map(([k, n]) => `<button data-zm="${k}" aria-pressed="${S.zaman === k}">${n}</button>`).join('')}</div>${ic}<h3>Kamera</h3><div class="dyer" role="group" aria-label="Kamera">${Object.entries(OZ_KAM[t]).map(([k, q]) => `<button data-kam="${k}" aria-pressed="${this.kam === k}">${q[0]}</button>`).join('')}</div></div>`;
      const koy = (k, v, c) => { a[k] = v; this.uygula(c); }, RA = { opYrenk:'renk', opKenar:'kenar' };
      p.onclick = o => { const b = o.target.closest('button'); if (!b) return; const d = b.dataset; if (d.zm) { this.otoGece = false; degis({ zaman:d.zm }); this.ciz(); } else if (d.kam) this.kamSec(d.kam); else if (d.r) koy(RA[d.renk], d.r, true); else if (d.op === 'aci') koy('aci', +d.v, true); };
      p.oninput = o => { const e = o.target, v = e.value; if (e.dataset.renk) return koy(RA[e.dataset.renk], v); if (e.id === 'opYazi') return koy('yazi', v); const f = { opBoy:['boy', w => w.toFixed(1).replace('.', ',') + ' metre'], opAci:['aci', w => w + '°'], opX:['x', w => w + ' m'], opZ:['z', w => w + ' m'] }[e.id]; if (f) { koy(f[0], +v); $('#' + e.id + 'O').textContent = f[1](+v); } };
      p.onchange = o => { const e = o.target; if (e.dataset.renk) return this.ciz(); const f = { opFont:['font', 'value'], opSik:['sik', 'value'], opRenk:['renk', 'value'], opN:['n', 'sayi'], opKenarli:['kenarli', 'checked', 1], opAy:['ay', 'checked'], opSes:['ses', 'checked'], opDoner:['doner', 'checked'], opIsik:['isikli', 'checked'] }[e.id]; if (f) { if (e.id === 'opSes') ortam.izin = true; koy(f[0], f[1] === 'sayi' ? +e.value : e[f[1]], f[2]); } };
    } });
}
/* ana sayfa: açılınca etkinlik kurulur, çıkınca toplanır */
{ const g = BOLUMLER.gez, gir = g.gir; g.gir = function () { gir.call(this); ozelAna.uygula(); }; g.cik = function () { ozelAna.kapa(); ozelAna.sonra = null; }; }
$('#ozelAc').addEventListener('change', e => { ozelAna.gizle = !e.target.checked; ozelAna.uygula(); });
