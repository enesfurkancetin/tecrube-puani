// ==========================================
// Hesap ve oturum işlemleri (tüm sayfalarda yüklenir)
// ------------------------------------------
// Site GitHub Pages'te çalıştığı için sunucu / veritabanı yok.
// Bu yüzden hesaplar tarayıcının localStorage alanında tutulur:
//   tpKullanicilar -> kayıtlı kullanıcıların dizisi
//   tpOturum       -> giriş yapmış kullanıcının kullanıcı adı
//   tpSikayetler   -> gönderilen şikayetlerin dizisi
// Şifreler düz metin olarak değil, SHA-256 özeti olarak saklanır.
// ==========================================

function kullanicilariGetir() {
    return JSON.parse(localStorage.getItem("tpKullanicilar")) || [];
}

function kullanicilariKaydet(liste) {
    localStorage.setItem("tpKullanicilar", JSON.stringify(liste));
}

function sikayetleriGetir() {
    return JSON.parse(localStorage.getItem("tpSikayetler")) || [];
}

function sikayetleriKaydet(liste) {
    localStorage.setItem("tpSikayetler", JSON.stringify(liste));
}

// Şifreyi SHA-256 ile özetler (geri çevrilemez). Tarayıcının kendi crypto aracı kullanılır.
async function sifreOzeti(sifre) {
    const veri = new TextEncoder().encode(sifre);
    const ozet = await crypto.subtle.digest("SHA-256", veri);
    return Array.from(new Uint8Array(ozet))
        .map(function (bayt) { return bayt.toString(16).padStart(2, "0"); })
        .join("");
}

// Giriş yapmış kullanıcının nesnesini döner, giriş yoksa null
function oturumdakiKullanici() {
    const kullaniciAdi = localStorage.getItem("tpOturum") || sessionStorage.getItem("tpOturum");
    if (!kullaniciAdi) return null;

    const kullanici = kullanicilariGetir().find(function (k) {
        return k.kullaniciAdi === kullaniciAdi;
    });
    return kullanici || null;
}

// "Beni hatırla" seçiliyse localStorage (tarayıcı kapansa da kalır),
// değilse sessionStorage (sekme kapanınca biter) kullanılır
function oturumAc(kullaniciAdi, hatirla) {
    if (hatirla) {
        localStorage.setItem("tpOturum", kullaniciAdi);
    } else {
        sessionStorage.setItem("tpOturum", kullaniciAdi);
    }
}

function cikisYap() {
    localStorage.removeItem("tpOturum");
    sessionStorage.removeItem("tpOturum");
    window.location.href = "index.html";
}

