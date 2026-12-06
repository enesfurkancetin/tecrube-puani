// Oyunlar sayfası: tür filtresi, arama ve sıralama

const oyunListesi = document.getElementById("oyunListesi");
const aramaKutusu = document.getElementById("arama");
const siralamaSecimi = document.getElementById("siralama");
const turButonlari = document.querySelectorAll(".filtre-btn");
const sonucBilgi = document.getElementById("sonucBilgi");

let seciliTur = "hepsi";


// Seçili tür, arama metni ve sıralamaya göre oyunları listeler
function oyunlariListele() {
    const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

    let sonuc = oyunlar.filter(function (oyun) {
        const turUygun = seciliTur === "hepsi" || oyun.tur === seciliTur;
        const aramaUygun = oyun.ad.toLocaleLowerCase("tr").includes(aranan) ||
                           oyun.gelistirici.toLocaleLowerCase("tr").includes(aranan);
        return turUygun && aramaUygun;
    });

    sonuc = sirala(sonuc, siralamaSecimi.value);

    if (sonuc.length === 0) {
        oyunListesi.innerHTML = "";
        sonucBilgi.textContent = "Aramanıza uygun oyun bulunamadı.";
        return;
    }

    let html = "";
    sonuc.forEach(function (oyun) {
        html += oyunKarti(oyun);
    });

    oyunListesi.innerHTML = html;
    sonucBilgi.textContent = sonuc.length + " oyun listeleniyor";
}

// Diziyi seçilen ölçüte göre sıralar (orijinal diziyi bozmamak için kopyası alınır)
function sirala(liste, olcut) {
    const kopya = liste.slice();

    if (olcut === "puan") {
        kopya.sort(function (a, b) { return b.puanlar.tecrubePuani - a.puanlar.tecrubePuani; });
    } else if (olcut === "metacritic") {
        kopya.sort(function (a, b) { return b.puanlar.metacritic - a.puanlar.metacritic; });
    } else if (olcut === "yeni") {
        kopya.sort(function (a, b) { return b.yil - a.yil; });
    } else if (olcut === "ad") {
        kopya.sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); });
    }
    return kopya;
}


// Tür butonları
turButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
        turButonlari.forEach(function (b) {
            b.classList.remove("active");
        });
        buton.classList.add("active");

        seciliTur = buton.dataset.tur;
        oyunlariListele();
    });
});

aramaKutusu.addEventListener("input", oyunlariListele);
siralamaSecimi.addEventListener("change", oyunlariListele);

oyunlariListele();
