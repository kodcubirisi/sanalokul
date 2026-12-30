# Okulumuz 3 boyutlu

Çavuşoğlu İsmail Yeşilyurt İmam Hatip Ortaokulu'nun etkileşimli 3 boyutlu modeli ve film stüdyosu.
Kurulum gerektirmez: `index.html` çift tıklanınca internetsiz de açılır (yalnız sesli anlatım ilk kullanımda internet ister). En iyi sonuç Chrome ya da Edge ile alınır.

## Bölümler
- **Gez:** döndür, yakınlaş, hazır açılar, gündüz/akşam/gece
- **İçeri gir:** ana kapıdan girip giriş katında yürü, merdivenden 1. kata çık, Fen laboratuvarına, 3. kattaki bilişim sınıfına ve kütüphaneye, sağ yangın merdiveniyle 4. kattaki konferans salonuna ve en alttaki mescide git. Sürükle: bak. Yere dokun, ok tuşları ya da W A S D: yürü. Alttaki düğmeler: durağa git
- **Öğrenci ol:** kız, başörtülü kız ya da erkek öğrenci seç; bahçede ve bütün katlarda onun gözünden ya da arkasından yürü. Çubuk, ok tuşları ya da W A S D: yürü. Sürükle: bak. Oyun parkında kaydıraktan kay, salıncakta sallan; konferans salonunda ve 5-D sınıfında oturmak için düğmeye, koltuğa ya da E tuşuna bas
- **Drone:** elle (çubuklar; W A S D, oklar, E yukarı, Q aşağı) ya da haritada çizilen rotayla uçar, ana kapıdan girip katlara ve bilişim sınıfına çıkar. Üç kamera: drone kamerası, drone'u izle, kumandalı öğrencinin yanı. Uçuş klip olur; “Otomatik montaj” aynı uçuşu üç kameradan kurgular
- **Oryantiring:** okulun içinde zarf arama, sorular ve parola; süre ve parkur parkur sıralama. Hangi parkurun görüneceğini admin seçer
- **Okul turu:** kata tıkla, sınıfları gör, aradığın yere giriş kapısından yürü
- **Tatbikat:** deprem ve yangın; sınıf, merdiven ve toplanma alanı seçilir, sınıfın yolu kaydedilir
- **Tasarla:** duvar, çatı, pencere boyama; ağaç, bank, güneş paneli ve başka nesneler ekleme
- **Kodla:** blok ya da yazılı komutla bahçede 6, okulun içinde 5 görev (çay, danışma robotu, çizgi izleyen robot, dans gösterisi, kayıp kalem) ve serbest çalışma; her görevde 3 ipucu, doğru cevap ve sesli animasyonlu ders
- **Canlı bahçe ve hava:** teneffüs zili (öğrenciler bahçeye çıkar), arabalar, servisler, yayalar; kar, yağmur, fırtına (şimşekli), karlı ve güneşli, sonbahar ya da kendiliğinden değişen hava; karda mont, bot, kartopu, buzda kayma, kardan adam, yağmurda şemsiye; rüzgâr değişken, yok, az ya da sert (bayrak, yapraklar, kâğıtlar ve toz ona göre hareket eder); ortam sesleri (Ayarlar düğmesi)
- **Ayarlar ve ses:** saydam ayarlar paneli, 10 tema, üstte ses çubuğu ve sesi kapatma düğmesi (seçimler hatırlanır); tam ekran düğmesi, çıkmak için aynı düğme ya da Esc
- **Film:** hazır videolar (okul tanıtımı, kayıt daveti, etkinlik, bayram, anma, mezuniyet…) ya da kendi filmin; sahne ekle, sil, sırala; 25 yazı tipi, 19 hazır başlık, yazı hareketleri, 11 renk, 18 video efekti, 18 geçiş; cihazdan fotoğraf ve video; Reels, kare ya da yatay MP4
- **Seslendirme:** her sahnenin metni ayrı yazılır ve değiştirilir. Kadın sesi Ahenk, erkek sesi Piper (Fahrettin); kelime kelime parlayan altyazı
- **Sunucu (Film):** 10 kadın, 10 erkek, 10 kız ve 10 erkek öğrenci, ayrıca okul yönetimi. Ağzı okunan metne göre oynar; köşelere konur, sürüklenir, büyütülüp küçültülür
- **Röportaj (Film):** 10 okul muhabiri öğrenciye, öğretmene ya da okul yönetimine soru sorar. Sözler sırayla yazılır, tek ya da iki kameraman seçilir, mikrofondaki ad (Ciho Haber) değiştirilir; 10 hazır röportaj. Muhabir, konuk, arkadaki öğrenciler ve yer seçilebilir ya da rastgele gelir. Her mekânda birkaç nokta vardır; muhabir, konuk ve kamera yukarıdan görünüşte sürüklenir; meraklı öğrenciler sonradan kadraja girip arkada bakar ya da şakalaşır (noktalar `roportaj.js` içinde `ROP_NOKTA`)

