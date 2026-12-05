/* =====================================================================
   MYG Veteriner: Ortak sayfa iskeleti (layout.js)
   ---------------------------------------------------------------------
   Header (üst bilgi çubuğu + menü), sayfa başlığı ve footer her sayfada
   aynı olsun diye tek bir yerden üretilir. Menüdeki "Hizmetlerimiz" ve
   "Birimlerimiz" alt menüleri data.js / yönetim panelindeki kayıtlardan
   otomatik oluşur; yeni bir hizmet eklendiğinde menüye kendiliğinden gelir.
   Kullanım: <body data-sayfa="hakkimizda"> ... <header id="myg-header">
   ===================================================================== */
(function (window, document) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var sayfa = document.body.getAttribute("data-sayfa") || "";
  var kok = document.body.getAttribute("data-kok") || ""; // alt klasörlerden çağrılırsa "../"

  function menuVerisi() {
    var hizmetler = M.al("hizmetler"), birimler = M.al("birimler");
    return [
      { id: "anasayfa", ad: "Ana Sayfa", url: "index.html" },
      { id: "hakkimizda", ad: "Hakkımızda", url: "hakkimizda.html" },
      { id: "misyon-vizyon", ad: "Misyon & Vizyon", url: "misyon-vizyon.html" },
      {
        id: "hizmetlerimiz", ad: "Hizmetlerimiz", url: "hizmetlerimiz.html",
        alt: hizmetler.map(function (h) { return { ad: h.ad, url: "hizmet-detay.html?id=" + encodeURIComponent(h.id) }; })
      },
      {
        id: "birimlerimiz", ad: "Birimlerimiz", url: "birimlerimiz.html",
        alt: birimler.map(function (b) { return { ad: b.ad, url: "birim-detay.html?id=" + encodeURIComponent(b.id) }; })
      },
      { id: "duyurular", ad: "Duyurular", url: "duyurular.html" },
      { id: "sayilarla-myg", ad: "Sayılarla MYG", url: "sayilarla-myg.html" },
      { id: "iletisim", ad: "İletişim", url: "iletisim.html" }
    ];
  }

  function aktifMi(oge) {
    if (oge.id === sayfa) return true;
    if (oge.id === "hizmetlerimiz" && sayfa === "hizmet-detay") return true;
    if (oge.id === "birimlerimiz" && sayfa === "birim-detay") return true;
    return false;
  }

  function sosyalHtml(s) {
    return s.sosyal.map(function (x) {
      return '<a href="' + k(x.url) + '" target="_blank" rel="noopener" aria-label="' + k(x.ad) + '"><i class="' + k(x.ikon) + '" aria-hidden="true"></i></a>';
    }).join("");
  }

  function headerHtml() {
    var s = M.al("site");
    var menu = menuVerisi().map(function (o) {
      var aktif = aktifMi(o);
      var html = '<li class="' + (aktif ? "active" : "") + (o.alt ? " has-sub" : "") + '">' +
        '<a href="' + kok + o.url + '"' + (aktif ? ' aria-current="page"' : "") + (o.alt ? ' aria-haspopup="true"' : "") + ">" + k(o.ad) +
        (o.alt ? ' <i class="fas fa-angle-down menu-ok" aria-hidden="true"></i>' : "") + "</a>";
      if (o.alt) {
        html += '<ul class="submenu">' + o.alt.map(function (a) {
          return '<li><a href="' + kok + a.url + '">' + k(a.ad) + "</a></li>";
        }).join("") + '<li class="submenu-tumu"><a href="' + kok + o.url + '">Tümünü gör</a></li></ul>';
      }
      return html + "</li>";
    }).join("");

    return '' +
      '<a class="skip-link" href="#icerik">İçeriğe geç</a>' +
      '<div class="myg-topbar d-none d-md-block"><div class="container-fluid myg-container">' +
        '<div class="d-flex justify-content-between align-items-center">' +
          '<ul class="topbar-bilgi">' +
            '<li><i class="fas fa-map-marker-alt" aria-hidden="true"></i> ' + k(s.adres) + '</li>' +
            '<li class="d-none d-xl-inline-block"><i class="far fa-clock" aria-hidden="true"></i> Hafta içi ' + k(s.calismaSaatleri[0].saat) + '</li>' +
          '</ul>' +
          '<div class="topbar-sag">' +
            '<a class="topbar-acil" href="' + M.telLink(s.acilTelefon) + '"><i class="fas fa-ambulance" aria-hidden="true"></i> 7/24 Acil: ' + k(s.acilTelefon) + '</a>' +
            '<span class="topbar-sosyal">' + sosyalHtml(s) + '</span>' +
          '</div>' +
        '</div>' +
      '</div></div>' +
      '<div class="header-area"><div class="main-header header-sticky">' +
        '<div class="container-fluid myg-container"><div class="myg-header-satir">' +
          '<div class="logo"><a href="' + kok + 'index.html" aria-label="' + k(s.ad) + ' – Ana sayfa"><img src="' + kok + 'assets/img/logo/logo.svg" alt="' + k(s.ad) + '" width="225" height="54"></a></div>' +
          '<div class="main-menu d-none d-xl-block"><nav aria-label="Ana menü"><ul id="navigation">' + menu + '</ul></nav></div>' +
          '<a class="header-btn myg-header-tel" href="' + M.telLink(s.telefon) + '"><i class="fas fa-phone" aria-hidden="true"></i> ' + k(s.telefon) + '</a>' +
        '</div>' +
        '<div class="mobile_menu d-block d-xl-none"></div>' +
        '</div>' +
      '</div></div>';
  }

  function footerHtml() {
    var s = M.al("site"), hizmetler = M.al("hizmetler"), yil = new Date().getFullYear();
    var saatler = s.calismaSaatleri.map(function (c) {
      return "<li><span>" + k(c.gun) + "</span><strong>" + k(c.saat) + "</strong></li>";
    }).join("");
    return '' +
      '<div class="footer-area myg-footer">' +
        '<div class="container">' +
          '<div class="row">' +
            '<div class="col-lg-4 col-md-6 mb-40">' +
              '<a href="' + kok + 'index.html" class="footer-logo d-inline-block mb-20"><img src="' + kok + 'assets/img/logo/logo-beyaz.svg" alt="' + k(s.ad) + '" width="217" height="52"></a>' +
              '<p class="footer-tanitim">' + k(s.tanitim) + '</p>' +
              '<div class="footer-social myg-sosyal" aria-label="Sosyal medya hesaplarımız">' + sosyalHtml(s) + '</div>' +
            '</div>' +
            '<div class="col-lg-2 col-md-6 col-6 mb-40">' +
              '<h2 class="footer-baslik">Kurumsal</h2><ul class="footer-link">' +
                '<li><a href="' + kok + 'hakkimizda.html">Hakkımızda</a></li>' +
                '<li><a href="' + kok + 'misyon-vizyon.html">Misyon & Vizyon</a></li>' +
                '<li><a href="' + kok + 'birimlerimiz.html">Birimlerimiz</a></li>' +
                '<li><a href="' + kok + 'duyurular.html">Duyurular</a></li>' +
                '<li><a href="' + kok + 'sayilarla-myg.html">Sayılarla MYG</a></li>' +
                '<li><a href="' + kok + 'iletisim.html">İletişim</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="col-lg-3 col-md-6 col-6 mb-40">' +
              '<h2 class="footer-baslik">Hizmetlerimiz</h2><ul class="footer-link">' +
                hizmetler.map(function (h) { return '<li><a href="' + kok + 'hizmet-detay.html?id=' + encodeURIComponent(h.id) + '">' + k(h.ad) + "</a></li>"; }).join("") +
              '</ul>' +
            '</div>' +
            '<div class="col-lg-3 col-md-6 mb-40">' +
              '<h2 class="footer-baslik">İletişim</h2>' +
              '<ul class="footer-iletisim">' +
                '<li><i class="fas fa-map-marker-alt" aria-hidden="true"></i><span>' + k(s.adres) + '</span></li>' +
                '<li><i class="fas fa-phone" aria-hidden="true"></i><a href="' + M.telLink(s.telefon) + '">' + k(s.telefon) + '</a></li>' +
                '<li class="acil"><i class="fas fa-ambulance" aria-hidden="true"></i><a href="' + M.telLink(s.acilTelefon) + '">Acil hat: ' + k(s.acilTelefon) + '</a></li>' +
                '<li><i class="fas fa-envelope" aria-hidden="true"></i><a href="mailto:' + k(s.eposta) + '">' + k(s.eposta) + '</a></li>' +
              '</ul>' +
              '<ul class="footer-saat">' + saatler + '</ul>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom-area myg-footer-alt"><div class="container">' +
        '<p>&copy; ' + yil + ' ' + k(s.ad) + '</p>' +
        '<p class="tasarimci">Web tasarım: <strong>' + k(s.tasarimci.ad) + '</strong> (' + k(s.tasarimci.no) + '), ' + k(s.tasarimci.okul) + ' ' + k(s.tasarimci.bolum) + '</p>' +
        /* Colorlib lisansı gereği şablon atfı kaldırılmamalıdır (CC BY 3.0) */
        '<p>PetCare şablonu: <a href="https://colorlib.com" target="_blank" rel="noopener">Colorlib</a> <span class="ayrac" aria-hidden="true">|</span> <a href="' + kok + 'admin/giris.html">Yönetim paneli</a></p>' +
      '</div></div>';
  }

  /* İç sayfaların başlık alanı + konum çubuğu (breadcrumb) */
  function sayfaBasligi(el) {
    var baslik = el.getAttribute("data-baslik") || document.title;
    var ust = el.getAttribute("data-ust");          // ör. "Hizmetlerimiz|hizmetlerimiz.html"
    var gorsel = el.getAttribute("data-gorsel") || "assets/img/myg/hero-2.jpg";
    var aciklama = el.getAttribute("data-aciklama") || "";
    var yol = '<li><a href="' + kok + 'index.html">Ana Sayfa</a></li>';
    if (ust) { var p = ust.split("|"); yol += '<li><a href="' + kok + p[1] + '">' + k(p[0]) + "</a></li>"; }
    yol += '<li aria-current="page">' + k(baslik) + "</li>";
    var src = /^(data:|https?:)/.test(gorsel) ? gorsel : kok + gorsel;
    el.className = "myg-sayfa-basligi";
    el.innerHTML = '<div class="container"><div class="row align-items-end">' +
      '<div class="col-lg-7 metin">' +
        '<nav aria-label="Konum"><ol class="myg-breadcrumb">' + yol + "</ol></nav>" +
        "<h1>" + k(baslik) + "</h1>" + (aciklama ? '<p class="lead">' + k(aciklama) + "</p>" : "") +
      "</div>" +
      '<div class="col-lg-5 d-none d-lg-block"><div class="kedi-maske" style="background-image:url(\'' + k(src) + '\')" aria-hidden="true"></div></div>' +
      "</div></div>";
  }

  /* Detay sayfaları, veri yüklendikten sonra başlığı güncellemek için çağırır */
  M.sayfaBasligi = function (baslik, ust, gorsel, aciklama) {
    var el = document.getElementById("myg-sayfa-basligi");
    if (!el) return;
    if (baslik) el.setAttribute("data-baslik", baslik);
    if (ust) el.setAttribute("data-ust", ust);
    if (gorsel) el.setAttribute("data-gorsel", gorsel);
    if (aciklama !== undefined) el.setAttribute("data-aciklama", aciklama || "");
    sayfaBasligi(el);
  };

  /* ---- Sayfaya yerleştir ---- */
  var on = document.createElement("div");
  on.id = "preloader-active";
  on.innerHTML = '<div class="preloader d-flex align-items-center justify-content-center"><div class="preloader-inner position-relative"><div class="preloader-circle"></div><div class="preloader-img pere-text"><img src="' + kok + 'assets/img/logo/ikon.svg" alt=""></div></div></div>';
  document.body.insertBefore(on, document.body.firstChild);

  var h = document.getElementById("myg-header");
  if (h) h.innerHTML = headerHtml();
  var sb = document.getElementById("myg-sayfa-basligi");
  if (sb) sayfaBasligi(sb);
  var f = document.getElementById("myg-footer");
  if (f) f.innerHTML = footerHtml();

  var yukari = document.createElement("div");
  yukari.id = "back-top";
  yukari.innerHTML = '<a title="Yukarı çık" aria-label="Sayfanın başına dön" href="#"><i class="fas fa-angle-up" aria-hidden="true"></i></a>';
  document.body.appendChild(yukari);
})(window, document);
