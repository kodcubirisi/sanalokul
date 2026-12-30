/* Oryantiringin durak yerleri ve hazır 10 parkuru. Admin "Parkurlar" bölümünden birini etkin yapar; ziyaretçi yalnız onu görür.
   ZYER: [ad, x, yerden yükseklik, z, katın zemini]. Parkurda: son zarftan öncekilerin her birinde soru, son zarfta parola vardır.
   Durak: [yer, ipucu, soru, doğru, yanlış, yanlış, yanlış]; son durakta yalnız yer ve ipucu. */
const ZYER = {
  masa:['Giriş masası', 6.9, 1.28, 6.95, 0], pusula:['Yerdeki pusula', 9.7, 1.3, 2.2, 0], ata:['Atatürk köşesi', 6.25, 1.4, 3.7, 0], merdiven:['Hoşgeldiniz merdiveni', 9.78, 1.28, -2.85, 0], atik:['Sıfır atık kutuları', 12.2, 1.4, -2.45, 0], kantin:['Kantin tezgâhı', 15.9, 1.3, 7, 0], besmele:['Besmele panosu', 1.25, 1.3, 1.3, 0], besd:['5-D kapısı', 5.7, 1.4, -1.3, 0], sinif:['5-D sınıfının içi', 4.45, 1.25, -5, 0], koridor:['Sol koridorun sonu', -4.6, 1.3, .9, 0],
  matematik:['Matematik merdiveni', 12.45, 1.3, -6.9, SAHAN], istanbul:['İstanbul panosu', 7.85, 1.45, 1.3, KOT], kelime:['Kelime merdiveni', 9.78, 1.28, -2.85, KOT], plan:['Yerleşim planı', 7.2, 1.25, -2.1, KOT], fen:['Fen laboratuvarı', 9.55, 1.06, 4.4, KOT], esma:['Esmaül Hüsna', 1.2, 1.2, -1.3, KOT], sekizc:['8-C kapısı', 15.2, 1.4, 1.3, KOT], sergi:['Resim sergisi', -12.3, 1.35, .1, KOT], mudur:['Müdür odasının kapısı', -16.1, 1.4, .95, KOT], bekleme:['Bekleme yeri', -17.4, 1.15, 1.8, KOT], ogretmen:['Öğretmenler odasının kapısı', -21.1, 1.4, .95, KOT], cay:['Çay ocağı', -21.1, 1.3, -.3, KOT],
  vatan:['Vatan Size Minnettardır panosu', 9.6, 1.35, .6, 2 * KOT], rehber:['Rehberlik Servisi', 10.5, 1.2, 3.4, 2 * KOT], yedid:['2. kat, sol koridorun sonu', -13, 1.3, 0, 2 * KOT], fenmer:['Fen merdiveni', 9.8, 1.3, -7.2, 2 * KOT + SAHAN],
  muzik:['Müzik sınıfının kapısı', 11.3, 1.4, .85, 3 * KOT], ucuncu:['3. kat koridoru', -10.3, 1.4, 1.4, 3 * KOT], bilisim:['Bilişim sınıfı', -18.725, 1.02, 3.55, 3 * KOT], kutuphane:['Kütüphane', -25.2, .98, -4.4, 3 * KOT],
  toplanma:['Toplanma yeri', -4.05, 1.4, .75, ENUST], salonKapi:['Sahne önündeki perdeli geçit', 11.7, 1.5, 6.85, ENUST], salon:['Konferans salonu kürsüsü', 14.6, 1.5, -2.85, SALON.sahne], mescit:['Mescit', -2.9, 1.2, -1.4, -KOT] };
