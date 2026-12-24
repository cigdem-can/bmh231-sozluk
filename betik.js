// BMH231 Kavram Sözlüğü - Çiğdem CAN

// Sayfadaki öğeleri seçiyorum
const kartlarKutusu = document.querySelector("#kartlar");
const durum = document.querySelector("#durum");
const aramaKutusu = document.querySelector("#arama");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugmeleri button");
const temaDugmesi = document.querySelector("#tema-dugmesi");

// Durum (state)
let kavramlar = [];   // kavramlar.json'dan gelen bütün kavramlar
let seciliHafta = 0;  // 0 = Tümü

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

// Seçili haftaya ve arama kutusuna göre listeyi süzer,
// kartları ve durum satırını günceller
function listeyiGuncelle() {
    const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr").replaceAll("ı", "i");

    const sonuc = kavramlar.filter((kavram) => {
        const haftaUyuyor = seciliHafta === 0 || kavram.hafta === seciliHafta;

        const terim = kavram.terim.toLocaleLowerCase("tr").replaceAll("ı", "i");
        const tanim = kavram.tanim.toLocaleLowerCase("tr").replaceAll("ı", "i");
        const aramaUyuyor = terim.includes(aranan) || tanim.includes(aranan);

        return haftaUyuyor && aramaUyuyor;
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

// Hafta düğmeleri
for (const dugme of haftaDugmeleri) {
    dugme.addEventListener("click", () => {
        if (dugme.textContent === "Tümü") {
            seciliHafta = 0;
        } else {
            // "Hafta 7" -> ["Hafta", "7"] -> 7
            seciliHafta = Number(dugme.textContent.split(" ")[1]);
        }

        // Seçili düğmeyi belli etmek için aktif sınıfını taşıyorum
        for (const d of haftaDugmeleri) {
            d.classList.remove("aktif");
        }
        dugme.classList.add("aktif");

        listeyiGuncelle();
    });
}

// Tema düğmesi: body'ye koyu sınıfını ekleyip kaldırıyor
temaDugmesi.addEventListener("click", () => {
    const koyuMu = document.body.classList.toggle("koyu");
    temaDugmesi.textContent = koyuMu ? "Açık tema" : "Koyu tema";
});

kavramlariYukle();