// Kullanıcının yazdığı metni HTML'e eklerken < > gibi karakterleri zararsız hale getirir
function guvenliMetin(metin) {
    return String(metin)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Tarihi "06.12.2026" biçiminde yazar
function tarihYazisi(isoTarih) {
    return new Date(isoTarih).toLocaleDateString("tr-TR");
}


// ---------- Kullanıcı seviyesi (XP) ----------
// Sitenin adına uygun küçük bir oyunlaştırma: kullanıcı sitede bir şey yaptıkça XP kazanır.
const XP_KURALLARI = { kayit: 100, favori: 25, sikayet: 40 };
const SEVIYE_BASINA_XP = 150;
const SEVIYE_ADLARI = ["Çaylak", "Oyuncu", "Tecrübeli", "Usta", "Efsane"];

// Kullanıcının toplam XP'sini hesaplar
function kullaniciXP(kullanici) {
    const favoriSayisi = favorileriGetir().length;
    const sikayetSayisi = sikayetleriGetir().filter(function (s) {
        return s.kullaniciAdi === kullanici.kullaniciAdi && s.durum !== "Geri çekildi";
    }).length;

    return XP_KURALLARI.kayit
        + favoriSayisi * XP_KURALLARI.favori
        + sikayetSayisi * XP_KURALLARI.sikayet;
}

// XP'den seviye, seviye adı ve bir sonraki seviyeye ilerleme yüzdesini çıkarır
function seviyeBilgisi(xp) {
    const seviye = Math.floor(xp / SEVIYE_BASINA_XP) + 1;
    const buSeviyedeki = xp % SEVIYE_BASINA_XP;
    const adSirasi = Math.min(seviye, SEVIYE_ADLARI.length) - 1;

    return {
        seviye: seviye,
        ad: SEVIYE_ADLARI[adSirasi],
        mevcut: buSeviyedeki,
        yuzde: Math.round(buSeviyedeki / SEVIYE_BASINA_XP * 100)
    };
}

// "Seviye 2 · Oyuncu   50 / 150 XP" ve altında dolu çubuk
function seviyeHTML(kullanici) {
    const bilgi = seviyeBilgisi(kullaniciXP(kullanici));
    return `
        <div class="seviye-yazi">
            <span><strong>Seviye ${bilgi.seviye}</strong> · ${bilgi.ad}</span>
            <span>${bilgi.mevcut} / ${SEVIYE_BASINA_XP} XP</span>
        </div>
        <div class="xp-cubuk" title="Sonraki seviyeye %${100 - bilgi.yuzde} kaldı"><span style="width: ${bilgi.yuzde}%"></span></div>`;
}

// Üst menüdeki kullanıcı butonunda duran küçük seviye rozeti: "Sv 2" ve altında ince XP çubuğu
function xpRozetiHTML(kullanici) {
    const bilgi = seviyeBilgisi(kullaniciXP(kullanici));
    return `
        <span class="xp-rozet" title="Seviye ${bilgi.seviye} · ${bilgi.mevcut} / ${SEVIYE_BASINA_XP} XP">
            <b>Sv ${bilgi.seviye}</b>
            <span class="mini-xp"><span style="width: ${bilgi.yuzde}%"></span></span>
        </span>`;
}

// Favori eklenince / şikayet gönderilince rozet yeniden çizilir
function xpCubugunuGuncelle() {
    const kullanici = oturumdakiKullanici();
    const rozet = document.querySelector(".xp-rozet");
    if (kullanici && rozet) {
        rozet.outerHTML = xpRozetiHTML(kullanici);
    }
}


// ---------- Üst menüdeki kullanıcı alanı ----------
// Giriş yoksa "Giriş yap" bağlantısı, varsa isim + açılır menü gösterilir.
function kullaniciAlaniniCiz() {
    const alan = document.getElementById("kullaniciAlani");
    if (!alan) return;

    const kullanici = oturumdakiKullanici();

    if (!kullanici) {
        alan.innerHTML = `<a href="giris.html" class="giris-link">Giriş yap</a>`;
        return;
    }

    const basHarf = kullanici.adSoyad.charAt(0).toLocaleUpperCase("tr");
    alan.innerHTML = `
        <button class="kullanici-btn" id="kullaniciBtn" aria-expanded="false" aria-haspopup="true">
            <span class="avatar">${guvenliMetin(basHarf)}</span>
            <span class="kullanici-ad">${guvenliMetin(kullanici.kullaniciAdi)}</span>
            ${xpRozetiHTML(kullanici)}
        </button>
        <div class="kullanici-menu" id="kullaniciMenu">
            <div class="menu-baslik">
                ${guvenliMetin(kullanici.adSoyad)}<small>${guvenliMetin(kullanici.eposta)}</small>
                ${seviyeHTML(kullanici)}
            </div>
            <a href="hesap.html">Hesap ayarları</a>
            <a href="hesap.html#favoriler">Favorilerim</a>
            <a href="hesap.html#sikayetlerim">Şikayetlerim</a>
            <a href="sikayet.html">Şikayet / Destek</a>
            <button id="cikisBtn">Çıkış yap</button>
        </div>`;

    const buton = document.getElementById("kullaniciBtn");
    const menu = document.getElementById("kullaniciMenu");

    buton.addEventListener("click", function (e) {
        e.stopPropagation();
        const acik = menu.classList.toggle("acik");
        buton.setAttribute("aria-expanded", acik);
    });

    // menünün dışına tıklanınca ya da Esc'ye basılınca kapanır
    document.addEventListener("click", function (e) {
        if (!alan.contains(e.target)) {
            menu.classList.remove("acik");
            buton.setAttribute("aria-expanded", "false");
        }
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            menu.classList.remove("acik");
            buton.setAttribute("aria-expanded", "false");
        }
    });

    document.getElementById("cikisBtn").addEventListener("click", cikisYap);
}

kullaniciAlaniniCiz();
xpCubugunuGuncelle();
