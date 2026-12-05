/* =====================================================================
   MYG Veteriner Kliniği: Varsayılan site içeriği (data.js)
   ---------------------------------------------------------------------
   Sitedeki tüm metin, hizmet, birim, duyuru, slider ve istatistik
   verileri bu dosyada tutulur. Ön yüz sayfaları içeriği buradan okur.
   Yönetim (admin) panelinde yapılan değişiklikler tarayıcının
   localStorage alanına kaydedilir ve bu varsayılanların üzerine yazılır
   (bkz. store.js). Böylece sunucu tarafı kod yazmadan bir içerik
   yönetim mantığı kurulmuş olur.
   Tasarım: Mustafa Yiğit Genç (241307022)
   ===================================================================== */
window.MYG_VARSAYILAN = {

  /* ---------------- Genel site / firma bilgileri ---------------- */
  site: {
    ad: "MYG Veteriner Kliniği",
    kisaAd: "MYG Veteriner",
    slogan: "İzmit, Hürriyet Caddesi",
    tanitim: "2014'ten beri İzmit Hürriyet Caddesi'ndeyiz. Kedi, köpek ve egzotik hayvanlara bakıyoruz. Acil servisimiz gece de açık.",
    adres: "Ömerağa Mah. Hürriyet Cad. No: 41, 41300 İzmit / Kocaeli",
    haritaSorgu: "Hürriyet Caddesi, İzmit, Kocaeli",
    yolTarifi: "Hürriyet Caddesi üzerinde, eski Halkevi binasının iki bina ilerisindeyiz. Klinik önünde 10 dakikalık indirme-bindirme alanı var; uzun park için Cumhuriyet Parkı otoparkını kullanabilirsiniz.",
    telefon: "0262 321 45 67",
    acilTelefon: "0262 321 45 68",
    whatsapp: "0262 321 45 67",
    eposta: "info@mygveteriner.com.tr",
    musteriIliskileri: {
      ad: "Zeynep Arslan",
      unvan: "Müşteri İlişkileri Temsilcisi",
      eposta: "musteri@mygveteriner.com.tr"
    },
    calismaSaatleri: [
      { gun: "Pazartesi – Cuma", saat: "08:30 – 20:00" },
      { gun: "Cumartesi", saat: "09:00 – 18:00" },
      { gun: "Pazar", saat: "Yalnızca acil" },
      { gun: "Acil servis", saat: "Her gün 24 saat" }
    ],
    sosyal: [
      { ad: "Instagram", ikon: "fab fa-instagram", url: "https://www.instagram.com/mygveteriner" },
      { ad: "Facebook", ikon: "fab fa-facebook-f", url: "https://www.facebook.com/mygveteriner" },
      { ad: "X (Twitter)", ikon: "fab fa-twitter", url: "https://x.com/mygveteriner" },
      { ad: "YouTube", ikon: "fab fa-youtube", url: "https://www.youtube.com/@mygveteriner" },
      { ad: "LinkedIn", ikon: "fab fa-linkedin-in", url: "https://www.linkedin.com/company/mygveteriner" }
    ],
    tasarimci: {
      ad: "Mustafa Yiğit Genç",
      no: "241307022",
      okul: "Kocaeli Üniversitesi Teknoloji Fakültesi",
      bolum: "Bilişim Sistemleri Mühendisliği",
      ders: "TBL303 Web Tasarımı, 2026–2027 Güz"
    }
  },

  /* ---------------- Ana sayfa slider ----------------
     Her slayt bir hizmete bağlıdır; tıklanınca o hizmetin detay sayfası açılır. */
  slider: [
    {
      id: "s1", hizmetId: "genel-muayene", aktif: true,
      ustBaslik: "Check-up",
      baslik: "Kan tahlili sabah, sonucu akşam elinizde",
      metin: "Muayene, hemogram, biyokimya ve diş kontrolü tek randevuda. Yedi yaşını geçen kedi ve köpeklere yılda iki kez öneriyoruz.",
      gorsel: "assets/img/myg/muayene-1.jpg",
      buton: "Check-up'ı incele"
    },
    {
      id: "s2", hizmetId: "asilama", aktif: true,
      ustBaslik: "Yavru paketi",
      baslik: "Yavrunuzun aşı takvimini birlikte çıkaralım",
      metin: "Karma aşı, kuduz, mikroçip ve PetVet kaydı. Bir sonraki aşı yaklaşınca biz SMS atıyoruz, takvim tutmanıza gerek yok.",
      gorsel: "assets/img/myg/hero-2.jpg",
      buton: "Aşı takvimine bak"
    },
    {
      id: "s3", hizmetId: "cerrahi", aktif: true,
      ustBaslik: "Kısırlaştırma",
      baslik: "Sabah ameliyat, akşam evde",
      metin: "Kedi kısırlaştırmalarının çoğu öğlene kadar biter. Operasyon boyunca kalp ritmi ve oksijen monitörden izlenir, dikiş kontrolü ücretsizdir.",
      gorsel: "assets/img/myg/hero-3.jpg",
      buton: "Cerrahi hakkında"
    },
    {
      id: "s4", hizmetId: "pet-otel", aktif: true,
      ustBaslik: "Pet otel",
      baslik: "Tatildeyken kedinizi telefondan izleyin",
      metin: "Kediler ve köpekler ayrı katlarda kalıyor. Her odada kamera var; ilaç kullanan misafirlerimizin tedavisini hekimlerimiz sürdürüyor.",
      gorsel: "assets/img/myg/hero-4.jpg",
      buton: "Otel bilgileri"
    }
  ],

  /* ---------------- Hizmetler (ürün/hizmet detay sayfaları) ---------------- */
  hizmetler: [
    {
      id: "genel-muayene",
      ad: "Muayene ve check-up",
      ikon: "fas fa-stethoscope",
      kisa: "Fizik muayene, kan tahlili, diş ve kulak kontrolü. Sonuçlar aynı gün.",
      fiyat: 850, fiyatNot: "Muayene ücreti. Kan tahlilli check-up paketi 2.400 ₺.",
      sure: "30–45 dakika",
      aciklama: [
        "Kediler ağrıyı çok iyi saklar, köpekler de çoğu zaman iş işten geçince belli eder. Böbrek ve karaciğer sorunlarını erken yakalamanın en kolay yolu yılda bir kan tahlili. Yedi yaşını geçen hastalarımızı altı ayda bir görmek istiyoruz.",
        "Muayenede kalp ve akciğer dinlenir; göz, kulak, diş, deri ve eklemler kontrol edilir, kilo kaydedilir. Kan tahlili klinikteki laboratuvarda çalışılır. Sabah verilen numunenin sonucu genellikle aynı akşam e-postanıza gelir."
      ],
      ozellikler: [
        "Fizik muayene ve kilo takibi",
        "Hemogram ve biyokimya (check-up paketinde)",
        "Diş, göz ve kulak kontrolü",
        "Mama ve kilo konusunda öneriler",
        "Bir sonraki kontrol için SMS hatırlatma"
      ],
      gorseller: ["assets/img/myg/muayene-1.jpg", "assets/img/myg/muayene-2.jpg", "assets/img/myg/muayene-3.jpg"]
    },
    {
      id: "asilama",
      ad: "Aşı ve parazit uygulamaları",
      ikon: "fas fa-shield-alt",
      kisa: "Karma ve kuduz aşıları, mikroçip, iç ve dış parazit damlaları.",
      fiyat: 1250, fiyatNot: "Yavru paketi: ilk muayene, karma aşı, mikroçip ve parazit.",
      sure: "20 dakika",
      aciklama: [
        "Parvo, gençlik hastalığı ve kedilerdeki panlökopeni hâlâ İzmit'te her ay gördüğümüz hastalıklar. Hepsi aşıyla önlenebiliyor. Aşı takvimini yavrunun yaşına, evden çıkıp çıkmadığına ve seyahat planınıza göre birlikte hazırlıyoruz.",
        "Kuduz aşısı ve mikroçip, Tarım ve Orman Bakanlığı'nın PetVet sistemine aynı gün kaydedilir. Yurt dışına çıkacaksanız pet pasaport ve antikor testi için en az üç ay önceden gelmeniz gerekiyor."
      ],
      ozellikler: [
        "Kedi ve köpek karma aşıları",
        "Kuduz aşısı ve PetVet kaydı",
        "Mikroçip ve pet pasaport",
        "İç ve dış parazit uygulamaları",
        "Aşı zamanı gelince SMS"
      ],
      gorseller: ["assets/img/myg/asi-1.jpg", "assets/img/myg/asi-2.jpg", "assets/img/myg/asi-3.jpg"]
    },
    {
      id: "cerrahi",
      ad: "Cerrahi ve kısırlaştırma",
      ikon: "fas fa-heartbeat",
      kisa: "Kısırlaştırma, yumuşak doku ve ortopedi ameliyatları. Gaz anestezisiyle.",
      fiyat: 4500, fiyatNot: "Dişi kedi kısırlaştırma. Köpeklerde kiloya göre 7.500 ₺'den başlar.",
      sure: "Ameliyata göre 1–3 saat",
      aciklama: [
        "Her ameliyattan önce kan tahlili yapıyor ve anestezi riskini sizinle konuşuyoruz. Enjeksiyonla değil, inhalasyon (gaz) anestezisiyle çalışıyoruz; hasta daha kontrollü uyuyor ve daha çabuk ayılıyor.",
        "Ameliyat sonrası hastalar ısıtmalı odada uyanır. Taburcu olurken yazılı bakım talimatı ve yaka verilir. Ertesi gün sizi biz ararız; dikiş kontrolü ve ilk pansuman ücretsizdir."
      ],
      ozellikler: [
        "Kedi ve köpek kısırlaştırma",
        "Tümör ve yumuşak doku ameliyatları",
        "Kırık ve bağ ameliyatları",
        "Ameliyat öncesi kan tahlili",
        "Ücretsiz dikiş kontrolü"
      ],
      gorseller: ["assets/img/myg/cerrahi-1.jpg", "assets/img/myg/cerrahi-2.jpg", "assets/img/myg/cerrahi-3.jpg"]
    },
    {
      id: "dis-bakimi",
      ad: "Diş taşı temizliği",
      ikon: "far fa-smile",
      kisa: "Ultrasonik temizlik, parlatma ve gerekirse diş çekimi.",
      fiyat: 3200, fiyatNot: "Hafif sedasyon ve parlatma dahil.",
      sure: "60–90 dakika",
      aciklama: [
        "Üç yaşını geçen kedi ve köpeklerin çoğunda diş taşı var. Ağız kokusu, tek taraftan çiğneme ya da mamayı ağızdan düşürme genellikle ilk işaretler.",
        "Temizliği hafif sedasyon altında ultrasonik cihazla yapıyoruz, ardından dişleri parlatıyoruz ki taş daha geç birikmesin. Sallanan ya da çürük diş varsa sizi arayıp sormadan çekmiyoruz."
      ],
      ozellikler: [
        "Ultrasonik diş taşı temizliği",
        "Parlatma",
        "Çürük ve kırık diş çekimi",
        "Evde diş fırçalama gösterimi"
      ],
      gorseller: ["assets/img/myg/dis-1.jpg", "assets/img/myg/dis-3.jpg", "assets/img/myg/kedi-3.jpg"]
    },
    {
      id: "pet-kuafor",
      ad: "Kuaför ve bakım",
      ikon: "fas fa-cut",
      kisa: "Irka göre tıraş, banyo, tırnak ve kulak temizliği.",
      fiyat: 900, fiyatNot: "Küçük ırk banyo ve tıraş. Büyük ırklarda 1.400 ₺.",
      sure: "1,5–3 saat",
      aciklama: [
        "Kuaför odamız kliniğin içinde, bu yüzden bakım sırasında deride kızarıklık, kulakta akıntı ya da pire görülürse hekimimiz hemen bakabiliyor.",
        "Yaşlı ya da çok gergin dostlarımız için sabah ilk saatleri ayırıyoruz. Gerekirse bakımı iki kısa seansa bölüyoruz."
      ],
      ozellikler: [
        "Irka uygun tıraş",
        "Hassas cilt şampuanıyla banyo",
        "Tırnak kesimi ve kulak temizliği",
        "Pire ve kene kontrolü"
      ],
      gorseller: ["assets/img/myg/kuafor-1.jpg", "assets/img/myg/kuafor-2.jpg", "assets/img/myg/kuafor-3.jpg"]
    },
    {
      id: "pet-otel",
      ad: "Pet otel",
      ikon: "fas fa-bed",
      kisa: "Kameralı odalar, ayrı kedi ve köpek katları, hekim kontrolünde konaklama.",
      fiyat: 650, fiyatNot: "Kediler için gecelik. Köpekler 850 ₺.",
      sure: "Günlük ya da haftalık",
      aciklama: [
        "Otelimiz kliniğin en üst katında. Kediler ve köpekler ayrı katlarda kalıyor, böylece kediler havlama sesiyle uğraşmıyor. Her odada kamera var, bağlantı linkini giriş günü telefonunuza gönderiyoruz.",
        "Köpekler günde iki kez yürüyüşe çıkıyor. Kendi mamanızı getirebilirsiniz. İlaç kullanan ya da şeker hastası misafirlerimizin tedavisini nöbetçi hekim sürdürüyor."
      ],
      ozellikler: [
        "Kedi ve köpekler için ayrı katlar",
        "Odadan canlı kamera yayını",
        "Günde iki yürüyüş",
        "İlaç ve diyet takibi",
        "Gece de klinikte hekim"
      ],
      gorseller: ["assets/img/myg/otel-1.jpg", "assets/img/myg/otel-2.jpg", "assets/img/myg/otel-3.jpg"]
    }
  ],

  /* ---------------- Birimler ---------------- */
  birimler: [
    {
      id: "acil-servis",
      ad: "Acil servis",
      ikon: "fas fa-ambulance",
      kat: "Zemin kat, arka giriş",
      kisa: "Gece, hafta sonu ve bayramlarda nöbetçi hekim ve tekniker klinikte.",
      sorumlu: "Vet. Hek. Can Öztürk",
      saat: "Her gün 24 saat",
      aciklama: [
        "Acil servise arka sokaktaki ayrı kapıdan giriliyor, böylece sedyeyle gelen hastalar bekleme salonundan geçmiyor. Gelen her hasta önce kısa bir değerlendirmeden geçer; hayati tehlikesi olan sıra beklemez.",
        "Mümkünse yola çıkmadan önce acil hattı arayın. Ne olduğunu bilirsek siz gelene kadar oksijeni, serumu ya da ameliyathaneyi hazırlarız."
      ],
      imkanlar: ["İki oksijen kafesli yoğun bakım", "Kan ve plazma nakli", "Acil ultrason ve röntgen", "Zehirlenme müdahalesi"],
      yapilacaklar: ["Zehirlenmede kusturmaya çalışmayın, ambalajı yanınızda getirin.", "Kanayan yere temiz bir bezle bastırın.", "Kediyi kapalı taşıma çantasında, köpeği battaniyeye sararak getirin.", "Yoldayken acil hattı arayın."],
      gorsel: "assets/img/myg/cerrahi-1.jpg"
    },
    {
      id: "cerrahi-unitesi",
      ad: "Ameliyathane",
      ikon: "fas fa-heartbeat",
      kat: "Birinci kat",
      kisa: "Steril ameliyathane, gaz anestezisi ve ısıtmalı uyanma odası.",
      sorumlu: "Vet. Hek. Dr. Murat Yıldız",
      saat: "Randevuyla, hafta içi 09:00 – 17:00",
      aciklama: [
        "Ameliyathane, sterilizasyon odası ve uyanma odası birinci katta yan yana. Her ameliyatta bir cerrah, bir anestezi hekimi ve bir tekniker bulunuyor.",
        "Kırık ve bağ ameliyatlarından önce dijital röntgenle plan yapıyoruz. Ameliyattan sonra gerekirse fizik tedavi programı hazırlıyoruz."
      ],
      imkanlar: ["İnhalasyon anestezi cihazı", "Kalp ritmi, oksijen ve tansiyon monitörü", "Ortopedi seti", "Isıtmalı uyanma odası"],
      gorsel: "assets/img/myg/cerrahi-2.jpg"
    },
    {
      id: "laboratuvar",
      ad: "Laboratuvar ve röntgen",
      ikon: "fas fa-flask",
      kat: "Birinci kat",
      kisa: "Kan tahlilleri, hızlı testler, dijital röntgen ve ultrason.",
      sorumlu: "Vet. Hek. Elif Şahin",
      saat: "Pazartesi – Cumartesi 08:30 – 19:00",
      aciklama: [
        "Hemogram ve biyokimya tahlillerini dışarı göndermeden klinikte çalışıyoruz. Parvo, FIV ve FeLV gibi hızlı testlerin sonucu 15 dakikada çıkıyor.",
        "Röntgen ve ultrason görüntüleri dijital. İsterseniz e-postanıza, başka bir hekime gidecekseniz doğrudan ona gönderiyoruz."
      ],
      imkanlar: ["Hemogram ve biyokimya cihazı", "Dijital röntgen", "Renkli Doppler ultrason", "Hızlı testler (Parvo, FIV, FeLV)"],
      gorsel: "assets/img/myg/lab-1.jpg"
    },
    {
      id: "kedi-dostu-klinik",
      ad: "Kedi polikliniği",
      ikon: "fas fa-paw",
      kat: "Zemin kat, sağ kapı",
      kisa: "Kedilere ayrı giriş, ayrı bekleme odası ve köpek sesi duyulmayan muayene odası.",
      sorumlu: "Vet. Hek. Ayşe Kaya",
      saat: "Pazartesi – Cumartesi 09:00 – 18:00",
      aciklama: [
        "Kediler köpek kokusu ve havlama sesinden çok etkileniyor; muayeneye gelmeden zaten gerilmiş oluyorlar. Bu yüzden 2019'da binanın sağ tarafını yalnızca kedilere ayırdık.",
        "Muayene odasında feromon difüzörü var. Kedinizi zorla çantadan çıkarmıyoruz; çoğu muayeneyi çantanın üst kapağını açarak yapabiliyoruz."
      ],
      imkanlar: ["Ayrı giriş ve bekleme odası", "Feromon difüzörü", "Kedilere ayrılmış muayene odası", "Nazik tutuş eğitimi almış ekip"],
      gorsel: "assets/img/myg/kedi-1.jpg"
    }
  ],

  /* ---------------- Duyurular / Kampanyalar / Fırsatlar ----------------
     ekler: { tur: "pdf" | "word" | "resim", ad, url } */
  duyurular: [
    {
      id: "d8", tarih: "2026-11-18", kategori: "Kampanya",
      baslik: "Kasım boyunca kedi kısırlaştırmada %20 indirim",
      ozet: "Ameliyat öncesi kan tahlili de ücretsiz. Günde altı ameliyat yapabildiğimiz için randevuyu erken alın.",
      icerik: "<p>30 Kasım'a kadar yapılan kedi kısırlaştırmalarında ameliyat ücretinden %20 indirim yapıyoruz. Ameliyat öncesi kan tahlili de bu ay ücretsiz.</p><p>Günde en fazla altı ameliyat yapabiliyoruz, bu yüzden randevuyu birkaç gün önceden almanızı öneririz. Kampanya koşulları ekteki PDF'te.</p>",
      gorsel: "assets/img/myg/kedi-2.jpg",
      ekler: [
        { tur: "pdf", ad: "Kampanya koşulları.pdf", url: "assets/files/kampanya-kosullari.pdf" },
        { tur: "resim", ad: "Kampanya afişi.jpg", url: "assets/img/myg/kedi-2.jpg" }
      ]
    },
    {
      id: "d7", tarih: "2026-11-10", kategori: "Duyuru",
      baslik: "Kuduz aşısı hatırlatmaları gönderilmeye başlandı",
      ozet: "Aşı tarihi geçen hastalarımıza bu hafta SMS gidiyor. Yıllık kuduz aşısı yasal zorunluluk.",
      icerik: "<p>Kuduz aşısının her yıl tekrarlanması yasal zorunluluk. Kayıtlarımızda aşı tarihi geçmiş görünen hastalarımıza bu hafta SMS gönderiyoruz.</p><p>Mesaj aldıysanız randevu almadan da gelebilirsiniz, aşı 10 dakika sürüyor. Yavru, yetişkin ve yaşlı hayvanlar için aşı takvimi ekte.</p>",
      gorsel: "assets/img/myg/asi-1.jpg",
      ekler: [ { tur: "pdf", ad: "Aşı takvimi 2026.pdf", url: "assets/files/asi-takvimi-2026.pdf" } ]
    },
    {
      id: "d6", tarih: "2026-11-03", kategori: "Duyuru",
      baslik: "Acil serviste yoğun bakım odası açıldı",
      ozet: "İki oksijen kafesi ve infüzyon pompalarıyla kritik hastaları artık sevk etmeden takip edebiliyoruz.",
      icerik: "<p>Acil servisin yanındaki depo odasını yoğun bakıma çevirdik. İçinde iki oksijen kafesi, infüzyon pompaları ve merkezi monitör var.</p><p>Şimdiye kadar oksijen desteği gereken bazı hastaları İstanbul'a sevk etmek zorunda kalıyorduk. Artık kendi klinikte 24 saat takip edebiliyoruz.</p>",
      gorsel: "assets/img/myg/cerrahi-2.jpg",
      ekler: [ { tur: "resim", ad: "Yoğun bakım odası.jpg", url: "assets/img/myg/cerrahi-2.jpg" } ]
    },
    {
      id: "d5", tarih: "2026-10-25", kategori: "Etkinlik",
      baslik: "29 Ekim'de Sekapark'ta sahiplendirme günü",
      ozet: "Belediye barınağındaki aşıları tamamlanmış kedi ve köpekler yuva arıyor. Başvuru formu ekte.",
      icerik: "<p>Kocaeli Büyükşehir Belediyesi geçici bakımevi ile birlikte 29 Ekim'de Sekapark'ta sahiplendirme günü yapıyoruz. Saat 11:00 ile 16:00 arası standımızdayız.</p><p>Gelen kedi ve köpeklerin aşıları ve kısırlaştırmaları yapıldı. Sahiplenen ailelerin ilk muayenesi bizden. Başvuru formunu doldurup gelirseniz işlem daha hızlı olur.</p>",
      gorsel: "assets/img/myg/aile-1.jpg",
      ekler: [
        { tur: "word", ad: "Sahiplendirme başvuru formu.docx", url: "assets/files/sahiplendirme-basvuru-formu.docx" },
        { tur: "resim", ad: "Etkinlik afişi.jpg", url: "assets/img/myg/aile-1.jpg" }
      ]
    },
    {
      id: "d4", tarih: "2026-10-12", kategori: "Fırsat",
      baslik: "Ağız ve diş kontrolü Kasım sonuna kadar ücretsiz",
      ozet: "Kontrolde temizlik gerekirse diş taşı temizliğinde %10 indirim uyguluyoruz.",
      icerik: "<p>Ağız kokusu çoğu zaman diş taşının ilk işareti. Ekim ve Kasım aylarında ağız ve diş kontrolünü ücretsiz yapıyoruz, randevuya gerek yok.</p><p>Kontrolde temizlik gerekirse ultrasonik diş taşı temizliğinde %10 indirim yapıyoruz.</p>",
      gorsel: "assets/img/myg/dis-1.jpg",
      ekler: []
    },
    {
      id: "d3", tarih: "2026-10-01", kategori: "Duyuru",
      baslik: "Pet otelde yılbaşı rezervasyonları açıldı",
      ozet: "20 Aralık – 5 Ocak arası her yıl doluyor. Formu doldurup e-postayla gönderebilirsiniz.",
      icerik: "<p>Yılbaşı döneminde otelimiz her yıl doluyor. 20 Aralık ile 5 Ocak arası için rezervasyonları şimdiden alıyoruz.</p><p>Ekteki formu doldurup info@mygveteriner.com.tr adresine gönderebilir ya da kliniğe bırakabilirsiniz. Konaklama için karma ve kuduz aşılarının güncel olması gerekiyor.</p>",
      gorsel: "assets/img/myg/otel-1.jpg",
      ekler: [ { tur: "word", ad: "Pet otel rezervasyon formu.docx", url: "assets/files/pet-otel-rezervasyon-formu.docx" } ]
    },
    {
      id: "d2", tarih: "2026-09-15", kategori: "Kampanya",
      baslik: "Yavru paketi yıl sonuna kadar 1.250 ₺",
      ozet: "8–16 haftalık yavrular için ilk muayene, karma aşı, mikroçip ve parazit uygulaması.",
      icerik: "<p>Yeni bir yavru aldıysanız ya da sahiplendiyseniz ilk aylar çok önemli. Yavru paketinde ilk muayene, karma aşının ilk dozu, mikroçip, PetVet kaydı ve iç-dış parazit uygulaması var.</p><p>Paket 31 Aralık'a kadar 1.250 ₺.</p>",
      gorsel: "assets/img/myg/hero-2.jpg",
      ekler: []
    },
    {
      id: "d1", tarih: "2026-09-01", kategori: "Duyuru",
      baslik: "Hafta içi artık 20:00'ye kadar açığız",
      ozet: "İş çıkışı gelebilmeniz için kapanış saatini bir saat uzattık. Pazar günleri yalnızca acil servis açık.",
      icerik: "<p>1 Eylül'den itibaren hafta içi kapanış saatimiz 19:00 yerine 20:00. Cumartesi 09:00 ile 18:00 arası açığız.</p><p>Pazar günleri yalnızca acil servis çalışıyor.</p>",
      gorsel: "assets/img/myg/muayene-2.jpg",
      ekler: []
    }
  ],

  /* ---------------- Kurumsal sayfa metinleri ---------------- */
  hakkimizda: {
    baslik: "2014'ten beri Hürriyet Caddesi'ndeyiz",
    paragraflar: [
      "MYG, 2014'te Dr. Murat Yıldız'ın Hürriyet Caddesi'nde açtığı tek odalı bir muayenehane olarak başladı. 2019'da aynı caddedeki üç katlı binaya taşındık. Bugün 8 hekim ve 10 teknikerle çalışıyoruz.",
      "Hasta sahiplerinin en çok şikâyet ettiği şey, ne kadar ödeyeceğini bilmeden tedaviye başlamak. Biz her tedaviden önce seçenekleri ve ücreti yazılı olarak veriyoruz.",
      "Kocaeli Üniversitesi ve Uludağ Üniversitesi veteriner fakültelerinden her dönem stajyer alıyoruz. Hekimlerimiz yılda en az iki kongreye katılıyor."
    ],
    katlar: [
      { kat: "2. kat", baslik: "Pet otel", metin: "Kedi ve köpekler için ayrı bölümler, kameralı odalar." },
      { kat: "1. kat", baslik: "Ameliyathane ve laboratuvar", metin: "Steril ameliyathane, uyanma odası, röntgen ve kan tahlili." },
      { kat: "Zemin", baslik: "Poliklinik ve acil", metin: "Köpek ve kediler için ayrı girişler, muayene odaları, kuaför. Acil servis arka kapıda." }
    ],
    ozellikler: [
      { ikon: "fas fa-user-md", baslik: "8 hekim", metin: "Cerrahi, iç hastalıkları ve egzotik hayvanlar." },
      { ikon: "fas fa-ambulance", baslik: "Gece de açık", metin: "Acil serviste her gece nöbetçi hekim var." },
      { ikon: "fas fa-flask", baslik: "Kendi laboratuvarımız", metin: "Tahliller dışarı gitmiyor, sonuç aynı gün." },
      { ikon: "fas fa-paw", baslik: "Kedilere ayrı giriş", metin: "Köpek sesi duyulmayan bekleme ve muayene odası." }
    ],
    ekip: [
      { ad: "Dr. Murat Yıldız", unvan: "Kurucu, cerrahi", bio: "Ankara Üniversitesi mezunu. Ortopedi üzerine doktora yaptı. Ameliyat günleri salı ve perşembe.", gorsel: "assets/img/myg/ekip-1.jpg" },
      { ad: "Ayşe Kaya", unvan: "İç hastalıkları, kedi polikliniği", bio: "Kedilerde böbrek hastalıkları ve diyabet takibiyle ilgileniyor. Evinde üç kedisi var.", gorsel: "assets/img/myg/ekip-2.jpg" },
      { ad: "Can Öztürk", unvan: "Acil servis sorumlusu", bio: "Gece nöbetlerinin çoğunu o tutuyor. Acil ve yoğun bakım sertifika programını İstanbul'da tamamladı.", gorsel: "assets/img/myg/ekip-3.jpg" },
      { ad: "Elif Şahin", unvan: "Laboratuvar ve görüntüleme", bio: "Ultrason ve röntgen yorumlarını o yapıyor. Hafta sonları egzotik hayvan polikliniğine bakıyor.", gorsel: "assets/img/myg/ekip-4.jpg" }
    ]
  },

  misyonVizyon: {
    misyon: "Kedi, köpek ve egzotik hayvanları güncel bilgiyle tedavi etmek; sahiplerine ne yaptığımızı, neden yaptığımızı ve ne kadar tutacağını açıkça anlatmak.",
    vizyon: "Kocaeli'de bir hayvan hastalandığında, gece bile olsa aklına ilk gelen klinik olmak. Kısa vadede egzotik hayvan bölümünü haftanın her gününe yaymak ve ikinci bir yoğun bakım odası açmak istiyoruz.",
    degerler: [
      { ikon: "far fa-file-alt", baslik: "Ücreti önce söyleriz", metin: "Tedaviye başlamadan önce yazılı ücret planı veririz. Plan dışı bir işlem gerekirse önce sizi ararız." },
      { ikon: "fas fa-flask", baslik: "Gereksiz tahlil istemeyiz", metin: "Her tahlilin neden istendiğini açıklarız. Sonucu tedaviyi değiştirmeyecekse yapmayız." },
      { ikon: "fas fa-phone", baslik: "Ameliyattan sonra biz ararız", metin: "Ertesi gün hekim sizi arar. Dikiş kontrolüne gelemiyorsanız fotoğrafla bakarız." },
      { ikon: "fas fa-heart", baslik: "Sokak hayvanlarını unutmayız", metin: "Belediye barınağının kısırlaştırma programına her ay gönüllü ameliyat günü ayırıyoruz." },
      { ikon: "fas fa-graduation-cap", baslik: "Öğrenmeye devam ederiz", metin: "Her pazartesi sabahı ekipçe bir vaka üzerine konuşuruz." }
    ]
  },

  /* ---------------- Hasta sahibi yorumları ---------------- */
  yorumlar: [
    { ad: "Emre Y.", dost: "Zeytin'in sahibi", metin: "Gece 2 gibi kedimiz ilaç yuttu diye koştuk. Can Bey hemen ilgilendi, sabaha kadar serum taktılar. Ertesi gün arayıp nasıl olduğunu sordular.", gorsel: "assets/img/myg/kisi-1.jpg" },
    { ad: "Hasan T.", dost: "Paşa'nın sahibi", metin: "Golden'ımızın çapraz bağ ameliyatını Murat Hoca yaptı. Ameliyattan sonra egzersiz listesi bile verdiler, şimdi parkta eskisi gibi koşuyor.", gorsel: "assets/img/myg/kisi-2.jpg" },
    { ad: "Kerem A.", dost: "Bulut'un sahibi", metin: "Bulut veterinerde hep bağırırdı. Kedilere ayrı oda olunca ilk defa sakin sakin muayene oldu. Fiyatı da baştan söylediler, sürpriz çıkmadı.", gorsel: "assets/img/myg/kisi-4.jpg" }
  ],

  /* ---------------- İletişim formundan gelen mesajlar ----------------
     Sitedeki form gönderildiğinde buraya (localStorage) eklenir; yönetim
     panelindeki "Gelen mesajlar" ekranında okunur. Aşağıdakiler örnektir. */
  mesajlar: [
    { id: "MYG-2026-1027", tarih: "2026-11-21T10:42:00", konu: "randevu", okundu: false, ad: "Selin Aydın", eposta: "selin.aydin@ornek.com", telefon: "0533 412 18 90", baslik: "Kısırlaştırma kampanyası için randevu", icerik: "Merhaba, 7 aylık dişi kedim Pamuk için kampanya bitmeden kısırlaştırma randevusu almak istiyorum. Salı ya da çarşamba sabahı uygun olur.", hizmet: "cerrahi", gun: "2026-11-25", dost: "Pamuk, 7 aylık dişi kedi" },
    { id: "MYG-2026-1026", tarih: "2026-11-20T18:05:00", konu: "sikayet", okundu: false, ad: "Burak Çelik", eposta: "burakcelik@ornek.com", telefon: "", baslik: "Randevu saatinde 40 dakika bekledim", icerik: "Saat 17:30 randevumuz vardı ama 18:10'da içeri alındık. Acil hasta geldiğini sonradan öğrendim, keşke beklerken bilgi verilseydi.", },
    { id: "MYG-2026-1025", tarih: "2026-11-18T09:12:00", konu: "soru", okundu: true, ad: "Deniz Koç", eposta: "denizkoc@ornek.com", telefon: "0542 300 77 21", baslik: "Pet pasaport için ne kadar önceden gelmeliyim?", icerik: "Şubat sonunda köpeğimle Almanya'ya taşınıyoruz. Pasaport ve antikor testi için ne zaman gelmemiz gerekiyor?" },
    { id: "MYG-2026-1024", tarih: "2026-11-14T14:30:00", konu: "oneri", okundu: true, ad: "Ece Yılmaz", eposta: "eceyilmaz@ornek.com", telefon: "", baslik: "Hafta sonu kuaför hizmeti", icerik: "Kuaför hizmeti sadece hafta içi veriliyor. Çalışanlar için cumartesi sabahları da randevu olsa çok iyi olur." },
    { id: "MYG-2026-1023", tarih: "2026-11-09T11:00:00", konu: "randevu", okundu: true, ad: "Mert Şimşek", eposta: "mertsimsek@ornek.com", telefon: "0505 980 11 44", baslik: "Yaşlı kedim için check-up", icerik: "12 yaşındaki kedim son zamanlarda çok su içiyor. Kan tahlilli check-up yaptırmak istiyoruz.", hizmet: "genel-muayene", gun: "2026-11-12", dost: "Duman, 12 yaşında erkek kedi" }
  ],

  /* Yönetim panelindeki "Son değişiklikler" listesi */
  islemGunlugu: [],

  /* ---------------- Sayılarla MYG (istatistik sayfası) ---------------- */
  istatistik: {
    guncelleme: "2026-10-31",
    sayaclar: [
      { ikon: "fas fa-paw", deger: 12480, etiket: "Muayene" },
      { ikon: "fas fa-heartbeat", deger: 3250, etiket: "Ameliyat" },
      { ikon: "fas fa-shield-alt", deger: 9640, etiket: "Aşı" },
      { ikon: "fas fa-user-md", deger: 8, etiket: "Veteriner hekim" },
      { ikon: "fas fa-users", deger: 26, etiket: "Toplam çalışan" },
      { ikon: "fas fa-star", deger: 97, etiket: "Memnuniyet (%)" }
    ],
    yillikHasta: { etiketler: ["2019","2020","2021","2022","2023","2024","2025","2026*"], degerler: [4120, 4980, 6350, 7820, 9140, 10560, 11930, 12480] },
    turDagilimi: { etiketler: ["Kedi","Köpek","Kuş","Tavşan & kemirgen","Egzotik"], degerler: [46, 38, 7, 6, 3] },
    aylikBasvuru: { etiketler: ["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki"], muayene: [880, 840, 990, 1040, 1120, 1180, 1250, 1210, 1090, 1060], acil: [96, 88, 102, 110, 131, 148, 172, 165, 120, 104] },
    hizmetDagilimi: { etiketler: ["Muayene","Aşılama","Cerrahi","Diş","Kuaför","Pet otel","Laboratuvar"], degerler: [12480, 9640, 3250, 1480, 2210, 1730, 7860] },
    personel: { etiketler: ["Veteriner hekim","Veteriner teknikeri","Pet kuaför","İdari personel"], degerler: [8, 10, 3, 5] },
    memnuniyet: { etiketler: ["Hekim ilgisi","Bekleme süresi","Temizlik","Fiyat/performans","Bilgilendirme"], degerler: [4.9, 4.4, 4.8, 4.3, 4.7] }
  }
};
