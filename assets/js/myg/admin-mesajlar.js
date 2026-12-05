/* MYG Yönetim: Gelen mesajlar (admin-mesajlar.js)
   Sitedeki iletişim formundan gelen şikâyet, öneri, soru ve randevu talepleri. */
(function ($) {
  "use strict";
  var M = window.MYG, k = M.kacis, A = window.ADMIN;
  var KONU = { sikayet: "Şikâyet", oneri: "Öneri", soru: "Soru", randevu: "Randevu talebi" };
  var DAMGA = { sikayet: "firsat", oneri: "", soru: "", randevu: "etkinlik" };
  var filtre = M.parametre("filtre") || "tumu", secili = M.parametre("id");
  function liste() { return M.al("mesajlar") || []; }

  function filtreleriCiz() {
    var l = liste(), say = function (f) { return l.filter(f).length; };
    var fs = [["tumu", "Tümü", say(function () { return true; })], ["yeni", "Okunmamış", say(function (m) { return !m.okundu; })]]
      .concat(Object.keys(KONU).map(function (kk) { return [kk, KONU[kk], say(function (m) { return m.konu === kk; })]; }));
    $("#mesaj-filtre").html(fs.map(function (f) { return '<button type="button" data-filtre="' + f[0] + '" aria-pressed="' + (f[0] === filtre) + '">' + f[1] + " " + f[2] + "</button>"; }).join(""));
  }
  function listeyiCiz() {
    var l = liste().filter(function (m) { return filtre === "tumu" ? true : filtre === "yeni" ? !m.okundu : m.konu === filtre; });
    $("#mesaj-listesi").html(l.map(function (m) {
      return '<li><button type="button" class="adm-mesaj-oge' + (m.okundu ? "" : " yeni") + (m.id === secili ? " secili" : "") + '" data-id="' + k(m.id) + '">' +
        '<span class="ust"><span>' + k(m.ad) + '</span><time>' + new Date(m.tarih).toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) + "</time></span>" +
        "<strong>" + k(m.baslik) + '</strong><span class="ozet">' + KONU[m.konu] + ": " + k(m.icerik) + "</span></button></li>";
    }).join("") || '<li class="adm-bos">Bu filtrede mesaj yok.</li>');
  }
  function detayCiz() {
    var m = liste().filter(function (x) { return x.id === secili; })[0];
    if (!m) { $("#mesaj-detay").html('<div class="adm-bos" style="padding-top:120px"><i class="far fa-envelope" style="font-size:40px;color:var(--nane-koyu)" aria-hidden="true"></i><p class="mt-10">Okumak için soldan bir mesaj seçin.</p></div>'); return; }
    var h = m.hizmet ? M.hizmet(m.hizmet) : null;
    var yanit = "mailto:" + encodeURIComponent(m.eposta) + "?subject=" + encodeURIComponent("Re: " + m.baslik + " (" + m.id + ")") +
      "&body=" + encodeURIComponent("Merhaba " + m.ad.split(" ")[0] + ",\n\n\n\nMYG Veteriner Kliniği\n" + M.al("site").musteriIliskileri.ad);
    $("#mesaj-detay").html(
      '<span class="myg-etiket ' + DAMGA[m.konu] + '">' + KONU[m.konu] + "</span>" +
      "<h2>" + k(m.baslik) + "</h2>" +
      '<p class="gonderen"><strong>' + k(m.ad) + "</strong> &lt;" + k(m.eposta) + "&gt;" + (m.telefon ? ", " + k(m.telefon) : "") + "<br>" +
        new Date(m.tarih).toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "short" }) + ", takip no " + k(m.id) + "</p>" +
      '<div class="metin">' + k(m.icerik) + "</div>" +
      (m.konu === "randevu" ? '<dl class="randevu"><div><dt>Hizmet</dt><dd>' + (h ? k(h.ad) : "—") + "</dd></div><div><dt>İstenen gün</dt><dd>" + (m.gun ? M.tarih(m.gun, true) : "—") + "</dd></div><div><dt>Dost</dt><dd>" + k(m.dost || "—") + "</dd></div></dl>" : "") +
      '<div class="islemler">' +
        '<a class="myg-btn" href="' + k(yanit) + '"><i class="fas fa-reply" aria-hidden="true"></i> E-postayla yanıtla</a>' +
        (m.telefon ? '<a class="myg-btn myg-btn-ikincil" href="' + M.telLink(m.telefon) + '"><i class="fas fa-phone" aria-hidden="true"></i> Ara</a>' : "") +
        '<button type="button" class="myg-btn myg-btn-ikincil" id="okunmadi">Okunmadı olarak işaretle</button>' +
        '<button type="button" class="myg-btn adm-btn-tehlike myg-btn-kucuk" id="mesaj-sil"><i class="far fa-trash-alt" aria-hidden="true"></i> Sil</button>' +
      "</div>"
    );
  }
  function okunduYap(id, deger) {
    var l = liste(), m = l.filter(function (x) { return x.id === id; })[0];
    if (m && m.okundu !== deger) { m.okundu = deger; A.kaydet("mesajlar", l); rozet(); }
  }
  function rozet() {
    var n = liste().filter(function (m) { return !m.okundu; }).length;
    var $a = $('.adm-yan a[href="mesajlar.html"]'); $a.find(".rozet").remove();
    if (n) $a.append('<b class="rozet" aria-label="' + n + ' okunmamış">' + n + "</b>");
  }
  function yenile() { filtreleriCiz(); listeyiCiz(); detayCiz(); }

  $("#mesaj-filtre").on("click", "[data-filtre]", function () { filtre = $(this).attr("data-filtre"); filtreleriCiz(); listeyiCiz(); });
  $("#mesaj-listesi").on("click", "[data-id]", function () {
    secili = $(this).attr("data-id"); okunduYap(secili, true); yenile();
    if (window.innerWidth < 1200) document.getElementById("mesaj-detay").scrollIntoView({ behavior: "smooth" });
    $("#mesaj-detay").focus();
  });
  $("#mesaj-detay").on("click", "#okunmadi", function () { okunduYap(secili, false); yenile(); A.bildir("Okunmadı olarak işaretlendi.", "basari"); })
    .on("click", "#mesaj-sil", function () {
      A.onayla("Bu mesaj silinsin mi?", "Mesajı sil").then(function (evet) {
        if (!evet) return;
        if (A.kaydet("mesajlar", liste().filter(function (x) { return x.id !== secili; }), "Mesaj silindi")) { secili = null; rozet(); yenile(); A.bildir("Mesaj silindi.", "basari"); }
      });
    });
  if (secili) okunduYap(secili, true);
  yenile();
})(jQuery);
