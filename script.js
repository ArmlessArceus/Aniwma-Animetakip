const donemselAnimeler = {
    ilk2026: ["Frieren 2. Sezon", "Dungeon Meshi", "KonoSuba"],
    yaz2026: ["Oshi no Ko", "Gintama: Yeni Hikaye", "Bocchi the Rock!"],
    son2026: ["Dandadan", "Re:Zero 3. Sezon", "Blue Box"],
    kis2026: ["Solo Leveling", "Sakamoto Days", "Apothecary Diaries"]
};
const donemSecimi = document.getElementById("donem");
const donemBaslik = document.getElementById("donemBaslik");
const donemListesi = document.getElementById("donemListesi");
if (donemSecimi) {
    donemSecimi.addEventListener("change", function () {
        const secilenDeger = donemSecimi.value;
        const secilenMetin = donemSecimi.options[donemSecimi.selectedIndex].text;
        donemBaslik.textContent = "Seçilen Dönem: " + secilenMetin;
        donemListesi.innerHTML = "";
        const animeler = donemselAnimeler[secilenDeger];
        animeler.forEach(function (animeAdi) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "detay.html";
            a.textContent = animeAdi;
            li.appendChild(a);
            donemListesi.appendChild(li);
        });
    });
}
const sifreForm = document.getElementById("sifreForm");
const sifreInput = document.getElementById("yeni");
const sifreMesaj = document.getElementById("sifreMesaj");
if (sifreForm) {
    sifreForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const girilenSifre = sifreInput.value.trim();
        if (girilenSifre.length < 6) {
            sifreMesaj.textContent = "Şifre en az 6 karakter olmalıdır!";
            sifreMesaj.style.color = "#c05a4d";
        } else {
            sifreMesaj.textContent = "Şifreniz başarıyla güncellendi.";
            sifreMesaj.style.color = "#2e7d32";
            sifreInput.value = "";
        }
    });
}
const detayForm = document.getElementById("detayForm");
const durumSecim = document.getElementById("durum");
const puanSecim = document.getElementById("puan");
const bolumInput = document.getElementById("bolum");
const detayMesaj = document.getElementById("detayMesaj");
if (detayForm) {
    durumSecim.addEventListener("change", function () {
        if (durumSecim.value === "tamamlandi") {
            bolumInput.value = bolumInput.max;
        } else if (durumSecim.value === "izlenecek") {
            bolumInput.value = 0;
        }
    });
    detayForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const secilenDurum = durumSecim.options[durumSecim.selectedIndex].text;
        const secilenPuan = puanSecim.value ? puanSecim.value + "/10" : "Puan verilmedi";
        const izlenenBolum = bolumInput.value;
        detayMesaj.textContent = `Anime listenize eklendi! (Durum: ${secilenDurum} | Bölüm: ${izlenenBolum} | Puan: ${secilenPuan})`;
        detayMesaj.style.color = "#2e7d32";
    });
}
const izlemeListesi = document.querySelector(".izlemelistesi");
const duzenleModal = document.getElementById("duzenleModal");
const modalForm = document.getElementById("modalForm");
const modalAnimeAdi = document.getElementById("modalAnimeAdi");
const modalDurum = document.getElementById("modalDurum");
const modalPuan = document.getElementById("modalPuan");
const modalIptal = document.getElementById("modalIptal");
let duzenlenenSatir = null;
if (izlemeListesi) {
    izlemeListesi.addEventListener("click", function (event) {
        const tiklanan = event.target;
        if (tiklanan.classList.contains("silbuton")) {
            const satir = tiklanan.closest("li");
            const animeAdi = satir.querySelector("strong").textContent;
            if (confirm(`${animeAdi} animesini listeden silmek istediğinize emin misiniz?`)) {
                satir.remove();
                if (izlemeListesi.children.length === 0) {
                    izlemeListesi.innerHTML = "<p>İzleme listenizde henüz anime bulunmuyor.</p>";
                }
            }
        }
        else if (tiklanan.classList.contains("buton") && tiklanan.textContent === "Düzenle") {
            duzenlenenSatir = tiklanan.closest("li");
            const animeAdi = duzenlenenSatir.querySelector("strong").textContent;
            modalAnimeAdi.textContent = animeAdi;
            modalPuan.value = "";
            duzenleModal.classList.add("acik");
        }
    });
    modalForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (duzenlenenSatir) {
            const animeAdi = duzenlenenSatir.querySelector("strong").textContent;
            const bilgiAlani = duzenlenenSatir.querySelector(".listebilgi");
            bilgiAlani.innerHTML = `<strong>${animeAdi}</strong> - ${modalDurum.value} (Puan: ${modalPuan.value})`;
            duzenleModal.classList.remove("acik");
            duzenlenenSatir = null;
        }
    });
    modalIptal.addEventListener("click", function () {
        duzenleModal.classList.remove("acik");
    });
    duzenleModal.addEventListener("click", function (event) {
        if (event.target === duzenleModal) {
            duzenleModal.classList.remove("acik");
        }
    });
}