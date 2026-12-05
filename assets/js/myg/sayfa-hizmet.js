/* =====================================================================
   MYG Veteriner: Hizmetlerimiz ve hizmet detay sayfaları (sayfa-hizmet.js)
   hizmetlerimiz.html  : tüm hizmetleri listeler
   hizmet-detay.html?id=asilama : seçilen hizmetin özellikleri, açıklaması,
                         ücreti ve görsel galerisi
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var sayfa = document.body.getAttribute("data-sayfa");
  var hizmetler = M.al("hizmetler");
  var site = M.al("site");

  function detayUrl(h) { return "hizmet-detay.html?id=" + encodeURIComponent(h.id); }

  /* ---------------- Liste sayfası ---------------- */
  if (sayfa === "hizmetlerimiz") {
    $("#hizmet-listesi").html(hizmetler.map(function (h, i) {
      return '<article class="myg-hizmet-oge" id="' + k(h.id) + '">' +
        '<a class="gorsel" href="' + detayUrl(h) + '" tabindex="-1" aria-hidden="true"><img src="' + k(h.gorseller[0]) + '" alt="" loading="lazy"></a>' +
        '<div class="icerik">' +
          '<h3><a href="' + detayUrl(h) + '">' + k(h.ad) + '</a></h3>' +
          '<p>' + k(h.kisa) + '</p>' +
          '<ul class="myg-tik-liste">' + h.ozellikler.slice(0, 3).map(function (o) { return "<li>" + k(o) + "</li>"; }).join("") + '</ul>' +
          '<div class="alt">' +
            '<div class="ucret-blok"><strong>' + M.para(h.fiyat) + '</strong><span>' + k(h.fiyatNot) + '</span></div>' +
            '<a class="myg-btn myg-btn-ikincil" href="' + detayUrl(h) + '">Ayrıntılar<span class="sr-only">: ' + k(h.ad) + '</span></a>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join(""));
  }

  /* ---------------- Detay sayfası ---------------- */
  if (sayfa === "hizmet-detay") {
    var id = M.parametre("id");
    var h = M.hizmet(id);
    var $d = $("#hizmet-detay");

    if (!h) {
      M.sayfaBasligi("Hizmet bulunamadı", "Hizmetlerimiz|hizmetlerimiz.html", null, "Aradığınız hizmet kaldırılmış ya da bağlantı hatalı olabilir.");
      document.title = "Hizmet bulunamadı | " + site.ad;
      $d.html('<div class="col-lg-8"><p>Tüm hizmetlerimizi görmek için hizmetler sayfasına dönebilirsiniz.</p><a class="myg-btn" href="hizmetlerimiz.html">Hizmetlere dön</a></div>');
    } else {
      document.title = h.ad + " | " + site.ad;
      M.sayfaBasligi(h.ad, "Hizmetlerimiz|hizmetlerimiz.html", h.gorseller[0], h.kisa);

      var g = h.gorseller || [];
      var galeri = '<div class="myg-galeri">' + g.map(function (src, i) {
        /* .img-pop-up: şablonun Magnific Popup eklentisiyle büyütülür (main.js) */
        return '<a class="img-pop-up galeri-' + (i === 0 ? "ana" : "kucuk") + '" href="' + k(src) + '" title="' + k(h.ad) + ', fotoğraf ' + (i + 1) + '">' +
          '<img src="' + k(src) + '" alt="' + k(h.ad) + ', fotoğraf ' + (i + 1) + '"' + (i ? ' loading="lazy"' : '') + '>' +
          (i === 0 && g.length > 1 ? '<span class="galeri-ipucu"><i class="fas fa-images" aria-hidden="true"></i> ' + g.length + ' fotoğraf</span>' : '') +
        '</a>';
      }).join("") + '</div>';

      var randevuUrl = "iletisim.html?konu=randevu&hizmet=" + encodeURIComponent(h.id) + "#form";

      $d.html(
        '<div class="col-lg-8">' +
          galeri +
          '<div class="myg-detay-metin">' +
            '<h2>Hizmet hakkında</h2>' +
            h.aciklama.map(function (p) { return "<p>" + k(p) + "</p>"; }).join("") +
            '<h2>Neler dahil?</h2>' +
            '<ul class="myg-tik-liste buyuk">' + h.ozellikler.map(function (o) { return "<li>" + k(o) + "</li>"; }).join("") + '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-4">' +
          '<aside class="myg-ucret-kart" aria-label="Ücret ve randevu">' +
            '<span class="kunye"><small>Başlangıç ücreti</small><strong>' + M.para(h.fiyat) + '</strong></span>' +
            '<p class="ucret-not">' + k(h.fiyatNot) + '</p>' +
            '<dl>' +
              '<div><dt>Süre</dt><dd>' + k(h.sure) + '</dd></div>' +
              '<div><dt>Randevu</dt><dd>' + (h.id === "pet-otel" ? "Rezervasyonla" : "Gerekli, acil hariç") + '</dd></div>' +
              '<div><dt>Ödeme</dt><dd>Nakit, kart, 3 taksit</dd></div>' +
            '</dl>' +
            '<a class="myg-btn d-flex" href="' + randevuUrl + '">Randevu talebi oluştur</a>' +
            '<a class="myg-btn myg-btn-ikincil d-flex mt-10" href="' + M.telLink(site.telefon) + '"><i class="fas fa-phone" aria-hidden="true"></i> ' + k(site.telefon) + '</a>' +
            '<p class="kucuk-not">Fiyatlara KDV dahildir. Kesin ücret muayeneden sonra yazılı olarak bildirilir.</p>' +
          '</aside>' +
        '</div>'
      );
    }

    /* Diğer hizmetler (seçili olan hariç) */
    $("#diger-hizmetler").html(hizmetler.filter(function (x) { return !h || x.id !== h.id; }).slice(0, 4).map(function (x) {
      return '<a class="myg-fiyat-satir" href="' + detayUrl(x) + '">' +
        '<img src="' + k(x.gorseller[0]) + '" alt="" loading="lazy" width="84" height="84">' +
        '<span><h3>' + k(x.ad) + '</h3><p>' + k(x.kisa) + '</p></span>' +
        '<span class="ucret">' + M.para(x.fiyat) + '<small>başlangıç</small></span></a>';
    }).join(""));
  }
})(window, document, jQuery);
