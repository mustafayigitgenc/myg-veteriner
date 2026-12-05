/* MYG Yönetim: Pano (admin-pano.js) */
(function ($) {
  "use strict";
  var M = window.MYG, k = M.kacis, A = window.ADMIN;
  var duyurular = M.duyurular(), hizmetler = M.al("hizmetler"), mesajlar = M.al("mesajlar") || [];
  var okunmamis = mesajlar.filter(function (m) { return !m.okundu; });
  var randevu = okunmamis.filter(function (m) { return m.konu === "randevu"; });
  var aktifSlayt = M.al("slider").filter(function (s) { return s.aktif !== false; }).length;
  var KONU = { sikayet: "Şikâyet", oneri: "Öneri", soru: "Soru", randevu: "Randevu talebi" };

  var saat = new Date().getHours();
  $(".adm-ust-baslik h1").text(saat < 12 ? "Günaydın" : saat < 18 ? "İyi günler" : "İyi akşamlar");

  $("#pano-sayilar").html(
    '<a class="adm-sayi vurgu s-3" href="mesajlar.html?filtre=yeni"><span>Okunmamış mesaj</span><strong>' + okunmamis.length + '</strong><small>' + randevu.length + ' tanesi randevu talebi</small></a>' +
    '<a class="adm-sayi s-3" href="duyurular.html"><span>Yayındaki duyuru</span><strong>' + duyurular.length + '</strong><small>Son: ' + (duyurular[0] ? M.tarih(duyurular[0].tarih) : "—") + '</small></a>' +
    '<a class="adm-sayi s-3" href="hizmetler.html"><span>Hizmet</span><strong>' + hizmetler.length + '</strong><small>Menüde ve fiyat listesinde</small></a>' +
    '<a class="adm-sayi s-3" href="slider.html"><span>Aktif slayt</span><strong>' + aktifSlayt + '</strong><small>' + (aktifSlayt < 3 ? "En az 3 olmalı" : "Ana sayfada dönüyor") + '</small></a>'
  );

  var gunluk = M.al("islemGunlugu") || [];
  $("#pano-gunluk").html(gunluk.length ? gunluk.slice(0, 6).map(function (g) {
    return '<li><span>' + k(g.metin) + '</span><time>' + new Date(g.zaman).toLocaleString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) + '</time></li>';
  }).join("") : '<li class="bos">Henüz bir değişiklik yapılmadı. Bir duyuru ekleyerek başlayabilirsiniz.</li>');

  $("#pano-mesajlar").html(mesajlar.slice(0, 5).map(function (m) {
    return '<li><a href="mesajlar.html?id=' + encodeURIComponent(m.id) + '"' + (m.okundu ? "" : ' class="yeni"') + '><span class="myg-etiket ' + (m.konu === "randevu" ? "etkinlik" : m.konu === "sikayet" ? "firsat" : "") + '">' + KONU[m.konu] + '</span><strong>' + k(m.baslik) + '</strong><time>' + new Date(m.tarih).toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) + '</time></a></li>';
  }).join("") || '<li class="bos">Gelen mesaj yok.</li>');

  $("#pano-duyurular").html(duyurular.slice(0, 5).map(function (d) {
    return '<li><a href="duyurular.html?duzenle=' + encodeURIComponent(d.id) + '"><span class="myg-etiket ' + k(d.kategori.toLowerCase().replace("ı", "i")) + '">' + k(d.kategori) + '</span><strong>' + k(d.baslik) + '</strong><time>' + M.tarih(d.tarih).replace(/ \d{4}$/, "") + '</time></a></li>';
  }).join(""));

  /* Grafikler (Chart.js) */
  if (window.Chart) {
    var C = window.Chart;
    C.defaults.global.defaultFontFamily = "Figtree, 'Segoe UI', Arial, sans-serif";
    C.defaults.global.defaultFontColor = "#43525f";
    C.defaults.global.maintainAspectRatio = false;
    C.defaults.global.legend.display = false;
    var tt = { backgroundColor: "#13293d", displayColors: false, xPadding: 10, yPadding: 8, cornerRadius: 8 };
    var y = { gridLines: { color: "#e6ece9", drawBorder: false, zeroLineColor: "#e6ece9" }, ticks: { beginAtZero: true, padding: 6, callback: function (v) { return M.sayi(v); } } };
    var x = { gridLines: { display: false, drawBorder: false } };
    var ab = M.al("istatistik").aylikBasvuru;
    new C(document.getElementById("pano-grafik-muayene"), { type: "bar", data: { labels: ab.etiketler, datasets: [{ data: ab.muayene, backgroundColor: "#00846f", hoverBackgroundColor: "#13293d", barPercentage: .7 }] }, options: { tooltips: tt, scales: { yAxes: [y], xAxes: [x] } } });
    var konular = Object.keys(KONU), sayi = konular.map(function (kk) { return mesajlar.filter(function (m) { return m.konu === kk; }).length; });
    new C(document.getElementById("pano-grafik-mesaj"), { type: "horizontalBar", data: { labels: konular.map(function (kk) { return KONU[kk]; }), datasets: [{ data: sayi, backgroundColor: "#00846f", hoverBackgroundColor: "#13293d", barPercentage: .6 }] },
      options: { tooltips: tt, scales: { xAxes: [$.extend(true, {}, y, { ticks: { precision: 0, stepSize: 1 } })], yAxes: [{ gridLines: { display: false, drawBorder: false }, ticks: { fontColor: "#13293d", fontSize: 14 } }] } } });
  }
})(jQuery);
