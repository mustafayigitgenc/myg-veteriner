/* MYG Yönetim: Kurumsal sayfalar (admin-sayfalar.js) */
(function ($) {
  "use strict";
  var M = window.MYG, A = window.ADMIN;

  /* Sekmeler (ok tuşlarıyla da gezilebilir) */
  var $sekmeler = $(".adm-sekmeler [role=tab]");
  function sec($s) {
    $sekmeler.attr({ "aria-selected": "false", tabindex: "-1" });
    $s.attr({ "aria-selected": "true", tabindex: "0" }).focus();
    $("[role=tabpanel]").prop("hidden", true);
    $("#" + $s.attr("aria-controls")).prop("hidden", false);
  }
  $sekmeler.on("click", function () { sec($(this)); }).on("keydown", function (e) {
    var i = $sekmeler.index(this);
    if (e.key === "ArrowRight") sec($sekmeler.eq((i + 1) % $sekmeler.length));
    if (e.key === "ArrowLeft") sec($sekmeler.eq((i - 1 + $sekmeler.length) % $sekmeler.length));
  });

  /* Hakkımızda */
  var hk = M.al("hakkimizda");
  $("#hk-baslik").val(hk.baslik);
  $("#hk-metin").val(hk.paragraflar.join("\n\n"));
  var ekip = A.satirEditoru("#hk-ekip", [
    { ad: "gorsel", etiket: "Fotoğraf", tur: "resim", genislik: "130px" },
    { ad: "ad", etiket: "Ad soyad", genislik: "1fr" },
    { ad: "unvan", etiket: "Unvan / alan", genislik: "1fr" },
    { ad: "bio", etiket: "Kısa özgeçmiş", tur: "textarea", genislik: "1.6fr" }
  ], hk.ekip, { ekleYazi: "Hekim ekle", yeni: { gorsel: "assets/img/myg/ekip-2.jpg" } });

  /* Misyon & vizyon */
  var mv = M.al("misyonVizyon");
  $("#mv-misyon").val(mv.misyon); $("#mv-vizyon").val(mv.vizyon);
  var kurallar = A.satirEditoru("#mv-kurallar", [
    { ad: "baslik", etiket: "Kural", genislik: "1fr" },
    { ad: "metin", etiket: "Açıklama", tur: "textarea", genislik: "2fr" }
  ], mv.degerler, { ekleYazi: "Kural ekle" });

  /* Firma bilgileri */
  var s = M.al("site");
  $("#s-tanitim").val(s.tanitim); $("#s-adres").val(s.adres); $("#s-harita").val(s.haritaSorgu); $("#s-yol").val(s.yolTarifi || "");
  $("#s-tel").val(s.telefon); $("#s-acil").val(s.acilTelefon); $("#s-eposta").val(s.eposta);
  $("#s-mi-ad").val(s.musteriIliskileri.ad); $("#s-mi-eposta").val(s.musteriIliskileri.eposta);
  var saatler = A.satirEditoru("#s-saatler", [{ ad: "gun", etiket: "Gün", genislik: "1fr" }, { ad: "saat", etiket: "Saat", genislik: "1fr" }], s.calismaSaatleri, { ekleYazi: "Satır ekle" });
  var sosyal = A.satirEditoru("#s-sosyal", [{ ad: "ad", etiket: "Platform", genislik: "1fr" }, { ad: "url", etiket: "Adres", tur: "url", genislik: "2.4fr" }],
    s.sosyal, { ekleYazi: "Hesap ekle", siralama: false });

  $("form[data-kaydet]").on("submit", function (e) {
    e.preventDefault();
    var anahtar = $(this).attr("data-kaydet"), deger, ad;
    if (anahtar === "hakkimizda") {
      deger = M.al("hakkimizda");
      deger.baslik = $("#hk-baslik").val().trim(); deger.paragraflar = A.paragraftan($("#hk-metin").val()); deger.ekip = ekip.al();
      ad = "Hakkımızda sayfası güncellendi";
    } else if (anahtar === "misyonVizyon") {
      deger = M.al("misyonVizyon");
      var eski = {}; deger.degerler.forEach(function (d) { eski[d.baslik] = d.ikon; });
      deger.misyon = $("#mv-misyon").val().trim(); deger.vizyon = $("#mv-vizyon").val().trim();
      deger.degerler = kurallar.al().map(function (d) { d.ikon = eski[d.baslik] || "fas fa-check"; return d; });
      ad = "Misyon & Vizyon güncellendi";
    } else {
      var ep = $("#s-mi-eposta").val().trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ep)) { $("#s-mi-eposta-hata").text("Geçerli bir e-posta adresi yazın."); $("#s-mi-eposta").closest(".alan").addClass("hatali").end().focus(); return; }
      deger = M.al("site");
      var ikonlar = {}; deger.sosyal.forEach(function (x) { ikonlar[x.ad] = x.ikon; });
      $.extend(deger, { tanitim: $("#s-tanitim").val().trim(), adres: $("#s-adres").val().trim(), haritaSorgu: $("#s-harita").val().trim(), yolTarifi: $("#s-yol").val().trim(),
        telefon: $("#s-tel").val().trim(), acilTelefon: $("#s-acil").val().trim(), eposta: $("#s-eposta").val().trim(), calismaSaatleri: saatler.al() });
      deger.musteriIliskileri.ad = $("#s-mi-ad").val().trim(); deger.musteriIliskileri.eposta = ep;
      deger.sosyal = sosyal.al().map(function (x) { x.ikon = ikonlar[x.ad] || "fas fa-globe"; return x; });
      ad = "Firma bilgileri güncellendi";
    }
    if (A.kaydet(anahtar, deger, ad)) A.bildir(ad + ".", "basari");
  });
})(jQuery);
