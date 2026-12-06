// Tüm sayfalarda çalışan ortak kodlar ve yardımcı fonksiyonlar

// Mobilde hamburger menüyü açıp kapatır
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
});

// Karanlık mod: düğmeye basınca tema değişir, seçim localStorage'da saklanır
const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", function () {
    const kok = document.documentElement;   // <html> etiketi

    if (kok.getAttribute("data-tema") === "koyu") {
        kok.removeAttribute("data-tema");
        localStorage.setItem("tpTema", "acik");
    } else {
        kok.setAttribute("data-tema", "koyu");
        localStorage.setItem("tpTema", "koyu");
    }
});

// Menünün altındaki çubuk: sayfanın ne kadarının okunduğunu gösterir (üstte %0, en altta %100)
const ustMenu = document.querySelector(".site-header");

function kaydirmaCubugunuGuncelle() {
    const kaydirilabilir = document.documentElement.scrollHeight - window.innerHeight;
    const oran = kaydirilabilir > 0 ? window.scrollY / kaydirilabilir : 0;
    ustMenu.style.setProperty("--kaydirma", Math.min(Math.max(oran, 0), 1));
}

window.addEventListener("scroll", kaydirmaCubugunuGuncelle, { passive: true });
window.addEventListener("resize", kaydirmaCubugunuGuncelle);
kaydirmaCubugunuGuncelle();

// Footer'daki yılı otomatik yazar
document.getElementById("yil").textContent = new Date().getFullYear();


// Puanı 100'lük sisteme çevirip rengini belirler (yeşil / sarı / kırmızı)
function puanRengi(puan, ust) {
    const yuzluk = ust === 10 ? puan * 10 : puan;

    if (yuzluk >= 75) {
        return "yesil";
    } else if (yuzluk >= 50) {
        return "sari";
    } else {
        return "kirmizi";
    }
}

// Oyunun kapak görselini oluşturur.
// tip "dikey" ise dikey kapak, değilse yatay (kapak) görseli kullanılır.
function kapakHTML(oyun, tip) {
    const dosya = tip === "dikey" ? "dikey" : "kapak";
    return `<img src="images/oyunlar/${oyun.gorsel}-${dosya}.jpg" alt="${oyun.ad} kapak görseli" class="kapak kapak-${dosya}" loading="lazy">`;
}

// Site adına tıklanınca açılacak adres: bizim puanımız kendi incelememize,
// diğerleri o sitenin oyun sayfasına gider (adresler data.js'de puanSayfalari içinde)
function siteBaglantisi(oyun, site) {
    if (site.kod === "tecrubePuani") {
        return `<a href="oyun.html?id=${oyun.id}#inceleme" class="site-adi">${site.ad}</a>`;
    }
    return `<a href="${oyun.puanSayfalari[site.kod]}" class="site-adi" target="_blank" rel="noopener">${site.ad} <span class="dis-ok" aria-hidden="true">&#8599;</span></a>`;
}

// Kenardaki puan listesini oluşturur (her site için bir satır)
function puanListesiHTML(oyun) {
    let html = "";

    for (let i = 0; i < siteler.length; i++) {
        const site = siteler[i];
        const puan = oyun.puanlar[site.kod];
        const bizimSite = site.kod === "tecrubePuani" ? " bizim" : "";

        html += `
            <li class="puan-satir${bizimSite}">
                ${siteBaglantisi(oyun, site)}
                <span class="puan-kutu ${puanRengi(puan, site.ust)}" title="${site.ust} üzerinden">${puan}</span>
            </li>`;
    }
    return `<ul class="puan-listesi">${html}</ul>`;
}

// Kartlarda gösterilen kısa mağaza bağlantıları: "Steam · Epic Games · GOG"
function magazaLinkleri(oyun) {
    return oyun.magazalar.map(function (magaza) {
        return `<a href="${magaza.url}" target="_blank" rel="noopener">${magaza.ad}</a>`;
    }).join(" · ");
}

// Liste görünümünde kullanılan oyun kartı (puanlar sağ kenarda)
function oyunKarti(oyun) {
    return `
        <article class="oyun-kart">
            <a href="oyun.html?id=${oyun.id}" class="kart-kapak-link">${kapakHTML(oyun)}</a>
            <div class="kart-bilgi">
                <h3><a href="oyun.html?id=${oyun.id}">${oyun.ad}</a></h3>
                <p class="kart-meta">${oyun.gelistirici} · ${oyun.yil} · ${turAdlari[oyun.tur]}</p>
                <p class="kart-ozet">${oyun.ozet}</p>
                <a href="oyun.html?id=${oyun.id}" class="detay-link">İncelemeyi oku &rarr;</a>
                <p class="kart-magazalar">Satın al: ${magazaLinkleri(oyun)}</p>
            </div>
            <aside class="kart-puanlar">
                ${puanListesiHTML(oyun)}
            </aside>
        </article>`;
}


// ---------- Favoriler (localStorage) ----------
// Giriş yapan her kullanıcının favorileri ayrı saklanır (tpFavoriler_kullaniciadi),
// giriş yapılmamışsa ortak "tpFavoriler" anahtarı kullanılır.
function favoriAnahtari() {
    const kullaniciAdi = localStorage.getItem("tpOturum") || sessionStorage.getItem("tpOturum");
    return kullaniciAdi ? "tpFavoriler_" + kullaniciAdi : "tpFavoriler";
}

function favorileriGetir() {
    return JSON.parse(localStorage.getItem(favoriAnahtari())) || [];
}

function favorileriKaydet(liste) {
    localStorage.setItem(favoriAnahtari(), JSON.stringify(liste));
    // favori sayısı XP'yi etkilediği için üstteki XP çubuğu güncellenir (oturum.js)
    if (typeof xpCubugunuGuncelle === "function") xpCubugunuGuncelle();
}
