// Ana sayfa: öne çıkan inceleme, son incelemeler, en yüksek puanlar ve favoriler

// Çıkış yılına göre en yeniden eskiye sıralanmış kopya
const yeniSirali = oyunlar.slice().sort(function (a, b) {
    return b.yil - a.yil;
});

// En yeni oyun "öne çıkan inceleme" olarak büyük gösterilir
function oneCikaniGoster() {
    const oyun = yeniSirali[0];
    const puan = oyun.puanlar.tecrubePuani;

    document.getElementById("oneCikan").innerHTML = `
        <article class="one-cikan">
            <a href="oyun.html?id=${oyun.id}">
                <img src="images/oyunlar/${oyun.gorsel}-1.jpg" alt="${oyun.ad} oyun içi görüntü" fetchpriority="high">
            </a>
            <div class="one-cikan-bilgi">
                <span class="puan-kutu buyuk ${puanRengi(puan, 100)}">${puan}</span>
                <div>
                    <h3><a href="oyun.html?id=${oyun.id}">${oyun.ad} İncelemesi</a></h3>
                    <p class="kart-meta">${oyun.gelistirici} · ${oyun.yil} · ${turAdlari[oyun.tur]}</p>
                    <p>${oyun.ozet}</p>
                </div>
            </div>
        </article>`;
}

// Öne çıkan dışındaki en yeni 4 inceleme
function sonIncelemeleriGoster() {
    let html = "";
    for (let i = 1; i <= 4; i++) {
        html += oyunKarti(yeniSirali[i]);
    }
    document.getElementById("sonIncelemeler").innerHTML = html;
}

// Yan sütundaki numaralı liste: bizim puanımıza göre ilk 5 oyun
function enIyileriGoster() {
    const sirali = oyunlar.slice().sort(function (a, b) {
        return b.puanlar.tecrubePuani - a.puanlar.tecrubePuani;
    });

    let html = "";
    sirali.slice(0, 5).forEach(function (oyun) {
        html += `
            <li>
                <a href="oyun.html?id=${oyun.id}">${oyun.ad}</a>
                <span class="puan-kutu kucuk ${puanRengi(oyun.puanlar.tecrubePuani, 100)}">${oyun.puanlar.tecrubePuani}</span>
            </li>`;
    });

    document.getElementById("enIyiler").innerHTML = html;
}

// Kullanıcının favoriye eklediği oyunları gösterir
function favorileriGoster() {
    const alan = document.getElementById("favoriAlan");
    const favoriIdler = favorileriGetir();

    if (favoriIdler.length === 0) {
        alan.innerHTML = '<p class="bos-mesaj">Henüz favori eklemedin. Oyun sayfalarındaki "Favorilere ekle" butonunu kullanabilirsin.</p>';
        return;
    }

    let html = "";
    favoriIdler.forEach(function (id) {
        const oyun = oyunlar.find(function (o) {
            return o.id === id;
        });
        if (oyun) {
            html += `<a href="oyun.html?id=${oyun.id}" class="favori-etiket">${oyun.ad}</a>`;
        }
    });
    alan.innerHTML = html;
}

oneCikaniGoster();
sonIncelemeleriGoster();
enIyileriGoster();
favorileriGoster();