- **Etkinlik:** öğrencilerin resim, afiş ve proje fotoğrafları 3. kat koridorunda sergilenir, dokununca büyür, altında adı ve sınıfı yazar. Konferans salonu izleyicilerle dolar, konuşmacı seçilir, perdede kendi fotoğraf ve slaytlarınız görünür

- **Dijital Sergi:** girişte tavandan asılı tema panosu ve müdür kapısının üstündeki yazı düzenlenir (yazı, yazı tipi, renk, büyüklük, pano). Ayrıca giriş holündeki ahşap panolar, yatay ya da dikey LED ekranlar ve müdür odasının önündeki şövaleler. Sayıları artar azalır, yerleri, açıları ve boyları değişir; panolara görsel, ekranlara görsel ve video konur, görseller büyütülüp döndürülür. Şövaledeki resmin altına öğrencinin adı, sınıfı ve eserin adı yazılır. Eserlerin önünde birer, ikişer, üçer öğrenci, öğretmen ve veli durur, bakar, konuşur, başka esere geçer (**Sergiyi gezenler** ile kapanır). Düzenleme admin girişiyle açılır, öteki ziyaretçiler yalnız gezer. **Siteye gönder** düğmesi sergiyi doğrudan GitHub deposuna yazar (aşağıda anlatıldı). İstersen **Dosya olarak kaydet (dijital-veri.js)** ile inen dosyayı `js/dijital-veri.js` yerine yükle; dosyaya sığmayan videolar ana klasördeki `medya` klasörüne konur
- **Okulumuzun Tanıtımı:** konuşmacılı yirmi hazır video. On tanesi kısadır, on tanesi okulu baştan sona anlatan, beş dakikadan uzun videolardır (kapıdan çatıya, kuş bakışı, yeni öğrencinin ilk günü, yarışma, veli rehberi, dört mevsim, sabahtan geceye, haber, A’dan Z’ye, okulun kendi ağzından); bunlar yatay açılır. Her birinin metni, konuşmacıları, çekimleri, renkleri ve müziği farklıdır; sesleri hazırdır, açar açmaz izlenir ve MP4 olarak kaydedilir. Metin ve konuşmacı bölümün içinde değişir, kalan her şey "Film bölümünde düzenle" ile. Değişen sahneyi uygulama yeniden seslendirir; bunun için `ahenk` ve `piper` klasörleri gerekir.
- **2. kat ve Rehberlik Servisi:** 1. kattan 2. kata merdiven, 2. kat koridoru, yarı açık kapısı ve kilidinde anahtarlarıyla Rehberlik odası fotoğraflara göre çizildi. "Doğrudan git" listesinde vardır.
- **Duyuru (yalnız admin):** site açılınca çıkan duyuru penceresi (başlık, yazı, görsel, YouTube videosu ya da başka bağlantı; yazı tipi, rengi, boyu; pencerenin yeri, genişliği, çerçevesi, saydamlığı; 3, 5, 10, 15 saniyede kapanma) ve bahçeye yazılan yazılar (el yazısı ve başka yazı tipleri, boy, renk, açı, yere yazılı ya da ayakta). **Siteye gönder** bunları `js/duyuru-veri.js` dosyasına yazar; bu dosya zip'te yoktur, ilk gönderişte oluşur.
- **Okul Gazetesi (yalnız admin):** gazete sayfası tasarlama (gazetenin adı; yazı tipi, rengi, boyu; 1-6 resim; resimlerin ve yazıların yeri ve boyu sürüklenerek değişir), site açılınca gösterme (ekrandaki yeri, eni, saydamlığı, kaç saniye sonra kaybolacağı), resim olarak kaydetme. “Siteye gönder” `js/gazete-veri.js` dosyasını yazar.
- **Parkurlar (yalnız admin):** oryantiringin 10 hazır parkurundan birini etkin yapma; durakları, ipuçlarını, soruları ve parolayı değiştirme; 3-12 zarflı kendi parkurunu kurma (durağı listeden ya da okulda yürüyerek seçerek); zarfları yazdırma. Ziyaretçi yalnız etkin parkuru görür. “Siteye gönder” `js/oryantiring-veri.js` dosyasını yazar.
- **Bilişim sınıfında ders:** on öğrenci ve bir öğretmen vardır. Monitörlerde ve dizüstülerde blok kodlama, yazılı kod, çizim, piksel çizim, robot tasarımı ve oyun yapımı canlı görünür; yerdeki pistte çizgi izleyen robot döner. Törende ve tatbikatta sınıf boşalır.
- **Kişilerin katılığı:** bahçede, koridorda ve sergide kimse kimsenin içinden geçmez; yürüyenler birbirine yol verir, duranın çevresinden dolaşır.
- **Müdür odası:** 1. katta, sağ yangın merdiveninin karşısında (1K-10). Kapıya yaklaşınca açılır; içi fotoğraflara göredir. Kamera ekranı ve toplu fotoğraflar çizimdir, gerçek görüntü ve kişi adı yoktur.
- **Öğretmenler odası:** 1. katta, müdür odasının yanında. Kapısı yarı açık durur, yaklaşınca açılır; büyük masanın üstü boştur. Dolap etiketleri ve panodaki kâğıtlar yazısızdır.
- **Çay ocağı:** 1. katın sol ucunda. Tezgâhın solunda buzdolabı, pencere tarafında üstünde iki demlik tüten bakır çay kazanı, pencere önünde çiçekler, alçak masa ve bordo sandalyeler vardır.
- **Birim çubuğu:** "İçeri gir"de alttaki saydam çubuk bütün birimleri katlarına göre, her katın içinde harf sırasıyla gösterir; oklarla, fareyle çekerek, tekerlekle ya da parmakla kayar. `js/dogrudan.js` içindeki `DGIT` listesine eklenen birim hem "Doğrudan git"te hem bu çubukta kendiliğinden çıkar.
- **Özel Etkinlik:** çatıda dik duran büyük yazı (yazı tipi, renk, boy, açı), havai fişek, ay yıldızlı balon uçuran çocuklar, konfeti topu, dilek fenerleri, ışık huzmeleri ve hazır kutlamalar (29 Ekim, 23 Nisan, 19 Mayıs…). Seçilenler **Siteye gönder** ile ana sayfada herkese gösterilir, aynı yerden kapatılır. Ayrıca helikopterle pankart (yazı ve renk seçilir), halatla inip bayrak sallayan askerler, uçaktan atılan güller ve çiçekler, ışıklı drone gösterisi (şekiller ve yazılar). Sesler açılıp kapanır, "Klip çek" ile filme ve sesi videoya girer; hazır çekimler Film bölümündedir

