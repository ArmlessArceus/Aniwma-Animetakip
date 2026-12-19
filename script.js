const donemselAnimeler = {
    ilk2026: ["atelier", "rezero4", "koorinojouheki","nippons","marriagetoxin","tsuew2"],
    yaz2026: ["superfutari", "yanineko", "bleachkashintan","youjosenki2","kimigshinu","tenmakunojaadugar"],
    son2026: ["kusuriya3", "aonoh2", "blackc2","hotarunoyomeiri","fooln"],
    kis2026: ["kininatteruhito", "oshinoko3", "frieren2","fatesfake","jigoraku2"]
};


const animeVerileri = {
    frieren: {
        ad: "Frieren: Beyond Journey's End",
        resim: "https://cdn.myanimelist.net/images/anime/1015/138006l.jpg",
        aciklama: "Büyücü Frieren ve cesur grubunun İblis Kral'ı yenmesinden sonraki yılları anlatan huzurlu ve duygusal bir yolculuk hikayesi.",
        studyo: "Madhouse",
        bolum: 28,
        yil: "2023",
        durum: "Tamamlandı",
        puan: "9.24"
    },
    aot: {
        ad: "Attack on Titan",
        resim: "https://cdn.myanimelist.net/images/anime/10/47347l.jpg",
        aciklama: "Devlerin tehdidi altındaki insanlığın, devasa surların ardında verdiği hayatta kalma ve özgürlük mücadelesi.",
        studyo: "Wit Studio",
        bolum: 25,
        yil: "2013",
        durum: "Tamamlandı",
        puan: "8.58"
    },
    kon: {
        ad: "K-On!",
        resim: "https://cdn.myanimelist.net/images/anime/10/76120.jpg",
        aciklama: "Kapanmak üzere olan lise hafif müzik kulübünü kurtarmak için bir araya gelen dört arkadaşın neşeli ve müzik dolu günleri.",
        studyo: "Kyoto Animation",
        bolum: 13,
        yil: "2009",
        durum: "Tamamlandı",
        puan: "7.87"
    },
    shoujoshuumatsu: {
        ad: "Shoujo Shuumatsu Ryokou",
        resim: "https://cdn.myanimelist.net/images/anime/12/88321.jpg",
        aciklama: "Medeniyetin çöktüğü ıssız bir dünyada, iki genç kızın paletli araçlarıyla hayatta kalma ve anlam arayışı yolculuğu.",
        studyo: "White Fox",
        bolum: 12,
        yil: "2017",
        durum: "Tamamlandı",
        puan: "8.25"
    },
    kusuriyasecond: {
        ad: "Kusuriya no Hitorigoto 2. Sezon",
        resim: "https://cdn.myanimelist.net/images/anime/1025/147458.jpg",
        aciklama: "İmparatorluk sarayındaki gizemleri ve zehir vakalarını kıvrak zekasıyla çözen eczacı Maomao'nun yeni maceraları.",
        studyo: "OLM",
        bolum: 24,
        yil: "2025",
        durum: "Tamamlandı",
        puan: "8.9"
    },
    kaoruhana: {
        ad: "Kaoru Hana wa Rin to Saku",
        resim: "https://cdn.myanimelist.net/images/anime/1744/150433.jpg",
        aciklama: "Birbirine zıt iki komşu liseden Rintaro ve Kaoruko'nun önyargıları aşan sıcak ve samimi hikayesi.",
        studyo: "CloverWorks",
        bolum: 13,
        yil: "2025",
        durum: "Tamamlandı",
        puan: "8.44"
    },
    ngevangelion: {
        ad: "Neon Genesis Evangelion",
        resim: "https://cdn.myanimelist.net/images/anime/1314/108941.jpg",
        aciklama: "Melekler olarak bilinen gizemli varlıklara karşı dev biyomekanik Evangelion'ları kullanan genç pilotların psikolojik savaşı.",
        studyo: "Gainax",
        bolum: 26,
        yil: "1995",
        durum: "Tamamlandı",
        puan: "8.38"
    },
    codegeass: {
        ad: "Code Geass: Hangyaku no Lelouch",
        resim: "https://cdn.myanimelist.net/images/anime/1032/135088.jpg",
        aciklama: "Başkalarına mutlak itaat ettirme gücü 'Geass'ı elde eden sürgün prens Lelouch'un Kutsal Britanya İmparatorluğu'na karşı isyanı.",
        studyo: "Sunrise",
        bolum: 25,
        yil: "2006",
        durum: "Tamamlandı",
        puan: "8.71"
    },
    zankyou: {
        ad: "Zankyou no Terror",
        resim: "https://cdn.myanimelist.net/images/anime/1417/117422.jpg",
        aciklama: "Tokyo'da şifreli videolar paylaşarak şehri sarsan Nine ve Twelve adlı iki gizemli gencin geçmişle hesaplaşması.",
        studyo: "MAPPA",
        bolum: 11,
        yil: "2014",
        durum: "Tamamlandı",
        puan: "8.08"
    },
    shieldhero: {
        ad: "Tate no Yuusha no Nariagari",
        resim: "https://cdn.myanimelist.net/images/anime/1490/101365.jpg",
        aciklama: "Kalkan Kahramanı olarak başka bir dünyaya çağrılan Naofumi'nin, uğradığı ihanetin ardından sıfırdan yükselişi.",
        studyo: "Kinema Citrus",
        bolum: 25,
        yil: "2019",
        durum: "Tamamlandı",
        puan: "7.89"
    },
    initialdf: {
        ad: "Initial D First Stage",
        resim: "https://cdn.myanimelist.net/images/anime/1384/127972.jpg",
        aciklama: "Babasına tofu dağıtırken farkında olmadan efsanevi bir drift ustasına dönüşen Takumi'nin dağ geçidi yarışları.",
        studyo: "Studio Comet",
        bolum: 26,
        yil: "1998",
        durum: "Tamamlandı",
        puan: "8.37"
    },
    cyberpunk: {
        ad: "Cyberpunk: Edgerunners",
        resim: "https://cdn.myanimelist.net/images/anime/1818/126435.jpg",
        aciklama: "Teknoloji ve vücut modifikasyonlarının hüküm sürdüğü acımasız Night City'de hayatta kalmaya çalışan David'in hikayesi.",
        studyo: "Trigger",
        bolum: 10,
        yil: "2022",
        durum: "Tamamlandı",
        puan: "8.63"
    },
    fmabbrotherhood: {
        ad: "Fullmetal Alchemist: Brotherhood",
        resim: "https://cdn.myanimelist.net/images/anime/1208/94745.jpg",
        aciklama: "Yasak simya ritüeli yüzünden bedenlerini kaybeden Elric kardeşlerin, Felsefe Taşı'nı arayarak eski hallerine dönme mücadelesi.",
        studyo: "Bones",
        bolum: 64,
        yil: "2009",
        durum: "Tamamlandı",
        puan: "9.11"
    },
    steinsgate: {
        ad: "Steins;Gate",
        resim: "https://cdn.myanimelist.net/images/anime/1935/127974.jpg",
        aciklama: "Geçmişe mesaj gönderebilen bir düzenek icat eden eksantrik bilim insanı Okabe Rintaro ve arkadaşlarının zaman çizgileri arasındaki gerilim dolu hikayesi.",
        studyo: "White Fox",
        bolum: 24,
        yil: "2011",
        durum: "Tamamlandı",
        puan: "9.07"
    },
    aots3p2: {
        ad: "Attack on Titan 3. Sezon 2. Kısım",
        resim: "https://cdn.myanimelist.net/images/anime/1517/100633.jpg",
        aciklama: "Keşif Birliği'nin Maria Duvarı'nı geri almak ve Eren'in babasının bodrumundaki sırrı ortaya çıkarmak için Shiganshina'ya dönüşü.",
        studyo: "Wit Studio",
        bolum: 10,
        yil: "2019",
        durum: "Tamamlandı",
        puan: "9.06"
    },
    csmreze: {
        ad: "Chainsaw Man Movie: Reze-hen",
        resim: "https://cdn.myanimelist.net/images/anime/1763/150638.jpg",
        aciklama: "Denji'nin yağmurlu bir günde tanıştığı gizemli kafe çalışanı Reze ile yakınlaşması ve bu karşılaşmanın patlayıcı sonuçları.",
        studyo: "MAPPA",
        bolum: 1,
        yil: "2025",
        durum: "Tamamlandı",
        puan: "9.04"
    },
    gintamafinal: {
        ad: "Gintama: The Final",
        resim: "https://cdn.myanimelist.net/images/anime/1245/116760.jpg",
        aciklama: "Gintoki, Shinpachi ve Kagura'nın dünyayı yok olma tehlikesinden kurtarmak için verdikleri son ve en büyük savaş.",
        studyo: "Bandai Namco Pictures",
        bolum: 1,
        yil: "2021",
        durum: "Tamamlandı",
        puan: "9.02"
    },
    gintamadegree: {
        ad: "Gintama°",
        resim: "https://cdn.myanimelist.net/images/anime/3/72078.jpg",
        aciklama: "Yorozuya ekibinin gündelik absürt maceraları sürerken Shogun Suikastı ile karanlık ve destansı bir dönemece giren seri.",
        studyo: "Bandai Namco Pictures",
        bolum: 51,
        yil: "2015",
        durum: "Tamamlandı",
        puan: "9.01"
    },
    rezero4: {
        ad: "Re:Zero kara Hajimeru Isekai Seikatsu 4. Sezon",
        resim: "https://cdn.myanimelist.net/images/anime/1540/155824.jpg",
        aciklama: "Subaru ve ekibinin, Priestella sonrası kayıpları telafi etmek ve yeni tehditleri aşmak için Pleiades Gözetleme Kulesi'ne uzanan zorlu yolculuğu.",
        studyo: "White Fox",
        bolum: 19,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "9.05"
    },
    hxh: {
        ad: "Hunter x Hunter (2011)",
        resim: "https://cdn.myanimelist.net/images/anime/1337/99013.jpg",
        aciklama: "Babası gibi efsanevi bir Avcı olmak isteyen genç Gon'un, zorlu Avcı sınavında edindiği dostlarla tehlikeli bir dünyayı keşfetmesi.",
        studyo: "Madhouse",
        bolum: 148,
        yil: "2011",
        durum: "Tamamlandı",
        puan: "9.0"
    },
    lotgh: {
        ad: "Ginga Eiyuu Densetsu",
        resim: "https://cdn.myanimelist.net/images/anime/1976/142016.jpg",
        aciklama: "Galaktik İmparatorluk ile Özgür Gezegenler İttifakı arasındaki yüz yılı aşkın savaşta, iki dahi stratejist Reinhard ve Yang'ın satranç benzeri mücadelesi.",
        studyo: "K-Factory",
        bolum: 110,
        yil: "1988",
        durum: "Tamamlandı",
        puan: "9.0"
    },
    atelier: {
        ad: "Tongari Boushi no Atelier",
        resim: "https://cdn.myanimelist.net/images/anime/1726/155542.jpg",
        aciklama: "Büyücü olma hayali kuran genç Coco'nun, yasak bir büyüyü yanlışlıkla kullandıktan sonra büyücü Qifrey'nin çırağı olarak büyü dünyasına adım atması.",
        studyo: "BUG FILMS",
        bolum: 13,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.46"
    },
    nippons: {
        ad: "Nippon Sangoku",
        resim: "https://cdn.myanimelist.net/images/anime/1623/156387.jpg",
        aciklama: "Medeniyetin çöküp Japonya'nın üç krallığa bölündüğü bir gelecekte, Aoteru Misumi'nin zekası ve hitabetiyle ülkeyi yeniden birleştirme çabası.",
        studyo: "Studio Kafka",
        bolum: 12,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.51"
    },
    koorinojouheki: {
        ad: "Koori no Jouheki",
        resim: "https://cdn.myanimelist.net/images/anime/1565/154933.jpg",
        aciklama: "İnsanlarla arasına adeta buzdan bir duvar ören lise öğrencisi Koyuki'nin, sınır tanımayan Minato ile tanışınca değişmeye başlayan gündelik hayatı.",
        studyo: "Studio KAI",
        bolum: 14,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.25"
    },
    marriagetoxin: {
        ad: "Marriagetoxin",
        resim: "https://cdn.myanimelist.net/images/anime/1184/160914.jpg",
        aciklama: "Soyunu devam ettirmek için evlenmek zorunda kalan zehir suikastçısı Hikaru Gero'nun, bir evlilik dolandırıcısından yardım alarak çıktığı aksiyon dolu eş arayışı.",
        studyo: "Bones Film",
        bolum: 13,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "7.55"
    },
    tsuew2: {
        ad: "Tsue to Tsurugi no Wistoria 2. Sezon",
        resim: "https://cdn.myanimelist.net/images/anime/1190/155788.jpg",
        aciklama: "Hiç büyü yeteneği olmamasına rağmen kılıç ustalığıyla büyü akademisinde zirveye tırmanmaya çalışan Will Serfort'un yeni sınavları.",
        studyo: "Actas / Bandai Namco Pictures",
        bolum: 12,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.16"
    },
    superfutari: {
        ad: "Super no Ura de Yani Suu Futari",
        resim: "https://cdn.myanimelist.net/images/anime/1768/156339.jpg",
        aciklama: "Yoğun iş temposundan bunalan Sasaki'nin, marketin arka tarafındaki mola alanında gizemli Tayama ile kurduğu samimi dostluk.",
        studyo: "Asahi Production",
        bolum: 12,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.16"
    },
    yanineko: {
        ad: "Yani Neko",
        resim: "https://cdn.myanimelist.net/images/anime/1281/156496.jpg",
        aciklama: "Zincirleme sigara içen umursamaz kedi-kız Yani'nin absürt, tembel ve komik gündelik yaşam kesitleri.",
        studyo: "Bibury Animation Studios",
        bolum: 12,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "7.49"
    },
    bleachkashintan: {
        ad: "Bleach: Sennen Kessen-hen - Kashin-tan",
        resim: "https://cdn.myanimelist.net/images/anime/1275/158595.jpg",
        aciklama: "Bin Yıllık Kan Savaşı'nın büyük finalinde Ichigo ve Şinigamilerin Yhwach'a karşı verdiği son ve en çetin mücadele.",
        studyo: "Pierrot Films",
        bolum: 10,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.76"
    },
    youjosenki2: {
        ad: "Youjo Senki II",
        resim: "https://cdn.myanimelist.net/images/anime/1917/158371.jpg",
        aciklama: "İmparatorluğun büyücü taburunu yöneten acımasız stratejist Tanya Degurechaff'ın giderek büyüyen dünya savaşındaki yeni cepheleri.",
        studyo: "NUT",
        bolum: 12,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.09"
    },
    kimigshinu: {
        ad: "Kimi ga Shinu made Koi wo Shitai",
        resim: "https://cdn.myanimelist.net/images/anime/1096/158712.jpg",
        aciklama: "Savaş için büyücü silahlar yetiştiren bir yetimhanede büyüyen Sheena'nın, ölümsüz olduğu söylenen gizemli kız Mimi ile tanışması.",
        studyo: "ROLL2",
        bolum: 13,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "7.54"
    },
    tenmakunojaadugar: {
        ad: "Tenmaku no Jaadugar",
        resim: "https://cdn.myanimelist.net/images/anime/1098/158891.jpg",
        aciklama: "13. yüzyılda köle olarak Moğol İmparatorluğu'na getirilen zeki Fatima'nın, ilim ve stratejiyle saray dengelerini sarsan hikayesi.",
        studyo: "Science SARU",
        bolum: 12,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.34"
    },
    kusuriya3: {
        ad: "Kusuriya no Hitorigoto 3. Sezon",
        resim: "https://cdn.myanimelist.net/images/anime/1028/160277.jpg",
        aciklama: "Zehir ve gizem tutkunu eczacı Maomao'nun imparatorluk sarayındaki yeni entrikaları ve sırları aydınlatmaya devam ettiği üçüncü sezon.",
        studyo: "OLM",
        bolum: 12,
        yil: "2026",
        durum: "Devam Ediyor",
        puan: "8.58"
    },
    aonoh2: {
        ad: "Ao no Hako 2. Sezon",
        resim: "https://cdn.myanimelist.net/images/anime/1990/160267.jpg",
        aciklama: "Badminton oyuncusu Taiki ve basketbolcu Chinatsu'nun ulusal turnuva hedefleriyle büyüyen duyguları arasındaki denge mücadelesi.",
        studyo: "Electric Circus",
        bolum: 12,
        yil: "2026",
        durum: "Devam Ediyor",
        puan: "8.28"
    },
    blackc2: {
        ad: "Black Clover 2. Sezon",
        resim: "https://cdn.myanimelist.net/images/anime/1857/160133.jpg",
        aciklama: "Büyü gücü olmadan Büyücü Kral olmayı hedefleyen Asta ve Kara Boğalar ekibinin Yonca Krallığı'nı korumak için geri dönüşü.",
        studyo: "Studio Pierrot",
        bolum: 24,
        yil: "2026",
        durum: "Devam Ediyor",
        puan: "8.89"
    },
    hotarunoyomeiri: {
        ad: "Hotaru no Yomeiri",
        resim: "https://cdn.myanimelist.net/images/anime/1172/159893.jpg",
        aciklama: "Meiji döneminde suikastçılar tarafından kaçırılan soylu Satoko'nun, hayatta kalabilmek için kendisini öldürmeye gelen Shinpei'ye evlilik teklif etmesi.",
        studyo: "David Production",
        bolum: 12,
        yil: "2026",
        durum: "Devam Ediyor",
        puan: "7.73"
    },
    fooln:{
        ad: "Fool Night",
        resim: "https://cdn.myanimelist.net/images/anime/1565/160885.jpg",
        aciklama: "Güneşin kalın bulutlarla kaplandığı ve bitkilerin yok olduğu karanlık bir gelecekte, çaresizlik içinde bitkiye dönüştürülme işlemine giren Toshiro'nun bitkilerin sesini duymasıyla başlayan gizemli hikayesi.",
        studyo: "Sunrise, Shaft",
        bolum: 12,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.29",
    },
    kininatteruhito: {
        ad: "Kininatteru Hito ga Otoko ja Nakatta",
        resim: "https://cdn.myanimelist.net/images/anime/1892/158854.jpg",
        aciklama: "Rock müzik tutkunu Aya'nın, bir plak dükkanında hoşlandığı gizemli çalışanın aslında sınıfındaki sessiz kız arkadaşı Mitsuki olduğunu fark etmeden yakınlaşması.",
        studyo: "CloverWorks",
        bolum: 12,
        yil: "2027",
        durum: "Yayımlanmadı",
        puan: "N/A"
    },
    oshinoko3: {
        ad: "[Oshi no Ko] 3. Sezon",
        resim: "https://cdn.myanimelist.net/images/anime/1979/153329.jpg",
        aciklama: "Eğlence dünyasının karanlık yüzünde gerçeği arayan Aqua ve yıldızı parlayan Ruby'nin intikam ile sahne ışıkları arasındaki mücadelesi.",
        studyo: "Doga Kobo",
        bolum: 11,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.66"
    },
    frieren2: {
        ad: "Sousou no Frieren 2nd Season",
        resim: "https://cdn.myanimelist.net/images/anime/1921/154528.jpg",
        aciklama: "Büyücü Frieren, Fern ve Stark'ın kuzey topraklarına doğru devam eden huzurlu ama tehlikelerle dolu yolculukları.",
        studyo: "Madhouse",
        bolum: 10,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.83"
    },
    fatesfake: {
        ad: "Fate/strange Fake",
        resim: "https://cdn.myanimelist.net/images/anime/1752/150192.jpg",
        aciklama: "Amerika'nın Snowfield şehrinde sahte bir Kutsal Kase etrafında patlak veren, kuralların altüst olduğu kaotik bir Kutsal Kase Savaşı.",
        studyo: "A-1 Pictures",
        bolum: 13,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.25"
    },
    jigoraku2: {
        ad: "Jigokuraku 2. Sezon",
        resim: "https://cdn.myanimelist.net/images/anime/1772/154456.jpg",
        aciklama: "Ölümsüzlük iksirini arayan Gabimaru ve cellat Sagiri'nin, gizemli adadaki tanrısal varlıklara karşı verdikleri hayatta kalma mücadelesinin devamı.",
        studyo: "MAPPA",
        bolum: 12,
        yil: "2026",
        durum: "Tamamlandı",
        puan: "8.15"
    },
    oshinoko: {
        ad: "[Oshi no Ko]",
        resim: "https://cdn.myanimelist.net/images/anime/1812/134736.jpg",
        aciklama: "Ünlü idol Ai Hoshino'nun ikiz çocukları olarak yeniden doğan Aqua ve Ruby'nin, eğlence dünyasının parıltılı ama acımasız perde arkasındaki hikayesi.",
        studyo: "Doga Kobo",
        bolum: 11,
        yil: "2023",
        durum: "Tamamlandı",
        puan: "8.52"
    },
    nana: {
        ad: "Nana",
        resim: "https://cdn.myanimelist.net/images/anime/2/11232.jpg",
        aciklama: "Aynı ismi taşıyan ancak karakterleri tamamen zıt iki genç kadının, Tokyo'da aynı evi paylaşarak müzik, aşk ve hayallerinin peşinden koşması.",
        studyo: "Madhouse",
        bolum: 47,
        yil: "2006",
        durum: "Tamamlandı",
        puan: "8.58"
    },
    nineoneday: {
        ad: "91 Days",
        resim: "https://cdn.myanimelist.net/images/anime/13/80515.jpg",
        aciklama: "İçki yasağı döneminde ailesini mafya saldırısında kaybeden Angelo'nun, yıllar sonra intikam almak için Vanetti ailesinin içine sızmasını anlatan suç dramı.",
        studyo: "Shuka",
        bolum: 12,
        yil: "2016",
        durum: "Tamamlandı",
        puan: "7.82"
    },
    clannadas: {
        ad: "Clannad: After Story",
        resim: "https://cdn.myanimelist.net/images/anime/1299/110774.jpg",
        aciklama: "Liseden mezun olan Tomoya ve Nagisa'nın yetişkinlik hayatının zorluklarına, aile bağlarına ve hayatın acı tatlı sınavlarına karşı verdiği duygusal mücadele.",
        studyo: "Kyoto Animation",
        bolum: 24,
        yil: "2008",
        durum: "Tamamlandı",
        puan: "8.93"
    },
    kon2: {
        ad: "K-On!!",
        resim: "https://cdn.myanimelist.net/images/anime/12/76121.jpg",
        aciklama: "Lise son sınıfa geçen Yui ve hafif müzik kulübü arkadaşlarının, mezuniyet öncesinde birlikte geçirdikleri son yılın müzik, çay ve dostluk dolu anıları.",
        studyo: "Kyoto Animation",
        bolum: 26,
        yil: "2010",
        durum: "Tamamlandı",
        puan: "8.19"
    },
    bocchitrock: {
        ad: "Bocchi The Rock!",
        resim: "https://cdn.myanimelist.net/images/anime/1448/127956.jpg",
        aciklama: "Aşırı sosyal kaygısı yüzünden odasında tek başına gitar çalan Hitori 'Bocchi' Gotoh'nun, Kessoku Band grubuna katılarak sahneye ve dostluğa adım atması.",
        studyo: "CloverWorks",
        bolum: 12,
        yil: "2022",
        durum: "Tamamlandı",
        puan: "8.72"
    },
    perfectblue: {
        ad: "Perfect Blue",
        resim: "https://cdn.myanimelist.net/images/anime/1254/134212.jpg",
        aciklama: "Pop idolü kariyerini bırakıp oyunculuğa geçen Mima'nın, saplantılı bir takipçi ve artan baskılar yüzünden gerçeklik ile yanılsama arasındaki çizgiyi kaybetmesi.",
        studyo: "Madhouse",
        bolum: 1,
        yil: "1998",
        durum: "Tamamlandı",
        puan: "8.56"
    },
    violet: {
        ad: "Violet Evergarden",
        resim: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg",
        aciklama: "Savaşta yalnızca bir araç olarak yetiştirilen Violet'in, başkalarının duygularını mektuplara döken bir mektup yazarı olarak 'seni seviyorum' sözünün anlamını araması.",
        studyo: "Kyoto Animation",
        bolum: 13,
        yil: "2018",
        durum: "Tamamlandı",
        puan: "8.70"
    },
    kusuriya: {
        ad: "Kusuriya no Hitorigoto",
        resim: "https://cdn.myanimelist.net/images/anime/1708/138033.jpg",
        aciklama: "Eczacılığa ve zehirlere tutkuyla bağlı genç Maomao'nun, kaçırılıp satıldığı imparatorluk sarayında gizemli vakaları kıvrak zekasıyla çözmeye başlaması.",
        studyo: "TOHO animation STUDIO",
        bolum: 24,
        yil: "2023",
        durum: "Tamamlandı",
        puan: "8.83"
    },
    takopii: {
        ad: "Takopii no Genzai",
        resim: "https://cdn.myanimelist.net/images/anime/1182/149879.jpg",
        aciklama: "İnsanlara mutluluk getirmek için dünyaya gelen saf uzaylı Takopii'nin, zorbalık ve ağır bir aile dramıyla boğuşan küçük Shizuka'yı gülümsetme çabasının sarsıcı hikayesi.",
        studyo: "Enishiya",
        bolum: 6,
        yil: "2025",
        durum: "Tamamlandı",
        puan: "8.73"
    },
    shigatsu: {
        ad: "Shigatsu wa Kimi no Uso",
        resim: "https://cdn.myanimelist.net/images/anime/1405/143284.jpg",
        aciklama: "Annesinin kaybından sonra piyanonun sesini duyamaz hale gelen dahi piyanist Kousei'nin, özgür ruhlu kemancı Kaori ile tanışarak müziğe ve hayata yeniden renk katması.",
        studyo: "A-1 Pictures",
        bolum: 22,
        yil: "2014",
        durum: "Tamamlandı",
        puan: "8.64"
    },
    kakushigoto: {
        ad: "Kakushigoto",
        resim: "https://cdn.myanimelist.net/images/anime/1048/128385.jpg",
        aciklama: "Kızının kendisinden utanmaması için biraz müstehcen bir manga çizeri olduğunu ondan gizlemeye çalışan sevgi dolu baba Kakushi Goto'nun komik ve sıcak günleri.",
        studyo: "Ajia-do",
        bolum: 12,
        yil: "2020",
        durum: "Tamamlandı",
        puan: "7.96"
    },
};




