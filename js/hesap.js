// Hesap ayarları sayfası: profil, şifre, favoriler, şikayetler, hesap silme, çıkış

const aktifKullanici = oturumdakiKullanici();

// Giriş yapılmamışsa giriş sayfasına gönderilir, girişten sonra buraya geri dönülür
if (!aktifKullanici) {
    window.location.replace("giris.html?donus=hesap.html");
} else {
    hesapSayfasiniBaslat();
}


// Formlardaki hata mesajı yardımcıları
function alanHatasi(alanId, mesaj) {
    document.getElementById(alanId).classList.add("hatali-alan");
    document.getElementById(alanId + "Hata").textContent = mesaj;
}

function alanHatalariniTemizle(alanIdleri) {
    alanIdleri.forEach(function (id) {
        document.getElementById(id).classList.remove("hatali-alan");
        document.getElementById(id + "Hata").textContent = "";
    });
}

function formMesaji(kutuId, metin, tur) {
    const kutu = document.getElementById(kutuId);
    kutu.textContent = metin;
    kutu.className = "form-mesaj " + tur;
}

// Kullanıcı listesinde aktif kullanıcının bilgilerini değiştirip kaydeder
function kullaniciyiGuncelle(degisiklikler) {
    const liste = kullanicilariGetir();
    const sira = liste.findIndex(function (k) {
        return k.kullaniciAdi === aktifKullanici.kullaniciAdi;
    });

    Object.assign(liste[sira], degisiklikler);
    Object.assign(aktifKullanici, degisiklikler);
    kullanicilariKaydet(liste);
}


function hesapSayfasiniBaslat() {
    ustBilgiyiDoldur();
    profilFormunuHazirla();
    sifreFormunuHazirla();
    favorileriListele();
    sikayetleriListele();
    hesapSilmeyiHazirla();

    document.getElementById("hesapCikisBtn").addEventListener("click", cikisYap);
}


// ---------- Sol menüdeki kimlik ve başlık ----------
function ustBilgiyiDoldur() {
    const k = aktifKullanici;
    document.getElementById("hesapAvatar").textContent = k.adSoyad.charAt(0).toLocaleUpperCase("tr");
    document.getElementById("hesapAd").textContent = k.adSoyad;
    document.getElementById("hesapKullaniciAdi").textContent = "@" + k.kullaniciAdi;
    document.getElementById("hesapOzet").textContent = "Üyelik tarihi: " + tarihYazisi(k.kayitTarihi);
    seviyeyiGoster();
}

// Sol menüdeki seviye, XP çubuğu ve XP kazanma kuralları
function seviyeyiGoster() {
    document.getElementById("hesapSeviye").innerHTML = seviyeHTML(aktifKullanici) + `
        <ul class="xp-kazanma">
            <li>Hesap açmak <b>+${XP_KURALLARI.kayit} XP</b></li>
            <li>Favoriye oyun eklemek <b>+${XP_KURALLARI.favori} XP</b></li>
            <li>Şikayet / hata bildirmek <b>+${XP_KURALLARI.sikayet} XP</b></li>
        </ul>`;
    xpCubugunuGuncelle();
}


// ---------- Profil bilgileri ----------
function profilFormunuHazirla() {
    document.getElementById("profilAd").value = aktifKullanici.adSoyad;
    document.getElementById("profilKullanici").value = aktifKullanici.kullaniciAdi;
    document.getElementById("profilEposta").value = aktifKullanici.eposta;

    document.getElementById("profilForm").addEventListener("submit", function (e) {
        e.preventDefault();
        alanHatalariniTemizle(["profilAd", "profilEposta"]);

        const ad = document.getElementById("profilAd").value.trim();
        const eposta = document.getElementById("profilEposta").value.trim().toLowerCase();
        let gecerli = true;

        if (ad.length < 3 || !ad.includes(" ")) {
            alanHatasi("profilAd", "Adını ve soyadını birlikte yaz.");
            gecerli = false;
        }

        // e-posta başka bir hesapta kullanılıyor mu?
        const baskasindaVar = kullanicilariGetir().some(function (k) {
            return k.eposta === eposta && k.kullaniciAdi !== aktifKullanici.kullaniciAdi;
        });

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
            alanHatasi("profilEposta", "Geçerli bir e-posta adresi yaz.");
            gecerli = false;
        } else if (baskasindaVar) {
            alanHatasi("profilEposta", "Bu e-posta başka bir hesapta kullanılıyor.");
            gecerli = false;
        }

        if (!gecerli) {
            formMesaji("profilMesaj", "Lütfen işaretli alanları düzelt.", "hata");
            return;
        }

        kullaniciyiGuncelle({ adSoyad: ad, eposta: eposta });
        ustBilgiyiDoldur();
        kullaniciAlaniniCiz();   // üst menüdeki isim de güncellensin
        formMesaji("profilMesaj", "Profil bilgilerin kaydedildi.", "basarili");
    });
}


