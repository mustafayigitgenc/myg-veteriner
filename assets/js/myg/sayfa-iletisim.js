/* =====================================================================
   MYG Veteriner: İletişim sayfası (sayfa-iletisim.js)
   - Ulaşım bilgileri ve Google Haritalar (konum işaretli)
   - Şikâyet / öneri / soru / randevu formu
     Sunucu kodu yazılmadan "e-posta ile iletilme" mantığı:
       1) Form doğrulanır (hatalar alanın altında, ekran okuyucuya duyurulur)
       2) Mesaj, takip numarasıyla yönetim panelindeki "Gelen mesajlar"
          listesine kaydedilir (localStorage)
       3) Müşteri ilişkileri temsilcisine gidecek e-posta (mailto) hazırlanır
          ve kullanıcıya bir iletim fişi gösterilir.
     Gerçek bir sunucuda 3. adımda e-posta otomatik gönderilir
     (ör. PHP mail(), Node nodemailer ya da bir form servisi).
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var site = M.al("site"), mi = site.musteriIliskileri, hizmetler = M.al("hizmetler");
  var KONU = { sikayet: "Şikâyet", oneri: "Öneri", soru: "Soru", randevu: "Randevu talebi" };

  /* ---------- Ulaşım bilgileri ---------- */
  $("#il-tel").attr("href", M.telLink(site.telefon)).text(site.telefon);
  $("#il-acil").attr("href", M.telLink(site.acilTelefon)).text(site.acilTelefon);
  $("#il-adres").text(site.adres);
  $("#il-yol").text(site.yolTarifi || "");
  $("#il-eposta").attr("href", "mailto:" + site.eposta).text(site.eposta);
  $("#il-saatler").html(site.calismaSaatleri.map(function (c) {
    return "<div><dt>" + k(c.gun) + "</dt><dd>" + k(c.saat) + "</dd></div>";
  }).join(""));

  /* Google Haritalar: API anahtarı gerektirmeyen gömme adresi, konum işaretli gelir */
  $("#harita-iframe").attr("src", "https://maps.google.com/maps?q=" + encodeURIComponent(site.haritaSorgu || site.adres) + "&z=16&hl=tr&output=embed");
  $("#yol-tarifi").attr("href", "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(site.adres));

  /* ---------- Müşteri ilişkileri temsilcisi ---------- */
  $("#temsilci").html('<span class="baslik">Mesajınızı okuyacak kişi</span><strong>' + k(mi.ad) + '</strong><span>' + k(mi.unvan) + '</span><a href="mailto:' + k(mi.eposta) + '">' + k(mi.eposta) + '</a>');
  $("#alici-bilgi").html('Alıcı: <strong>' + k(mi.ad) + '</strong>, ' + k(mi.eposta));

  /* ---------- Form ---------- */
  var $f = $("#iletisim-formu");
  $("#f-hizmet").html(hizmetler.map(function (h) { return '<option value="' + k(h.id) + '">' + k(h.ad) + "</option>"; }).join(""));
  // Randevu için en erken yarın seçilebilir
  var yarin = new Date(); yarin.setDate(yarin.getDate() + 1);
  $("#f-tarih").attr("min", yarin.toISOString().slice(0, 10));

  function konu() { return $f.find('input[name="konu"]:checked').val(); }
  function konuDegisti() {
    var r = konu() === "randevu";
    $("#randevu-alanlari").prop("hidden", !r);
    $("#f-baslik").attr("placeholder", {
      sikayet: "Örneğin: Randevu saatinde uzun bekleme",
      oneri: "Örneğin: Hafta sonu kuaför hizmeti",
      soru: "Örneğin: Pet pasaport için ne gerekli?",
      randevu: "Örneğin: Kedim için check-up randevusu"
    }[konu()]);
  }
  $f.on("change", 'input[name="konu"]', konuDegisti);

  /* Başka sayfalardan gelen bağlantılar: ?konu=randevu&hizmet=asilama */
  var pk = M.parametre("konu"), ph = M.parametre("hizmet");
  if (pk && KONU[pk]) $f.find('input[name="konu"][value="' + pk + '"]').prop("checked", true);
  if (ph && M.hizmet(ph)) {
    $("#f-hizmet").val(ph);
    if (!pk) $f.find('input[name="konu"][value="randevu"]').prop("checked", true);
    $("#f-baslik").val(M.hizmet(ph).ad + " için randevu");
  }
  konuDegisti();

  /* Karakter sayacı */
  $("#f-icerik").on("input", function () {
    var n = this.value.length;
    $("#f-icerik-sayac").text(n + " / 1500").toggleClass("uyari", n > 1400);
  });

  /* KVKK metni aç/kapa */
  $("#kvkk-ac").on("click", function (e) {
    e.preventDefault();
    var $k = $("#kvkk"); $k.prop("hidden", !$k.prop("hidden"));
  });

  /* ---------- Doğrulama ---------- */
  var denendi = false;
  var kurallar = {
    "f-ad": function (v) { return v.trim().length < 3 ? "Adınızı ve soyadınızı yazın." : ""; },
    "f-eposta": function (v) { return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Geçerli bir e-posta adresi yazın, örneğin ad@ornek.com." : ""; },
    "f-tel": function (v) { var t = v.replace(/\D/g, ""); return v.trim() && !/^0?[2-5]\d{9}$/.test(t) ? "Telefonu 0 ile başlayan 11 haneli olarak yazın." : ""; },
    "f-tarih": function (v) {
      if (konu() !== "randevu") return "";
      if (!v) return "Gelmek istediğiniz günü seçin.";
      var g = new Date(v + "T12:00:00");
      if (g < new Date(yarin.toDateString())) return "En erken yarın için randevu alabilirsiniz.";
      if (g.getDay() === 0) return "Pazar günleri yalnızca acil servis açık. Başka bir gün seçin.";
      return "";
    },
    "f-baslik": function (v) { return v.trim().length < 5 ? "Kısa bir başlık yazın (en az 5 karakter)." : ""; },
    "f-icerik": function (v) { return v.trim().length < 20 ? "Mesajınız en az 20 karakter olmalı." : ""; },
    "f-kvkk": function (v, el) { return !el.checked ? "Devam etmek için onay kutusunu işaretleyin." : ""; }
  };
  function alanKontrol(id) {
    var el = document.getElementById(id), mesaj = kurallar[id](el.value, el);
    el.setAttribute("aria-invalid", mesaj ? "true" : "false");
    $("#" + id + "-hata").text(mesaj);
    $(el).closest(".alan").toggleClass("hatali", !!mesaj);
    return !mesaj;
  }
  $f.on("input change blur", "input, textarea", function () {
    if (denendi && kurallar[this.id]) alanKontrol(this.id);
  });

  /* ---------- Gönderim ---------- */
  $f.on("submit", function (e) {
    e.preventDefault();
    denendi = true;
    var ilkHata = null;
    Object.keys(kurallar).forEach(function (id) { if (!alanKontrol(id) && !ilkHata) ilkHata = id; });
    if (ilkHata) { document.getElementById(ilkHata).focus(); return; }

    var simdi = new Date();
    var mesajlar = M.al("mesajlar") || [];
    var no = "MYG-" + simdi.getFullYear() + "-" + String(1000 + mesajlar.length + Math.floor(Math.random() * 90)).slice(-4);
    var m = {
      id: no, tarih: simdi.toISOString(), konu: konu(), okundu: false,
      ad: $("#f-ad").val().trim(), eposta: $("#f-eposta").val().trim(), telefon: $("#f-tel").val().trim(),
      baslik: $("#f-baslik").val().trim(), icerik: $("#f-icerik").val().trim()
    };
    if (m.konu === "randevu") { m.hizmet = $("#f-hizmet").val(); m.gun = $("#f-tarih").val(); m.dost = $("#f-dost").val().trim(); }
    mesajlar.unshift(m);
    M.kaydet("mesajlar", mesajlar);

    var konuAd = KONU[m.konu];
    var govde = [
      "Takip no: " + no,
      "Konu: " + konuAd,
      "Gönderen: " + m.ad + " <" + m.eposta + ">" + (m.telefon ? ", " + m.telefon : ""),
      m.hizmet ? "Hizmet: " + M.hizmet(m.hizmet).ad + ", istenen gün: " + M.tarih(m.gun) + (m.dost ? ", dost: " + m.dost : "") : null,
      "",
      m.icerik
    ].filter(function (x) { return x !== null; }).join("\n");
    var mailto = "mailto:" + mi.eposta + "?subject=" + encodeURIComponent("[" + konuAd + "] " + m.baslik + " (" + no + ")") + "&body=" + encodeURIComponent(govde);

    $("#iletim-fisi").html(
      '<div class="fis-ust"><span class="damga-onay">İletildi</span><h3>Mesajınız müşteri ilişkilerine iletildi</h3><p>' + k(mi.ad) + ', en geç iki iş günü içinde ' + k(m.eposta) + ' adresine dönüş yapacak.</p></div>' +
      '<dl class="fis-bilgi">' +
        '<div><dt>Takip no</dt><dd>' + k(no) + '</dd></div>' +
        '<div><dt>Kime</dt><dd>' + k(mi.ad) + ', ' + k(mi.eposta) + '</dd></div>' +
        '<div><dt>Konu</dt><dd>[' + k(konuAd) + '] ' + k(m.baslik) + '</dd></div>' +
        '<div><dt>Tarih</dt><dd>' + simdi.toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "short" }) + '</dd></div>' +
      '</dl>' +
      '<pre class="fis-govde">' + k(govde) + '</pre>' +
      '<div class="fis-butonlar"><a class="myg-btn" href="' + k(mailto) + '">E-posta uygulamasında aç</a><button type="button" class="myg-btn myg-btn-ikincil" id="yeni-mesaj">Yeni mesaj yaz</button></div>' +
      '<p class="kucuk-not">Bu prototipte sunucu bulunmadığından e-posta, cihazınızdaki e-posta uygulamasıyla gönderilir. Mesajınız ayrıca yönetim panelindeki gelen kutusuna kaydedildi.</p>'
    ).prop("hidden", false).focus();
    $f.prop("hidden", true);
    document.getElementById("form").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $(document).on("click", "#yeni-mesaj", function () {
    $f[0].reset(); denendi = false;
    $f.find(".alan").removeClass("hatali"); $f.find(".hata").text(""); $f.find("[aria-invalid]").attr("aria-invalid", "false");
    $("#f-icerik-sayac").text("0 / 1500");
    konuDegisti();
    $("#iletim-fisi").prop("hidden", true); $f.prop("hidden", false);
    $("#f-ad").focus();
  });
})(window, document, jQuery);
