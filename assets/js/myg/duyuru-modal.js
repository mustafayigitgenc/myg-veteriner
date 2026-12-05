/* =====================================================================
   MYG Veteriner: Duyuru detay penceresi (duyuru-modal.js)
   Ana sayfa ve Duyurular sayfasında ortak kullanılır.
   - Bir duyuruya tıklanınca Bootstrap modal içinde başlık, tarih,
     kategori, görsel, içerik ve ekler (PDF / Word / resim) gösterilir.
   - Adres çubuğuna #duyuru-<id> eklenir; bağlantı paylaşılırsa aynı
     duyuru doğrudan açılır.
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;

  var kok = document.body.getAttribute("data-kok") || "";
  function yol(u) { return !u ? "" : (/^(data:|https?:|blob:)/.test(u) ? u : kok + u); }

  var html =
    '<div class="modal fade myg-modal" id="duyuruModal" tabindex="-1" role="dialog" aria-labelledby="duyuruModalBaslik" aria-hidden="true">' +
      '<div class="modal-dialog modal-dialog-centered modal-lg" role="document"><div class="modal-content">' +
        '<button type="button" class="myg-modal-kapat" data-dismiss="modal" aria-label="Kapat"><i class="fas fa-times" aria-hidden="true"></i></button>' +
        '<div class="myg-modal-gorsel"></div>' +
        '<div class="modal-body">' +
          '<div class="myg-modal-meta"></div>' +
          '<h3 id="duyuruModalBaslik" class="myg-modal-baslik"></h3>' +
          '<div class="myg-modal-icerik"></div>' +
          '<div class="myg-modal-ekler"></div>' +
        '</div>' +
        '<div class="modal-footer">' +
          '<a class="myg-btn myg-btn-ikincil myg-btn-kucuk" href="' + kok + 'duyurular.html">Tüm duyurular</a>' +
          '<button type="button" class="myg-btn myg-btn-kucuk" data-dismiss="modal">Kapat</button>' +
        '</div>' +
      '</div></div>' +
    '</div>';
  $("body").append(html);
  var $m = $("#duyuruModal");

  /* d: duyuru nesnesi. onizleme=true ise adres çubuğu değişmez (admin paneli önizlemesi) */
  function goster(d, onizleme) {
    $m.find(".myg-modal-gorsel").html(d.gorsel ? '<img src="' + k(yol(d.gorsel)) + '" alt="">' : "").toggle(!!d.gorsel);
    $m.find(".myg-modal-meta").html(
      '<span class="myg-etiket ' + k((d.kategori || "").toLowerCase().replace("ı", "i")) + '">' + k(d.kategori) + '</span>' +
      '<span class="myg-tarih"><time datetime="' + k(d.tarih) + '">' + M.tarih(d.tarih, true) + "</time></span>");
    $m.find(".myg-modal-baslik").text(d.baslik);
    /* İçerik yönetim panelinden zengin metin (HTML) olarak girilir */
    $m.find(".myg-modal-icerik").html(d.icerik ? M.temizHtml(d.icerik) : "<p>" + k(d.ozet) + "</p>");
    var ekler = d.ekler || [];
    $m.find(".myg-modal-ekler").html(ekler.length ?
      '<h4>Ekler</h4><ul>' + ekler.map(function (e) {
        return '<li><a class="ek ek-' + k(e.tur) + '" href="' + k(yol(e.url)) + '" target="_blank" rel="noopener" download="' + k(e.ad) + '">' +
          '<i class="' + M.ekIkon(e.tur) + '" aria-hidden="true"></i><span>' + k(e.ad) + '</span><span class="tur">' + ({ pdf: "PDF, indir", word: "Word, indir", resim: "Görsel, aç" }[e.tur] || "Dosya") + '</span></a></li>';
      }).join("") + "</ul>" : "");
    $m.modal("show");
    if (!onizleme && window.history && history.replaceState) history.replaceState(null, "", "#duyuru-" + d.id);
  }
  function ac(id) {
    var d = M.duyurular().filter(function (x) { return x.id === id; })[0];
    if (d) goster(d);
  }
  M.duyuruAc = ac;
  M.duyuruGoster = goster;

  $m.on("hidden.bs.modal", function () {
    if (window.history && history.replaceState && /^#duyuru-/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  });

  /* data-duyuru="id" taşıyan her öğe modalı açar (klavyeyle de) */
  $(document).on("click", "[data-duyuru]", function (e) {
    e.preventDefault();
    ac($(this).attr("data-duyuru"));
  });

  /* Sayfa #duyuru-<id> ile açıldıysa ilgili duyuruyu göster */
  $(function () {
    var m = /^#duyuru-(.+)$/.exec(location.hash);
    if (m) setTimeout(function () { ac(decodeURIComponent(m[1])); }, 600);
  });
})(window, document, jQuery);