## Admin girişi ve başlıklar
Siteyi açan herkes yalnız işaretli başlıkları görür. **Admin girişi** ile bütün başlıklar açılır ve hangilerinin herkese görüneceği işaretlenir. **Herkes için kaydet** ile inen `basliklar.js` dosyasını `js/basliklar.js` yerine yükleyin. Bu bir perdedir, gerçek güvenlik değildir: dosyaları inceleyen biri kapalı bölümleri açabilir.

## GitHub Pages'te yayınlama
1. Bu klasörün **içindekileri** depoya yükleyin (`index.html` en üstte olmalı).
2. `piper/` klasörü erkek sesidir (30 MB, dört dosya). Bir kez yüklemek yeter; yüklenmezse erkek sesi ilk kullanımda internetten iner (63 MB) ve tarayıcıda saklanır.
3. **Settings → Pages → Deploy from a branch → main / (root)** seçip kaydedin.

## Okulunuza göre ayarlama
1. Kat planı okulun yangın tahliye planından alındı. Planda derslik adı olmadığı için derslikler numaralıdır; **Okul turu → Planı düzenle** ile sınıf adlarını yazın.
2. **Tatbikat** yolları da aynı plandaki oklardır (kırmızı: sol, yeşil: sağ yangın merdiveni). Toplanma alanını siz seçin; gerekirse bir sınıfın yolunu değiştirip kaydedin.
3. **Planı düzenle → plan.js olarak kaydet** ile inen dosyayı `js/plan.js` yerine yükleyin. Böylece bütün öğrenciler sizin planınızı görür.

