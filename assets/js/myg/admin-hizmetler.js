/* MYG Yönetim: Hizmetler (admin-hizmetler.js) */
(function ($) {
  "use strict";
  var M = window.MYG, k = M.kacis, A = window.ADMIN;
  var duzenlenen = null, gorseller = [];
  function liste() { return M.al("hizmetler") || []; }

  function listeyiCiz() {
    var l = liste();
    $("#liste-baslik").text("Hizmetler (" + l.length + ")");
    $("#kayit-tablo").html(l.map(function (h, i) {
      return '<tr><td><img class="kucuk-resim" src="' + k(A.yol(h.gorseller[0])) + '" alt=""></td>' +
        '<td class="baslik-hucre"><strong>' + k(h.ad) + "</strong><span>" + k(h.kisa) + "</span></td>" +
        '<td class="sag" style="font-weight:700">' + M.para(h.fiyat) + "</td><td>" + k(h.sure || "") + "</td>" +
        '<td class="sag">' +
          '<button type="button" class="adm-islem" data-tasi="' + i + '" data-yon="-1" aria-label="Yukarı taşı"' + (i === 0 ? " disabled" : "") + '><i class="fas fa-arrow-up" aria-hidden="true"></i></button>' +
          '<button type="button" class="adm-islem" data-tasi="' + i + '" data-yon="1" aria-label="Aşağı taşı"' + (i === l.length - 1 ? " disabled" : "") + '><i class="fas fa-arrow-down" aria-hidden="true"></i></button>' +
          '<button type="button" class="adm-islem" data-duzenle="' + i + '" aria-label="Düzenle: ' + k(h.ad) + '"><i class="fas fa-edit" aria-hidden="true"></i></button>' +
          '<button type="button" class="adm-islem sil" data-sil="' + i + '" aria-label="Sil: ' + k(h.ad) + '"><i class="far fa-trash-alt" aria-hidden="true"></i></button>' +
        "</td></tr>";
    }).join("") || '<tr><td colspan="5" class="adm-bos">Hizmet yok.</td></tr>');
  }
  function gorselleriCiz() {
    $("#h-gorseller").html(gorseller.map(function (g, i) {
      return '<figure><img src="' + k(A.yol(g)) + '" alt="Görsel ' + (i + 1) + '"><button type="button" data-g-sil="' + i + '" aria-label="Görseli kaldır"><i class="fas fa-times" aria-hidden="true"></i></button><figcaption>' + (i === 0 ? "Kapak" : (i + 1) + ". görsel") + "</figcaption></figure>";
    }).join(""));
  }
  function formuAc(i) {
    var h = i == null ? null : liste()[i];
    duzenlenen = i == null ? null : i;
    $("#form-baslik").text(h ? "Hizmeti düzenle" : "Yeni hizmet");
    $("#h-ad").val(h ? h.ad : ""); $("#h-kisa").val(h ? h.kisa : ""); $("#h-fiyat").val(h ? h.fiyat : "");
    $("#h-sure").val(h ? h.sure : ""); $("#h-fiyatnot").val(h ? h.fiyatNot : "");
    $("#h-aciklama").val(h ? h.aciklama.join("\n\n") : ""); $("#h-ozellikler").val(h ? h.ozellikler.join("\n") : "");
    gorseller = h ? h.gorseller.slice() : []; gorselleriCiz();
    $("#h-sil").prop("hidden", !h);
    $("#h-sitede").prop("hidden", !h).attr("href", h ? "../hizmet-detay.html?id=" + encodeURIComponent(h.id) : "#");
    $("#kayit-formu .alan").removeClass("hatali"); $("#kayit-formu .hata").text("");
    $("#liste-gorunum").prop("hidden", true); $("#duzenle-gorunum").prop("hidden", false);
    window.scrollTo(0, 0); $("#h-ad").focus();
  }
  function listeyeDon() { $("#duzenle-gorunum").prop("hidden", true); $("#liste-gorunum").prop("hidden", false); listeyiCiz(); }

  $("#h-gorsel-yukle").on("change", function () {
    var dosyalar = Array.prototype.slice.call(this.files); this.value = "";
    dosyalar.forEach(function (f) {
      if (gorseller.length >= 4) return A.bildir("En fazla 4 görsel ekleyebilirsiniz.", "uyari");
      A.dosyaOku(f, { tur: "resim", maxGenislik: 1200 }).then(function (s) { if (gorseller.length < 4) { gorseller.push(s.url); gorselleriCiz(); } }, function (h) { A.bildir(h, "hata"); });
    });
  });
  $("#h-gorseller").on("click", "[data-g-sil]", function () { gorseller.splice(+$(this).attr("data-g-sil"), 1); gorselleriCiz(); });

  $("#kayit-formu").on("submit", function (e) {
    e.preventDefault();
    var ok = true;
    function hata(id, m) { $("#" + id + "-hata").text(m); $("#" + id).closest(".alan").addClass("hatali"); if (ok) $("#" + id).focus(); ok = false; }
    if ($("#h-ad").val().trim().length < 3) hata("h-ad", "Hizmet adını yazın.");
    if ($("#h-kisa").val().trim().length < 10) hata("h-kisa", "Kısa açıklama en az 10 karakter olmalı.");
    if (!($("#h-fiyat").val() >= 0) || $("#h-fiyat").val() === "") hata("h-fiyat", "Ücreti rakamla yazın.");
    if (!gorseller.length && ok) { A.bildir("En az bir görsel ekleyin.", "uyari"); ok = false; }
    if (!ok) return;
    var l = liste(), eski = duzenlenen != null ? l[duzenlenen] : null;
    var ad = $("#h-ad").val().trim(), id = eski ? eski.id : A.slug(ad);
    if (!eski && l.some(function (x) { return x.id === id; })) id += "-" + Date.now().toString(36).slice(-3);
    var y = { id: id, ad: ad, ikon: eski ? eski.ikon : "fas fa-paw", kisa: $("#h-kisa").val().trim(), fiyat: Number($("#h-fiyat").val()),
      fiyatNot: $("#h-fiyatnot").val().trim(), sure: $("#h-sure").val().trim(),
      aciklama: A.paragraftan($("#h-aciklama").val()), ozellikler: A.satirdan($("#h-ozellikler").val()), gorseller: gorseller.slice() };
    if (eski) l[duzenlenen] = y; else l.push(y);
    if (A.kaydet("hizmetler", l, (eski ? "Hizmet güncellendi: " : "Hizmet eklendi: ") + ad)) {
      A.bildir(eski ? "Hizmet güncellendi." : "Hizmet eklendi. Menüde ve fiyat listesinde görünüyor.", "basari", { url: "../hizmet-detay.html?id=" + encodeURIComponent(id), yazi: "Sayfayı aç" });
      listeyeDon();
    }
  });
  function sil(i) {
    var l = liste(), h = l[i];
    var bagli = (M.al("slider") || []).filter(function (s) { return s.hizmetId === h.id; }).length;
    A.onayla('"' + h.ad + '" silinsin mi?' + (bagli ? " Bu hizmete bağlı " + bagli + " slayt da yayından kaldırılacak." : ""), "Hizmeti sil").then(function (evet) {
      if (!evet) return;
      l.splice(i, 1);
      if (!A.kaydet("hizmetler", l, "Hizmet silindi: " + h.ad)) return;
      if (bagli) A.kaydet("slider", M.al("slider").map(function (s) { if (s.hizmetId === h.id) s.aktif = false; return s; }));
      A.bildir("Hizmet silindi.", "basari"); listeyeDon();
    });
  }
  $("#kayit-tablo").on("click", "[data-duzenle]", function () { formuAc(+$(this).attr("data-duzenle")); })
    .on("click", "[data-sil]", function () { sil(+$(this).attr("data-sil")); })
    .on("click", "[data-tasi]", function () {
      var l = liste(), i = +$(this).attr("data-tasi"), j = i + (+$(this).attr("data-yon"));
      var t = l[i]; l[i] = l[j]; l[j] = t;
      if (A.kaydet("hizmetler", l, "Hizmet sırası değişti")) listeyiCiz();
    });
  $("#h-sil").on("click", function () { sil(duzenlenen); });
  $("#yeni-kayit").on("click", function () { formuAc(null); });
  $("#listeye-don").on("click", listeyeDon);
  listeyiCiz();
})(jQuery);
