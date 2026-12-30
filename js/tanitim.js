/* "Okulumuzun Tanıtımı" bölümü: konuşmacılı hazır videolar (uzunları tanitim-uzun.js içinde). Olduğu gibi izlenir ve kaydedilir; metinler ve konuşmacılar burada, kalan her şey Film bölümünde değişir.
   Bir sahne: [çekim, saniye, konuşmacı, söylediği, ayarlar]. Konuşmacılar kisi.js'teki KISILER listesindendir ve hayalîdir.
   ayarlar: y yazılar [[hazır başlık, metin, değişiklikler]], g geçiş, f filtre, e efektler, z günün saati, h hava, k bahçede öğrenci olsun, p konuşmacının yeri, b boyu, c çerçevesi, kd görünen kısmı.
   Seslerin süresi plan.js'te, kendisi js/tanitim/t1.js … t10.js içindedir; metin ya da konuşmacı değişirse uygulama sahneyi yeniden seslendirir. */
const TANITIM = [
  { ad:'Okulumuza hoş geldiniz', acik:'Bahçeden konferans salonuna bütün okul', renk:'#1f6b45', renk2:'#ffc21f', muzik:'tanitim', kapak:['buyuk', 'Hoş geldiniz'], s:[
    ['kahraman', 7, 'k1', 'Merhaba! Çavuşoğlu İsmail Yeşilyurt İmam Hatip Ortaokuluna hoş geldiniz.', { g:'siyah', f:'canli', y:[['buyuk', 'Okulumuza\nhoş geldiniz', { y:.2 }]] }],
    ['ic1', 7, 'e1', 'Ana kapıdan girince sizi geniş bir hol, renkli panolar ve sözlerle süslü merdivenlerimiz karşılar.', { g:'zoom', f:'canli', p:'solAlt', y:[['yer', 'Giriş holü']] }],
    ['ic5', 8, 'k1', 'Birinci katta fen laboratuvarımız, sınıflarımız ve resim sergimiz var.', { g:'itsol', f:'canli', y:[['yer', '1. kat']] }],
    ['kat2k', 8, 'e1', 'İkinci katta Rehberlik Servisimiz, üçüncü katta bilişim sınıfımız ve kütüphanemiz bulunuyor.', { g:'ityukari', f:'canli', p:'solAlt', y:[['yer', '2. kat']] }],
    ['dolupan', 8, 'k1', 'En üst kattaki konferans salonumuzda törenlerimizi ve gösterilerimizi birlikte yaşıyoruz.', { g:'perde', f:'sinema', y:[['yer', 'Konferans salonu']] }],
    ['uzaklas', 8, 'e1', 'Kapımız size her zaman açık. Gelin, okulumuzu birlikte gezelim.', { g:'isikli', f:'altinsaat', p:'solAlt', y:[['imza', 'Sizi bekliyoruz', { y:.2 }]] }]] },
  { ad:'Bir okul günü', acik:'İki öğrenci sabahtan çıkışa kadar günlerini anlatıyor', renk:'#c4562d', renk2:'#ffe08a', muzik:'neseli', kapak:['cocuk', 'Bir günüm'], s:[
    ['yaklas', 7, 'z1', 'Günaydın! Bugün sizi yanıma alıyorum. Okulda bir günüm nasıl geçiyor, birlikte bakalım.', { g:'beyaz', f:'canli', k:1, y:[['cocuk', 'Bir okul günü', { y:.18 }]] }],
    ['ic3', 7, 'o1', 'Zil çalınca doğru sınıfa! Bizim koridorda her zaman bir selam, bir gülümseme vardır.', { g:'itsol', f:'canli', p:'solAlt', y:[['etiket', '1. Güne başlıyoruz', { y:.14, renk2:'#c4562d' }]] }],
    ['sinif5b', 8, 'z1', 'Derste önce dinliyoruz, sonra soruyoruz. En sevdiğim an, bir şeyi ilk kez anladığım an.', { g:'zoom', f:'canli', y:[['etiket', '2. Ders zamanı', { y:.14, renk2:'#1c62c4' }]] }],
    ['kantin2', 7, 'o1', 'Teneffüste kantine uğrayanlar da olur, bahçeye koşanlar da. Ben genelde ikisini birden yapıyorum!', { g:'donus', f:'canli', p:'solAlt', y:[['etiket', '3. Teneffüs', { y:.14, renk2:'#0f8a6b' }]] }],
    ['tnKut', 7, 'z1', 'Öğle arasında bazen kütüphaneye çıkarım. Sessiz bir köşe, güzel bir kitap, bana yeter.', { g:'sayfa', f:'altinsaat', y:[['etiket', '4. Kitap molası', { y:.14, renk2:'#8a4b1f' }]] }],
    ['don', 8, 'o1', 'Ve son zil! Yarın yeniden buradayız. Sen de gelsene!', { g:'daire', f:'canli', e:['konfeti'], p:'solAlt', y:[['cocuk', 'Yarın görüşürüz!', { y:.18 }]] }]] },
  { ad:'Merak eden öğrenir', acik:'Fen laboratuvarı ve fen merdiveni', renk:'#5a2f9a', renk2:'#9df0c8', muzik:'merak', kapak:['blok', 'Merak et!'], s:[
    ['fenmer', 7, 'k3', 'Bizim okulda fen dersi daha merdivende başlar. Her basamakta başka bir bilgi yazar.', { g:'siyah', f:'canli', y:[['blok', 'Merak eden\nöğrenir', { y:.17 }]] }],
    ['kat2m', 9, 'o4', 'Kuvvet, fotosentez, asitler ve bazlar… Sınıfa çıkarken farkında olmadan tekrar ediyoruz!', { g:'ityukari', f:'canli', p:'solAlt', c:'daire', b:.34 }],
    ['ic8', 10, 'k3', 'Laboratuvarımızda ise anlatmakla yetinmiyoruz. Öğrencilerimiz görüyor, dokunuyor, ölçüyor.', { g:'kare', f:'canli', y:[['yer', 'Fen laboratuvarı']] }],
    ['sinif5', 7, 'o4', 'Deney bazen beklediğimiz gibi çıkmıyor. İşte o zaman daha çok soru soruyoruz.', { g:'bozul', f:'soguk', p:'solAlt', c:'daire', b:.34, y:[['etiket', 'Dene, yanıl, yeniden dene', { y:.14, renk2:'#5a2f9a' }]] }],
    ['cephe', 8, 'k3', 'Çünkü bilim, doğru cevabı bilmekle değil, iyi bir soru sormakla başlar. Senin sorun ne?', { g:'isikli', f:'altinsaat', y:[['imza', 'Senin sorun ne?', { y:.2 }]] }]] },
  { ad:'Geleceği kodluyoruz', acik:'Bilişim sınıfı, kodlama ve bu üç boyutlu okul', renk:'#0f766e', renk2:'#7df9c8', muzik:'lofi', kapak:['dijital', '> kodla'], s:[
    ['zoomust', 8, 'e5', 'Şu an gördüğünüz okul gerçek değil. Bilgisayarda, üç boyutlu olarak tasarlandı.', { g:'bozul', f:'soguk', e:['kayma'], c:'kart', b:.42, y:[['dijital', '> merhaba dünya', { y:.18 }]] }],
    ['kat3', 7, 'z7', 'Bilişim sınıfımız üçüncü katta. Kapısından girince ekranlar yanar, fikirler başlar.', { g:'itsol', f:'canli', p:'solAlt', c:'kart', b:.42 }],
    ['ic6', 10, 'e5', 'Burada bilgisayarı yalnız kullanmayı değil, ona ne yapacağını adım adım anlatmayı öğreniyoruz.', { g:'kare', f:'canli', c:'kart', b:.42, y:[['yer', 'Bilişim sınıfı']] }],
    ['bt2', 8, 'z7', 'Ben ilk oyunumu burada yaptım. Karakterim duvardan geçiyordu ama olsun, düzelttim!', { g:'bozul', f:'canli', p:'solAlt', c:'kart', b:.42, y:[['piksel', 'Hata yap,\ndüzelt', { y:.16 }]] }],
    ['tur360', 9, 'e5', 'Bugün oynadığınız oyunu yarın siz yazabilirsiniz. Hazırsanız, ilk satırla başlayalım.', { g:'zoom', f:'soguk', z:'aksam', c:'kart', b:.42, y:[['neon', 'Sıra sende', { y:.18 }]] }]] },
  { ad:'Bir kitap, bir dünya', acik:'Kütüphane ve okuma sevgisi', renk:'#8a4b1f', renk2:'#ffd9a0', muzik:'sakin', kapak:['defter', 'Bir kitap aç'], s:[
    ['ic7', 10, 'k6', 'Hoş geldiniz. Burası okulumuzun en sessiz ama en kalabalık yeri: kütüphanemiz.', { g:'siyah', f:'altinsaat', e:['toz'], y:[['defter', 'Bir kitap,\nbir dünya', { y:.17 }]] }],
    ['tnKat3', 7, 'z2', 'Üçüncü katın ucunda. Yorulursan üzülme, o merdivenlere değer!', { g:'sayfa', f:'altinsaat', p:'solAlt' }],
    ['kut2', 8, 'k6', 'Her raf başka bir yolculuk. Denizciler, kâşifler, şairler ve bilim insanları sizi bekliyor.', { g:'erime', f:'nostalji', y:[['yer', 'Kütüphane']] }],
    ['tnPano', 7, 'z2', 'İkinci katta bir kitap panomuz da var. Okuduğun kitabı bir arkadaşına anlatmayı unutma!', { g:'sayfa', f:'pastel', p:'solAlt' }],
    ['asma', 8, 'k6', 'Bugün bir kitap seçin. İlk sayfada siz varsınız, son sayfada bambaşka biri.', { g:'erime', f:'altinsaat', y:[['imza', 'Bugün bir kitap aç', { y:.2 }]] }]] },
  { ad:'Yanınızdayız: Rehberlik', acik:'Rehberlik Servisi’ni öğrencilere ve velilere anlatır', renk:'#2f6d8c', renk2:'#ffe3b0', muzik:'sakin', kapak:['zarif', 'Yanınızdayız'], s:[
    ['rehkapi', 7, 'k2', 'Bu kapı hep aralıktır. Çünkü konuşmak için büyük bir sorununuz olması gerekmez.', { g:'erime', f:'canli', y:[['zarif', 'Yanınızdayız', { y:.17 }]] }],
    ['reh1', 9, 'k2', 'Rehberlik Servisimiz ikinci katta, merdivenin tam karşısında. Buyurun, içeri girelim.', { g:'zoom', f:'canli', y:[['yer', 'Rehberlik Servisi']] }],
    ['reh2', 9, 'e2', 'Burada çalışma planı hazırlıyor, zamanı nasıl kullanacağımızı ve hedef koymayı konuşuyoruz.', { g:'erime', f:'pastel', p:'solAlt' }],
    ['reh3', 7, 'k2', 'Ana sınıfından sekizinci sınıfa kadar her öğrencimiz için ayrılmış bir zamanımız var.', { g:'itsol', f:'pastel' }],
    ['tnYan', 7, 'e2', 'Bazen bir arkadaşlık, bazen bir sınav, bazen yalnızca bir merak… Hepsini konuşabiliriz.', { g:'daire', f:'canli', k:1, p:'solAlt' }],
    ['tnSag', 8, 'k2', 'Sevgili velilerimiz, sizi de bekliyoruz. Çocuklarımız için en iyisini birlikte düşünelim.', { g:'isikli', f:'altinsaat', y:[['imza', 'Kapımız aralık', { y:.2 }]] }]] },
  { ad:'Değerlerimizle büyüyoruz', acik:'Saygı, paylaşma ve iyilik', renk:'#7a5a1f', renk2:'#f1d48a', muzik:'sinematik', kapak:['altin', 'Değerlerimiz'], s:[
    ['dalga', 7, 'e7', 'Bir okulu okul yapan yalnız duvarları değildir. O duvarların içinde büyüyen değerlerdir.', { g:'siyah', f:'sinema', e:['bant'], y:[['altin', 'Değerlerimizle\nbüyüyoruz', { y:.2, boy:92 }]] }],
    ['tnEsma', 9, 'z4', 'Birinci kattaki güzel yazıların önünden geçerken yavaşlarım. Her birinin bir anlamı var.', { g:'erime', f:'altinsaat', p:'solAlt', y:[['yer', '1. kat koridoru']] }],
    ['ic10', 9, 'e7', 'Mescidimiz, günün telaşında durup nefes aldığımız, huzur bulduğumuz yerdir.', { g:'erime', f:'altinsaat', y:[['yer', 'Mescit']] }],
    ['kat2v', 7, 'z4', 'Bu tablonun önünde geçmişimizi hatırlıyoruz. Bize bırakılan emaneti, çalışarak koruyacağız.', { g:'erime', f:'sinema', p:'solAlt' }],
    ['bahcekal', 7, 'e7', 'Selam vermeyi, sıraya girmeyi, paylaşmayı, özür dilemeyi de en az dersler kadar önemsiyoruz.', { g:'erime', f:'altinsaat', k:1 }],
    ['tnCati', 7, 'z4', 'İyi bir öğrenci olmak güzel. İyi bir insan olmak daha güzel.', { g:'isikli', f:'altinsaat', p:'solAlt', y:[['zarif', 'Önce iyi insan', { y:.2 }]] }]] },
  { ad:'Sahne bizim', acik:'Konferans salonu, sergi ve törenler', renk:'#7a1730', renk2:'#f1d48a', muzik:'coskulu', kapak:['altin', 'Sahne bizim'], s:[
    ['dolusahne', 7, 'k7', 'Işıklar, perde ve kalabalık bir salon… İlk kez sahneye çıkan herkesin kalbi hızlı atar!', { g:'perde', f:'sinema', e:['bokeh'], c:'daire', b:.36, y:[['altin', 'Sahne bizim', { y:.17 }]] }],
    ['ic9', 11, 'o6', 'Ben de çok heyecanlanmıştım. Ama ilk alkışı duyunca her şey geçti.', { g:'erime', f:'sinema', p:'solAlt', c:'daire', b:.36, y:[['yer', 'Konferans salonu']] }],
    ['tnResim', 9, 'k7', 'Birinci kattaki şövaleler senin resmini bekliyor. Her resmin arkasında bir hayal vardır.', { g:'itsol', f:'canli', c:'daire', b:.36, y:[['yer', 'Resim sergisi']] }],
    ['toren4', 8, 'o6', 'Törenlerde şiir okuyoruz, koro oluyoruz, bayrağımızı birlikte göndere çekiyoruz.', { g:'kalpac', f:'canli', p:'solAlt', c:'daire', b:.36 }],
    ['konusma', 8, 'k7', 'Herkesin bir yeteneği var. Bizim işimiz, onu ortaya çıkaracak bir sahne kurmak.', { g:'isikli', f:'sinema', e:['yildiz'], c:'daire', b:.36, y:[['imza', 'Sıradaki sensin', { y:.17 }]] }]] },
  { ad:'Sevgili velilerimiz', acik:'5. sınıfa başlayacak çocukların ailelerine', renk:'#1b62a8', renk2:'#ffd76a', muzik:'tanitim', kapak:['zarif', 'Sevgili velilerimiz'], s:[
    ['solsag', 9, 'k8', 'Sevgili velilerimiz, çocuğunuz yeni bir okula başlayacak. Heyecanınızı biliyor, sizi anlıyoruz.', { g:'beyaz', f:'altinsaat', y:[['zarif', 'Sevgili\nvelilerimiz', { y:.18 }]] }],
    ['tnKulube', 8, 'e4', 'Bahçemizin girişinde güvenlik kulübemiz, okulun içinde nöbetçi öğretmenlerimiz var.', { g:'erime', f:'canli', p:'solAlt', y:[['yer', 'Bahçe girişi']] }],
    ['tnVeli', 8, 'k8', 'Kapıdan girince hemen solda veli görüşme yerimiz bulunur. Öğretmenlerimizle burada görüşebilirsiniz.', { g:'zoom', f:'canli', y:[['yer', 'Veli görüşme yeri']] }],
    ['tnSinif', 8, 'e4', 'Dersliklerimiz aydınlık ve düzenli. Giriş katındaki bu sınıfta etkileşimli tahtayla ders işliyoruz.', { g:'itsol', f:'canli', p:'solAlt', y:[['yer', '5-D sınıfı']] }],
    ['reh4', 8, 'k8', 'Yeni okula alışmak zaman ister. Rehberlik Servisimiz hem çocuğunuzun hem sizin yanınızda.', { g:'erime', f:'pastel', y:[['yer', 'Rehberlik Servisi']] }],
    ['sagsol', 9, 'e4', 'Aklınıza takılanları sormak için okulumuza uğrayın. Çayımız hazır, kapımız açık.', { g:'isikli', f:'altinsaat', p:'solAlt', y:[['imza', 'Tanışalım', { y:.2 }]] }]] },
  { ad:'Zil çaldı, bahçeye!', acik:'Hızlı, enerjik; bahçe, park ve oyun', renk:'#c4262d', renk2:'#ffd23f', muzik:'enerjik', kapak:['cizgi', 'Zil çaldı!'], s:[
    ['kus', 5, 'z3', 'Üç, iki, bir… Zil çaldı!', { g:'kes', f:'canli', e:['vuru'], k:1, y:[['cizgi', 'Zil çaldı!', { y:.18 }]] }],
    ['tnIp', 6, 'o7', 'İp atlayan, top oynayan, sohbet eden… Bahçemizde herkese yer var!', { g:'donus', f:'canli', k:1, p:'solAlt' }],
    ['park', 6, 'z3', 'Küçüklerin en sevdiği yer burası: kaydırak, salıncak ve rengârenk oyun parkı.', { g:'daire', f:'canli', y:[['etiket', 'Oyun parkı', { y:.14, renk2:'#1c62c4' }]] }],
    ['tnAsma', 6, 'o7', 'Gölge arayanlar asmanın altına! Yazın burası okulun en serin köşesi.', { g:'itsol', f:'canli', p:'solAlt', y:[['etiket', 'Asmalı bahçe', { y:.14, renk2:'#1f6b45' }]] }],
    ['kartopu', 6, 'z3', 'Kışın bir de kar yağdı mı… İşte o zaman kartopu başlar!', { g:'bozul', f:'canli', h:'kar', k:1, y:[['etiket', 'Kar tatili değil, kar keyfi', { y:.14, renk2:'#2b5d8a' }]] }],
    ['bayrak', 6, 'o7', 'Teneffüs bitti ama eğlence bitmedi. Derste görüşürüz!', { g:'zoom', f:'canli', e:['konfeti'], p:'solAlt', y:[['cocuk', 'Görüşürüz!', { y:.18 }]] }]] }];
