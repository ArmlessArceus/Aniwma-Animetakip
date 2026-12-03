# Aniwma - Anime Takip Platformu

Web Programlama dersi kapsamında geliştirilen **Aniwma**, kullanıcıların popüler ve dönemsel animeleri keşfedebileceği, anime detaylarını inceleyebileceği ve kendi izleme listelerini yönetebileceği çok sayfalı, mobil uyumlu bir web uygulamasıdır.

## Kullanılan Teknolojiler

* **HTML5:** Semantik sayfa yapısı (`header`, `nav`, `main`, `section`, `article`, `footer`).
* **CSS3:** Merkezi stil dosyası (`style.css`), Flexbox düzeni, CSS sayaçları (`counter`), özel Modal tasarımı, `@media` sorguları ile tam mobil uyumluluk ve Google Fonts (`Poppins`).
* **JavaScript (Vanilla JS):** Merkezi `script.js` mimarisi, DOM manipülasyonu, form doğrulama, dinamik filtreleme ve olay delegasyonu (Event Delegation).

## Sayfalar ve Özellikler

* **Ana Sayfa (`index.html`):** Karşılama alanı ve Flexbox ile düzenlenmiş popüler anime afiş galerisi.
* **En İyi Animeler (`tani.html`):** CSS sayaçları ve küçük afişlerle oluşturulmuş sıralama listesi.
* **Dönemsel Animeler (`donemsel.html`):** Seçilen sezona göre sayfa yenilenmeden başlığı ve anime listesini dinamik olarak güncelleyen filtreleme yapısı.
* **Anime Haberleri (`anihaber.html`):** Güncel anime duyurularının listelendiği haber kartları.
* **Anime Detayları (`detay.html`):**
  * İzleme durumuna göre bölüm sayısını otomatik güncelleyen ("Tamamlandı" seçildiğinde maksimum bölüme eşitleyen) ve onay mesajı veren listeye ekleme formu.
  * Mobilde kart görünümüne dönüşen (`data-label` destekli) istatistik tablosu.
* **Profil (`profil.html`):** Kullanıcı izleme istatistikleri, favori animeler ve karakter uzunluğu kontrolü yapan şifre güncelleme formu.
* **İzleme Listem (`listem.html`):** Olay delegasyonu ile çalışan onaylı silme işlemi ve özel Modal (açılır pencere) üzerinden durum/puan güncelleme özelliği.

## Proje Yapısı

```text
aniwma/
├── index.html
├── tani.html
├── donemsel.html
├── anihaber.html
├── detay.html
├── profil.html
├── listem.html
├── style.css
├── script.js
└── README.md
[Proje drive linki]
https://drive.google.com/drive/folders/1ImeEd9qjF585AkFxqYy1pIxLGUh_L_BO