4. **Dijital Sergi'yi siteye gönderme:** GitHub'da Settings, Developer settings, Personal access tokens, Fine-grained tokens bölümünden yalnız bu depoya izinli ve “Contents: Read and write” yetkili bir anahtar alın. Dijital Sergi'de **Siteye gönder** düğmesine basıp anahtarı yapıştırın. Site 1-2 dakika içinde güncellenir. Anahtar hiçbir dosyaya yazılmaz; ortak bilgisayarda “hatırla” kutusunu işaretlemeyin.
5. **Sergi ve slaytlar:** Etkinlik bölümünde **sergi-veri.js olarak kaydet** ile inen dosyayı `js/sergi-veri.js` yerine yükleyin. Öğrenci adları herkese açık olur; velinin izni yoksa yalnız adını ya da baş harflerini yazın.

## Görüntü kalitesi
Açılışta ve yeni bir yere girince yüzeyler parça parça hazırlanır (`hazirlik.js`); sayfa bu sırada donmaz.

Ayarlar bölümündeki **Görüntü kalitesi** Oto, En hızlı, Düşük, Orta ve Yüksek seçeneklerini içerir. Oto seçeneği cihaza göre başlar, zayıf ekran kartını kendisi tanır, görüntü ağırlaşırsa bir basamak iner. **En hızlı** eski bilgisayarlar içindir: görüntü biraz yumuşar, kenar yumuşatma kapanır. Akıllı tahta ve eski telefonlarda **Düşük**, film çekerken **Yüksek** önerilir.

## Dosyalar
`gorsel.js` yüzeyler: sıva, cam, asfalt, su, kar · `isik.js` gökyüzü ışığı, yansıma, gölge, ışık taşması, kalite ayarı · `mahalle.js` ağaç, çim, araç, elektrik direği, ev ayrıntıları

`tanitim.js` on tanıtım videosunun metinleri ve çekimleri · `tanitim-uzun.js` on uzun video · `tanitim-cekim.js` onların çekimleri · `tanitim/` hazır sesler (`t1.js` … `t20.js`) ve süreleri (`plan.js`, `plan-uzun.js`) · `kat2.js` 2. kat ve Rehberlik Servisi · `mudur.js` Müdür odası · `ogretmenler.js` Öğretmenler odası · `cayocagi.js` Çay ocağı · `araclar.js` okulun önüne park eden araçlar
`dijital.js` Dijital Sergi · `sergiyazi.js` tema panosu ve kapı üstü yazısı · `dijital-veri.js` serginin herkese görünen düzeni · `yayin.js` sergiyi ve duyuruyu siteye gönderme · `duyuru.js` açılış penceresi ve bahçe yazıları · `gazete.js` okul gazetesi · `oryparkur.js` oryantiringin yerleri ve hazır parkurları · `seyirci.js` sergiyi gezenler · `bilisim.js` bilişim sınıfındaki ders ve ekranları · `katilik.js` kişilerin birbirine yol vermesi · `admin.js` admin girişi · `basliklar.js` herkese görünen başlıklar · `ozelparca.js` çatı yazısı, havai fişek, balon, konfeti, fener, ışık · `ozelana.js` etkinliğin ana sayfada gösterilmesi · `ozel-veri.js` ana sayfadaki etkinlik (Siteye gönder yazar) · `suruculer.js` siyah araba, Toros ve Polo’nun sürücüleri · `ozel.js` helikopter, pankart, askerler, uçak · `isikli.js` drone gösterisi (şekiller `SEKIL` içinde) · `ozelbolum.js` Özel Etkinlik bölümü

