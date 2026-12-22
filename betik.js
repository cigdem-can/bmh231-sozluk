// BMH231 Kavram Sözlüğü - Çiğdem CAN

// Sayfadaki öğeleri seçiyorum
const kartlarKutusu = document.querySelector("#kartlar");
const durum = document.querySelector("#durum");
const aramaKutusu = document.querySelector("#arama");

// Durum (state): kavramlar.json'dan gelen bütün kavramlar
let kavramlar = [];

// Verilen listedeki her kavram için bir kart oluşturur
function kartlariCiz(liste) {
    // Önce eski kartları temizliyorum
    kartlarKutusu.textContent = "";

    for (const kavram of liste) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim + " ";

        const ingilizce = document.createElement("span");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;
        baslik.append(ingilizce);

        const etiket = document.createElement("p");
        etiket.className = "etiket";
        etiket.textContent = `Hafta ${kavram.hafta}`;

        const tanim = document.createElement("p");
        tanim.textContent = kavram.tanim;

        const ornek = document.createElement("p");
        ornek.className = "ornek";
        const ornekBaslik = document.createElement("strong");
        ornekBaslik.textContent = "Örnek:";
        ornek.append(ornekBaslik, " " + kavram.ornek);

        kart.append(baslik, etiket, tanim, ornek);
        kartlarKutusu.append(kart);
    }
}

// Arama kutusuna göre listeyi süzer, kartları ve durum satırını günceller
function listeyiGuncelle() {
    const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter((kavram) => {
        const terim = kavram.terim.toLocaleLowerCase("tr");
        const tanim = kavram.tanim.toLocaleLowerCase("tr");
        return terim.includes(aranan) || tanim.includes(aranan);
    });

    kartlariCiz(sonuc);

    if (sonuc.length === 0) {
        durum.textContent = "Aramanıza uygun kavram yok.";
    } else {
        durum.textContent = `${sonuc.length} kavram gösteriliyor`;
    }
}

// kavramlar.json dosyasını çekip kartları çizer
async function kavramlariYukle() {
    durum.textContent = "Kavramlar yükleniyor...";
    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }
        kavramlar = await yanit.json();
        listeyiGuncelle();
    } catch (hata) {
        durum.textContent = "Kavramlar yüklenemedi: " + hata.message;
        durum.classList.add("hata");
    }
}

// Kutuya her yazıldığında liste yeniden süzülüyor
aramaKutusu.addEventListener("input", listeyiGuncelle);

kavramlariYukle();