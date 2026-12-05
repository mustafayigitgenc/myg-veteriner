/* =====================================================================
   MYG Veteriner: Duyurular sayfası (sayfa-duyurular.js)
   Tüm duyurular EN YENİDEN EN ESKİYE sıralanır (MYG.duyurular()) ve
   aylara göre gruplanır. Kategori düğmeleri ve arama kutusuyla süzülür.
   Bir duyuruya tıklanınca duyuru-modal.js penceresi açılır.
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var tumu = M.duyurular();                 // tarih: yeni → eski
  var secili = "Tümü", aranan = "";

  /* Kategori düğmeleri (her kategoride kaç duyuru olduğu yazar) */
  var sayilar = {};
  tumu.forEach(function (d) { sayilar[d.kategori] = (sayilar[d.kategori] || 0) + 1; });
  var kategoriler = ["Tümü"].concat(Object.keys(sayilar).sort(function (a, b) { return a.localeCompare(b, "tr"); }));
  $("#duyuru-kategoriler").html(kategoriler.map(function (c) {
    var n = c === "Tümü" ? tumu.length : sayilar[c];
    return '<button type="button" class="myg-cip" aria-pressed="' + (c === secili) + '" data-kategori="' + k(c) + '">' + k(c) + ' <span>' + n + '</span></button>';
  }).join(""));

  function satir(d) {
    var t = new Date(d.tarih + "T12:00:00");
    var ekSayisi = (d.ekler || []).length;
    return '<a class="myg-pano-satir" href="#duyuru-' + k(d.id) + '" data-duyuru="' + k(d.id) + '" aria-haspopup="dialog">' +
      '<time datetime="' + k(d.tarih) + '">' + t.toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) + '<small>' + t.toLocaleDateString("tr-TR", { weekday: "long" }) + '</small></time>' +
      '<span class="etiket-hucre"><span class="myg-etiket ' + k(d.kategori.toLowerCase().replace("ı", "i")) + '">' + k(d.kategori) + '</span></span>' +
      '<span class="govde"><h3>' + k(d.baslik) + '</h3><p>' + k(d.ozet) + '</p></span>' +
      '<span class="ek-durum">' + (ekSayisi ? '<i class="fas fa-paperclip" aria-hidden="true"></i> ' + ekSayisi + '<span class="sr-only"> ek dosya</span>' : '') + '</span>' +
    '</a>';
  }

  function ciz() {
    var q = aranan.toLocaleLowerCase("tr");
    var liste = tumu.filter(function (d) {
      if (secili !== "Tümü" && d.kategori !== secili) return false;
      if (!q) return true;
      return (d.baslik + " " + d.ozet + " " + $("<div>").html(d.icerik || "").text()).toLocaleLowerCase("tr").indexOf(q) > -1;
    });
    $("#duyuru-sayi").text(liste.length ? liste.length + " duyuru, en yeniden en eskiye" : "");
    if (!liste.length) {
      $("#duyuru-listesi").html('<div class="myg-bos"><h3>Bu aramaya uyan duyuru yok</h3><p>Farklı bir kelime deneyin ya da tüm kategorileri gösterin.</p><button type="button" class="myg-btn myg-btn-ikincil" id="filtre-temizle">Tüm duyuruları göster</button></div>');
      return;
    }
    /* Aylara göre grupla (liste zaten yeniden eskiye sıralı) */
    var html = "", ay = "";
    liste.forEach(function (d) {
      var a = new Date(d.tarih + "T12:00:00").toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
      if (a !== ay) { html += (ay ? "</div>" : "") + '<h2 class="myg-ay-baslik">' + k(a) + '</h2><div class="myg-pano">'; ay = a; }
      html += satir(d);
    });
    $("#duyuru-listesi").html(html + "</div>");
  }

  $(document).on("click", ".myg-cip", function () {
    secili = $(this).attr("data-kategori");
    $(".myg-cip").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");
    ciz();
  });
  $("#duyuru-ara").on("input", function () { aranan = this.value.trim(); ciz(); });
  $(document).on("click", "#filtre-temizle", function () {
    secili = "Tümü"; aranan = ""; $("#duyuru-ara").val("");
    $(".myg-cip").attr("aria-pressed", "false").filter('[data-kategori="Tümü"]').attr("aria-pressed", "true");
    ciz();
  });

  ciz();
})(window, document, jQuery);