/* hazır seslerin dosyaları istendikçe yüklenir */
const tanitimSes = n => (tanitimSes.m ??= new Map()).get(n) || (() => { const s = new Promise(ok => { const e = document.createElement('script'); e.src = `js/tanitim/t${n}.js`; e.onload = () => ok(true); e.onerror = () => { tanitimSes.m.delete(n); ok(false); }; document.head.append(e); }); tanitimSes.m.set(n, s); return s; })();

/* yalnız bu bölüm için hazırlanan çekimler; Film bölümünde de seçilebilir */
function tanitimCekim() {
  const Y = 2 * KOT; Object.assign(CEKIM, {
    tnKut:{ ad:'Kütüphaneye kapıdan bak', s:7, mod:'ic', f:u => icBak([-26.3, -3.2], [-26.1, -3.9], 3 * KOT, -58, -34, u, 4) }, tnKat3:{ ad:'3. katta kütüphaneye doğru', s:7, mod:'ic', f:u => icYol([[-5, .1], [-13, -.1], [-23, 0]].map(p => [...p, 3 * KOT]), u) }, tnPano:{ ad:'2. kattaki kitap panosu', s:7, mod:'ic', f:u => icBak([1.5, .9], [.8, .8], Y, 38, 25, u) },
    reh3:{ ad:'Rehberlik odası, toplantı masası', s:7, mod:'ic', f:u => icBak([10.9, 5], [10.5, 4.3], Y, 66, 58, u, 7) }, reh4:{ ad:'Rehberlik odası, oyun köşesi', s:7, mod:'ic', f:u => icBak([10.1, 2.9], [10.3, 3.7], Y, -150, -163, u, 10) },
    tnYan:{ ad:'Yan bahçede teneffüs', s:7, kal:1, f:u => ({ a:74 - 34 * u, e:13 + 3 * u, r:25 - 4 * u, h:[36, 1.4, -1] }) }, tnSag:{ ad:'Okula sağdan bakış', s:8, f:u => ({ a:62 - 22 * u, e:9 + 4 * u, r:56, h:[8, 9, 0] }) }, tnCati:{ ad:'Çatının üstüne yüksel', s:8, f:u => ({ a:-34 + 26 * u, e:8 + 26 * u, r:66 + 22 * u, h:[-2, 11, 0] }) },
    tnEsma:{ ad:'Esmaül Hüsna panosu', s:8, mod:'ic', f:u => icBak([3, .95], [-1.6, .95], KOT, 16, -4, u, -3) }, tnResim:{ ad:'Resim sergisi', s:8, mod:'ic', f:u => icBak([-15.2, -1.15], [-16.3, -1.05], KOT, 126, 146, u, -5) }, tnKulube:{ ad:'Güvenlik kulübesi ve büst', s:8, f:u => ({ a:26 - 30 * u, e:7, r:9.6 - .8 * u, h:[23.2, 2, 9.6] }) },
    tnVeli:{ ad:'Veli görüşme yeri', s:7, mod:'ic', f:u => icBak([10.2, 4.3], [9.6, 5.1], 0, 132, 118, u, 3) }, tnSinif:{ ad:'5-D sınıfına arkadan bak', s:8, mod:'ic', f:u => icBak([-1.1, -2.6], [-.7, -4.2], 0, -58, -74, u, 5) }, tnIp:{ ad:'İp atlayanlar', s:7, kal:1, f:u => ({ a:24 - 34 * u, e:11, r:13 - 2 * u, h:[34.5, 1.1, 6] }) }, tnAsma:{ ad:'Asmalı bahçe, arkadan', s:7, f:u => ({ a:-128 + 26 * u, e:17, r:15 - 2 * u, h:[-32.5, 1.6, -3] }) } });
}
BOLUMLER.tanitim = { ad:'Okulumuzun Tanıtımı', i:null, deg:depo.al('tanitim', {}),
  F:null,
  gir() { const F = this.F = BOLUMLER.film; this.eski = F.f; this.i = null; degis({ mod:'normal', rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null, drone:null, gezgin:null, toren:null, goster:null }); sayi.by = 1; git(ACI.genel); Object.assign(durum, kopya(hedef)); tipleriYukle().then(() => { if (bolum === 'tanitim' && this.i === null) this.ciz(); }); this.ciz(); },
  cik() { const F = this.F; if (oynatim) F.durdur(); F.f = this.eski; F.sec = F.ysec = null; F.boz(); bicim = F.f.bicim || 'reels'; },
  /* i. videonun n. sahnesinde kim ne diyor (değiştirilmişse yenisi) */
  soz(i, n) { const [, , kim, metin] = TANITIM[i].s[n], d = this.deg[i]?.[n] || {}; return { kim:KISILER[d.kim] ? d.kim : kim, metin:d.metin || metin }; },
  konusanlar(i) { return [...new Set(TANITIM[i].s.map((_, n) => this.soz(i, n).kim))]; },
  /* konuşmacının ekrandaki yeri */
  yer(q, kose) { const f = FORMAT[bicim], h = q.boy * Math.min(f.w, f.h), w = h * oranK(q), p = q.cerceve === 'yok' ? 0 : .035 * f.w, px = q.cerceve === 'yok' ? w * -.06 : p, x = /^sol/.test(kose) ? px + w / 2 : f.w - px - w / 2, y = f.h - (q.cerceve === 'yok' ? 0 : p + f.h * .02) - h / 2; q.x = +(x / f.w).toFixed(3); q.y = +(y / f.h).toFixed(3); return q; },
  kur(i) {
    const F = this.F, T = TANITIM[i], f = { ...FILM0(), ad:T.ad, bicim, renk:T.renk, renk2:T.renk2, cevrildi:true, gecici:true }, dik = FORMAT[bicim].h > FORMAT[bicim].w; if (!T.muzikler) f.sesler.push({ kaynak:'hazir:' + T.muzik, ad:HAZIR[T.muzik].ad, bas:0, ses:.34, dongu:true });
    f.klipler = T.s.map(([c, sn, , , o], n) => { const { kim, metin } = this.soz(i, n), an = { metin, tarz:ogrenciMi(KISILER[kim]) || ['neseli', 'enerjik'].includes(T.muzik) ? 'cheerful' : ['sakin', 'sinematik'].includes(T.muzik) ? 'calm' : 'cheerful', hiz:1, duzey:1, ...kisiSes(kim) }, h = window.TANITIM_PLAN?.[`t${i + 1}-${n + 1}`]; an.anahtar = null;
      if (h && h.a === F.anahtar(an)) Object.assign(an, { kaynak:`ek:t${i + 1}-${n + 1}`, sure:h.s, alt:h.l, anahtar:h.a });
      const k = F.cekimYap(c, T.uzun ? Math.max(sn, +((an.sure || 0) + 1.8).toFixed(2)) : sn, { gecis:o.g || 'erime', filtre:o.f || 'yok', efektler:o.e || [], ayar:{ z:o.z, h:o.h, k:o.k ?? (T.uzun && CEKIM[c].kal ? 1 : undefined), ...(o.gn ? { g:o.gn } : {}) }, yazilar:(o.y || []).map(([b, t, e]) => yaziYap(b, t, { ...(b === 'yer' ? { y:.12 } : {}), ...(['buyuk', 'zarif', 'imza'].includes(b) ? { renk2:T.renk2 } : {}), ...e, ...(dik ? {} : { boy:Math.round((e?.boy || BASLIK[b][1].boy) * .84) }) })), anlatim:an });
      k.sunucu = this.yer({ ...SUNUCU0, kim, renk:T.renk, boy:o.b || .62, cerceve:o.c || 'yok', kadraj:o.kd || (o.c ? 'omuz' : 'bel') }, o.p || 'sagAlt'); return k; });
    F.f = f; for (const k of f.klipler) F.sureUydur(k);
    if (T.muzikler) { const s = F.sure(), n = T.muzikler.length; T.muzikler.forEach((m, j) => f.sesler.push({ kaynak:'hazir:' + m, ad:HAZIR[m].ad, bas:+(s * j / n).toFixed(1), ...(j < n - 1 ? { bit:+(s * (j + 1) / n).toFixed(1) } : {}), ses:.3, dongu:true })); }
    F.sec = f.klipler[0].id; F.ysec = null; F.boz(); return f;
  },
  sakla() { depo.koy('tanitim', this.deg); },
  ac(i) { const F = this.F; if (oynatim) F.durdur(); this.i = i; const uz = !!TANITIM[i].uzun; if (this.uz !== uz) { (this.bic ??= { true:'yatay' })[this.uz ?? false] ??= bicim; bicim = this.bic[uz] ||= bicim; this.uz = uz; } tanitimSes(i + 1); if (!icHazir) icMekanKur(); this.kur(i); kadrajla(); this.ciz(); $('#panel').scrollTop = 0; F.git(1.8); },
  liste() { if (oynatim) this.F.durdur(); this.i = null; this.F.f = { ...FILM0(), gecici:true }; this.F.boz(); this.ciz(); },
  ciz() {
    const P = $('#panel'), F = this.F, i = this.i;
    if (i === null) {
      P.innerHTML = `<h2>Okulumuzun Tanıtımı</h2><p>Konuşmacılı ${TANITIM.length} hazır video. Birini seçip izle, aynen kaydet ya da metnini ve konuşmacısını değiştir.</p>${[['Uzun tanıtımlar', 'Okulu baştan sona anlatır, her biri beş dakikadan uzun. Akıllı tahtaya göre yatay açılır.', true], ['Kısa videolar', 'Yarım dakika ile bir dakika arası, telefona göre dikey açılır.', false]].map(([b, a, uz]) => `<h3>${b}</h3><p class="kucuk">${a}</p><div class="sablonlar">${TANITIM.map((q, n) => !!q.uzun !== uz ? '' : `<button data-n="${n}"><canvas></canvas><b>${n + 1}. ${q.ad}${this.deg[n] && Object.keys(this.deg[n]).length ? ' (değiştirildi)' : ''}</b><small>${q.acik}</small><small>${this.konusanlar(n).map(k => KISILER[k].ad).join(' ve ')}, ${this.sureYaz(n)}</small></button>`).join('')}</div>`).join('')}`;
      P.querySelectorAll('.sablonlar button').forEach(b => { const q = TANITIM[b.dataset.n], S_ = BASLIK[q.kapak[0]][1]; F.baslikResmi(b.firstElementChild, 320, 180, q.kapak[0], q.kapak[1], q.renk, q.renk2, { boy:S_.boy * 1.3, sus:['bant', 'konum'].includes(S_.sus) ? 'yok' : S_.sus, renk2:['zarif', 'imza', 'buyuk'].includes(q.kapak[0]) ? q.renk2 : S_.renk2 }); }); P.querySelectorAll('.sablonlar').forEach(l => l.onclick = o => { const b = o.target.closest('button'); if (b) this.ac(+b.dataset.n); }); return;
    }
    const T = TANITIM[i], l = F.f.klipler; P.innerHTML = `<div class="fbas"><div class="sira"><button id="tnGeri">← Bütün videolar</button></div><div class="sira"><button class="ana" id="izle">Filmi izle</button><button id="video">Videoyu kaydet</button></div><div class="fzaman"><input type="range" id="izSure" min="0" max="1000" step="1" value="0" aria-label="Videodaki yer"><span id="izYazi"></span></div></div>
      <h2>${T.ad}</h2><p>${T.acik}.</p><label class="alan">Boyut<select id="tnB">${Object.entries(FORMAT).map(([k, x]) => `<option value="${k}"${k === bicim ? ' selected' : ''}>${x.ad}</option>`).join('')}</select></label>
      <h3>Konuşmalar</h3><p class="kucuk">Metni ya da konuşmacıyı değiştirirsen o sahne yeniden seslendirilir. İlk seslendirmede ses modeli yüklenir.</p>
      ${T.s.map((_, n) => { const s = this.soz(i, n), d = this.deg[i]?.[n]; return `<div class="tnS" data-n="${n}"><div class="tnU"><b>${n + 1}. ${kac(l[n].ad)}</b><button data-git="${n}">Buradan izle</button></div><label class="alan">Konuşmacı<select data-kim="${n}">${KISI_LISTE.sunucu().map(([a, q]) => `<optgroup label="${a}">${q.map(x => `<option value="${x}"${x === s.kim ? ' selected' : ''}>${KISILER[x].ad}</option>`).join('')}</optgroup>`).join('')}</select></label><textarea data-metin="${n}" rows="3" maxlength="600" aria-label="${n + 1}. sahnenin metni">${kac(s.metin)}</textarea>${d ? `<button data-eski="${n}">Bu sahneyi eski hâline döndür</button>` : ''}</div>`; }).join('')}
      <h3>Daha çok değişiklik</h3><p class="kucuk">Çekimler, yazılar, müzik, renkler, sahne sırası ve konuşmacının yeri Film bölümünde değişir.</p><div class="sira"><button id="tnF">Film bölümünde düzenle</button>${this.deg[i] ? '<button id="tnE">Videoyu ilk hâline döndür</button>' : ''}</div>`;
    const yenile = n => { const T0 = n === undefined ? 1.8 : 0, kay = P.scrollTop; if (oynatim) F.durdur(); this.kur(i); this.ciz(); P.scrollTop = kay; F.git(n === undefined ? T0 : F.basi(F.f.klipler[n].id) + 1.4); }, yaz = (n, o) => { const [, , kim, metin] = T.s[n], d = { ...this.deg[i]?.[n], ...o }; if (d.kim === kim) delete d.kim; if (!d.metin || d.metin === metin) delete d.metin; this.deg[i] ??= {}; if (Object.keys(d).length) this.deg[i][n] = d; else delete this.deg[i][n]; if (!Object.keys(this.deg[i]).length) delete this.deg[i]; this.sakla(); yenile(n); };
    $('#tnGeri').onclick = () => this.liste(); $('#izle').onclick = () => F.izle(); $('#video').onclick = () => F.videoYap(); const z = $('#izSure'); z.oninput = () => { F.surukle = true; if (oynatim && !oynatim.durgun) F.duraklat(); F.git(z.value / 1000 * F.sure()); }; z.onchange = () => { F.surukle = false; };
    $('#tnB').onchange = o => { bicim = o.target.value; yenile(); kadrajla(); }; $('#tnF').onclick = () => this.filme(); const e = $('#tnE'); if (e) e.onclick = () => { const y = this.deg[i]; delete this.deg[i]; this.sakla(); yenile(); mesaj('Video ilk hâline döndü.', 'Geri al', () => { this.deg[i] = y; this.sakla(); yenile(); }); };
    P.onchange = o => { const d = o.target.dataset; if (d.kim !== undefined) yaz(+d.kim, { kim:o.target.value }); if (d.metin !== undefined) yaz(+d.metin, { metin:o.target.value.trim() }); };
    P.onclick = async o => { const d = o.target.dataset; if (d.git !== undefined) { if (oynatim && !oynatim.durgun) F.duraklat(); F.git(F.basi(F.f.klipler[+d.git].id)); F.izle(); } if (d.eski !== undefined) { const n = +d.eski, y = this.deg[i]?.[n]; delete this.deg[i][n]; if (!Object.keys(this.deg[i]).length) delete this.deg[i]; this.sakla(); yenile(n); mesaj('Sahne eski hâline döndü.', 'Geri al', () => { (this.deg[i] ??= {})[n] = y; this.sakla(); yenile(n); }); } }; F.dugme(); F.zamanYaz();
  },
  sureYaz(i) { let t = 0; TANITIM[i].s.forEach((s, n) => { const h = window.TANITIM_PLAN?.[`t${i + 1}-${n + 1}`]; t += Math.max(s[1], (h?.s || 0) + (TANITIM[i].uzun ? 1.8 : 1.2)); }); return t < 100 ? `yaklaşık ${Math.round(t)} saniye` : `${Math.floor(t / 60)} dakika ${Math.round(t % 60)} saniye`; },
  /* videoyu Film bölümüne taşır; oradaki yarım film "Filmlerim"e saklanır */
  filme() { const F = this.F; if (!admin.izinli('film')) return admin.ac('film'); if (oynatim) F.durdur(); const { gecici, ...f } = F.f; F.f = this.eski; if (F.f.klipler.length && !F.f.kayitli) F.filmSakla(true); F.f = this.eski = f; F.sec = f.klipler[0].id; F.sek = 'sahne'; F.boz(); for (const k of f.klipler) k.kucuk = F.kucukResim(k); F.sakla(); bolumAc('film'); mesaj('Video Film bölümünde açıldı. İstediğin sahneyi değiştirebilirsin.'); } };