// ---------- Şifre değiştir ----------
function sifreFormunuHazirla() {
    document.getElementById("sifreForm").addEventListener("submit", async function (e) {
        e.preventDefault();
        const alanlar = ["mevcutSifre", "yeniSifre", "yeniSifre2"];
        alanHatalariniTemizle(alanlar);

        const mevcut = document.getElementById("mevcutSifre").value;
        const yeni = document.getElementById("yeniSifre").value;
        const yeni2 = document.getElementById("yeniSifre2").value;
        let gecerli = true;

        if (mevcut === "") {
            alanHatasi("mevcutSifre", "Mevcut şifreni yaz.");
            gecerli = false;
        } else if (await sifreOzeti(mevcut) !== aktifKullanici.sifreOzeti) {
            alanHatasi("mevcutSifre", "Mevcut şifre yanlış.");
            gecerli = false;
        }

        if (yeni.length < 8 || !/[A-Za-zçğıöşüÇĞİÖŞÜ]/.test(yeni) || !/\d/.test(yeni)) {
            alanHatasi("yeniSifre", "En az 8 karakter, harf ve rakam içermeli.");
            gecerli = false;
        } else if (yeni === mevcut) {
            alanHatasi("yeniSifre", "Yeni şifre eskisiyle aynı olamaz.");
            gecerli = false;
        }

        if (yeni !== yeni2) {
            alanHatasi("yeniSifre2", "Şifreler aynı değil.");
            gecerli = false;
        }

        if (!gecerli) {
            formMesaji("sifreMesaj", "Şifre güncellenemedi.", "hata");
            return;
        }

        kullaniciyiGuncelle({ sifreOzeti: await sifreOzeti(yeni) });
        this.reset();
        formMesaji("sifreMesaj", "Şifren güncellendi.", "basarili");
    });
}


// ---------- Favoriler ----------
function favorileriListele() {
    const liste = document.getElementById("favoriListesi");
    const favoriler = favorileriGetir();

    if (favoriler.length === 0) {
        liste.innerHTML = '<li class="bos-mesaj">Henüz favori oyunun yok. <a href="oyunlar.html">Oyunlara göz at</a>.</li>';
        return;
    }

    let html = "";
    favoriler.forEach(function (id) {
        const oyun = oyunlar.find(function (o) { return o.id === id; });
        if (!oyun) return;

        html += `
            <li>
                <img src="images/oyunlar/${oyun.gorsel}-kapak.jpg" alt="" loading="lazy">
                <a href="oyun.html?id=${oyun.id}">${oyun.ad}</a>
                <span class="puan-kutu kucuk ${puanRengi(oyun.puanlar.tecrubePuani, 100)}">${oyun.puanlar.tecrubePuani}</span>
                <button class="kaldir-btn" data-id="${oyun.id}" aria-label="${oyun.ad} favorilerden çıkar">Kaldır</button>
            </li>`;
    });
    liste.innerHTML = html;

    // "Kaldır" butonları
    liste.querySelectorAll(".kaldir-btn").forEach(function (buton) {
        buton.addEventListener("click", function () {
            const id = Number(buton.dataset.id);
            favorileriKaydet(favorileriGetir().filter(function (f) { return f !== id; }));
            favorileriListele();
            seviyeyiGoster();
        });
    });
}


// ---------- Şikayetlerim ----------
function sikayetleriListele() {
    const alan = document.getElementById("sikayetAlani");

    const benimkiler = sikayetleriGetir()
        .filter(function (s) { return s.kullaniciAdi === aktifKullanici.kullaniciAdi; })
        .reverse();   // en yeni en üstte

    if (benimkiler.length === 0) {
        alan.innerHTML = '<p class="bos-mesaj">Henüz şikayet göndermedin.</p>';
        return;
    }

    let satirlar = "";
    benimkiler.forEach(function (s) {
        const oyun = oyunlar.find(function (o) { return o.id === s.oyunId; });
        const gerCekBtn = s.durum === "Alındı"
            ? `<button class="kaldir-btn" data-no="${s.no}">Geri çek</button>`
            : "";

        satirlar += `
            <tr>
                <td><strong>${s.no}</strong></td>
                <td>${guvenliMetin(s.tur)}<small>${guvenliMetin(s.baslik)}</small></td>
                <td>${oyun ? oyun.ad : "—"}</td>
                <td>${tarihYazisi(s.tarih)}</td>
                <td><span class="durum durum-${s.durum.toLocaleLowerCase("tr").replace(" ", "-")}">${s.durum}</span></td>
                <td>${gerCekBtn}</td>
            </tr>`;
    });

    alan.innerHTML = `
        <table class="sikayet-tablo">
            <thead>
                <tr><th>No</th><th>Konu</th><th>Oyun</th><th>Tarih</th><th>Durum</th><th></th></tr>
            </thead>
            <tbody>${satirlar}</tbody>
        </table>`;

    // "Geri çek" butonları: şikayetin durumu değiştirilir
    alan.querySelectorAll("[data-no]").forEach(function (buton) {
        buton.addEventListener("click", function () {
            if (!confirm(buton.dataset.no + " numaralı şikayet geri çekilsin mi?")) return;

            const tumu = sikayetleriGetir();
            const sikayet = tumu.find(function (s) { return s.no === buton.dataset.no; });
            sikayet.durum = "Geri çekildi";
            sikayetleriKaydet(tumu);
            sikayetleriListele();
            seviyeyiGoster();   // geri çekilen şikayetin XP'si düşer
        });
    });
}


// ---------- Hesabı sil ----------
function hesapSilmeyiHazirla() {
    document.getElementById("silForm").addEventListener("submit", async function (e) {
        e.preventDefault();
        alanHatalariniTemizle(["silSifre"]);

        const sifre = document.getElementById("silSifre").value;

        if (sifre === "") {
            alanHatasi("silSifre", "Onay için şifreni yaz.");
            return;
        }
        if (await sifreOzeti(sifre) !== aktifKullanici.sifreOzeti) {
            alanHatasi("silSifre", "Şifre yanlış.");
            return;
        }
        if (!confirm("Hesabın kalıcı olarak silinecek. Emin misin?")) return;

        const ad = aktifKullanici.kullaniciAdi;
        kullanicilariKaydet(kullanicilariGetir().filter(function (k) { return k.kullaniciAdi !== ad; }));
        sikayetleriKaydet(sikayetleriGetir().filter(function (s) { return s.kullaniciAdi !== ad; }));
        localStorage.removeItem("tpFavoriler_" + ad);   // kullanıcının favorileri de silinir

        cikisYap();
    });
}
