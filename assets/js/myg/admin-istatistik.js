/* MYG Yönetim: Sayılarla MYG verileri (admin-istatistik.js). Grafik önizlemeleri canlı güncellenir. */
(function ($) {
  "use strict";
  var M = window.MYG, A = window.ADMIN;
  var ist = M.al("istatistik");
  function cift(etiketler, degerler, ad2, degerler2) { return etiketler.map(function (e, i) { var o = { etiket: e, deger: degerler[i] }; if (ad2) o[ad2] = degerler2[i]; return o; }); }

  $("#ist-tarih").val(ist.guncelleme);
  var sayaclar = A.satirEditoru("#ist-sayaclar", [{ ad: "etiket", etiket: "Etiket", genislik: "2fr" }, { ad: "deger", etiket: "Değer", tur: "number", genislik: "1fr" }], ist.sayaclar, { ekleYazi: "Sayı ekle" });
  var yillik = A.satirEditoru("#ist-yillik", [{ ad: "etiket", etiket: "Yıl", genislik: "1fr" }, { ad: "deger", etiket: "Muayene", tur: "number", genislik: "1fr" }], cift(ist.yillikHasta.etiketler, ist.yillikHasta.degerler), { ekleYazi: "Yıl ekle" });
  var aylik = A.satirEditoru("#ist-aylik", [{ ad: "etiket", etiket: "Ay", genislik: "1fr" }, { ad: "deger", etiket: "Muayene", tur: "number", genislik: "1fr" }, { ad: "acil", etiket: "Acil", tur: "number", genislik: "1fr" }],
    cift(ist.aylikBasvuru.etiketler, ist.aylikBasvuru.muayene, "acil", ist.aylikBasvuru.acil), { ekleYazi: "Ay ekle" });
  var tur = A.satirEditoru("#ist-tur", [{ ad: "etiket", etiket: "Tür", genislik: "2fr" }, { ad: "deger", etiket: "%", tur: "number", genislik: "1fr" }], cift(ist.turDagilimi.etiketler, ist.turDagilimi.degerler), { ekleYazi: "Tür ekle" });
  var personel = A.satirEditoru("#ist-personel", [{ ad: "etiket", etiket: "Görev", genislik: "2fr" }, { ad: "deger", etiket: "Kişi", tur: "number", genislik: "1fr" }], cift(ist.personel.etiketler, ist.personel.degerler), { ekleYazi: "Görev ekle" });
  var hizmet = A.satirEditoru("#ist-hizmet", [{ ad: "etiket", etiket: "Hizmet", genislik: "2fr" }, { ad: "deger", etiket: "İşlem", tur: "number", genislik: "1fr" }], cift(ist.hizmetDagilimi.etiketler, ist.hizmetDagilimi.degerler), { ekleYazi: "Hizmet ekle" });
  var memnuniyet = A.satirEditoru("#ist-memnuniyet", [{ ad: "etiket", etiket: "Başlık", genislik: "2fr" }, { ad: "deger", etiket: "Puan", tur: "number", adim: "0.1", genislik: "1fr" }], cift(ist.memnuniyet.etiketler, ist.memnuniyet.degerler), { ekleYazi: "Soru ekle" });

  /* Canlı önizleme */
  var g1, g2;
  function ciz() {
    var y = yillik.al(), a = aylik.al(), t = tur.al();
    var top = t.reduce(function (s, x) { return s + x.deger; }, 0);
    $("#tur-toplam").text("Toplam: %" + top + (top !== 100 ? " (100 olmalı; sitede oranlar otomatik ölçeklenir)" : "")).css("color", top !== 100 ? "#9a6510" : "");
    if (!window.Chart) return;
    var C = window.Chart;
    C.defaults.global.defaultFontFamily = "Figtree, 'Segoe UI', Arial, sans-serif"; C.defaults.global.maintainAspectRatio = false; C.defaults.global.legend.display = false;
    var ek = { scales: { yAxes: [{ gridLines: { color: "#e6ece9", drawBorder: false }, ticks: { beginAtZero: true, maxTicksLimit: 5 } }], xAxes: [{ gridLines: { display: false } }] }, animation: { duration: 300 }, tooltips: { backgroundColor: "#13293d", displayColors: false } };
    if (!g1) g1 = new C(document.getElementById("onizleme-yillik"), { type: "line", data: { labels: [], datasets: [{ data: [], borderColor: "#00846f", backgroundColor: "rgba(0,132,111,.12)", borderWidth: 2, pointRadius: 3, lineTension: .25 }] }, options: ek });
    if (!g2) g2 = new C(document.getElementById("onizleme-aylik"), { type: "bar", data: { labels: [], datasets: [{ data: [], backgroundColor: "#00846f" }] }, options: ek });
    g1.data.labels = y.map(function (x) { return x.etiket; }); g1.data.datasets[0].data = y.map(function (x) { return x.deger; }); g1.update();
    g2.data.labels = a.map(function (x) { return x.etiket; }); g2.data.datasets[0].data = a.map(function (x) { return x.deger; }); g2.update();
  }
  var zamanlayici;
  $("#ist-formu").on("input click", function () { clearTimeout(zamanlayici); zamanlayici = setTimeout(ciz, 250); });
  ciz();

  function ayir(l) { return { etiketler: l.map(function (x) { return x.etiket; }), degerler: l.map(function (x) { return x.deger; }) }; }
  $("#ist-formu").on("submit", function (e) {
    e.preventDefault();
    var a = aylik.al(), m = memnuniyet.al();
    if (m.some(function (x) { return x.deger < 0 || x.deger > 5; })) return A.bildir("Memnuniyet puanları 0 ile 5 arasında olmalı.", "hata");
    var yeni = M.al("istatistik");
    $.extend(yeni, {
      guncelleme: $("#ist-tarih").val() || A.bugun(),
      sayaclar: sayaclar.al().map(function (x, i) { x.ikon = (ist.sayaclar[i] || {}).ikon || "fas fa-paw"; return x; }),
      yillikHasta: ayir(yillik.al()), turDagilimi: ayir(tur.al()), personel: ayir(personel.al()), hizmetDagilimi: ayir(hizmet.al()), memnuniyet: ayir(m),
      aylikBasvuru: { etiketler: a.map(function (x) { return x.etiket; }), muayene: a.map(function (x) { return x.deger; }), acil: a.map(function (x) { return x.acil; }) }
    });
    if (A.kaydet("istatistik", yeni, "İstatistikler güncellendi")) A.bildir("İstatistikler kaydedildi.", "basari", { url: "../sayilarla-myg.html", yazi: "Sayfayı aç" });
  });
})(jQuery);