`kisi.js` konuşan kişiler ve ağız hareketi (kişi listesi dosyanın başında) · `sunucu.js` videodaki sunucu · `roportaj.js` röportaj sahnesi (hazır metinler `ROP_SABLON` içinde) · `sinif.js` 5-D sınıfı · `mevsim.js` kış ve yağmur: giysiler, şemsiye, kar oyunları, şimşek · `takvim.js` özel gün tarihleri (Ramazan ve karne tarihleri burada) · `gunler.js` özel gün süsleri · `toren.js` bayrak töreni · `dogrudan.js` "İçeri gir"deki Doğrudan git listesi · `pano.js` girişteki elektronik duyuru panosu (`PANO_YAZI`) · `kapi.js` bahçe kapıları, ziyaretçiler ve geri dönüşüm aracı · `atik.js` sıfır atık oyunu · `veli.js` yeni veli turu · `hazir-ses.js` turun ve tören konuşmalarının hazır sesleri · `ruzgar.js` bayrak ve rüzgâr (sırası `RZ_SIRA` içinde)

`etkinlik.js` Etkinlik bölümü ve dolu salon · `sergi.js` sergi çerçeveleri (yerleri dosyanın başında) · `sergi-veri.js` asılan eserler ve slaytlar

`bina.js` bina · `cevre.js` bahçe, dört yollar, mahalle · `plan.js` kat planı · `dunya.js` sahne durumu, bina içi, yollar · `uygulama.js` kamera ve düğmeler · `tur.js` tur ve tatbikat · `tasarla.js` · `kodla.js`, `kodgorev.js` okul içi görevler, `kodsahne.js` görev sahnesi, `kodders.js` ipucu, cevap ve dersler (sesleri `kodses/` klasöründe) · `ses.js` hazır sesler · `film.js` klip, kurgu, video · `sablon.js` hazır videolar (metinler burada) · `yazi.js` yazı tipleri ve hareketleri · `efekt.js` renk, efekt, geçiş · `piper.js` erkek sesi · `three.min.js` (Three.js r160, MIT) · `mp4-muxer.js` (5.2.2, MIT)

`icmekan.js` giriş katının içi ve yürüyüş · `gezgin.js` "Öğrenci ol" bölümü · `odalar.js` kütüphane ve Fen laboratuvarı · `salon.js` konferans salonu · `katlar.js` 3. kat koridoru, sağ yangın merdiveni, toplanma yeri, yürüyüş yolları ve mescit (halı deseni `haliDokusu` içinde) · `ogrenci.js` öğrenciler, nöbetçi öğretmenler ve zil (ders ve teneffüs süreleri `otoZil` içinde) · `bahce.js` oyun parkı, üzüm asması ve gölgelik (yerleri dosyanın başındaki sayılarda) · `doku.js` içerideki panoların fotoğrafları · `drone.js` drone, uçuş, rota ve küçük ekran · `oryantiring.js` zarf oyunu · `ayarlar.js` temalar ve ses düzeyi · `canli.js` öğrenciler, araçlar, hava · `anlatim.js` Ahenk anlatımı ve ortam sesleri · ses modeli depoda durmaz, ilk seslendirmede internetten iner

Ses modeli ve motoru: **Ahenk Cep**, Özgür Güler (https://github.com/ozguradmin/ahenk-turkish-tts), model CC BY 4.0, kod Apache-2.0. Ses yapaydır. Model cihazda çalışır, yazılan metin internete gitmez. Model dosyaları (yaklaşık 26 MB) `hayalettiklerim/defter` deposundan iner; o depoyu silmeyin. Seslendirme internetsiz de çalışsın istenirse o depodaki `ahenk/yerel-motor.js`, `lib/ort/ort-wasm.gz.js` ve `models/m-*.js` dosyaları burada `ahenk/` adlı bir klasöre konur. onnxruntime-web: MIT.

Ölçüler fotoğraflardan göz kararı çıkarılmıştır. Giriş katı ve 1. kat içeriden çekilen fotoğraflara göre yapıldı; arka cephe ve öteki katların içi tahminidir.

Erkek sesi: **Piper** tr_TR-fahrettin-medium (rhasspy/piper-voices, MIT; veri kümesi CC0). Ses yapaydır, cihazda çalışır. Yazı tipleri `fonts/` klasöründedir, Google Fonts'un açık lisanslı (SIL OFL 1.1, Apache 2.0) yazı tipleridir.
