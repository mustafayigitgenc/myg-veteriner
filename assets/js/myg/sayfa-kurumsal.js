/* =====================================================================
   MYG Veteriner: Hakkımızda ve Misyon & Vizyon (sayfa-kurumsal.js)
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var sayfa = document.body.getAttribute("data-sayfa");

  if (sayfa === "hakkimizda") {
    var hk = M.al("hakkimizda");
    $(".hakkimizda-baslik").text(hk.baslik);
    $("#hakkimizda-metin").html(hk.paragraflar.map(function (p) { return "<p>" + k(p) + "</p>"; }).join(""));
    $("#ekip-listesi").html(hk.ekip.map(function (e) {
      return '<article class="myg-ekip-kisi">' +
        '<img src="' + k(e.gorsel) + '" alt="' + k(e.ad) + '" loading="lazy">' +
        '<h3>' + k(e.ad) + '</h3><p class="unvan">' + k(e.unvan) + '</p>' +
        (e.bio ? '<p>' + k(e.bio) + '</p>' : '') +
      '</article>';
    }).join(""));
  }

  if (sayfa === "misyon-vizyon") {
    var mv = M.al("misyonVizyon");
    $("#misyon-metin").text(mv.misyon);
    $("#vizyon-metin").text(mv.vizyon);
    $("#kurallar").html(mv.degerler.map(function (d) {
      return '<li><i class="' + k(d.ikon) + '" aria-hidden="true"></i><div><h3>' + k(d.baslik) + '</h3><p>' + k(d.metin) + '</p></div></li>';
    }).join(""));
  }
})(window, document, jQuery);