const donemSecimi = document.getElementById("donem");
const donemBaslik = document.getElementById("donemBaslik");
const donemListesi = document.getElementById("donemListesi");
if (donemSecimi) {
    function donemiListele() {
        const secilenDeger = donemSecimi.value;
        const secilenMetin = donemSecimi.options[donemSecimi.selectedIndex].text;
        donemBaslik.textContent = "Seçilen Dönem: " + secilenMetin;
        donemListesi.innerHTML = "";
        const animeAnahtarlari = donemselAnimeler[secilenDeger] || [];
        animeAnahtarlari.forEach(function (anahtar) {
            const anime = animeVerileri[anahtar];
            if (!anime) {
                return;
            }

            const li = document.createElement("li");
            li.innerHTML = `
                <a href="detay.html?anime=${anahtar}">
                    <img src="${anime.resim}" alt="${anime.ad}">
                    <br><strong>${anime.ad}</strong>
                </a>
            `;
            donemListesi.appendChild(li);
        });
    }
    donemiListele();
    donemSecimi.addEventListener("change", donemiListele);
}
function kullanicilariGetir() {
    const kayitli = localStorage.getItem("aniwmaKullanicilar");
    if (kayitli) {
        return JSON.parse(kayitli);
    }
    const baslangic = [
        {
            kullaniciAdi: "Armless Arceus",
            sifre: "123456",
            avatar: "",
            liste: [],
            favoriler: []
        }
    ];
    localStorage.setItem("aniwmaKullanicilar", JSON.stringify(baslangic));
    return baslangic;
}
function kullanicilariKaydet(kullanicilar) {
    localStorage.setItem("aniwmaKullanicilar", JSON.stringify(kullanicilar));
}
function aktifKullaniciyiGetir() {
    const aktifAd = localStorage.getItem("aniwmaAktifKullanici");
    if (!aktifAd) {
        return null;
    }
    const kullanicilar = kullanicilariGetir();
    return kullanicilar.find(function (k) {
        return k.kullaniciAdi === aktifAd;
    }) || null;
}
function aktifKullaniciyiGuncelle(guncelKullanici) {
    const kullanicilar = kullanicilariGetir();
    const indeks = kullanicilar.findIndex(function (k) {
        return k.kullaniciAdi === guncelKullanici.kullaniciAdi;
    });
    if (indeks !== -1) {
        kullanicilar[indeks] = guncelKullanici;
        kullanicilariKaydet(kullanicilar);
    }
}
function listeyiGetir() {
    const aktif = aktifKullaniciyiGetir();
    if (!aktif) {
        return [];
    }
    return aktif.liste || [];
}
function listeyiKaydet(liste) {
    const aktif = aktifKullaniciyiGetir();
    if (!aktif) {
        return;
    }
    aktif.liste = liste;
    aktifKullaniciyiGuncelle(aktif);
}
function ustMenuKullaniciyiGuncelle() {
    const profilLink = document.querySelector('nav a[href="profil.html"]');
    if (!profilLink) {
        return;
    }
    const aktif = aktifKullaniciyiGetir();
    profilLink.textContent = "";
    profilLink.classList.remove("nav-profil", "nav-giris");
    if (aktif) {
        profilLink.classList.add("nav-profil");
        if (aktif.avatar) {
            const img = document.createElement("img");
            img.src = aktif.avatar;
            img.alt = aktif.kullaniciAdi;
            img.className = "nav-avatar";
            profilLink.appendChild(img);
        } else {
            const harf = document.createElement("span");
            harf.className = "nav-avatar nav-avatar-harf";
            harf.textContent = aktif.kullaniciAdi.charAt(0).toUpperCase();
            profilLink.appendChild(harf);
        }
        const adSpan = document.createElement("span");
        adSpan.className = "nav-kullanici-adi";
        adSpan.textContent = aktif.kullaniciAdi;
        profilLink.appendChild(adSpan);
    } else {
        profilLink.classList.add("nav-giris");
        profilLink.textContent = "Giriş Yap";
    }
}
ustMenuKullaniciyiGuncelle();
const girisEkrani = document.getElementById("girisEkrani");
const kayitEkrani = document.getElementById("kayitEkrani");
const profilIcerik = document.getElementById("profilIcerik");
const profilBaslik = document.getElementById("profilBaslik");
const girisForm = document.getElementById("girisForm");
const kullaniciInput = document.getElementById("kullaniciAdi");
const girisSifreInput = document.getElementById("girisSifre");
const girisMesaj = document.getElementById("girisMesaj");
const kayitForm = document.getElementById("kayitForm");
const kayitKullaniciInput = document.getElementById("kayitKullaniciAdi");
const kayitSifreInput = document.getElementById("kayitSifre");
const kayitSifreTekrarInput = document.getElementById("kayitSifreTekrar");
const kayitMesaj = document.getElementById("kayitMesaj");
const kayitEkraniAc = document.getElementById("kayitEkraniAc");
const girisEkraniAc = document.getElementById("girisEkraniAc");
const cikisButon = document.getElementById("cikisButon");
const sifreForm = document.getElementById("sifreForm");
const sifreInput = document.getElementById("yeni");
const sifreMesaj = document.getElementById("sifreMesaj");
const avatarInput = document.getElementById("avatarInput");
const avatarKaldir = document.getElementById("avatarKaldir");
const avatarMesaj = document.getElementById("avatarMesaj");
if (girisEkrani && kayitEkrani && profilIcerik) {
    function ekraniGuncelle() {
        const aktif = aktifKullaniciyiGetir();
        if (aktif) {
            girisEkrani.classList.add("gizli");
            kayitEkrani.classList.add("gizli");
            profilIcerik.classList.remove("gizli");
            if (profilBaslik) {
                profilBaslik.textContent = "Profilim: " + aktif.kullaniciAdi;
            }
            if (typeof profilIstatistikleriniGuncelle === "function") {
                profilIstatistikleriniGuncelle();
            }
            if (typeof favorileriEkranaCiz === "function") {
                favorileriEkranaCiz();
            }
            if (typeof profilAvatariniGuncelle === "function") {
                profilAvatariniGuncelle();
            }
        } else {
            girisEkrani.classList.remove("gizli");
            kayitEkrani.classList.add("gizli");
            profilIcerik.classList.add("gizli");
        }
        ustMenuKullaniciyiGuncelle();
    }
    ekraniGuncelle();
    kayitEkraniAc.addEventListener("click", function () {
        girisEkrani.classList.add("gizli");
        kayitEkrani.classList.remove("gizli");
        girisMesaj.textContent = "";
    });
    girisEkraniAc.addEventListener("click", function () {
        kayitEkrani.classList.add("gizli");
        girisEkrani.classList.remove("gizli");
        kayitMesaj.textContent = "";
    });
    girisForm.addEventListener("submit", function (event) {
        event.preventDefault();
        kullaniciInput.classList.remove("hatali-input");
        girisSifreInput.classList.remove("hatali-input");
        const ad = kullaniciInput.value.trim();
        const sifre = girisSifreInput.value;
        if (ad === "" || sifre === "") {
            girisMesaj.textContent = "Kullanıcı adı ve şifre boş bırakılamaz!";
            girisMesaj.style.color = "#c05a4d";
            if (ad === "") {
                kullaniciInput.classList.add("hatali-input");
            }
            if (sifre === "") {
                girisSifreInput.classList.add("hatali-input");
            }
            return;
        }
        const kullanicilar = kullanicilariGetir();
        const bulunan = kullanicilar.find(function (k) {
            return k.kullaniciAdi.toLowerCase() === ad.toLowerCase() && k.sifre === sifre;
        });
        if (bulunan) {
            localStorage.setItem("aniwmaAktifKullanici", bulunan.kullaniciAdi);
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
    kayitForm.addEventListener("submit", function (event) {
        event.preventDefault();
        kayitKullaniciInput.classList.remove("hatali-input");
        kayitSifreInput.classList.remove("hatali-input");
        kayitSifreTekrarInput.classList.remove("hatali-input");
        const ad = kayitKullaniciInput.value.trim();
        const sifre = kayitSifreInput.value;
        const sifreTekrar = kayitSifreTekrarInput.value;
        if (ad === "") {
            kayitMesaj.textContent = "Kullanıcı adı boş bırakılamaz!";
            kayitMesaj.style.color = "#c05a4d";
            kayitKullaniciInput.classList.add("hatali-input");
            return;
        }
        if (ad.length < 3) {
            kayitMesaj.textContent = "Kullanıcı adı en az 3 karakter olmalıdır!";
            kayitMesaj.style.color = "#c05a4d";
            kayitKullaniciInput.classList.add("hatali-input");
            return;
        }
        if (sifre.trim() === "") {
            kayitMesaj.textContent = "Şifre alanı boş bırakılamaz!";
            kayitMesaj.style.color = "#c05a4d";
            kayitSifreInput.classList.add("hatali-input");
            return;
        }
        if (sifre.includes(" ")) {
            kayitMesaj.textContent = "Şifre içinde boşluk karakteri olamaz!";
            kayitMesaj.style.color = "#c05a4d";
            kayitSifreInput.classList.add("hatali-input");
            return;
        }
        if (sifre.length < 6) {
            kayitMesaj.textContent = "Şifre en az 6 karakter olmalıdır!";
            kayitMesaj.style.color = "#c05a4d";
            kayitSifreInput.classList.add("hatali-input");
            return;
        }
        if (sifre !== sifreTekrar) {
            kayitMesaj.textContent = "Şifreler birbiriyle eşleşmiyor!";
            kayitMesaj.style.color = "#c05a4d";
            kayitSifreInput.classList.add("hatali-input");
            kayitSifreTekrarInput.classList.add("hatali-input");
            return;
        }
        const kullanicilar = kullanicilariGetir();
        const ayniAdVarMi = kullanicilar.some(function (k) {
            return k.kullaniciAdi.toLowerCase() === ad.toLowerCase();
        });
        if (ayniAdVarMi) {
            kayitMesaj.textContent = "Bu kullanıcı adı zaten alınmış!";
            kayitMesaj.style.color = "#c05a4d";
            kayitKullaniciInput.classList.add("hatali-input");
            return;
        }
        kullanicilar.push({
            kullaniciAdi: ad,
            sifre: sifre,
            avatar: "",
            liste: [],
            favoriler: []
        });
        kullanicilariKaydet(kullanicilar);
        localStorage.setItem("aniwmaAktifKullanici", ad);
        kayitMesaj.textContent = "";
        kayitKullaniciInput.value = "";
        kayitSifreInput.value = "";
        kayitSifreTekrarInput.value = "";
        ekraniGuncelle();
    });
    cikisButon.addEventListener("click", function () {
        localStorage.removeItem("aniwmaAktifKullanici");
        sifreMesaj.textContent = "";
        if (avatarMesaj) {
            avatarMesaj.textContent = "";
        }
        ekraniGuncelle();
    });
}
if (sifreForm) {
    sifreForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const aktif = aktifKullaniciyiGetir();
        if (!aktif) {
            return;
        }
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
            aktif.sifre = girilenSifre;
            aktifKullaniciyiGuncelle(aktif);
            sifreMesaj.textContent = "Şifreniz başarıyla güncellendi.";
            sifreMesaj.style.color = "#2e7d32";
            sifreInput.value = "";
        }
    });
}
const animeBaslik = document.getElementById("animeBaslik");
if (animeBaslik) {
    const urlParametreleri = new URLSearchParams(window.location.search);
    const secilenAnahtar = urlParametreleri.get("anime") || "frieren";
    const aktifAnimeAnahtari = animeVerileri[secilenAnahtar] ? secilenAnahtar : "frieren";
    const secilenAnime = animeVerileri[aktifAnimeAnahtari];
    animeBaslik.textContent = secilenAnime.ad;
    document.title = secilenAnime.ad + " - Aniwma";
    document.getElementById("animeAciklama").textContent = secilenAnime.aciklama;
    document.getElementById("tabloStudyo").textContent = secilenAnime.studyo;
    document.getElementById("tabloBolum").textContent = secilenAnime.bolum;
    document.getElementById("tabloYil").textContent = secilenAnime.yil;
    document.getElementById("tabloDurum").textContent = secilenAnime.durum;
    document.getElementById("tabloPuan").textContent = secilenAnime.puan;
    const animeResim = document.getElementById("animeResim");
    if (animeResim) {
        animeResim.src = secilenAnime.resim;
        animeResim.alt = secilenAnime.ad;
    }
    const bolumAlani = document.getElementById("bolum");
    if (bolumAlani) {
        bolumAlani.max = secilenAnime.bolum;
    }
    const favoriButon = document.getElementById("favoriButon");
    const favoriMesaj = document.getElementById("favoriMesaj");
    if (favoriButon) {
        function favoriButonGuncelle() {
            const aktif = aktifKullaniciyiGetir();
            const favorideMi = aktif && Array.isArray(aktif.favoriler) && aktif.favoriler.includes(aktifAnimeAnahtari);
            if (favorideMi) {
                favoriButon.innerHTML = '<span class="kalp-ikon">&#9829;</span> Favorilerden Çıkar';
                favoriButon.classList.add("favoride");
            } else {
                favoriButon.innerHTML = '<span class="kalp-ikon">&#9825;</span> Favorilere Ekle';
                favoriButon.classList.remove("favoride");
            }
        }
        favoriButonGuncelle();
        favoriButon.addEventListener("click", function () {
            const aktif = aktifKullaniciyiGetir();
            if (!aktif) {
                favoriMesaj.textContent = "Favorilere eklemek için önce profil sayfasından giriş yapmalısınız!";
                favoriMesaj.style.color = "#c05a4d";
                return;
            }

            if (!Array.isArray(aktif.favoriler)) {
                aktif.favoriler = [];
            }

            if (aktif.favoriler.includes(aktifAnimeAnahtari)) {
                aktif.favoriler = aktif.favoriler.filter(function (anahtar) {
                    return anahtar !== aktifAnimeAnahtari;
                });
                aktifKullaniciyiGuncelle(aktif);
                favoriButonGuncelle();
                favoriMesaj.textContent = "Anime favorilerinizden çıkarıldı.";
                favoriMesaj.style.color = "#4a5759";
            } else {
                if (aktif.favoriler.length >= 10) {
                    favoriMesaj.textContent = "En fazla 10 animeyi favorilerinize ekleyebilirsiniz!";
                    favoriMesaj.style.color = "#c05a4d";
                    return;
                }

                aktif.favoriler.push(aktifAnimeAnahtari);
                aktifKullaniciyiGuncelle(aktif);
                favoriButonGuncelle();
                favoriMesaj.textContent = `Anime favorilerinize eklendi! (${aktif.favoriler.length}/10)`;
                favoriMesaj.style.color = "#2e7d32";
            }
        });
    }
}
const detayForm = document.getElementById("detayForm");
const durumSecim = document.getElementById("durum");
const puanSecim = document.getElementById("puan");
const bolumInput = document.getElementById("bolum");
const detayMesaj = document.getElementById("detayMesaj");
const detayFormBaslik = document.getElementById("detayFormBaslik");
const detaySubmitButon = document.getElementById("detaySubmitButon");
if (detayForm) {
    const durumDegerHaritasi = {
        "İzliyorum": "izliyorum",
        "Tamamlandı": "tamamlandi",
        "İzlemeyi Planlıyorum": "izlenecek"
    };
    function detayFormModunuAyarla() {
        const mevcutAnimeAdi = document.getElementById("animeBaslik").textContent;
        const guncelListe = listeyiGetir();
        const mevcutKayit = guncelListe.find(function (anime) {
            return anime.ad === mevcutAnimeAdi;
        });
        if (mevcutKayit) {
            durumSecim.value = durumDegerHaritasi[mevcutKayit.durum] || "izliyorum";
            puanSecim.value = mevcutKayit.puan === "Belirtilmedi" ? "" : String(mevcutKayit.puan);
            bolumInput.value = mevcutKayit.bolum;

            if (detayFormBaslik) {
                detayFormBaslik.textContent = "Listemdeki Kayıt";
            }
            if (detaySubmitButon) {
                detaySubmitButon.textContent = "Listeyi Güncelle";
                detaySubmitButon.classList.add("buton-guncelle");
            }
        } else {
            if (detayFormBaslik) {
                detayFormBaslik.textContent = "Listeme Ekle";
            }
            if (detaySubmitButon) {
                detaySubmitButon.textContent = "Listeye Ekle";
                detaySubmitButon.classList.remove("buton-guncelle");
            }
        }
    }
    detayFormModunuAyarla();
    durumSecim.addEventListener("change", function () {
        if (durumSecim.value === "tamamlandi") {
            bolumInput.value = bolumInput.max;
        } else if (durumSecim.value === "izlenecek") {
            bolumInput.value = 0;
        }
    });
    detayForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!aktifKullaniciyiGetir()) {
            detayMesaj.textContent = "Listeye anime eklemek için önce profil sayfasından giriş yapmalısınız!";
            detayMesaj.style.color = "#c05a4d";
            return;
        }
        bolumInput.classList.remove("hatali-input");
        puanSecim.classList.remove("hatali-input");
        const durum = durumSecim.value;
        const puan = puanSecim.value;
        const bolumDeger = bolumInput.value.trim();
        const bolumSayi = Number(bolumDeger);
        const maxBolum = Number(bolumInput.max);
        if (bolumDeger === "" || isNaN(bolumSayi) || !Number.isInteger(bolumSayi)) {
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
        const secilenPuan = puan ? puan : "Belirtilmedi";
        const mevcutAnimeAdi = document.getElementById("animeBaslik").textContent;
        const guncelListe = listeyiGetir();
        const mevcutKayit = guncelListe.find(function (anime) {
            return anime.ad === mevcutAnimeAdi;
        });
        const puanYazi = puan ? puan + "/10" : "Puan verilmedi";
        if (mevcutKayit) {
            mevcutKayit.durum = secilenDurum;
            mevcutKayit.bolum = bolumSayi;
            mevcutKayit.puan = secilenPuan;
            listeyiKaydet(guncelListe);
            detayMesaj.textContent = `Listenizdeki kayıt güncellendi! (Durum: ${secilenDurum} | Bölüm: ${bolumSayi} | Puan: ${puanYazi})`;
            detayMesaj.style.color = "#2e7d32";
        } else {
            guncelListe.push({
                ad: mevcutAnimeAdi,
                durum: secilenDurum,
                bolum: bolumSayi,
                puan: secilenPuan
            });
            listeyiKaydet(guncelListe);
            detayFormModunuAyarla();
            detayMesaj.textContent = `Anime listenize eklendi! (Durum: ${secilenDurum} | Bölüm: ${bolumSayi} | Puan: ${puanYazi})`;
            detayMesaj.style.color = "#2e7d32";
        }
    });
}
function profilIstatistikleriniGuncelle() {
    const toplamSpan = document.getElementById("istatistikToplam");
    const tamamlananSpan = document.getElementById("istatistikTamamlanan");
    const bolumSpan = document.getElementById("istatistikBolum");
    const ortalamaSpan = document.getElementById("istatistikOrtalama");
    if (!toplamSpan || !tamamlananSpan || !bolumSpan || !ortalamaSpan) {
        return;
    }
    const guncelListe = listeyiGetir();
    const toplamAnime = guncelListe.length;
    let tamamlananSayisi = 0;
    let toplamBolum = 0;
    let puanToplami = 0;
    let puanliSayisi = 0;
    guncelListe.forEach(function (anime) {
        if (anime.durum === "Tamamlandı") {
            tamamlananSayisi += 1;
        }
        toplamBolum += Number(anime.bolum) || 0;
        const puanSayi = Number(anime.puan);
        if (!isNaN(puanSayi) && puanSayi > 0) {
            puanToplami += puanSayi;
            puanliSayisi += 1;
        }
    });
    toplamSpan.textContent = toplamAnime;
    tamamlananSpan.textContent = tamamlananSayisi;
    bolumSpan.textContent = toplamBolum;
    ortalamaSpan.textContent = puanliSayisi > 0 ? (puanToplami / puanliSayisi).toFixed(1) : "-";
}
function favorileriEkranaCiz() {
    const favoriListesi = document.getElementById("favoriListesi");
    const favoriSayisi = document.getElementById("favoriSayisi");
    if (!favoriListesi || !favoriSayisi) {
        return;
    }
    const aktif = aktifKullaniciyiGetir();
    const favoriler = aktif && Array.isArray(aktif.favoriler) ? aktif.favoriler : [];
    favoriSayisi.textContent = favoriler.length;
    favoriListesi.innerHTML = "";
    if (favoriler.length === 0) {
        favoriListesi.innerHTML = "<p>Henüz favori anime eklemediniz.</p>";
        return;
    }
    favoriler.forEach(function (anahtar) {
        const anime = animeVerileri[anahtar];
        if (!anime) {
            return;
        }
        const li = document.createElement("li");
        li.innerHTML = `
            <a href="detay.html?anime=${anahtar}">
                <img src="${anime.resim}" alt="${anime.ad}">
                <br><strong>${anime.ad}</strong>
            </a>
        `;
        favoriListesi.appendChild(li);
    });
}
function profilAvatariniGuncelle() {
    const avatarImg = document.getElementById("profilAvatarImg");
    const avatarHarf = document.getElementById("profilAvatarHarf");
    if (!avatarImg || !avatarHarf) {
        return;
    }
    const aktif = aktifKullaniciyiGetir();
    if (!aktif) {
        return;
    }
    if (aktif.avatar) {
        avatarImg.src = aktif.avatar;
        avatarImg.classList.remove("gizli");
        avatarHarf.classList.add("gizli");
        if (avatarKaldir) {
            avatarKaldir.classList.remove("gizli");
        }
    } else {
        avatarImg.src = "";
        avatarImg.classList.add("gizli");
        avatarHarf.textContent = aktif.kullaniciAdi.charAt(0).toUpperCase();
        avatarHarf.classList.remove("gizli");
        if (avatarKaldir) {
            avatarKaldir.classList.add("gizli");
        }
    }
    ustMenuKullaniciyiGuncelle();
}
if (avatarInput) {
    avatarInput.addEventListener("change", function () {
        const dosya = avatarInput.files[0];
        if (!dosya) {
            return;
        }
        if (!dosya.type.startsWith("image/")) {
            avatarMesaj.textContent = "Lütfen sadece görsel dosyası (JPG, PNG, WEBP) seçin!";
            avatarMesaj.style.color = "#c05a4d";
            avatarInput.value = "";
            return;
        }
        if (dosya.size > 5 * 1024 * 1024) {
            avatarMesaj.textContent = "Dosya boyutu en fazla 5 MB olabilir!";
            avatarMesaj.style.color = "#c05a4d";
            avatarInput.value = "";
            return;
        }
        const okuyucu = new FileReader();
        okuyucu.onload = function (event) {
            const resim = new Image();
            resim.onload = function () {
                const boyut = 250;
                const canvas = document.createElement("canvas");
                canvas.width = boyut;
                canvas.height = boyut;
                const ctx = canvas.getContext("2d");
                const minKenar = Math.min(resim.width, resim.height);
                const baslangicX = (resim.width - minKenar) / 2;
                const baslangicY = (resim.height - minKenar) / 2;
                ctx.drawImage(resim, baslangicX, baslangicY, minKenar, minKenar, 0, 0, boyut, boyut);
                const kucultulmusVeri = canvas.toDataURL("image/jpeg", 0.8);
                const aktif = aktifKullaniciyiGetir();
                if (!aktif) {
                    return;
                }
                try {
                    aktif.avatar = kucultulmusVeri;
                    aktifKullaniciyiGuncelle(aktif);
                    profilAvatariniGuncelle();
                    avatarMesaj.textContent = "Profil fotoğrafınız güncellendi.";
                    avatarMesaj.style.color = "#2e7d32";
                } catch (hata) {
                    avatarMesaj.textContent = "Tarayıcı depolama alanı dolu olduğu için fotoğraf kaydedilemedi!";
                    avatarMesaj.style.color = "#c05a4d";
                }
                avatarInput.value = "";
            };
            resim.src = event.target.result;
        };
        okuyucu.readAsDataURL(dosya);
    });
}
if (avatarKaldir) {
    avatarKaldir.addEventListener("click", function () {
        const aktif = aktifKullaniciyiGetir();
        if (!aktif) {
            return;
        }

        aktif.avatar = "";
        aktifKullaniciyiGuncelle(aktif);
        profilAvatariniGuncelle();
        avatarMesaj.textContent = "Profil fotoğrafı kaldırıldı.";
        avatarMesaj.style.color = "#4a5759";
    });
}

