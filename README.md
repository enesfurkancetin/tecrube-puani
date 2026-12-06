# Tecrübe Puanı

Web Programlama (MBLP213) dersi dönem sonu projesi.

Tecrübe Puanı bir oyun inceleme sitesi. Her oyun için kendi incelememi, artı/eksi listesini, **Metacritic, IGN ve GameSpot puanlarını** ve **PC sistem gereksinimlerini** tek sayfada topladım. Amaç, bir oyunu almadan önce birkaç farklı siteyi gezmek yerine her şeyi tek yerden görebilmek.

**İsim:** Oyunlardaki XP'den (tecrübe puanı) geliyor; oyunlara tecrübemize göre puan veriyoruz. Tasarım da buna göre: mor-altın renkler, XP logosu ve kullanıcı seviyesi (XP) sistemi.

- **Canlı site:** https://enesfurkancetin.github.io/tecrube-puani/
- **GitHub deposu:** https://github.com/enesfurkancetin/tecrube-puani
- **Geliştirici:** [@enesfurkancetin](https://github.com/enesfurkancetin)

## Sayfalar

| Sayfa | Dosya | Açıklama |
|---|---|---|
| Ana Sayfa | `index.html` | Öne çıkan inceleme, son incelemeler; yan sütunda en yüksek puanlar ve favoriler |
| Oyunlar | `oyunlar.html` | Tüm oyunlar; tür ve etiket filtresi, arama ve sıralama |
| Oyun Detayı | `oyun.html?id=1` | Görsel galerisi, inceleme, kenarda puanlar, güncel fiyat, sistem gereksinimleri |
| Puanlama | `hakkimizda.html` | Puanların nasıl verildiği, renk skalası, SSS |
| Oyun Öner | `iletisim.html` | Doğrulamalı oyun öneri formu |
| Giriş / Kayıt | `giris.html` | Giriş yap ve kayıt ol sekmeleri, şifre gücü göstergesi, "beni hatırla" |
| Hesap Ayarları | `hesap.html` | Profil, şifre değiştirme, favoriler, şikayetlerim, hesap silme, çıkış |
| Şikayet / Destek | `sikayet.html` | Takip numaralı şikayet formu (misafir veya üye) |

## Kullanılan teknolojiler

- HTML5 (header, nav, main, section, article, aside, footer)
- CSS3 (harici `style.css`, Flexbox, Grid, media query, CSS değişkenleri, `@keyframes` animasyonları)
- Google Fonts (Barlow, Barlow Condensed)
- JavaScript (dizi ve nesnelerle oyun verisi, DOM, olaylar, URLSearchParams, form doğrulama, localStorage, fetch / async-await, Web Crypto API)
- CheapShark API (güncel oyun fiyatları)
- VS Code, Live Server, Git / GitHub Pages

## Özellikler

### Oyunlar ve puanlar
- Her oyunun kenarında 4 sitenin puanı; puanlar renklere ayrılıyor (yeşil 75+, sarı 50-74, kırmızı 0-49)
- Site adına (Metacritic, IGN, GameSpot) tıklanınca oyunun o sitedeki sayfası yeni sekmede açılıyor
- Oyun sayfasındaki etiketlere (ör. "Açık Dünya") tıklanınca aynı etiketli oyunlar listeleniyor (`oyunlar.html?etiket=...`)
- Tek bir `oyun.html` sayfası, adresteki `?id=` değerine göre farklı oyunu gösteriyor
- Minimum / önerilen PC sistem gereksinimleri tablosu
- Tür filtresi, oyun/geliştirici adına göre arama, puana/yıla/ada göre sıralama
- Favorilere ekleme (`localStorage`, sayfa yenilense de kalıyor)

### Görsel galerisi (Steam mağaza sayfası düzeninde)
- Her oyun için 5 oyun içi görüntü: büyük görsel, altında küçük resim şeridi, yanında kapak, özet ve oyun bilgileri
- Görüntüler 4 saniyede bir kendiliğinden değişiyor (`setInterval`); altındaki altın çubuk süreyi gösteriyor, fare üstüne gelince slayt duruyor
- Büyük görsele tıklanınca tam ekran açılıyor (ok tuşları ve Esc ile kontrol)
- CSS animasyonları: görüntü değişirken yumuşak belirme, küçük resimlerde ve kapaklarda üzerine gelince yakınlaşma, tam ekran pencerenin büyüyerek açılması. "Animasyonları azalt" ayarı açık olan kullanıcılarda animasyonlar kapanıyor

### Satın alma ve güncel fiyat
- Her oyunun satıldığı mağazalara (Steam, Epic Games, GOG) giden "Satın al" butonları; bağlantılar yeni sekmede açılıyor
- **API ile güncel fiyat:** Detay sayfası açılınca [CheapShark API](https://apidocs.cheapshark.com/)'sinden `fetch` ile Steam ve GOG fiyatı ve indirim oranı alınıp butonlara yazılıyor (ABD doları). Beklerken yükleniyor göstergesi dönüyor; API cevap vermezse (8 sn zaman aşımı) kullanıcıya mesaj gösteriliyor ve butonlar çalışmaya devam ediyor

### Hesap sistemi ve şikayetler

Site GitHub Pages'te sunucusuz çalıştığı için hesaplar gerçek bir veritabanında değil, **tarayıcının `localStorage` alanında** tutulur (ders projesi kapsamında bir simülasyondur).

- **Kayıt ol:** ad soyad, kullanıcı adı, e-posta, şifre ve şifre tekrarı; aynı kullanıcı adı / e-postayla ikinci hesap açılamaz. Şifre gücü göstergesi var.
- **Şifreler düz metin saklanmaz:** tarayıcının Web Crypto API'si ile SHA-256 özeti alınıp kaydedilir.
- **Giriş yap:** e-posta veya kullanıcı adıyla. "Beni hatırla" seçiliyse `localStorage`, değilse `sessionStorage` kullanılır (sekme kapanınca oturum biter).
- **Üst menü:** giriş yapınca isim ve açılır menü (Hesap ayarları, Favorilerim, Şikayetlerim, Şikayet / Destek, Çıkış yap).
- **Hesap ayarları:** profil bilgilerini ve şifreyi değiştirme (eski şifre doğrulanır), favorileri kaldırma, şikayetleri görme / geri çekme, şifreyle onaylı hesap silme, çıkış. Giriş yapmadan açılmaz.
- **Kullanıcı seviyesi (XP):** hesap açmak +100, favori eklemek +25, şikayet göndermek +40 XP kazandırır; her 150 XP'de seviye atlanır (Çaylak → Oyuncu → Tecrübeli → Usta → Efsane). Seviye, üst menüdeki kullanıcı butonunda küçük bir rozet ("Sv 2") olarak, ayrıntısı kullanıcı menüsünde ve hesap sayfasında görünür. Favoriler her kullanıcı için ayrı saklanır.
- **Şikayet / Destek:** konu, ilgili oyun, başlık, açıklama ve e-posta; her şikayete `XP-1001` gibi takip numarası verilir. Oyun sayfasındaki "Bildir" bağlantısı formu o oyun seçili açar.

### Diğer
- **Kaydırma çubuğu:** Menünün altındaki ince altın çubuk sayfa aşağı kaydırıldıkça dolar (en üstte %0, en altta %100).
- **Karanlık mod:** Üst menüdeki ay/güneş düğmesiyle tema değişiyor; seçim `localStorage`'da saklanıyor.
- **Mobil uyum:** hamburger menü, puanların kartın altına inmesi, tek sütun düzen.
- **Lighthouse:** Erişilebilirlik ve SEO tüm sayfalarda 100.

## Klasör yapısı

```
tecrube-puani/
├── index.html
├── oyunlar.html
├── oyun.html
├── hakkimizda.html
├── iletisim.html
├── giris.html
├── hesap.html
├── sikayet.html
├── css/
│   └── style.css
├── js/
│   ├── data.js       (8 oyunun verisi)
│   ├── script.js     (ortak kodlar ve yardımcı fonksiyonlar)
│   ├── oturum.js     (kayıt, giriş, çıkış, XP seviyesi, üst menüdeki kullanıcı alanı)
│   ├── giris.js
│   ├── hesap.js
│   ├── sikayet.js
│   ├── anasayfa.js
│   ├── oyunlar.js    (tür / etiket filtresi, arama, sıralama)
│   ├── oyun.js       (detay sayfası, galeri, fiyat API'si, favoriler)
│   └── form.js       (oyun öneri formu doğrulama)
└── images/
    ├── logo.svg
    ├── ekran/        (README ve rapor için site ekran görüntüleri)
    └── oyunlar/      (oyun kapakları ve oyun içi görüntüler)
```

## Ekran görüntüleri

![Ana sayfa](images/ekran/anasayfa-masaustu.png)

![Oyun detay sayfası](images/ekran/oyun-masaustu.png)

<img src="images/ekran/oyun-mobil.png" alt="Mobil görünüm" width="260">

## Karşılaştığım zorluklar

- Her oyun için ayrı HTML sayfası yazmak yerine tek bir `oyun.html` kullanmak istedim. `URLSearchParams` ile adresteki `id` değerini okuyup diziden ilgili oyunu buldum; olmayan bir id girilirse "Oyun bulunamadı" mesajı gösteriliyor.
- IGN ve GameSpot 10, Metacritic 100 üzerinden puan veriyor. Renkleri ve ortalamayı doğru hesaplamak için 10'luk puanları 10 ile çarpıp hepsini 100'lük sisteme çevirdim.
- Sıralama yaparken `sort()` orijinal diziyi değiştirdiği için ana sayfadaki sıralar da bozuluyordu. Sıralamadan önce `slice()` ile dizinin kopyasını aldım.

## Kaynaklar

- Puanlar ilgili sitelerin (Metacritic, IGN, GameSpot) yayımladığı incelemelerden alınmıştır.
- Sistem gereksinimleri, oyun kapakları ve oyun içi ekran görüntüleri oyunların Steam mağaza sayfalarından alınmıştır; görsellerin hakları yapımcı firmalara aittir.
- Güncel fiyatlar: [CheapShark API](https://apidocs.cheapshark.com/)
- MDN Web Docs (JavaScript ve CSS başvuruları)
- Yazı tipleri: Barlow ve Barlow Condensed (Google Fonts). Logo proje için çizildi.

## Yapay zekâ kullanımı

Bu projenin geliştirilmesinde yapay zekâ aracından (Claude) yardım alınmıştır.
