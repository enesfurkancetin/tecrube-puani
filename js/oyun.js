// Oyun detay sayfası: adres çubuğundaki ?id= değerine göre oyunu bulup gösterir

const parametreler = new URLSearchParams(window.location.search);
const oyunId = Number(parametreler.get("id"));

const oyun = oyunlar.find(function (o) {
    return o.id === oyunId;
});

const detayAlan = document.getElementById("oyunDetay");


// Sistem gereksinimleri tablosunu oluşturur
function gereksinimTablosu(g) {
    const satirlar = [
        ["İşletim sistemi", "isletim"],
        ["İşlemci", "islemci"],
        ["Bellek", "bellek"],
        ["Ekran kartı", "ekran"],
        ["Depolama", "depolama"]
    ];

    let html = "";
    for (const satir of satirlar) {
        html += `
            <tr>
                <th scope="row">${satir[0]}</th>
                <td>${g.min[satir[1]]}</td>
                <td>${g.onerilen[satir[1]]}</td>
            </tr>`;
    }

    return `
        <div class="tablo-kutu">
            <table class="gereksinim-tablo">
                <thead>
                    <tr><th></th><th>Minimum</th><th>Önerilen</th></tr>
                </thead>
                <tbody>${html}</tbody>
            </table>
        </div>`;
}

// Diğer sitelerin ortalamasını 100'lük sisteme çevirerek hesaplar
function ortalamaPuan(o) {
    let toplam = 0;
    for (const site of siteler) {
        const puan = o.puanlar[site.kod];
        toplam += site.ust === 10 ? puan * 10 : puan;
    }
    return Math.round(toplam / siteler.length);
}

// Liste elemanlarını (artılar / eksiler) HTML'e çevirir
function listeHTML(dizi) {
    return dizi.map(function (madde) {
        return "<li>" + madde + "</li>";
    }).join("");
}

// Her oyun için 5 ekran görüntüsü var: slug-1.jpg ... slug-5.jpg
const GORUNTU_SAYISI = 5;
const SLAYT_SURESI = 4000;   // otomatik geçiş süresi (milisaniye)

let slaytZamanlayici = null;

let aktifGoruntu = 1;   // o an büyük alanda gösterilen görüntünün sırası

// Oyunun satıldığı mağazalar için buton listesi (yeni sekmede açılır).
// Sağdaki fiyat alanı sayfa açılınca API'den gelen fiyatla doldurulur.
function magazaButonlari(o) {
    let html = "";
    for (const magaza of o.magazalar) {
        // "Epic Games" -> "epic-games" gibi, renk için CSS sınıfı yapılır
        const sinif = magaza.ad.toLowerCase().replace(" ", "-");
        html += `
            <a href="${magaza.url}" class="magaza-btn magaza-${sinif}" data-magaza="${magaza.ad}" target="_blank" rel="noopener">
                ${magaza.ad}<span class="fiyat"><span class="yukleniyor"></span>Fiyat yükleniyor</span>
            </a>`;
    }
    return html;
}


// ---------- Güncel fiyatlar (CheapShark API) ----------
// CheapShark ücretsiz ve anahtarsız bir oyun fiyatı API'sidir. Fiyatlar ABD doları cinsindendir.
const FIYAT_API = "https://www.cheapshark.com/api/1.0/deals?steamAppID=";

// API'deki mağaza numaraları (storeID)
const MAGAZA_NUMARALARI = { "Steam": "1", "GOG": "7", "Epic Games": "25" };