const izlemeListesi = document.querySelector(".izlemelistesi");
const duzenleModal = document.getElementById("duzenleModal");
const modalForm = document.getElementById("modalForm");
const modalAnimeAdi = document.getElementById("modalAnimeAdi");
const modalDurum = document.getElementById("modalDurum");
const modalBolum = document.getElementById("modalBolum");
const modalPuan = document.getElementById("modalPuan");
const modalMesaj = document.getElementById("modalMesaj");
const modalIptal = document.getElementById("modalIptal");
const silModal = document.getElementById("silModal");
const silMesaj = document.getElementById("silMesaj");
const silOnay = document.getElementById("silOnay");
const silIptal = document.getElementById("silIptal");
let duzenlenenAnimeAdi = null;
let silinecekAnimeAdi = null;
function animeBilgisiBul(animeAdi) {
    const eslesen = Object.entries(animeVerileri).find(function (girdi) {
        return girdi[1].ad === animeAdi;
    });
    if (!eslesen) {
        return null;
    }
    return { anahtar: eslesen[0], veri: eslesen[1] };
}
function animeMaxBolumBul(animeAdi) {
    const bilgi = animeBilgisiBul(animeAdi);
    return bilgi ? bilgi.veri.bolum : null;
}
if (izlemeListesi) {
    const listeKontroller = document.getElementById("listeKontroller");
    const filtreButonlari = document.querySelectorAll(".filtre-btn");
    const listeSirala = document.getElementById("listeSirala");
    let seciliFiltre = "Tümü";
    let seciliSiralama = "varsayilan";
    function puanDegeriAl(puan, bosDeger) {
        const sayi = Number(puan);
        if (!isNaN(sayi) && sayi > 0) {
            return sayi;
        }
        return bosDeger;
    }
    function durumSinifiAl(durum) {
        if (durum === "Tamamlandı") {
            return "durum-tamamlandi";
        }
        if (durum === "İzliyorum") {
            return "durum-izliyorum";
        }
        return "durum-plan";
    }
    function listeyiEkranaCiz() {
        if (!aktifKullaniciyiGetir()) {
            if (listeKontroller) {
                listeKontroller.classList.add("gizli");
            }
            izlemeListesi.innerHTML = `<p>İzleme listenizi görmek için önce <a href="profil.html" class="gerilink">giriş yapmalısınız</a>.</p>`;
            return;
        }
        const guncelListe = listeyiGetir();
        izlemeListesi.innerHTML = "";
        if (guncelListe.length === 0) {
            if (listeKontroller) {
                listeKontroller.classList.add("gizli");
            }
            izlemeListesi.innerHTML = "<p>İzleme listenizde henüz anime bulunmuyor.</p>";
            return;
        }
        if (listeKontroller) {
            listeKontroller.classList.remove("gizli");
        }
        const goruntulenenListe = guncelListe.filter(function (anime) {
            if (seciliFiltre === "Tümü") {
                return true;
            }
            return anime.durum === seciliFiltre;
        });
        if (seciliSiralama === "puan-azalan") {
            goruntulenenListe.sort(function (a, b) {
                return puanDegeriAl(b.puan, -1) - puanDegeriAl(a.puan, -1);
            });
        } else if (seciliSiralama === "puan-artan") {
            goruntulenenListe.sort(function (a, b) {
                return puanDegeriAl(a.puan, 999) - puanDegeriAl(b.puan, 999);
            });
        } else if (seciliSiralama === "ad-artan") {
            goruntulenenListe.sort(function (a, b) {
                return a.ad.localeCompare(b.ad, "tr");
            });
        } else if (seciliSiralama === "ad-azalan") {
            goruntulenenListe.sort(function (a, b) {
                return b.ad.localeCompare(a.ad, "tr");
            });
        }
        if (goruntulenenListe.length === 0) {
            izlemeListesi.innerHTML = "<p>Seçilen kategoride henüz anime bulunmuyor.</p>";
            return;
        }
        goruntulenenListe.forEach(function (anime) {
            const bilgi = animeBilgisiBul(anime.ad);
            const detayUrl = bilgi ? `detay.html?anime=${bilgi.anahtar}` : "detay.html";
            const afisHTML = bilgi
                ? `<a href="${detayUrl}" class="liste-afis-link"><img src="${bilgi.veri.resim}" alt="${anime.ad}" class="liste-afis"></a>`
                : "";
            const bolumMetni = bilgi ? `${anime.bolum}/${bilgi.veri.bolum}` : anime.bolum;
            const durumSinif = durumSinifiAl(anime.durum);
            const li = document.createElement("li");
            li.innerHTML = `
                <div class="liste-sol">
                    ${afisHTML}
                    <div class="listebilgi">
                        <a href="${detayUrl}" class="liste-baslik-link"><strong>${anime.ad}</strong></a>
                        <div class="liste-detay">
                            <span class="durum-etiket ${durumSinif}">${anime.durum}</span>
                            <span>Bölüm: ${bolumMetni}</span>
                            <span>Puan: ${anime.puan}</span>
                        </div>
                    </div>
                </div>
                <div class="listebuton">
                    <button type="button" class="buton">Düzenle</button>
                    <button type="button" class="buton silbuton">Sil</button>
                </div>
            `;
            izlemeListesi.appendChild(li);
        });
    }
    filtreButonlari.forEach(function (buton) {
        buton.addEventListener("click", function () {
            filtreButonlari.forEach(function (diger) {
                diger.classList.remove("aktif");
            });
            buton.classList.add("aktif");
            seciliFiltre = buton.getAttribute("data-filtre");
            listeyiEkranaCiz();
        });
    });
    if (listeSirala) {
        listeSirala.addEventListener("change", function () {
            seciliSiralama = listeSirala.value;
            listeyiEkranaCiz();
        });
    }
    listeyiEkranaCiz();
    modalDurum.addEventListener("change", function () {
        if (modalDurum.value === "Tamamlandı" && modalBolum.max) {
            modalBolum.value = modalBolum.max;
        } else if (modalDurum.value === "İzlemeyi Planlıyorum") {
            modalBolum.value = 0;
        }
    });
    izlemeListesi.addEventListener("click", function (event) {
        const tiklanan = event.target;
        if (tiklanan.classList.contains("silbuton")) {
            const satir = tiklanan.closest("li");
            silinecekAnimeAdi = satir.querySelector("strong").textContent;
            silMesaj.innerHTML = `<strong>${silinecekAnimeAdi}</strong> animesini listenizden silmek istediğinize emin misiniz?`;
            silModal.classList.add("acik");
        } else if (tiklanan.classList.contains("buton") && tiklanan.textContent === "Düzenle") {
            const satir = tiklanan.closest("li");
            const animeAdi = satir.querySelector("strong").textContent;
            const guncelListe = listeyiGetir();
            const secilenKayit = guncelListe.find(function (anime) {
                return anime.ad === animeAdi;
            });
            if (!secilenKayit) {
                return;
            }
            duzenlenenAnimeAdi = animeAdi;
            modalAnimeAdi.textContent = animeAdi;
            modalDurum.value = secilenKayit.durum;
            modalBolum.value = secilenKayit.bolum;
            modalPuan.value = secilenKayit.puan === "Belirtilmedi" ? "" : secilenKayit.puan;
            const maxBolum = animeMaxBolumBul(animeAdi);
            if (maxBolum) {
                modalBolum.max = maxBolum;
            } else {
                modalBolum.removeAttribute("max");
            }
            modalBolum.classList.remove("hatali-input");
            modalPuan.classList.remove("hatali-input");
            modalMesaj.textContent = "";
            duzenleModal.classList.add("acik");
        }
    });
    modalForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!duzenlenenAnimeAdi) {
            return;
        }
        modalBolum.classList.remove("hatali-input");
        modalPuan.classList.remove("hatali-input");
        modalMesaj.textContent = "";
        const durum = modalDurum.value;
        const bolumDeger = modalBolum.value.trim();
        const bolumSayi = Number(bolumDeger);
        const maxBolum = animeMaxBolumBul(duzenlenenAnimeAdi);
        const puanDeger = modalPuan.value.trim();
        const puanSayi = Number(puanDeger);
        if (bolumDeger === "" || isNaN(bolumSayi) || !Number.isInteger(bolumSayi) || bolumSayi < 0) {
            modalMesaj.textContent = "Lütfen geçerli bir bölüm sayısı girin!";
            modalMesaj.style.color = "#c05a4d";
            modalBolum.classList.add("hatali-input");
            return;
        }
        if (maxBolum && bolumSayi > maxBolum) {
            modalMesaj.textContent = `Bölüm sayısı 0 ile ${maxBolum} arasında olmalıdır!`;
            modalMesaj.style.color = "#c05a4d";
            modalBolum.classList.add("hatali-input");
            return;
        }
        if (durum === "Tamamlandı" && maxBolum && bolumSayi < maxBolum) {
            modalMesaj.textContent = `Tamamlanan bir animede bölüm sayısı ${maxBolum} olmalıdır!`;
            modalMesaj.style.color = "#c05a4d";
            modalBolum.classList.add("hatali-input");
            return;
        }
        if (durum === "İzlemeyi Planlıyorum" && bolumSayi > 0) {
            modalMesaj.textContent = "Henüz izlemediğiniz bir animede bölüm sayısı 0 olmalıdır!";
            modalMesaj.style.color = "#c05a4d";
            modalBolum.classList.add("hatali-input");
            return;
        }
        if (durum === "Tamamlandı" && puanDeger === "") {
            modalMesaj.textContent = "Tamamladığınız animeye lütfen bir puan verin!";
            modalMesaj.style.color = "#c05a4d";
            modalPuan.classList.add("hatali-input");
            return;
        }
        if (puanDeger !== "" && (isNaN(puanSayi) || !Number.isInteger(puanSayi) || puanSayi < 1 || puanSayi > 10)) {
            modalMesaj.textContent = "Puan 1 ile 10 arasında bir tam sayı olmalıdır!";
            modalMesaj.style.color = "#c05a4d";
            modalPuan.classList.add("hatali-input");
            return;
        }
        const guncelListe = listeyiGetir();
        const hedefAnime = guncelListe.find(function (anime) {
            return anime.ad === duzenlenenAnimeAdi;
        });
        if (hedefAnime) {
            hedefAnime.durum = durum;
            hedefAnime.bolum = bolumSayi;
            hedefAnime.puan = puanDeger === "" ? "Belirtilmedi" : String(puanSayi);
            listeyiKaydet(guncelListe);
            listeyiEkranaCiz();
        }
        duzenleModal.classList.remove("acik");
        duzenlenenAnimeAdi = null;
    });
    modalIptal.addEventListener("click", function () {
        duzenleModal.classList.remove("acik");
        duzenlenenAnimeAdi = null;
    });
    duzenleModal.addEventListener("click", function (event) {
        if (event.target === duzenleModal) {
            duzenleModal.classList.remove("acik");
            duzenlenenAnimeAdi = null;
        }
    });
    silOnay.addEventListener("click", function () {
        if (silinecekAnimeAdi) {
            const guncelListe = listeyiGetir();
            const yeniListe = guncelListe.filter(function (anime) {
                return anime.ad !== silinecekAnimeAdi;
            });
            listeyiKaydet(yeniListe);
            listeyiEkranaCiz();
            silinecekAnimeAdi = null;
            silModal.classList.remove("acik");
        }
    });
    silIptal.addEventListener("click", function () {
        silModal.classList.remove("acik");
        silinecekAnimeAdi = null;
    });
    silModal.addEventListener("click", function (event) {
        if (event.target === silModal) {
            silModal.classList.remove("acik");
            silinecekAnimeAdi = null;
        }
    });
}
const animeArama = document.getElementById("animeArama");
const aramaTemizle = document.getElementById("aramaTemizle");
const populerListe = document.getElementById("populerListe");
const populerBaslik = document.getElementById("populerBaslik");
if (animeArama && populerListe && populerBaslik) {
    const varsayilanPopulerHTML = populerListe.innerHTML;
    function aramaMetniniNormalizeEt(metin) {
        return metin
            .replace(/İ/g, "i")
            .replace(/I/g, "i")
            .replace(/ı/g, "i")
            .toLowerCase();
    }
    function aramayiSifirla() {
        populerBaslik.textContent = "Popüler Animeler";
        populerListe.innerHTML = varsayilanPopulerHTML;
    }
    animeArama.addEventListener("input", function () {
        const hamDeger = animeArama.value;
        const aranan = aramaMetniniNormalizeEt(hamDeger.trim());
        if (aramaTemizle) {
            if (hamDeger.length > 0) {
                aramaTemizle.classList.remove("gizli");
            } else {
                aramaTemizle.classList.add("gizli");
            }
        }
        if (aranan === "") {
            aramayiSifirla();
            return;
        }
        const eslesenler = Object.entries(animeVerileri).filter(function (girdi) {
            const anime = girdi[1];
            const adUyuyor = aramaMetniniNormalizeEt(anime.ad).includes(aranan);
            const studyoUyuyor = aramaMetniniNormalizeEt(anime.studyo).includes(aranan);
            return adUyuyor || studyoUyuyor;
        });
        populerBaslik.textContent = `Arama Sonuçları (${eslesenler.length})`;
        populerListe.innerHTML = "";
        if (eslesenler.length === 0) {
            populerListe.innerHTML = "<p>Aradığınız kritere uygun anime bulunamadı.</p>";
            return;
        }
        eslesenler.forEach(function (girdi) {
            const anahtar = girdi[0];
            const anime = girdi[1];
            const li = document.createElement("li");
            li.innerHTML = `
                <a href="detay.html?anime=${anahtar}">
                    <img src="${anime.resim}" alt="${anime.ad}" width="150" height="210">
                    <br><strong>${anime.ad}</strong>
                </a>
            `;
            populerListe.appendChild(li);
        });
    });
    if (aramaTemizle) {
        aramaTemizle.addEventListener("click", function () {
            animeArama.value = "";
            aramaTemizle.classList.add("gizli");
            aramayiSifirla();
            animeArama.focus();
        });
    }
}