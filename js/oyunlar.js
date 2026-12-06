// Oyunlar sayfası: tür filtresi, arama ve sıralama

const oyunListesi = document.getElementById("oyunListesi");
const aramaKutusu = document.getElementById("arama");
const siralamaSecimi = document.getElementById("siralama");
const turButonlari = document.querySelectorAll(".filtre-btn");
const sonucBilgi = document.getElementById("sonucBilgi");

let seciliTur = "hepsi";

// Oyun sayfasındaki bir etikete tıklanarak gelindiyse (oyunlar.html?etiket=RPG) o etiket seçili olur
let seciliEtiket = new URLSearchParams(window.location.search).get("etiket");

// Oyunun etiket metnini ("RPG, Açık Dünya") diziye çevirir
function etiketListesi(oyun) {
    return oyun.etiketler.split(",").map(function (e) { return e.trim(); });
}


// Seçili tür, etiket, arama metni ve sıralamaya göre oyunları listeler
function oyunlariListele() {
    const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

    let sonuc = oyunlar.filter(function (oyun) {
        const turUygun = seciliTur === "hepsi" || oyun.tur === seciliTur;
        const etiketUygun = !seciliEtiket || etiketListesi(oyun).includes(seciliEtiket);
        const aramaUygun = oyun.ad.toLocaleLowerCase("tr").includes(aranan) ||
                           oyun.gelistirici.toLocaleLowerCase("tr").includes(aranan);
        return turUygun && etiketUygun && aramaUygun;
    });

    sonuc = sirala(sonuc, siralamaSecimi.value);

    let html = "";
    sonuc.forEach(function (oyun) {
        html += oyunKarti(oyun);
    });
    oyunListesi.innerHTML = html;

    // Sonuç yazısı: etiket seçiliyse "“RPG” etiketli 2 oyun" ve etiketi kaldırma düğmesi
    const sayiYazisi = sonuc.length === 0 ? "Aramanıza uygun oyun bulunamadı." : sonuc.length + " oyun listeleniyor";

    if (seciliEtiket) {
        sonucBilgi.innerHTML = `<span class="secili-etiket">Etiket: <strong>${guvenliMetin(seciliEtiket)}</strong>
            <button type="button" id="etiketKaldir" aria-label="Etiket filtresini kaldır">&times;</button></span> ${sayiYazisi}`;
        document.getElementById("etiketKaldir").addEventListener("click", etiketiKaldir);
    } else {
        sonucBilgi.textContent = sayiYazisi;
    }
}

// Etiket filtresini kaldırır ve adres çubuğundaki ?etiket= kısmını siler
function etiketiKaldir() {
    seciliEtiket = null;
    history.replaceState(null, "", "oyunlar.html");
    oyunlariListele();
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