async function fiyatlariGetir() {
    const fiyatAlanlari = document.querySelectorAll(".magaza-btn");
    const bilgi = document.getElementById("fiyatBilgi");

    // API 8 saniye içinde cevap vermezse istek iptal edilir
    const iptal = new AbortController();
    const zamanAsimi = setTimeout(function () { iptal.abort(); }, 8000);

    try {
        const cevap = await fetch(FIYAT_API + oyun.steamId, { signal: iptal.signal });
        if (!cevap.ok) {
            throw new Error("Sunucu hatası: " + cevap.status);
        }
        const firsatlar = await cevap.json();

        fiyatAlanlari.forEach(function (buton) {
            const magazaNo = MAGAZA_NUMARALARI[buton.dataset.magaza];
            const firsat = firsatlar.find(function (f) {
                return f.storeID === magazaNo;
            });
            buton.querySelector(".fiyat").innerHTML = fiyatYazisi(firsat);
        });

        bilgi.textContent = "Fiyatlar CheapShark API'sinden anlık alınır (ABD doları).";
    } catch (hata) {
        // API çalışmazsa kullanıcıya mesaj verilir, butonlar yine de çalışır
        fiyatAlanlari.forEach(function (buton) {
            buton.querySelector(".fiyat").innerHTML = "Mağaza sayfası &#8599;";
        });
        bilgi.textContent = "Güncel fiyatlar şu an alınamadı. Mağaza bağlantıları çalışmaya devam ediyor.";
        bilgi.classList.add("hata");
        console.warn("Fiyat API hatası:", hata.message);
    } finally {
        clearTimeout(zamanAsimi);
    }
}

// Bir mağazanın fırsat bilgisinden ekranda görünecek fiyat yazısını hazırlar
function fiyatYazisi(firsat) {
    if (!firsat) {
        return "Fiyat mağazada &#8599;";
    }

    const indirim = Math.round(Number(firsat.savings));
    if (indirim > 0) {
        return `<span class="indirim">-%${indirim}</span>
                <s>$${firsat.normalPrice}</s> <strong>$${firsat.salePrice}</strong>`;
    }
    return `<strong>$${firsat.salePrice}</strong>`;
}

// "RPG, Açık Dünya" gibi metni virgülden bölüp her birini etiket bağlantısı yapar.
// Etikete tıklanınca oyunlar sayfası o etikete sahip oyunları listeler (oyunlar.html?etiket=RPG)
function etiketHTML(metin) {
    return metin.split(",").map(function (etiket) {
        const ad = etiket.trim();
        return `<a class="etiket" href="oyunlar.html?etiket=${encodeURIComponent(ad)}" title="${ad} etiketli oyunları göster">${ad}</a>`;
    }).join("");
}

// Ana görselin altındaki küçük resim şeridini oluşturur (Steam'deki gibi)
function seritHTML(o) {
    let html = "";
    for (let i = 1; i <= GORUNTU_SAYISI; i++) {
        const secili = i === 1 ? " secili" : "";
        html += `
            <button class="serit-oge${secili}" data-sira="${i}" aria-label="${i}. görüntüyü göster">
                <img src="images/oyunlar/${o.gorsel}-${i}.jpg" alt="${o.ad} oyun içi görüntü ${i}" loading="lazy">
            </button>`;
    }
    return html;
}

// Bir elemandaki CSS animasyonunu baştan oynatır.
// Sınıfı kaldırıp offsetWidth okuyunca tarayıcı animasyonu sıfırlar, sonra sınıf tekrar eklenir.
function animasyonuYenidenBaslat(eleman, sinif) {
    eleman.classList.remove(sinif);
    void eleman.offsetWidth;
    eleman.classList.add(sinif);
}

// Büyük alandaki görüntüyü değiştirir (geçiş animasyonuyla)
function anaGorseliDegistir(sira) {
    aktifGoruntu = sira;

    const anaGorsel = document.getElementById("anaGorsel");
    anaGorsel.src = `images/oyunlar/${oyun.gorsel}-${sira}.jpg`;
    animasyonuYenidenBaslat(anaGorsel, "gecis");

    document.querySelectorAll(".serit-oge").forEach(function (oge) {
        oge.classList.toggle("secili", Number(oge.dataset.sira) === sira);
    });
}


// ---------- Otomatik slayt ----------
// Her 4 saniyede bir sonraki görüntüye geçer; altındaki çubuk süreyi gösterir.
function slaytiBaslat() {
    slaytiDurdur();

    // işletim sisteminde "animasyonları azalt" açıksa otomatik geçiş yapılmaz
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    animasyonuYenidenBaslat(document.getElementById("ilerlemeCubugu"), "doluyor");

    slaytZamanlayici = setInterval(function () {
        let sonraki = aktifGoruntu + 1;
        if (sonraki > GORUNTU_SAYISI) sonraki = 1;
        anaGorseliDegistir(sonraki);
        animasyonuYenidenBaslat(document.getElementById("ilerlemeCubugu"), "doluyor");
    }, SLAYT_SURESI);
}

