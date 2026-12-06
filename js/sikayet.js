// Şikayet / Destek sayfası

const sikayetForm = document.getElementById("sikayetForm");
const oyunSecimi = document.getElementById("sikayetOyun");
const girisYapan = oturumdakiKullanici();

// Oyun seçim listesi data.js'deki diziden döngüyle doldurulur
oyunlar.forEach(function (oyun) {
    const secenek = document.createElement("option");
    secenek.value = oyun.id;
    secenek.textContent = oyun.ad;
    oyunSecimi.appendChild(secenek);
});

// Oyun sayfasındaki "Bildir" bağlantısından gelindiyse (sikayet.html?oyun=3) oyun seçili gelir
const gelenOyun = new URLSearchParams(window.location.search).get("oyun");
if (gelenOyun && oyunlar.some(function (o) { return o.id === Number(gelenOyun); })) {
    oyunSecimi.value = gelenOyun;
    document.getElementById("sikayetTur").value = "Yanlış oyun bilgisi";
}

// Giriş yapılmışsa e-posta otomatik dolar
if (girisYapan) {
    document.getElementById("sikayetEposta").value = girisYapan.eposta;
}

// Açıklama karakter sayacı
document.getElementById("sikayetAciklama").addEventListener("input", function () {
    document.getElementById("aciklamaSayac").textContent = this.value.length;
});


// Sağ taraftaki kutu: giriş yapan kullanıcının son şikayetleri ya da giriş daveti
function oturumBilgisiniGoster() {
    const alan = document.getElementById("oturumBilgisi");

    if (!girisYapan) {
        alan.innerHTML = `
            <p class="kutu-not"><a href="giris.html?donus=sikayet.html">Giriş yaparsan</a> şikayetlerinin durumunu hesabından takip edebilirsin.</p>`;
        return;
    }

    const sonlar = sikayetleriGetir()
        .filter(function (s) { return s.kullaniciAdi === girisYapan.kullaniciAdi; })
        .slice(-3)
        .reverse();

    if (sonlar.length === 0) {
        alan.innerHTML = '<p class="kutu-not">Henüz şikayet göndermedin.</p>';
        return;
    }

    let html = "";
    sonlar.forEach(function (s) {
        html += `<li><strong>${s.no}</strong> ${guvenliMetin(s.baslik)} <span class="durum">${s.durum}</span></li>`;
    });

    alan.innerHTML = `
        <h3>Son şikayetlerin</h3>
        <ul class="son-sikayetler">${html}</ul>
        <a href="hesap.html#sikayetlerim">Tümünü gör &rarr;</a>`;
}

oturumBilgisiniGoster();


// Yeni takip numarası üretir: XP-1001, XP-1002 ...
function yeniSikayetNo(liste) {
    let enBuyuk = 1000;
    liste.forEach(function (s) {
        const sayi = Number(s.no.replace("XP-", ""));
        if (sayi > enBuyuk) enBuyuk = sayi;
    });
    return "XP-" + (enBuyuk + 1);
}


function alanHatasi(alanId, mesaj) {
    document.getElementById(alanId).classList.add("hatali-alan");
    document.getElementById(alanId + "Hata").textContent = mesaj;
}

sikayetForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const alanlar = ["sikayetTur", "sikayetBaslik", "sikayetAciklama", "sikayetEposta"];
    alanlar.forEach(function (id) {
        document.getElementById(id).classList.remove("hatali-alan");
        document.getElementById(id + "Hata").textContent = "";
    });

    const tur = document.getElementById("sikayetTur").value;
    const baslik = document.getElementById("sikayetBaslik").value.trim();
    const aciklama = document.getElementById("sikayetAciklama").value.trim();
    const eposta = document.getElementById("sikayetEposta").value.trim();
    let gecerli = true;

    if (tur === "") {
        alanHatasi("sikayetTur", "Bir konu seç.");
        gecerli = false;
    }
    if (baslik.length < 5) {
        alanHatasi("sikayetBaslik", "Başlık en az 5 karakter olmalı.");
        gecerli = false;
    }
    if (aciklama.length < 20) {
        alanHatasi("sikayetAciklama", "Açıklama en az 20 karakter olmalı (şu an " + aciklama.length + ").");
        gecerli = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
        alanHatasi("sikayetEposta", "Geçerli bir e-posta adresi yaz.");
        gecerli = false;
    }

    const mesaj = document.getElementById("sikayetMesaj");

    if (!gecerli) {
        mesaj.textContent = "Lütfen işaretli alanları düzelt.";
        mesaj.className = "form-mesaj hata";
        return;
    }

    const liste = sikayetleriGetir();
    const yeniSikayet = {
        no: yeniSikayetNo(liste),
        kullaniciAdi: girisYapan ? girisYapan.kullaniciAdi : null,   // misafirse null
        eposta: eposta,
        tur: tur,
        oyunId: oyunSecimi.value ? Number(oyunSecimi.value) : null,
        baslik: baslik,
        aciklama: aciklama,
        tarih: new Date().toISOString(),
        durum: "Alındı"
    };

    liste.push(yeniSikayet);
    sikayetleriKaydet(liste);

    mesaj.textContent = `Şikayetin alındı. Takip numaran: ${yeniSikayet.no}. En geç 3 iş günü içinde ${eposta} adresine dönüş yapacağız.`;
    mesaj.className = "form-mesaj basarili";

    sikayetForm.reset();
    document.getElementById("aciklamaSayac").textContent = "0";
    if (girisYapan) {
        document.getElementById("sikayetEposta").value = girisYapan.eposta;
        mesaj.textContent += " (+" + XP_KURALLARI.sikayet + " XP kazandın!)";
        kullaniciAlaniniCiz();     // menüdeki seviye güncellensin
        xpCubugunuGuncelle();
    }
    oturumBilgisiniGoster();
});