const ORY_HAZIR = [
  ['Okulu Keşfet', 'Okulu tanıyalım', 'PUSULA', [
    ['merdiven', 'Kapıdan gir, dümdüz yürü. Okulun sana ilk sözünü bir basamak söyler.', 'En alttaki kırmızı basamakta ne yazıyor?', 'Hoşgeldiniz', 'Güle güle', 'İyi dersler', 'Sessiz olalım'],
    ['atik', 'Dört renkli kardeşiz, yan yana dururuz. Kâğıdı, camı, metali, plastiği bize ver.', 'Boş cam şişe hangi renk kutuya atılır?', 'Yeşil', 'Mavi', 'Sarı', 'Gri'],
    ['kantin', 'Teneffüste en kalabalık yer benim. Karnı acıkan bana koşar.', 'Simit 15 lira, ayran 10 lira. 2 simit ve 1 ayran kaç lira eder?', '40', '25', '35', '50'],
    ['matematik', 'Üst kata çıkarken matematik çalışırsın. Merdivenin ortasındaki düzlükte dur.', '2³ · 2⁵ işleminin sonucu hangisidir?', '2⁸', '2¹⁵', '4⁸', '2²'],
    ['istanbul', 'Koca bir şehri tek panoya sığdırdım. Fatih’in yadigârıyım.', 'Panodaki asma köprü nerenin üstünden geçer?', 'İstanbul Boğazı', 'Çanakkale Boğazı', 'Haliç', 'Tuna Nehri'],
    ['kelime', 'Bende her sözün bir doğrusu, bir de yanlışı var. Bir kat daha yukarı çıkarım.', 'Hangisi doğru yazılmıştır?', 'yalnız', 'yanlız', 'yalınız', 'yannız'],
    ['bilisim', 'Perdelerim lacivert, masalarım bilgisayar dolu. Son zarf öğretmenin masasında.']]],
  ['Doğa Dedektifleri', 'Çevre ve sıfır atık', 'DOĞAMIZ', [
    ['pusula', 'Kapıdan gir, ayağının altına bak. Yolunu şaşıran bana sorar.', 'Hangi davranış elektrik tasarrufu sağlar?', 'Boş sınıfın ışığını kapatmak', 'Gündüz lambayı yakmak', 'Buzdolabını açık bırakmak', 'Televizyonu açık unutmak'],
    ['atik', 'Çöp sanma, içimizde hazine var. Dört renk, yan yana bekleriz.', 'Gazete ve defter yaprakları hangi renk kutuya atılır?', 'Mavi', 'Sarı', 'Yeşil', 'Gri'],
    ['kantin', 'Zilin sesiyle dolar, yine zilin sesiyle boşalırım. Simidin, ayranın yeri benim.', 'Su içerken çevre için en iyisi hangisidir?', 'Kendi mataranı kullanmak', 'Her gün yeni pet şişe almak', 'Tek kullanımlık bardak almak', 'Yarım şişeyi atmak'],
    ['sergi', 'Birinci kattayım. Duvara asılmadım, üç ayak üstünde duruyorum. Renklerimi öğrenciler sürdü.', 'Hangisi yenilenebilir enerji kaynağıdır?', 'Rüzgâr', 'Kömür', 'Petrol', 'Doğal gaz'],
    ['cay', 'Koridorun ucundan kokum gelir, kazanım durmadan tüter. Beni burnunla bul.', 'Bitkiler besin yaparken havadan hangi gazı alır?', 'Karbondioksit', 'Oksijen', 'Azot', 'Helyum'],
    ['muzik', 'Üçüncü kata çık. Kapımın ardında notalar yaşar.', 'Hangisi doğada en uzun sürede yok olur?', 'Cam şişe', 'Elma kabuğu', 'Gazete', 'Kuru yaprak'],
    ['kutuphane', 'Raflarımda bir orman dolusu kâğıt var. Üçüncü katın en ucunda, sessizce gel.']]],
  ['Sayı Avcıları', 'Matematik', 'GEOMETRİ', [
    ['merdiven', 'Kapının tam karşısındayım. Beni saya saya çıkarsın.', '5 ile 8’in en küçük ortak katı kaçtır?', '40', '13', '20', '80'],
    ['kantin', 'Sıram uzun, hesabım kısa. Parasını veren karnını doyurur.', 'Tost 45 lira, ayran 15 lira. 100 lira veren kaç lira para üstü alır?', '40', '35', '45', '60'],
    ['besd', 'Bir elin parmakları kadar bir sayı, yanında alfabenin beşinci harfi. O kapının önündeyim.', 'Bir üçgenin iç açılarının toplamı kaç derecedir?', '180', '90', '270', '360'],
    ['matematik', 'İki kat arasında soluklanacağın düzlükteyim. Basamaklarım işlem dolu.', '12’nin karesi kaçtır?', '144', '24', '122', '124'],
    ['fen', 'Ölçmeden konuşmam, denemeden inanmam. Birinci kattaki laboratuvarım.', '2,5 litre kaç mililitredir?', '2500', '25', '250', '25000'],
    ['yedid', 'İkinci kata çık, sola dön ve yol bitene kadar yürü.', 'Bir sayının %20’si 14 ise bu sayı kaçtır?', '70', '28', '34', '280'],
    ['muzik', 'Yarım nota, çeyrek nota… Kesirler bende şarkı olur. Üçüncü kattaki kapımda bekliyorum.']]],
  ['Bilim Yolculuğu', 'Fen bilimleri', 'YERÇEKİMİ', [
    ['pusula', 'Girişte yerdeyim ama göğe bakanlara da yön gösteririm.', 'Pusulanın iğnesi neden hep aynı yönü gösterir?', 'Dünya’nın manyetik alanı yüzünden', 'Rüzgâr estiği için', 'Güneş ısıttığı için', 'İğne ağır olduğu için'],
    ['atik', 'Ayrıştırmayı severim. Her madde kendi renginde yatar.', 'Mıknatıs hangisini çeker?', 'Demir çivi', 'Cam bardak', 'Plastik kaşık', 'Kâğıt'],
    ['istanbul', 'Koca şehir duvara sığar mı? Birinci kata çık da gör.', 'Güneş’e en yakın gezegen hangisidir?', 'Merkür', 'Venüs', 'Mars', 'Dünya'],
    ['fen', 'Merak edilen bende sorulmakla kalmaz, denenir. Birinci katta, merdivenin karşısındayım.', 'Saf su deniz seviyesinde kaç derecede kaynar?', '100', '0', '50', '150'],
    ['fenmer', 'Kuvvet, asit, baz… Basamaklarım seni ikinci kattan üçüncüye çalıştıra çalıştıra çıkarır. Ortadaki düzlükte dur.', 'Şimşeği gök gürültüsünden önce görürüz. Neden?', 'Işık sesten hızlıdır', 'Ses ışıktan hızlıdır', 'Bulutlar sesi yutar', 'Gürültü sonra oluşur'],
    ['ucuncu', 'Üçüncü katta uzun bir yol gibiyim. Bir ucumda merdiven, öbür ucumda kitaplar var.', 'Kanı bütün vücuda pompalayan organ hangisidir?', 'Kalp', 'Akciğer', 'Böbrek', 'Karaciğer'],
    ['toplanma', 'Kemerli çatının hemen altındayım. Gösteriden önce herkes bende birikir.']]],
  ['Söz Ustaları', 'Türkçe', 'DEYİMLER', [
    ['masa', 'Kapıdan girince solda, camın ardındayım. Misafirler önce bana uğrar.', '“Etekleri zil çalmak” ne demektir?', 'Çok sevinmek', 'Çok yorulmak', 'Geç kalmak', 'Kızmak'],
    ['ata', 'Marşımız da Gençliğe Hitabe de bende yazılı. Girişte, sol duvardayım.', 'İstiklal Marşı’mızın şairi kimdir?', 'Mehmet Akif Ersoy', 'Yahya Kemal Beyatlı', 'Namık Kemal', 'Orhan Veli Kanık'],
    ['besd', 'Zemin katta sola dön. Beşinci sınıflardan birinin kapısındayım.', '“Kitap” sözcüğü “-ı” ekini alınca nasıl yazılır?', 'kitabı', 'kitapı', 'kitapğı', 'kitabbı'],
    ['kelime', 'Yazarken takıldığın sözleri basamaklarımda bulursun. Birinci kattan yukarı çıkarım.', 'Hangisi doğru yazılmıştır?', 'herkes', 'herkez', 'her kes', 'herkeş'],
    ['vatan', 'İkinci kata çık. Önümden geçerken adımlar yavaşlar, vatan sana teşekkür eder.', '“Cömert” sözcüğünün zıt anlamlısı hangisidir?', 'cimri', 'zengin', 'yardımsever', 'çalışkan'],
    ['muzik', 'Söz bende ezgiye karışır. Üçüncü kattaki kapımı bul.', '“Damlaya damlaya göl olur” neyi öğütler?', 'Biriktirmeyi', 'Yüzmeyi', 'Acele etmeyi', 'Susmayı'],
    ['kutuphane', 'Binlerce hikâye raflarımda uyur. Uyandırmamak için fısıldayarak gel.']]],
  ['Dijital Kâşifler', 'Bilişim ve güvenli internet', 'GÜVENLİK', [
    ['merdiven', 'Okula ilk adımını attın, şimdi ilk basamağını bul.', 'Hangisi en güçlü paroladır?', 'M4vi-Kedi!72', '123456', 'sifrem', 'okul2026'],
    ['besd', 'Beş ve D yan yana. Kapımda dur, içeri girme.', 'İnternette tanımadığın biri adresini sorarsa ne yaparsın?', 'Söylemem, bir büyüğüme anlatırım', 'Hemen yazarım', 'Arkadaşımın adresini veririm', 'Okulun yolunu tarif ederim'],
    ['sekizc', 'Birinci katta sağ koridora dön. Sekizlerin C’si benim.', 'Hangisi çıktı birimidir?', 'Yazıcı', 'Klavye', 'Fare', 'Mikrofon'],
    ['sergi', 'Birinci katın sol koridorunda, resimler ayakta seni bekler.', 'İnternette bulduğun bir resmi ödevinde nasıl kullanırsın?', 'Sahibini ve kaynağını yazarak', 'Kendi adımı yazarak', 'İmzasını silerek', 'Kimseye söylemeden'],
    ['yedid', 'İkinci katta sola dön. Koridor nerede bitiyorsa ben oradayım.', '1 bayt kaç bittir?', '8', '2', '10', '100'],
    ['ucuncu', 'Üçüncü kattaki uzun koridordayım. Bilgisayarlara az kaldı.', '“Hediye kazandın, hemen tıkla!” yazan bir mesaj geldi. Ne yaparsın?', 'Tıklamam, silerim', 'Hemen tıklarım', 'Bütün sınıfa yollarım', 'Şifremi yazarım'],
    ['bilisim', 'Klavyelerin tıkırtısı benden gelir. Son zarf öğretmenin masasında.']]],
  ['İyilik Yolu', 'Değerlerimiz', 'MERHAMET', [
    ['masa', 'Misafire ilk selam benim yanımda verilir. Kapıdan gir, sola bak.', 'Okulda yolunu arayan bir misafir gördün. Ne yaparsın?', 'Selam verip yardım ederim', 'Görmezden gelirim', 'Güler geçerim', 'Uzaktan izlerim'],
    ['besmele', 'Her hayırlı işin başındayım. Zemin katta, sol koridorda duvardayım.', 'Besmelede Allah’ın hangi iki ismi geçer?', 'Rahmân ve Rahîm', 'Melik ve Kuddûs', 'Alîm ve Hakîm', 'Gafûr ve Şekûr'],
    ['kantin', 'Sabrın en çok sınandığı sıra benim önümde olur.', 'Sıraya sonradan gelen kişi ne yapmalıdır?', 'Sıranın sonuna geçmeli', 'Öne geçmeli', 'Arkadaşının yanına sokulmalı', 'Herkesi itmeli'],
    ['esma', 'Doksan dokuz güzel isim bende buluşur. Birinci kattayım.', '“Esmaül Hüsna” ne demektir?', 'En güzel isimler', 'En uzun dualar', 'Kutsal yerler', 'Güzel ahlak'],
    ['cay', 'Yorulana bir bardak sıcaklık sunarım. Birinci katta, koridorun en ucundayım.', 'Arkadaşın yemeğini evde unutmuş. En güzel davranış hangisidir?', 'Yemeğimi paylaşmak', 'Ona gülmek', 'Hiç konuşmamak', 'Uzakta yemek'],
    ['rehber', 'Derdi olana da hedefi olana da kapım açık. İkinci kattayım.', 'Teneffüste hep yalnız kalan bir arkadaşın var. Ne yaparsın?', 'Yanına gidip oyuna çağırırım', 'Ona lakap takarım', 'Başkalarına anlatırım', 'Fark etmem'],
    ['mescit', 'En alt kata in. Sessizliğim huzur verir, halım kırmızıdır.']]],
  ['Anadolu Turu', 'Türkiye’yi tanıyalım', 'ANADOLU', [
    ['pusula', 'Yola çıkmadan önce yönünü bul. Girişte, yerdeyim.', 'Güneş hangi yönden doğar?', 'Doğu', 'Batı', 'Kuzey', 'Güney'],
    ['koridor', 'Zemin katta sola dön, yol bitene kadar yürü.', 'Türkiye’nin başkenti neresidir?', 'Ankara', 'İstanbul', 'İzmir', 'Bursa'],
    ['kantin', 'Yolcunun karnı acıkır. Zemin katın sağında mola ver.', 'Ülkemizde çay en çok hangi ilde yetişir?', 'Rize', 'Konya', 'Adana', 'Edirne'],
    ['istanbul', 'İki kıtalı şehir birinci katta seni bekliyor.', 'İstanbul hangi iki kıtayı birleştirir?', 'Asya ve Avrupa', 'Asya ve Afrika', 'Avrupa ve Afrika', 'Avrupa ve Amerika'],
    ['fenmer', 'Dağa tırmanır gibi çık. İkinci katla üçüncü kat arasındaki düzlükteyim.', 'Türkiye’nin en yüksek dağı hangisidir?', 'Ağrı Dağı', 'Uludağ', 'Erciyes Dağı', 'Nemrut Dağı'],
    ['ucuncu', 'Üçüncü katın uzun yolunda, durup soluklanacağın yerdeyim.', 'Peribacalarıyla ünlü Göreme hangi ilimizdedir?', 'Nevşehir', 'Antalya', 'Trabzon', 'Van'],
    ['toplanma', 'Yolculuk zirvede biter. Okulun en üst katında kalabalıklar bende buluşur.']]],
  ['Sağlıklı Adımlar', 'Spor ve sağlıklı yaşam', 'OLİMPİYAT', [
    ['merdiven', 'Asansör arama, spor benimle başlar. Girişin tam karşısındayım.', 'Merdiven çıkarken en çok hangi kaslarımız çalışır?', 'Bacak kasları', 'Yüz kasları', 'El kasları', 'Boyun kasları'],
    ['kantin', 'Enerjini benden alırsın ama ne seçtiğine dikkat et.', 'Hangisi daha sağlıklı bir ara öğündür?', 'Elma ve ceviz', 'Cips', 'Gazlı içecek', 'Şekerleme'],
    ['koridor', 'Zemin kattaki sol koridorda ip göğüslenen yer gibiyim, en sondayım. Koşma, hızlı yürü.', 'Spordan önce neden ısınırız?', 'Sakatlanmamak için', 'Terlememek için', 'Uykumuz gelsin diye', 'Acıkmak için'],
    ['sekizc', 'Birinci kata tırman, sağa dön. Sekizinci sınıfların C şubesinin kapısındayım.', 'Basketbolda bir takım sahada kaç oyuncuyla oynar?', '5', '6', '7', '11'],
    ['rehber', 'Bedenin kadar içini de dinleyen bir oda. İkinci katta, merdivenin karşısında.', 'Voleybolda bir takım sahada kaç oyuncuyla oynar?', '6', '5', '7', '11'],
    ['fenmer', 'İkinci kattan yukarı çıkarken nefeslen. Ortadaki düzlükteyim.', 'Nabız neyi gösterir?', 'Kalbin bir dakikada kaç kez attığını', 'Boyumuzun kaç santim olduğunu', 'Ne kadar uyuduğumuzu', 'Kaç adım attığımızı'],
    ['ucuncu', 'Son düzlük! Üçüncü katın uzun koridorunda bitiş çizgin benim.']]],
  ['Cumhuriyet İzleri', 'Millî bayramlar ve Atatürk', 'CUMHURİYET', [
    ['ata', 'Kapıdan gir, sola bak. Bu köşenin adı onun adıdır.', 'Cumhuriyet hangi yıl ilan edildi?', '1923', '1919', '1920', '1938'],
    ['besd', 'Bayramda en çok şiiri küçükler okur. Beşlerin D şubesinin kapısındayım.', '23 Nisan hangi bayramdır?', 'Ulusal Egemenlik ve Çocuk Bayramı', 'Cumhuriyet Bayramı', 'Zafer Bayramı', 'Öğretmenler Günü'],
    ['mudur', 'Okulun kaptanı bu kapının ardında oturur. Birinci katta, sol koridordayım.', 'Mustafa Kemal Samsun’a hangi tarihte çıktı?', '19 Mayıs 1919', '23 Nisan 1920', '30 Ağustos 1922', '29 Ekim 1923'],
    ['ogretmen', 'Dersler önce bu kapının ardında hazırlanır. Birinci katta, sol koridorun ucundayım.', 'Başöğretmen unvanı kime verilmiştir?', 'Mustafa Kemal Atatürk', 'İsmet İnönü', 'Kâzım Karabekir', 'Fevzi Çakmak'],
    ['vatan', 'İkinci kattayım. Kahramanlara teşekkür eden bir panoyum.', '30 Ağustos hangi bayramdır?', 'Zafer Bayramı', 'Cumhuriyet Bayramı', 'Gençlik ve Spor Bayramı', 'Çocuk Bayramı'],
    ['muzik', 'Marşlar en çok benim kapımın ardında söylenir. Üçüncü kattayım.', 'İstiklal Marşı’mızın bestecisi kimdir?', 'Osman Zeki Üngör', 'Cemal Reşit Rey', 'Ahmet Adnan Saygun', 'Ulvi Cemal Erkin'],
    ['salon', 'En üst katta, perdenin önünde nutuk atılan yeri bul. Kürsü seni bekliyor.']]]
].map(([ad, konu, parola, n], i) => ({ id:'h' + (i + 1), ad, konu, parola, noktalar:n.map(([yer, ipucu, soru = '', dogru = '', ...yanlis]) => ({ yer, ipucu, soru, dogru, yanlis })) }));
