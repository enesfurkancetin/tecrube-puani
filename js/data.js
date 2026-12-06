// Sitedeki tüm oyunlar: her oyun bir nesne, hepsi bir dizi içinde.
// puanlar: tecrubePuani ve metacritic 100 üzerinden, ign ve gamespot 10 üzerinden.

const oyunlar = [
    {
        id: 1,
        ad: "Elden Ring",
        gelistirici: "FromSoftware",
        yil: 2022,
        tur: "rpg",
        etiketler: "Aksiyon RPG, Açık Dünya, Souls-like",
        platformlar: "PC, PS5, PS4, Xbox Series X|S, Xbox One",
        gorsel: "elden-ring",   // images/oyunlar/ altındaki dosyaların ön adı
        steamId: 1245620,      // fiyat API'si (CheapShark) bu numarayla sorgulanır
        magazalar: [
            { ad: "Steam", url: "https://store.steampowered.com/app/1245620/" }
        ],
        // puan listesindeki site adlarına tıklanınca açılan sayfalar
        puanSayfalari: {
            metacritic: "https://www.metacritic.com/game/elden-ring/",
            ign: "https://www.ign.com/games/elden-ring",
            gamespot: "https://www.gamespot.com/games/elden-ring/"
        },
        ozet: "Ara Diyarlar'da geçen, zorluğu ve keşif özgürlüğüyle öne çıkan açık dünya aksiyon RPG.",
        inceleme: "Elden Ring, FromSoftware'in bildiğimiz zorlu dövüş sistemini kocaman bir açık dünyaya taşıyor. Haritada nereye gideceğinizi size kimse söylemiyor; bir mağaraya girip saatlerce kaybolabiliyorsunuz. Boss savaşları yine oyunun en güçlü yanı. Zorlanan oyuncular için Ruh Çağırma sistemi işleri biraz kolaylaştırıyor ama oyun yine de sabır istiyor.",
        artilar: ["Keşfetmesi çok keyifli bir dünya", "Akılda kalan boss savaşları"],
        eksiler: ["Yeni oyuncular için sert bir başlangıç", "PC sürümünde ara ara takılmalar"],
        puanlar: { tecrubePuani: 96, metacritic: 94, ign: 10, gamespot: 10 },
        gereksinim: {
            min: { isletim: "Windows 10", islemci: "Intel Core i5-8400 / AMD Ryzen 3 3300X", bellek: "12 GB RAM", ekran: "NVIDIA GTX 1060 3 GB / AMD RX 580 4 GB", depolama: "60 GB" },
            onerilen: { isletim: "Windows 10/11", islemci: "Intel Core i7-8700K / AMD Ryzen 5 3600X", bellek: "16 GB RAM", ekran: "NVIDIA GTX 1070 8 GB / AMD RX Vega 56", depolama: "60 GB" }
        }
    },
    {
        id: 2,
        ad: "The Witcher 3: Wild Hunt",
        gelistirici: "CD Projekt Red",
        yil: 2015,
        tur: "rpg",
        etiketler: "RPG, Açık Dünya, Hikaye Odaklı",
        platformlar: "PC, PS5, PS4, Xbox Series X|S, Xbox One, Switch",
        gorsel: "witcher-3",   // images/oyunlar/ altındaki dosyaların ön adı
        steamId: 292030,      // fiyat API'si (CheapShark) bu numarayla sorgulanır
        magazalar: [
            { ad: "Steam", url: "https://store.steampowered.com/app/292030/" },
            { ad: "Epic Games", url: "https://store.epicgames.com/tr/p/the-witcher-3-wild-hunt" },
            { ad: "GOG", url: "https://www.gog.com/en/game/the_witcher_3_wild_hunt_game_of_the_year_edition" }
        ],
        // puan listesindeki site adlarına tıklanınca açılan sayfalar
        puanSayfalari: {
            metacritic: "https://www.metacritic.com/game/the-witcher-3-wild-hunt/",
            ign: "https://www.ign.com/games/the-witcher-3-wild-hunt",
            gamespot: "https://www.gamespot.com/games/the-witcher-3-wild-hunt/"
        },
        ozet: "Canavar avcısı Geralt'ın kayıp kızı Ciri'yi aradığı, yan görevleriyle ünlü hikaye odaklı RPG.",
        inceleme: "Aradan yıllar geçmesine rağmen The Witcher 3 hâlâ hikaye anlatımında çıtayı belirleyen oyunlardan biri. Sıradan görünen bir yan görev bile beklenmedik bir yere bağlanabiliyor. Dövüş sistemi biraz hantal kalsa da karakterler ve verilen kararların sonuçları bunu fazlasıyla telafi ediyor. İki ek paketi de en az ana oyun kadar iyi.",
        artilar: ["Çok iyi yazılmış yan görevler", "İki güçlü ek paket"],
        eksiler: ["Dövüşler zamanla tekdüzeleşiyor", "Envanter yönetimi karışık"],
        puanlar: { tecrubePuani: 95, metacritic: 93, ign: 9.3, gamespot: 10 },
        gereksinim: {
            min: { isletim: "Windows 11 64-bit", islemci: "Intel Core i5-8400 / AMD Ryzen 5 2600", bellek: "12 GB RAM", ekran: "NVIDIA GTX 1660 / AMD RX 5500 XT 8 GB", depolama: "60 GB (SSD)" },
            onerilen: { isletim: "Windows 11 64-bit", islemci: "Intel Core i7-8700K / AMD Ryzen 5 3600X", bellek: "16 GB RAM", ekran: "NVIDIA RTX 2060 Super / AMD RX 6600 XT", depolama: "60 GB (SSD)" }
        }
    },
    {
        id: 3,
        ad: "Red Dead Redemption 2",
        gelistirici: "Rockstar Games",
        yil: 2018,
        tur: "aksiyon",
        etiketler: "Aksiyon-Macera, Açık Dünya, Western",
        platformlar: "PC, PS4, Xbox One",
        gorsel: "rdr-2",   // images/oyunlar/ altındaki dosyaların ön adı
        steamId: 1174180,      // fiyat API'si (CheapShark) bu numarayla sorgulanır
        magazalar: [
            { ad: "Steam", url: "https://store.steampowered.com/app/1174180/" },
            { ad: "Epic Games", url: "https://store.epicgames.com/tr/p/red-dead-redemption-2" }
        ],
        // puan listesindeki site adlarına tıklanınca açılan sayfalar
        puanSayfalari: {
            metacritic: "https://www.metacritic.com/game/red-dead-redemption-2/",
            ign: "https://www.ign.com/games/red-dead-redemption-2",
            gamespot: "https://www.gamespot.com/games/red-dead-redemption-2/"
        },
        ozet: "1899 Amerika'sında Van der Linde çetesinin dağılışını Arthur Morgan'ın gözünden anlatan western macerası.",
        inceleme: "Red Dead Redemption 2, ayrıntıya gösterilen özenle insanı şaşırtan bir oyun. Kasabalardaki insanların günlük rutinleri, hava durumu, hayvanlar... Her şey yaşayan bir dünya hissi veriyor. Arthur Morgan'ın hikayesi son yılların en iyi karakter hikayelerinden. Yavaş temposu herkese göre olmayabilir; özellikle ilk saatler sabır istiyor.",
        artilar: ["İnanılmaz detaylı bir dünya", "Arthur Morgan'ın etkileyici hikayesi"],
        eksiler: ["Ağır tempo ve uzun animasyonlar", "Görevler fazla kısıtlayıcı"],
        puanlar: { tecrubePuani: 94, metacritic: 93, ign: 10, gamespot: 10 },
        gereksinim: {
            min: { isletim: "Windows 10 64-bit", islemci: "Intel Core i5-2500K / AMD FX-6300", bellek: "8 GB RAM", ekran: "NVIDIA GTX 770 2 GB / AMD R9 280 3 GB", depolama: "150 GB" },
            onerilen: { isletim: "Windows 10 64-bit", islemci: "Intel Core i7-4770K / AMD Ryzen 5 1500X", bellek: "12 GB RAM", ekran: "NVIDIA GTX 1060 6 GB / AMD RX 480 4 GB", depolama: "150 GB" }
        }
    },
    {
        id: 4,
        ad: "Baldur's Gate 3",
        gelistirici: "Larian Studios",
        yil: 2023,
        tur: "rpg",
        etiketler: "RPG, Sıra Tabanlı, Co-op",
        platformlar: "PC, PS5, Xbox Series X|S, Mac",
        gorsel: "baldurs-gate-3",   // images/oyunlar/ altındaki dosyaların ön adı
        steamId: 1086940,      // fiyat API'si (CheapShark) bu numarayla sorgulanır
        magazalar: [
            { ad: "Steam", url: "https://store.steampowered.com/app/1086940/" },
            { ad: "GOG", url: "https://www.gog.com/en/game/baldurs_gate_iii" }
        ],
        // puan listesindeki site adlarına tıklanınca açılan sayfalar
        puanSayfalari: {
            metacritic: "https://www.metacritic.com/game/baldurs-gate-3/",
            ign: "https://www.ign.com/games/baldurs-gate-iii",
            gamespot: "https://www.gamespot.com/games/baldurs-gate-3/"
        },
        ozet: "Dungeons & Dragons kurallarına dayanan, seçimlerin hikayeyi tamamen değiştirdiği sıra tabanlı RPG.",
        inceleme: "Baldur's Gate 3, oyuncuya gerçekten özgürlük veren nadir RPG'lerden. Bir sorunu kılıçla, ikna ederek, gizlice ya da hiç akla gelmeyecek bir yolla çözebiliyorsunuz ve oyun hepsine cevap veriyor. Sıra tabanlı savaşlar taktiksel ve eğlenceli. Arkadaşlarla co-op oynamak ayrı bir keyif. Üçüncü perdede performans biraz düşüyor.",
        artilar: ["Her seçimin bir karşılığı var", "Derin ve eğlenceli savaş sistemi"],
        eksiler: ["Üçüncü perdede performans düşüşü", "Arayüz başta kalabalık geliyor"],
        puanlar: { tecrubePuani: 97, metacritic: 96, ign: 10, gamespot: 9 },
        gereksinim: {
            min: { isletim: "Windows 10 64-bit", islemci: "Intel Core i5-4690 / AMD FX 8350", bellek: "8 GB RAM", ekran: "NVIDIA GTX 970 / AMD RX 480 4 GB", depolama: "150 GB (SSD gerekli)" },
            onerilen: { isletim: "Windows 10 64-bit", islemci: "Intel Core i7-8700K / AMD Ryzen 5 3600", bellek: "16 GB RAM", ekran: "NVIDIA RTX 2060 Super / AMD RX 5700 XT", depolama: "150 GB (SSD gerekli)" }
        }
    },
    {
        id: 5,
        ad: "Cyberpunk 2077",
        gelistirici: "CD Projekt Red",
        yil: 2020,
        tur: "rpg",
        etiketler: "Aksiyon RPG, Açık Dünya, Bilim Kurgu",
        platformlar: "PC, PS5, Xbox Series X|S",
        gorsel: "cyberpunk-2077",   // images/oyunlar/ altındaki dosyaların ön adı
        steamId: 1091500,      // fiyat API'si (CheapShark) bu numarayla sorgulanır
        magazalar: [
            { ad: "Steam", url: "https://store.steampowered.com/app/1091500/" },
            { ad: "Epic Games", url: "https://store.epicgames.com/tr/p/cyberpunk-2077" },
            { ad: "GOG", url: "https://www.gog.com/en/game/cyberpunk_2077" }
        ],
        // puan listesindeki site adlarına tıklanınca açılan sayfalar
        puanSayfalari: {
            metacritic: "https://www.metacritic.com/game/cyberpunk-2077/",
            ign: "https://www.ign.com/games/cyberpunk-2077",
            gamespot: "https://www.gamespot.com/games/cyberpunk-2077/"
        },
        ozet: "Night City'de paralı asker V olarak ölümsüzlüğün anahtarı olan bir çipin peşine düştüğünüz bilim kurgu RPG.",
        inceleme: "Cyberpunk 2077 çıkışta ciddi hatalarla gelse de güncellemeler ve 2.0 yamasıyla bambaşka bir oyuna dönüştü. Night City görsel olarak çok etkileyici ve ana hikaye, özellikle Johnny Silverhand ile olan ilişki, oldukça güçlü. Yetenek ağacı yenilendikten sonra farklı oyun tarzları gerçekten işe yarıyor. Yine de şehir, ilk bakışta göründüğü kadar canlı değil.",
        artilar: ["Etkileyici şehir tasarımı", "Güçlü ana hikaye ve karakterler"],
        eksiler: ["Yüksek sistem gereksinimi", "Dünyadaki etkileşim sınırlı"],
        puanlar: { tecrubePuani: 84, metacritic: 86, ign: 9, gamespot: 7 },
        gereksinim: {
            min: { isletim: "Windows 10 64-bit", islemci: "Intel Core i7-6700 / AMD Ryzen 5 1600", bellek: "12 GB RAM", ekran: "NVIDIA GTX 1060 6 GB / AMD RX 580 8 GB", depolama: "70 GB (SSD gerekli)" },
            onerilen: { isletim: "Windows 10 64-bit", islemci: "Intel Core i7-12700 / AMD Ryzen 7 7800X3D", bellek: "16 GB RAM", ekran: "NVIDIA RTX 2060 Super / AMD RX 5700 XT", depolama: "70 GB (SSD gerekli)" }
        }
    },
    {
        id: 6,
        ad: "God of War",
        gelistirici: "Santa Monica Studio",
        yil: 2018,
        tur: "aksiyon",
        etiketler: "Aksiyon-Macera, Hikaye Odaklı, İskandinav Mitolojisi",
        platformlar: "PC, PS4",
        gorsel: "god-of-war",   // images/oyunlar/ altındaki dosyaların ön adı
        steamId: 1593500,      // fiyat API'si (CheapShark) bu numarayla sorgulanır
        magazalar: [
            { ad: "Steam", url: "https://store.steampowered.com/app/1593500/" },
            { ad: "Epic Games", url: "https://store.epicgames.com/tr/p/god-of-war" },
            { ad: "GOG", url: "https://www.gog.com/en/game/god_of_war" }
        ],
        // puan listesindeki site adlarına tıklanınca açılan sayfalar
        puanSayfalari: {
            metacritic: "https://www.metacritic.com/game/god-of-war/",
            ign: "https://www.ign.com/games/god-of-war",
            gamespot: "https://www.gamespot.com/games/god-of-war/"
        },
        ozet: "Kratos'un oğlu Atreus ile birlikte İskandinav diyarlarında çıktığı, baba-oğul ilişkisine odaklanan macera.",
        inceleme: "God of War, seriyi tamamen yeniden yorumluyor. Kamera artık omuz üstünde ve oyun baştan sona tek bir kesme olmadan akıyor. Leviathan baltasını fırlatıp geri çağırmak hiç sıkmayan bir his. Kratos ile Atreus arasındaki ilişki oyunun kalbi. Bulmacalar ve yan içerikler de dozunda.",
        artilar: ["Kesintisiz ve sinematik anlatım", "Tatmin edici dövüş sistemi"],
        eksiler: ["Düşman çeşitliliği az", "Bazı bölümler tekrara düşüyor"],
        puanlar: { tecrubePuani: 94, metacritic: 93, ign: 10, gamespot: 9 },
        gereksinim: {
            min: { isletim: "Windows 10 64-bit", islemci: "Intel Core i5-2500K / AMD Ryzen 3 1200", bellek: "8 GB RAM", ekran: "NVIDIA GTX 960 4 GB / AMD R9 290X 4 GB", depolama: "70 GB" },
            onerilen: { isletim: "Windows 10 64-bit", islemci: "Intel Core i5-6600K / AMD Ryzen 5 2400G", bellek: "8 GB RAM", ekran: "NVIDIA GTX 1060 6 GB / AMD RX 570 4 GB", depolama: "70 GB" }
        }
    },
    {
        id: 7,
        ad: "Hollow Knight",
        gelistirici: "Team Cherry",
        yil: 2017,
        tur: "bagimsiz",
        etiketler: "Metroidvania, 2D, Bağımsız",
        platformlar: "PC, PS4, Xbox One, Switch, Mac",
        gorsel: "hollow-knight",   // images/oyunlar/ altındaki dosyaların ön adı
        steamId: 367520,      // fiyat API'si (CheapShark) bu numarayla sorgulanır
        magazalar: [
            { ad: "Steam", url: "https://store.steampowered.com/app/367520/" },
            { ad: "GOG", url: "https://www.gog.com/en/game/hollow_knight" }
        ],
        // puan listesindeki site adlarına tıklanınca açılan sayfalar
        puanSayfalari: {
            metacritic: "https://www.metacritic.com/game/hollow-knight/",
            ign: "https://www.ign.com/games/hollow-knight",
            gamespot: "https://www.gamespot.com/games/hollow-knight/"
        },
        ozet: "Böceklerin yaşadığı terk edilmiş Hallownest krallığının derinliklerinde geçen el çizimi bir metroidvania.",
        inceleme: "Hollow Knight, küçük bir ekipten çıkmasına rağmen hem büyüklüğü hem kalitesiyle şaşırtıyor. El çizimi grafikler ve müzikler çok atmosferik. Harita sistemi başta zorlasa da keşfetme hissini güçlendiriyor. Kontroller çok hassas, bu yüzden zor bölümlerde ölünce suçu oyuna atamıyorsunuz. Fiyatına göre sunduğu içerik inanılmaz.",
        artilar: ["Atmosferik sanat tarzı ve müzikler", "Uygun fiyata çok fazla içerik"],
        eksiler: ["Harita sistemi başta zorlayıcı", "Ölünce geri dönüş yolları uzun"],
        puanlar: { tecrubePuani: 92, metacritic: 87, ign: 9.4, gamespot: 9 },
        gereksinim: {
            min: { isletim: "Windows 10 64-bit", islemci: "Intel Core i3-3240 / AMD FX-4300", bellek: "4 GB RAM", ekran: "NVIDIA GTX 560 Ti 1 GB / AMD HD 7750 1 GB", depolama: "9 GB" },
            onerilen: { isletim: "Windows 10 64-bit", islemci: "Intel Core i5-3470", bellek: "8 GB RAM", ekran: "NVIDIA GTX 1050 2 GB / AMD R9 380 2 GB", depolama: "9 GB" }
        }
    },
    {
        id: 8,
        ad: "Hades",
        gelistirici: "Supergiant Games",
        yil: 2020,
        tur: "bagimsiz",
        etiketler: "Roguelike, Aksiyon, Bağımsız",
        platformlar: "PC, PS5, PS4, Xbox Series X|S, Xbox One, Switch",
        gorsel: "hades",   // images/oyunlar/ altındaki dosyaların ön adı
        steamId: 1145360,      // fiyat API'si (CheapShark) bu numarayla sorgulanır
        magazalar: [
            { ad: "Steam", url: "https://store.steampowered.com/app/1145360/" },
            { ad: "Epic Games", url: "https://store.epicgames.com/tr/p/hades" }
        ],
        // puan listesindeki site adlarına tıklanınca açılan sayfalar
        puanSayfalari: {
            metacritic: "https://www.metacritic.com/game/hades/",
            ign: "https://www.ign.com/games/hades",
            gamespot: "https://www.gamespot.com/games/hades/"
        },
        ozet: "Yeraltı tanrısı Hades'in oğlu Zagreus'un babasının diyarından kaçmaya çalıştığı roguelike aksiyon oyunu.",
        inceleme: "Hades, roguelike türünün en büyük sorunu olan 'her öldüğünde baştan başla' sıkıntısını hikayeyle çözüyor. Her ölümden sonra karakterlerle yeni diyaloglar açılıyor, bu da tekrar denemeyi istekli hale getiriyor. Dövüşler hızlı ve akıcı, tanrıların verdiği güçlerle her deneme farklı geçiyor. Seslendirme ve müzikler de çok başarılı.",
        artilar: ["Her denemede değişen akıcı dövüşler", "Ölümü ödüllendiren hikaye yapısı"],
        eksiler: ["Bölüm tasarımları zamanla tanıdık geliyor"],
        puanlar: { tecrubePuani: 93, metacritic: 93, ign: 9, gamespot: 9 },
        gereksinim: {
            min: { isletim: "Windows 7 SP1", islemci: "Çift çekirdek 2.4 GHz", bellek: "4 GB RAM", ekran: "1 GB VRAM / DirectX 10+", depolama: "15 GB" },
            onerilen: { isletim: "Windows 7 SP1 ve üzeri", islemci: "Çift çekirdek 3.0 GHz+", bellek: "8 GB RAM", ekran: "2 GB VRAM / DirectX 10+", depolama: "20 GB" }
        }
    }
];

// Tür kodlarının ekranda görünen adları
const turAdlari = {
    rpg: "RPG",
    aksiyon: "Aksiyon-Macera",
    bagimsiz: "Bağımsız"
};

// Puan veren siteler (kenardaki puan listesi bu sırayla gösterilir)
const siteler = [
    { kod: "tecrubePuani", ad: "Tecrübe Puanı", ust: 100 },
    { kod: "metacritic", ad: "Metacritic", ust: 100 },
    { kod: "ign", ad: "IGN", ust: 10 },
    { kod: "gamespot", ad: "GameSpot", ust: 10 }
];
