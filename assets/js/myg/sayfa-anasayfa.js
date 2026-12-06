/* =====================================================================
   MYG Veteriner: Ana sayfa (sayfa-anasayfa.js)
   İçerikleri MYG.al(...) ile veri katmanından okuyup sayfaya yerleştirir.
   main.js'ten ÖNCE çalışır; slider ve yorum kaydırıcısı (slick) içerik
   hazır olduğunda şablonun kendi kodu tarafından başlatılır.
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var site = M.al("site");

  /* ---------- 1. Slider ---------- */
  var slaytlar = M.al("slider").filter(function (s) { return s.aktif !== false; });
  $("#anasayfa-slider").html(slaytlar.map(function (s, i) {
    var h = M.hizmet(s.hizmetId);
    var url = "hizmet-detay.html?id=" + encodeURIComponent(s.hizmetId);
    return '' +
      '<div class="myg-slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' / ' + slaytlar.length + '">' +
        '<div class="container"><div class="row align-items-center">' +
          '<div class="col-lg-6 order-2 order-lg-1"><div class="myg-slide-metin">' +
            '<span class="myg-slide-ust">' + k(s.ustBaslik) + '</span>' +
            '<h2>' + k(s.baslik) + '</h2>' +
            '<p>' + k(s.metin) + '</p>' +
            '<div><a class="myg-btn" href="' + url + '">' + k(s.buton || "Ayrıntıları gör") + '</a></div>' +
          '</div></div>' +
          '<div class="col-lg-6 order-1 order-lg-2">' +
            '<a class="myg-slide-gorsel d-block" href="' + url + '" tabindex="-1" aria-hidden="true">' +
              '<div class="kedi-maske" style="background-image:url(\'' + k(s.gorsel) + '\')"></div>' +
              (h ? '<span class="kunye"><small>' + k(h.ad) + '</small><strong>' + M.para(h.fiyat) + '</strong></span>' : '') +
            '</a>' +
          '</div>' +
        '</div></div>' +
      '</div>';
  }).join(""));

  /* Slayt sayacı ve otomatik ilerleme çubuğu (slick olaylarına bağlanır) */
  var $slider = $("#anasayfa-slider"), $cubuk = $(".myg-hero-ilerleme"), $sayac = $(".myg-hero-sayac");
  function cubuguBaslat() {
    $cubuk.removeClass("calisiyor durdu");
    void $cubuk[0].offsetWidth;            // animasyonu baştan başlatmak için
    $cubuk.addClass("calisiyor");
  }
  var $durdur = $(".myg-hero-durdur"), elleDurdu = false, klavyeDurdu = false;
  function durumuGoster() {
    var durdu = elleDurdu || klavyeDurdu;
    $cubuk.toggleClass("durdu", durdu);
    $durdur.attr({ "aria-pressed": String(elleDurdu), "aria-label": elleDurdu ? "Slaytları başlat" : "Slaytları durdur", title: elleDurdu ? "Başlat" : "Durdur" })
           .find("i").attr("class", elleDurdu ? "fas fa-play" : "fas fa-pause");
  }
  $slider.on("init afterChange", function (e, slick) {
    $sayac.text((slick.currentSlide + 1) + " / " + slick.slideCount);
    cubuguBaslat();
    durumuGoster();
  });
  /* Durdur / başlat düğmesi (WCAG 2.2.2: kendiliğinden hareket eden içerik durdurulabilmeli) */
  $durdur.on("click", function () {
    elleDurdu = !elleDurdu;
    if (elleDurdu) { $slider.slick("slickPause"); }
    else { $slider.slick("slickPlay"); cubuguBaslat(); }
    durumuGoster();
  });
  /* Klavyeyle slayt içine gelinince durur, çıkınca devam eder. Fareyle tıklama durdurmaz. */
  /* jQuery 1.12'nin focusin olayı güncel Chrome'da tetiklenmediği için yerel dinleyici kullanılıyor */
  if ($slider[0]) {
    $slider[0].addEventListener("focusin", function (e) {
      var gorunur = false;
      try { gorunur = e.target.matches(":focus-visible"); } catch (x) {}
      if (gorunur && !klavyeDurdu) { klavyeDurdu = true; $slider.slick("slickPause"); durumuGoster(); }
    });
    $slider[0].addEventListener("focusout", function (e) {
      if (klavyeDurdu && !$slider[0].contains(e.relatedTarget)) {
        klavyeDurdu = false;
        if (!elleDurdu) { $slider.slick("slickPlay"); cubuguBaslat(); }
        durumuGoster();
      }
    });
  }

  /* ---------- 2. Bilgi şeridi ---------- */
  var saat = site.calismaSaatleri;
  $("#anasayfa-serit").html(
    '<div class="col-md-4"><a class="myg-serit-oge acil" href="' + M.telLink(site.acilTelefon) + '">' +
      '<i class="fas fa-ambulance" aria-hidden="true"></i><div><span>Acil hat, gece de açık</span><strong>' + k(site.acilTelefon) + '</strong></div></a></div>' +
    '<div class="col-md-4"><div class="myg-serit-oge">' +
      '<i class="far fa-clock" aria-hidden="true"></i><div><span>' + k(saat[0].gun) + ', cumartesi ' + k(saat[1].saat) + '</span><strong>' + k(saat[0].saat) + '</strong></div></div></div>' +
    '<div class="col-md-4"><a class="myg-serit-oge" href="iletisim.html#harita">' +
      '<i class="fas fa-map-marker-alt" aria-hidden="true"></i><div><span>Hürriyet Caddesi, İzmit</span><strong>Yol tarifi al</strong></div></a></div>'
  );

  /* ---------- 3. Duyurular: en yeni 5 tanesi ---------- */
  M.panoSatiri = function (d) {
    var t = new Date(d.tarih + "T12:00:00");
    var ekSayisi = (d.ekler || []).length;
    return '<a class="myg-pano-satir" href="duyurular.html#duyuru-' + k(d.id) + '" data-duyuru="' + k(d.id) + '" aria-haspopup="dialog">' +
      '<time datetime="' + k(d.tarih) + '">' + t.toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) + '<small>' + t.getFullYear() + '</small></time>' +
      '<span class="etiket-hucre"><span class="myg-etiket ' + k(d.kategori.toLowerCase().replace("ı", "i")) + '">' + k(d.kategori) + '</span></span>' +
      '<span class="govde"><h3>' + k(d.baslik) + '</h3><p>' + k(d.ozet) + '</p></span>' +
      '<span class="ek-durum">' + (ekSayisi ? '<i class="fas fa-paperclip" aria-hidden="true"></i> ' + ekSayisi + '<span class="sr-only"> ek dosya</span>' : '') + '</span>' +
    '</a>';
  };
  $("#anasayfa-duyurular").html(M.duyurular().slice(0, 5).map(M.panoSatiri).join(""));

  /* ---------- 4. Hizmetler: fiyat panosu ---------- */
  $("#anasayfa-hizmetler").html(M.al("hizmetler").map(function (h) {
    return '<a class="myg-fiyat-satir" href="hizmet-detay.html?id=' + encodeURIComponent(h.id) + '">' +
      '<img src="' + k(h.gorseller[0]) + '" alt="" loading="lazy" width="84" height="84">' +
      '<span><h3>' + k(h.ad) + '</h3><p>' + k(h.kisa) + '</p></span>' +
      '<span class="ucret">' + M.para(h.fiyat) + '<small>başlangıç</small></span>' +
    '</a>';
  }).join(""));

  /* ---------- 5. Hakkımızda özeti ---------- */
  var hk = M.al("hakkimizda");
  $(".anasayfa-hakkimizda-baslik").text(hk.baslik);
  $(".anasayfa-hakkimizda-metin").text(hk.paragraflar[0]);
  $("#anasayfa-ekip").html(hk.ekip.map(function (e) {
    return '<li><img src="' + k(e.gorsel) + '" alt="" width="56" height="56" loading="lazy"><span><strong>' + k(e.ad) + '</strong>' + k(e.unvan) + '</span></li>';
  }).join(""));

  /* ---------- 6. Sayaçlar (ekrana gelince bir kez sayar) ---------- */
  var sayac = M.al("istatistik").sayaclar.slice(0, 4);
  $("#anasayfa-sayaclar").html(sayac.map(function (s) {
    return '<div class="col-6 col-md-3 mb-30 mb-md-0"><div class="myg-sayi">' +
      '<strong class="sayac" data-hedef="' + Number(s.deger) + '">' + M.sayi(s.deger) + '</strong>' +
      '<span>' + k(s.etiket) + '</span></div></div>';
  }).join(""));
  M.sayaclariBaslat = function (kapsam) {
    var el = (kapsam || document).querySelectorAll(".sayac[data-hedef]");
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function say(e) {
      var hedef = +e.getAttribute("data-hedef"), t0 = null, sure = 1400;
      function adim(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / sure, 1);
        e.textContent = M.sayi(Math.round(hedef * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(adim);
      }
      requestAnimationFrame(adim);
    }
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) { if (g.isIntersecting) { say(g.target); io.unobserve(g.target); } });
    }, { threshold: 0.6 });
    [].forEach.call(el, function (e) { io.observe(e); });
  };
  M.sayaclariBaslat();

  /* ---------- 7. Yorumlar ---------- */
  $("#anasayfa-yorumlar").html(M.al("yorumlar").map(function (y) {
    return '<div><figure class="myg-yorum">' +
      '<img src="' + k(y.gorsel) + '" alt="" width="120" height="120" loading="lazy">' +
      '<div><blockquote><p>' + k(y.metin) + '</p></blockquote>' +
      '<figcaption><cite>' + k(y.ad) + '<span class="d-block">' + k(y.dost) + '</span></cite></figcaption></div>' +
    '</figure></div>';
  }).join(""));

  /* ---------- 8. Acil bandı ---------- */
  $("#anasayfa-acil").attr("href", M.telLink(site.acilTelefon)).html('<i class="fas fa-phone" aria-hidden="true"></i> ' + k(site.acilTelefon));
})(window, document, jQuery);
