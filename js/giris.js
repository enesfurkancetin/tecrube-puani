// Giriş yap / Kayıt ol sayfası

// Zaten giriş yapılmışsa bu sayfada durmaya gerek yok
if (oturumdakiKullanici()) {
    window.location.replace("hesap.html");
}

// Girişten sonra dönülecek sayfa: giris.html?donus=sikayet.html gibi.
// Başka bir siteye yönlendirilemesin diye sadece sitenin kendi .html sayfalarına izin verilir.
const istenenDonus = new URLSearchParams(window.location.search).get("donus") || "";
const donusSayfasi = /^[a-z]+\.html([?#][\w=&#-]*)?$/.test(istenenDonus) ? istenenDonus : "hesap.html";


// ---------- Sekmeler ----------
const girisSekme = document.getElementById("girisSekme");
const kayitSekme = document.getElementById("kayitSekme");
const girisPanel = document.getElementById("girisPanel");
const kayitPanel = document.getElementById("kayitPanel");

function sekmeGoster(hangisi) {
    const kayitMi = hangisi === "kayit";

    kayitPanel.hidden = !kayitMi;
    girisPanel.hidden = kayitMi;

    kayitSekme.classList.toggle("aktif", kayitMi);
    girisSekme.classList.toggle("aktif", !kayitMi);
    kayitSekme.setAttribute("aria-selected", kayitMi);
    girisSekme.setAttribute("aria-selected", !kayitMi);

    history.replaceState(null, "", kayitMi ? "#kayit" : "#giris");
}

girisSekme.addEventListener("click", function () { sekmeGoster("giris"); });
kayitSekme.addEventListener("click", function () { sekmeGoster("kayit"); });

document.getElementById("kayitaGec").addEventListener("click", function (e) {
    e.preventDefault();
    sekmeGoster("kayit");
});
document.getElementById("giriseGec").addEventListener("click", function (e) {
    e.preventDefault();
    sekmeGoster("giris");
});

// giris.html#kayit adresiyle gelindiyse kayıt sekmesi açık başlar
if (window.location.hash === "#kayit") {
    sekmeGoster("kayit");
}


// ---------- Ortak form yardımcıları ----------
function hataGoster(alanId, mesaj) {
    document.getElementById(alanId).classList.add("hatali-alan");
    document.getElementById(alanId + "Hata").textContent = mesaj;
}

function hatalariTemizle(alanIdleri) {
    alanIdleri.forEach(function (id) {
        document.getElementById(id).classList.remove("hatali-alan");
        document.getElementById(id + "Hata").textContent = "";
    });
}

function mesajGoster(kutuId, metin, tur) {
    const kutu = document.getElementById(kutuId);
    kutu.textContent = metin;
    kutu.className = "form-mesaj " + tur;
}

// "Şifreyi göster" kutucukları
document.querySelectorAll(".sifre-goster").forEach(function (kutu) {
    kutu.addEventListener("change", function () {
        const hedef = document.getElementById(kutu.dataset.hedef);
        hedef.type = kutu.checked ? "text" : "password";
        if (hedef.id === "kayitSifre") {
            document.getElementById("kayitSifre2").type = hedef.type;
        }
    });
});


// ---------- Şifre gücü göstergesi ----------
// Her kural için 1 puan: uzunluk, küçük harf, büyük harf, rakam, özel karakter
function sifreGucu(sifre) {
    let puan = 0;
    if (sifre.length >= 8) puan++;
    if (sifre.length >= 12) puan++;
    if (/[a-zçğıöşü]/.test(sifre)) puan++;
    if (/[A-ZÇĞİÖŞÜ]/.test(sifre)) puan++;
    if (/\d/.test(sifre)) puan++;
    if (/[^A-Za-z0-9çğıöşüÇĞİÖŞÜ]/.test(sifre)) puan++;
    return puan;   // 0 - 6
}

document.getElementById("kayitSifre").addEventListener("input", function () {
    const sifre = this.value;
    const cubuk = document.getElementById("sifreGucCubuk");
    const yazi = document.getElementById("sifreGucYazi");

    if (sifre === "") {
        cubuk.style.width = "0";
        yazi.textContent = "En az 8 karakter, harf ve rakam içermeli.";
        return;
    }

    const puan = sifreGucu(sifre);
    let seviye, renk;

    if (puan <= 2) {
        seviye = "Zayıf"; renk = "var(--kirmizi)";
    } else if (puan <= 4) {
        seviye = "Orta"; renk = "var(--sari)";
    } else {
        seviye = "Güçlü"; renk = "var(--yesil)";
    }

    cubuk.style.width = (puan / 6 * 100) + "%";
    cubuk.style.backgroundColor = renk;
    yazi.textContent = "Şifre gücü: " + seviye;
});


// ---------- KAYIT OL ----------
document.getElementById("kayitForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const alanlar = ["kayitAd", "kayitKullanici", "kayitEposta", "kayitSifre", "kayitSifre2", "kayitSozlesme"];
    hatalariTemizle(alanlar);

    const ad = document.getElementById("kayitAd").value.trim();
    const kullaniciAdi = document.getElementById("kayitKullanici").value.trim().toLowerCase();
    const eposta = document.getElementById("kayitEposta").value.trim().toLowerCase();
    const sifre = document.getElementById("kayitSifre").value;
    const sifre2 = document.getElementById("kayitSifre2").value;
    const sozlesme = document.getElementById("kayitSozlesme").checked;

    const kullanicilar = kullanicilariGetir();
    let gecerli = true;

    if (ad.length < 3 || !ad.includes(" ")) {
        hataGoster("kayitAd", "Adını ve soyadını birlikte yaz.");
        gecerli = false;
    }

    // kullanıcı adı: 3-20 karakter, sadece küçük harf, rakam ve alt çizgi
    if (!/^[a-z0-9_]{3,20}$/.test(kullaniciAdi)) {
        hataGoster("kayitKullanici", "3-20 karakter; harf, rakam ve _ kullanılabilir.");
        gecerli = false;
    } else if (kullanicilar.some(function (k) { return k.kullaniciAdi === kullaniciAdi; })) {
        hataGoster("kayitKullanici", "Bu kullanıcı adı alınmış.");
        gecerli = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
        hataGoster("kayitEposta", "Geçerli bir e-posta adresi yaz.");
        gecerli = false;
    } else if (kullanicilar.some(function (k) { return k.eposta === eposta; })) {
        hataGoster("kayitEposta", "Bu e-posta ile zaten bir hesap var.");
        gecerli = false;
    }

    if (sifre.length < 8 || !/[A-Za-zçğıöşüÇĞİÖŞÜ]/.test(sifre) || !/\d/.test(sifre)) {
        hataGoster("kayitSifre", "Şifre en az 8 karakter olmalı ve harf ile rakam içermeli.");
        gecerli = false;
    }

    if (sifre2 === "") {
        hataGoster("kayitSifre2", "Şifreyi tekrar yaz.");
        gecerli = false;
    } else if (sifre !== sifre2) {
        hataGoster("kayitSifre2", "Şifreler aynı değil.");
        gecerli = false;
    }

    if (!sozlesme) {
        hataGoster("kayitSozlesme", "Devam etmek için kutucuğu işaretle.");
        gecerli = false;
    }

    if (!gecerli) {
        mesajGoster("kayitMesaj", "Lütfen işaretli alanları düzelt.", "hata");
        return;
    }

    // yeni kullanıcı nesnesi oluşturulup diziye eklenir
    const yeniKullanici = {
        adSoyad: ad,
        kullaniciAdi: kullaniciAdi,
        eposta: eposta,
        sifreOzeti: await sifreOzeti(sifre),
        kayitTarihi: new Date().toISOString()
    };

    kullanicilar.push(yeniKullanici);
    kullanicilariKaydet(kullanicilar);

    // kayıttan sonra otomatik giriş yapılır
    oturumAc(kullaniciAdi, true);
    mesajGoster("kayitMesaj", "Hesabın oluşturuldu! Yönlendiriliyorsun...", "basarili");

    setTimeout(function () {
        window.location.href = donusSayfasi;
    }, 1000);
});


// ---------- GİRİŞ YAP ----------
document.getElementById("girisForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    hatalariTemizle(["girisKimlik", "girisSifre"]);

    const kimlik = document.getElementById("girisKimlik").value.trim().toLowerCase();
    const sifre = document.getElementById("girisSifre").value;
    const hatirla = document.getElementById("beniHatirla").checked;
    let gecerli = true;

    if (kimlik === "") {
        hataGoster("girisKimlik", "E-posta veya kullanıcı adını yaz.");
        gecerli = false;
    }
    if (sifre === "") {
        hataGoster("girisSifre", "Şifreni yaz.");
        gecerli = false;
    }
    if (!gecerli) {
        mesajGoster("girisMesaj", "Lütfen boş alanları doldur.", "hata");
        return;
    }

    // e-posta ya da kullanıcı adı ile eşleşen hesabı bulur
    const kullanici = kullanicilariGetir().find(function (k) {
        return k.eposta === kimlik || k.kullaniciAdi === kimlik;
    });

    const ozet = await sifreOzeti(sifre);

    // güvenlik için hangisinin yanlış olduğu söylenmez
    if (!kullanici || kullanici.sifreOzeti !== ozet) {
        mesajGoster("girisMesaj", "E-posta / kullanıcı adı veya şifre hatalı.", "hata");
        return;
    }

    oturumAc(kullanici.kullaniciAdi, hatirla);
    mesajGoster("girisMesaj", "Giriş başarılı, hoş geldin " + kullanici.adSoyad.split(" ")[0] + "!", "basarili");

    setTimeout(function () {
        window.location.href = donusSayfasi;
    }, 800);
});
