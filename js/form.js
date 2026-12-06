// İletişim sayfası: oyun öneri formu doğrulaması

const form = document.getElementById("oneriForm");
const formMesaj = document.getElementById("formMesaj");
const mesajAlani = document.getElementById("mesaj");
const puanAlani = document.getElementById("beklenenPuan");

// Mesaj alanındaki karakter sayısını gösterir
mesajAlani.addEventListener("input", function () {
    document.getElementById("karakterSayac").textContent = mesajAlani.value.length;
});

// Giriş yapılmışsa ad ve e-posta alanları hesap bilgileriyle dolar (oturum.js)
const oneriYapan = oturumdakiKullanici();
if (oneriYapan) {
    document.getElementById("adSoyad").value = oneriYapan.adSoyad;
    document.getElementById("eposta").value = oneriYapan.eposta;
}

// Kaydırıcı (range) değiştikçe seçilen puanı yazar
puanAlani.addEventListener("input", function () {
    document.getElementById("puanDeger").textContent = puanAlani.value;
});


function hataGoster(alanId, mesaj) {
    document.getElementById(alanId).classList.add("hatali-alan");
    document.getElementById(alanId + "Hata").textContent = mesaj;
}

function hataTemizle(alanId) {
    document.getElementById(alanId).classList.remove("hatali-alan");
    document.getElementById(alanId + "Hata").textContent = "";
}


// Tüm alanları kontrol eder, hata yoksa true döner
function formuKontrolEt() {
    let gecerli = true;

    const ad = document.getElementById("adSoyad").value.trim();
    const eposta = document.getElementById("eposta").value.trim();
    const oyunAdi = document.getElementById("oyunAdi").value.trim();
    const tur = document.getElementById("tur").value;
    const mesaj = mesajAlani.value.trim();

    ["adSoyad", "eposta", "oyunAdi", "tur", "mesaj"].forEach(hataTemizle);

    if (ad === "") {
        hataGoster("adSoyad", "Adınızı yazmalısınız.");
        gecerli = false;
    } else if (ad.length < 3) {
        hataGoster("adSoyad", "Ad en az 3 karakter olmalı.");
        gecerli = false;
    }

    const epostaDesen = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (eposta === "") {
        hataGoster("eposta", "E-posta boş bırakılamaz.");
        gecerli = false;
    } else if (!epostaDesen.test(eposta)) {
        hataGoster("eposta", "Geçerli bir e-posta adresi girin (ornek@mail.com).");
        gecerli = false;
    }

    // Önerilen oyun zaten sitede varsa kullanıcıyı uyarır
    const zatenVar = oyunlar.some(function (o) {
        return o.ad.toLocaleLowerCase("tr") === oyunAdi.toLocaleLowerCase("tr");
    });

    if (oyunAdi === "") {
        hataGoster("oyunAdi", "Önermek istediğiniz oyunun adını yazın.");
        gecerli = false;
    } else if (zatenVar) {
        hataGoster("oyunAdi", "Bu oyunun incelemesi sitemizde zaten var.");
        gecerli = false;
    }

    if (tur === "") {
        hataGoster("tur", "Bir tür seçin.");
        gecerli = false;
    }

    if (mesaj.length > 0 && mesaj.length < 10) {
        hataGoster("mesaj", "Mesajınız en az 10 karakter olmalı ya da boş bırakılmalı.");
        gecerli = false;
    }

    return gecerli;
}


form.addEventListener("submit", function (e) {
    e.preventDefault();   // sayfanın yenilenmesini engeller

    if (!formuKontrolEt()) {
        formMesaj.textContent = "Lütfen işaretlenen alanları düzeltin.";
        formMesaj.className = "form-mesaj hata";
        return;
    }

    const ad = document.getElementById("adSoyad").value.trim();
    const oyunAdi = document.getElementById("oyunAdi").value.trim();

    formMesaj.textContent = `Teşekkürler ${ad}! "${oyunAdi}" önerinizi aldık. İnceleme listemize ekledik.`;
    formMesaj.className = "form-mesaj basarili";

    form.reset();
    document.getElementById("karakterSayac").textContent = "0";
    document.getElementById("puanDeger").textContent = puanAlani.value;
});
