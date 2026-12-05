/* MYG Yönetim: Slider (admin-slider.js). İster: en az 3 slayt otomatik dönmeli. */
(function ($) {
  "use strict";
  var M = window.MYG, k = M.kacis, A = window.ADMIN;
  var duzenlenen = null, gorsel = "";
  function slaytlar() { return M.al("slider") || []; }
  var hizmetler = M.al("hizmetler");

  function uyari() {
    var n = slaytlar().filter(function (s) { return s.aktif !== false; }).length;
    $("#slayt-uyari").prop("hidden", n >= 3).html('<i class="fas fa-exclamation-triangle" aria-hidden="true"></i> Yayında ' + n + " slayt var. Ana sayfada en az 3 slaytın dönmesi gerekiyor.");
  }
  function listeyiCiz() {
    var s = slaytlar();
    $("#slayt-tablo").html(s.length ? s.map(function (x, i) {
      var h = M.hizmet(x.hizmetId);
      return "<tr><td>" + (i + 1) + "</td>" +
        '<td><img class="kucuk-resim" src="' + k(A.yol(x.gorsel)) + '" alt=""></td>' +
        '<td class="baslik-hucre"><strong>' + k(x.baslik) + "</strong><span>" + k(x.ustBaslik || "") + "</span></td>" +
        "<td>" + (h ? k(h.ad) : '<span style="color:#a23b2c">Hizmet silinmiş</span>') + "</td>" +
        '<td><label class="adm-anahtar"><input type="checkbox" data-aktif="' + i + '"' + (x.aktif !== false ? " checked" : "") + '><span class="ray"></span><span class="sr-only">Yayında</span></label></td>' +
        '<td class="sag">' +
          '<button type="button" class="adm-islem" data-yukari="' + i + '" aria-label="Yukarı taşı"' + (i === 0 ? " disabled" : "") + '><i class="fas fa-arrow-up" aria-hidden="true"></i></button>' +
          '<button type="button" class="adm-islem" data-asagi="' + i + '" aria-label="Aşağı taşı"' + (i === s.length - 1 ? " disabled" : "") + '><i class="fas fa-arrow-down" aria-hidden="true"></i></button>' +
          '<button type="button" class="adm-islem" data-duzenle="' + i + '" aria-label="Düzenle: ' + k(x.baslik) + '"><i class="fas fa-edit" aria-hidden="true"></i></button>' +
          '<button type="button" class="adm-islem sil" data-sil="' + i + '" aria-label="Sil: ' + k(x.baslik) + '"><i class="far fa-trash-alt" aria-hidden="true"></i></button>' +
        "</td></tr>";
    }).join("") : '<tr><td colspan="6" class="adm-bos">Slayt yok.</td></tr>');
    uyari();
  }

  function onizle() {
    var h = M.hizmet($("#s-hizmet").val());
    $("#s-onizleme").html(
      "<div><span class=\"ust\">" + k($("#s-ust").val() || "Üst başlık") + "</span><h4>" + k($("#s-baslik").val() || "Slayt başlığı") + "</h4><p>" + k($("#s-metin").val()) + '</p><span class="myg-btn">' + k($("#s-buton").val() || "Ayrıntıları gör") + "</span></div>" +
      '<div style="position:relative"><div class="kedi-maske" style="background-image:url(\'' + k(A.yol(gorsel)) + '\')"></div>' + (h ? '<span class="kunye" style="position:absolute;left:-10px;bottom:6px;width:78px;height:78px;transform:rotate(-8deg)"><small style="font-size:9px;margin-top:6px">Başlangıç</small><strong style="font-size:15px">' + M.para(h.fiyat) + "</strong></span>" : "") + "</div>"
    );
    $("#s-hazir-gorseller").html(h ? h.gorseller.map(function (g) {
      return '<button type="button" data-hazir="' + k(g) + '" class="' + (g === gorsel ? "secili" : "") + '" aria-label="Bu fotoğrafı kullan" aria-pressed="' + (g === gorsel) + '"><img src="' + k(A.yol(g)) + '" alt=""></button>';
    }).join("") : "");
  }

  function formuAc(i) {
    var s = i == null ? null : slaytlar()[i];
    duzenlenen = i == null ? null : i;
    $("#form-baslik").text(s ? "Slaytı düzenle" : "Yeni slayt");
    $("#s-hizmet").html(hizmetler.map(function (h) { return '<option value="' + k(h.id) + '">' + k(h.ad) + "</option>"; }).join("")).val(s ? s.hizmetId : hizmetler[0].id);
    $("#s-ust").val(s ? s.ustBaslik : ""); $("#s-baslik").val(s ? s.baslik : ""); $("#s-metin").val(s ? s.metin : ""); $("#s-buton").val(s ? s.buton : "");
    $("#s-aktif").prop("checked", s ? s.aktif !== false : true);
    gorsel = s ? s.gorsel : (M.hizmet($("#s-hizmet").val()) || {}).gorseller[0];
    $("#s-sil").prop("hidden", !s);
    $("#slayt-formu .alan").removeClass("hatali"); $("#s-baslik-hata").text("");
    onizle();
    $("#liste-gorunum").prop("hidden", true); $("#duzenle-gorunum").prop("hidden", false);
    window.scrollTo(0, 0); $("#s-baslik").focus();
  }
  function listeyeDon() { $("#duzenle-gorunum").prop("hidden", true); $("#liste-gorunum").prop("hidden", false); listeyiCiz(); }

  $("#slayt-formu").on("input change", "input:not([type=file]), textarea, select", onizle);
  $("#s-hizmet").on("change", function () { var h = M.hizmet(this.value); if (h && !/^data:/.test(gorsel)) { gorsel = h.gorseller[0]; onizle(); } });
  $("#s-hazir-gorseller").on("click", "[data-hazir]", function () { gorsel = $(this).attr("data-hazir"); onizle(); });
  $("#s-gorsel-yukle").on("change", function () {
    var f = this.files[0]; this.value = "";
    A.dosyaOku(f, { tur: "resim", maxGenislik: 1200 }).then(function (s) { gorsel = s.url; onizle(); A.bildir("Fotoğraf yüklendi.", "basari"); }, function (h) { A.bildir(h, "hata"); });
  });

  $("#slayt-formu").on("submit", function (e) {
    e.preventDefault();
    if ($("#s-baslik").val().trim().length < 5) { $("#s-baslik-hata").text("Başlık en az 5 karakter olmalı."); $("#s-baslik").closest(".alan").addClass("hatali"); $("#s-baslik").focus(); return; }
    var l = slaytlar(), y = {
      id: duzenlenen != null ? l[duzenlenen].id : "s" + Date.now().toString(36),
      hizmetId: $("#s-hizmet").val(), aktif: $("#s-aktif").prop("checked"),
      ustBaslik: $("#s-ust").val().trim(), baslik: $("#s-baslik").val().trim(), metin: $("#s-metin").val().trim(),
      gorsel: gorsel, buton: $("#s-buton").val().trim()
    };
    if (duzenlenen != null) l[duzenlenen] = y; else l.push(y);
    if (A.kaydet("slider", l, (duzenlenen != null ? "Slayt güncellendi: " : "Slayt eklendi: ") + y.baslik)) {
      A.bildir("Slayt kaydedildi.", "basari", { url: "../index.html", yazi: "Ana sayfada gör" });
      listeyeDon();
    }
  });
  function tasi(i, yon) {
    var l = slaytlar(), j = i + yon; if (j < 0 || j >= l.length) return;
    var t = l[i]; l[i] = l[j]; l[j] = t;
    if (A.kaydet("slider", l, "Slayt sırası değişti")) { listeyiCiz(); $('[data-' + (yon < 0 ? "yukari" : "asagi") + '="' + j + '"]').focus(); }
  }
  function sil(i) {
    var l = slaytlar(), s = l[i];
    A.onayla('"' + s.baslik + '" slaytı silinsin mi?', "Slaytı sil").then(function (evet) {
      if (!evet) return; l.splice(i, 1);
      if (A.kaydet("slider", l, "Slayt silindi: " + s.baslik)) { A.bildir("Slayt silindi.", "basari"); listeyeDon(); }
    });
  }
  $("#slayt-tablo").on("click", "[data-duzenle]", function () { formuAc(+$(this).attr("data-duzenle")); })
    .on("click", "[data-sil]", function () { sil(+$(this).attr("data-sil")); })
    .on("click", "[data-yukari]", function () { tasi(+$(this).attr("data-yukari"), -1); })
    .on("click", "[data-asagi]", function () { tasi(+$(this).attr("data-asagi"), 1); })
    .on("change", "[data-aktif]", function () {
      var l = slaytlar(), i = +$(this).attr("data-aktif"); l[i].aktif = this.checked;
      if (A.kaydet("slider", l, "Slayt " + (this.checked ? "yayına alındı: " : "yayından kaldırıldı: ") + l[i].baslik)) uyari();
    });
  $("#s-sil").on("click", function () { sil(duzenlenen); });
  $("#yeni-slayt").on("click", function () { formuAc(null); });
  $("#listeye-don").on("click", listeyeDon);
  listeyiCiz();
})(jQuery);
