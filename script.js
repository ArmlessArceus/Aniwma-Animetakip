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
const girisEkrani = document.getElementById("girisEkrani");
const profilIcerik = document.getElementById("profilIcerik");
const girisForm = document.getElementById("girisForm");
const kullaniciInput = document.getElementById("kullaniciAdi");
const girisSifreInput = document.getElementById("girisSifre");
const girisMesaj = document.getElementById("girisMesaj");
const cikisButon = document.getElementById("cikisButon");
const sifreForm = document.getElementById("sifreForm");
const sifreInput = document.getElementById("yeni");
const sifreMesaj = document.getElementById("sifreMesaj");
if (girisEkrani && profilIcerik) {
    function kayitliSifreyiAl() {
        return localStorage.getItem("aniwmaSifre") || "123456";
    }
    function ekraniGuncelle() {
        const girisYapildi = localStorage.getItem("aniwmaGiris") === "true";
        if (girisYapildi) {
            girisEkrani.classList.add("gizli");
            profilIcerik.classList.remove("gizli");
        } else {
            girisEkrani.classList.remove("gizli");
            profilIcerik.classList.add("gizli");
        }
    }
    ekraniGuncelle();
    girisForm.addEventListener("submit", function (event) {
        event.preventDefault();
        kullaniciInput.classList.remove("hatali-input");
        girisSifreInput.classList.remove("hatali-input");
        const ad = kullaniciInput.value.trim();
        const sifre = girisSifreInput.value;
        if (ad === "" || sifre === "") {
            girisMesaj.textContent = "Kullanıcı adı ve şifre boş bırakılamaz!";
            girisMesaj.style.color = "#c05a4d";
            if (ad === "") kullaniciInput.classList.add("hatali-input");
            if (sifre === "") girisSifreInput.classList.add("hatali-input");
            return;
        }
        if (ad === "Armless Arceus" && sifre === kayitliSifreyiAl()) {
            localStorage.setItem("aniwmaGiris", "true");
            girisMesaj.textContent = "";
            kullaniciInput.value = "";
            girisSifreInput.value = "";
            ekraniGuncelle();
        } else {
            girisMesaj.textContent = "Kullanıcı adı veya şifre hatalı!";
            girisMesaj.style.color = "#c05a4d";
            kullaniciInput.classList.add("hatali-input");
            girisSifreInput.classList.add("hatali-input");
        }
    });
    cikisButon.addEventListener("click", function () {
        localStorage.removeItem("aniwmaGiris");
        sifreMesaj.textContent = "";
        ekraniGuncelle();
    });
}
if (sifreForm) {
    sifreForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const girilenSifre = sifreInput.value;
        sifreInput.classList.remove("hatali-input");
        if (girilenSifre.trim() === "") {
            sifreMesaj.textContent = "Şifre alanı boş bırakılamaz!";
            sifreMesaj.style.color = "#c05a4d";
            sifreInput.classList.add("hatali-input");
        } else if (girilenSifre.includes(" ")) {
            sifreMesaj.textContent = "Şifre içinde boşluk karakteri olamaz!";
            sifreMesaj.style.color = "#c05a4d";
            sifreInput.classList.add("hatali-input");
        } else if (girilenSifre.length < 6) {
            sifreMesaj.textContent = "Şifre en az 6 karakter olmalıdır!";
            sifreMesaj.style.color = "#c05a4d";
            sifreInput.classList.add("hatali-input");
        } else {
            localStorage.setItem("aniwmaSifre", girilenSifre);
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
        bolumInput.classList.remove("hatali-input");
        puanSecim.classList.remove("hatali-input");
        const durum = durumSecim.value;
        const puan = puanSecim.value;
        const bolumDeger = bolumInput.value.trim();
        const bolumSayi = Number(bolumDeger);
        const maxBolum = Number(bolumInput.max);
        if (bolumDeger === "" || isNaN(bolumSayi)) {
            detayMesaj.textContent = "Lütfen geçerli bir bölüm sayısı girin!";
            detayMesaj.style.color = "#c05a4d";
            bolumInput.classList.add("hatali-input");
            return;
        }
        if (bolumSayi < 0 || bolumSayi > maxBolum) {
            detayMesaj.textContent = `Bölüm sayısı 0 ile ${maxBolum} arasında olmalıdır!`;
            detayMesaj.style.color = "#c05a4d";
            bolumInput.classList.add("hatali-input");
            return;
        }
        if (durum === "tamamlandi" && bolumSayi < maxBolum) {
            detayMesaj.textContent = `Tamamlanan bir animede bölüm sayısı ${maxBolum} olmalıdır!`;
            detayMesaj.style.color = "#c05a4d";
            bolumInput.classList.add("hatali-input");
            return;
        }
        if (durum === "tamamlandi" && puan === "") {
            detayMesaj.textContent = "Tamamladığınız animeye lütfen bir puan verin!";
            detayMesaj.style.color = "#c05a4d";
            puanSecim.classList.add("hatali-input");
            return;
        }
        if (durum === "izlenecek" && bolumSayi > 0) {
            detayMesaj.textContent = "Henüz izlemediğiniz bir animede bölüm sayısı 0 olmalıdır!";
            detayMesaj.style.color = "#c05a4d";
            bolumInput.classList.add("hatali-input");
            return;
        }
        const secilenDurum = durumSecim.options[durumSecim.selectedIndex].text;
        const secilenPuan = puan ? puan + "/10" : "Puan verilmedi";
        detayMesaj.textContent = `Anime listenize eklendi! (Durum: ${secilenDurum} | Bölüm: ${bolumSayi} | Puan: ${secilenPuan})`;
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
const silModal = document.getElementById("silModal");
const silMesaj = document.getElementById("silMesaj");
const silOnay = document.getElementById("silOnay");
const silIptal = document.getElementById("silIptal");
let duzenlenenSatir = null;
let silinecekSatir = null;
if (izlemeListesi) {
    izlemeListesi.addEventListener("click", function (event) {
        const tiklanan = event.target;
        if (tiklanan.classList.contains("silbuton")) {
            silinecekSatir = tiklanan.closest("li");
            const animeAdi = silinecekSatir.querySelector("strong").textContent;
            silMesaj.innerHTML = `<strong>${animeAdi}</strong> animesini listenizden silmek istediğinize emin misiniz?`;
            silModal.classList.add("acik");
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
    silOnay.addEventListener("click", function () {
        if (silinecekSatir) {
            silinecekSatir.remove();
            silinecekSatir = null;
            silModal.classList.remove("acik");
            if (izlemeListesi.children.length === 0) {
                izlemeListesi.innerHTML = "<p>İzleme listenizde henüz anime bulunmuyor.</p>";
            }
        }
    });
    silIptal.addEventListener("click", function () {
        silModal.classList.remove("acik");
        silinecekSatir = null;
    });
    silModal.addEventListener("click", function (event) {
        if (event.target === silModal) {
            silModal.classList.remove("acik");
            silinecekSatir = null;
        }
    });
}