function slaytiDurdur() {
    clearInterval(slaytZamanlayici);
    document.getElementById("ilerlemeCubugu").classList.remove("doluyor");
}


// ---------- Büyük görüntü penceresi (lightbox) ----------

function goruntuAc(sira) {
    slaytiDurdur();   // pencere açıkken arkadaki slayt durur
    aktifGoruntu = sira;

    const buyukGoruntu = document.getElementById("buyukGoruntu");
    buyukGoruntu.src = `images/oyunlar/${oyun.gorsel}-${sira}.jpg`;
    animasyonuYenidenBaslat(buyukGoruntu, "gecis");

    document.getElementById("goruntuSayac").textContent = sira + " / " + GORUNTU_SAYISI;
    document.getElementById("goruntuPencere").classList.add("acik");
}

// Pencere kapanınca sayfadaki büyük görsel de en son bakılan görüntüde kalır
function goruntuKapat() {
    document.getElementById("goruntuPencere").classList.remove("acik");
    anaGorseliDegistir(aktifGoruntu);
    slaytiBaslat();
}

// yon: 1 ise sonraki, -1 ise önceki görüntü (sondan başa döner)
function goruntuDegistir(yon) {
    let yeni = aktifGoruntu + yon;
    if (yeni > GORUNTU_SAYISI) yeni = 1;
    if (yeni < 1) yeni = GORUNTU_SAYISI;
    goruntuAc(yeni);
}

function pencereOlaylariniBagla() {
    const pencere = document.getElementById("goruntuPencere");

    // küçük resme tıklanınca o görüntüye geçer ve slayt süresi baştan başlar
    document.querySelectorAll(".serit-oge").forEach(function (oge) {
        oge.addEventListener("click", function () {
            anaGorseliDegistir(Number(oge.dataset.sira));
            slaytiBaslat();
        });
    });

    // fare görsel alanının üstündeyken slayt durur, çıkınca devam eder
    const medya = document.querySelector(".medya");
    medya.addEventListener("mouseenter", slaytiDurdur);
    medya.addEventListener("mouseleave", slaytiBaslat);

    // büyük görsele tıklanınca tam ekran pencerede açılır
    document.getElementById("anaGorselBtn").addEventListener("click", function () {
        goruntuAc(aktifGoruntu);
    });

    document.getElementById("pencereKapat").addEventListener("click", goruntuKapat);
    document.getElementById("oncekiGoruntu").addEventListener("click", function () { goruntuDegistir(-1); });
    document.getElementById("sonrakiGoruntu").addEventListener("click", function () { goruntuDegistir(1); });

    // resmin dışındaki koyu alana tıklanınca kapanır
    pencere.addEventListener("click", function (e) {
        if (e.target === pencere) goruntuKapat();
    });

    // klavye: Esc kapatır, ok tuşları görüntü değiştirir
    document.addEventListener("keydown", function (e) {
        if (!pencere.classList.contains("acik")) return;
        if (e.key === "Escape") goruntuKapat();
        else if (e.key === "ArrowRight") goruntuDegistir(1);
        else if (e.key === "ArrowLeft") goruntuDegistir(-1);
    });
}

function favoriButonuGuncelle() {
    const buton = document.getElementById("favoriBtn");
    if (favorileriGetir().includes(oyun.id)) {
        buton.textContent = "Favorilerden çıkar";
        buton.classList.add("secili");
    } else {
        buton.textContent = "+ Favorilere ekle";
        buton.classList.remove("secili");
    }
}


if (!oyun) {
    detayAlan.innerHTML = `
        <div class="container bos-sayfa">
            <h1>Oyun bulunamadı</h1>
            <p>Aradığınız oyun sitemizde yok ya da bağlantı hatalı.</p>
            <a href="oyunlar.html" class="btn">Tüm oyunlara dön</a>
        </div>`;
} else {
    document.title = oyun.ad + " İncelemesi | Tecrübe Puanı";

    detayAlan.innerHTML = `
        <section class="detay-ust" style="background-image: url('images/oyunlar/${oyun.gorsel}-1.jpg');">
            <div class="container detay-ust-ic">
                <p class="kirinti"><a href="oyunlar.html">Oyunlar</a> / ${turAdlari[oyun.tur]}</p>
                <h1>${oyun.ad}</h1>

                <!-- Steam mağaza sayfasına benzer düzen: solda görseller, sağda özet bilgi -->
                <div class="medya-duzen">
                    <div class="medya">
                        <button class="ana-gorsel" id="anaGorselBtn" aria-label="Görüntüyü büyüt">
                            <img id="anaGorsel" fetchpriority="high" src="images/oyunlar/${oyun.gorsel}-1.jpg" alt="${oyun.ad} oyun içi görüntü">
                            <span class="ilerleme"><span id="ilerlemeCubugu"></span></span>
                        </button>
                        <div class="serit">${seritHTML(oyun)}</div>
                    </div>

                    <div class="ozet-panel">
                        ${kapakHTML(oyun)}
                        <p class="ozet-metin">${oyun.ozet}</p>
                        <table class="bilgi-tablo">
                            <tr><th>Geliştirici</th><td>${oyun.gelistirici}</td></tr>
                            <tr><th>Çıkış yılı</th><td>${oyun.yil}</td></tr>
                            <tr><th>Platformlar</th><td>${oyun.platformlar}</td></tr>
                        </table>
                        <div class="etiketler">${etiketHTML(oyun.etiketler)}</div>
                        <div class="ozet-puan">
                            <span class="puan-kutu buyuk ${puanRengi(oyun.puanlar.tecrubePuani, 100)}">${oyun.puanlar.tecrubePuani}</span>
                            <span>Tecrübe<br>Puanı</span>
                        </div>
                        <div class="satin-al">
                            <h2>Satın al</h2>
                            ${magazaButonlari(oyun)}
                            <p class="fiyat-bilgi" id="fiyatBilgi" role="status"></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div class="container detay-duzen">
            <div class="detay-ana">
                <section class="detay-bolum" id="inceleme">
                    <h2>İnceleme</h2>
                    <p>${oyun.inceleme}</p>
                    <div class="arti-eksi">
                        <div class="artilar">
                            <h3>Artılar</h3>
                            <ul>${listeHTML(oyun.artilar)}</ul>
                        </div>
                        <div class="eksiler">
                            <h3>Eksiler</h3>
                            <ul>${listeHTML(oyun.eksiler)}</ul>
                        </div>
                    </div>
                </section>

                <section class="detay-bolum">
                    <h2>Sistem Gereksinimleri (PC)</h2>
                    ${gereksinimTablosu(oyun.gereksinim)}
                </section>
            </div>

            <aside class="detay-yan">
                <h2 class="kutu-baslik">Puanlar</h2>
                ${puanListesiHTML(oyun)}
                <p class="ortalama">Ortalama: <strong>${ortalamaPuan(oyun)}</strong> / 100</p>
                <button class="btn btn-tam" id="favoriBtn"></button>
                <p class="kucuk-not">IGN ve GameSpot puanları 10, diğerleri 100 üzerindendir. Diğer sitelerin puanları kendi yayımladıkları incelemelerden alınmıştır.</p>
                <p class="bildir">Bu sayfada yanlış bir bilgi mi var? <a href="sikayet.html?oyun=${oyun.id}">Bildir</a></p>
            </aside>
        </div>`;

    favoriButonuGuncelle();
    pencereOlaylariniBagla();
    slaytiBaslat();
    fiyatlariGetir();

    // Sayfa JavaScript ile oluştuğu için adresteki #inceleme gibi bir hedefe elle kaydırılır
    if (window.location.hash) {
        const hedef = document.getElementById(window.location.hash.slice(1));
        if (hedef) hedef.scrollIntoView();
    }

    // Favori butonuna tıklanınca oyun favorilere eklenir ya da çıkarılır
    document.getElementById("favoriBtn").addEventListener("click", function () {
        let favoriler = favorileriGetir();

        if (favoriler.includes(oyun.id)) {
            favoriler = favoriler.filter(function (id) {
                return id !== oyun.id;
            });
        } else {
            favoriler.push(oyun.id);
        }

        favorileriKaydet(favoriler);
        favoriButonuGuncelle();
    });
}
