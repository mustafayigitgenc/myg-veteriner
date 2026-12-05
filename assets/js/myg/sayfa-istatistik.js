/* =====================================================================
   MYG Veteriner: Sayılarla MYG (sayfa-istatistik.js)
   "Sayılarla KOÜ" sayfasından esinlenen istatistik sayfası.
   - Çizgi ve çubuk grafikler: Chart.js (assets/js/vendor/chart.min.js, yerel kopya)
   - Parçanın bütündeki payı: bölümlü çubuk (HTML/CSS)
   - Anket puanları: ölçek çubukları (HTML/CSS)
   Her grafiğin verisi bir tabloyla da sunulur (erişilebilirlik).
   Grafikler ekrana girdiklerinde çizilir; böylece açılış animasyonu görülür.
   Veriler MYG.al("istatistik") ile okunur, yönetim panelinden değiştirilebilir.
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var ist = M.al("istatistik");

  /* Renk körlüğü testinden geçirilmiş kategorik palet (sabit sırayla atanır) */
  var PALET = ["#00846f", "#c98112", "#3d5ba6", "#ad3f5e", "#5f8f2e"];
  var ANA = PALET[0], METIN = "#43525f", IZGARA = "#e6ece9";

  /* ---------- Özet sayılar ---------- */
  $("#guncelleme-notu").text("1 Ocak – " + M.tarih(ist.guncelleme) + " arası. Rakamlar klinik kayıt sistemimizden.");
  $("#ozet-sayilar").html(ist.sayaclar.map(function (s) {
    return '<div class="myg-ozet-oge"><strong>' + M.sayi(s.deger) + (/%/.test(s.etiket) ? "<small>%</small>" : "") + '</strong><span>' + k(s.etiket.replace(" (%)", "")) + '</span></div>';
  }).join(""));

  /* ---------- Tablo üretici ---------- */
  function tablo(basliklar, satirlar) {
    return '<table class="myg-tablo"><thead><tr>' + basliklar.map(function (b) { return "<th scope=\"col\">" + k(b) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      satirlar.map(function (r) { return "<tr>" + r.map(function (c, i) { return (i ? "<td>" : "<th scope=\"row\">") + k(c) + (i ? "</td>" : "</th>"); }).join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  var yh = ist.yillikHasta, ab = ist.aylikBasvuru, hd = ist.hizmetDagilimi;
  $("#t-yillik").html(tablo(["Yıl", "Muayene"], yh.etiketler.map(function (e, i) { return [e.replace("*", " (Ekim'e kadar)"), M.sayi(yh.degerler[i])]; })));
  $("#t-aylik").html(tablo(["Ay", "Muayene"], ab.etiketler.map(function (e, i) { return [e, M.sayi(ab.muayene[i])]; })));
  $("#t-acil").html(tablo(["Ay", "Acil başvuru"], ab.etiketler.map(function (e, i) { return [e, M.sayi(ab.acil[i])]; })));
  $("#t-hizmet").html(tablo(["Hizmet", "İşlem"], hd.etiketler.map(function (e, i) { return [e, M.sayi(hd.degerler[i])]; })));

  /* ---------- Bölümlü çubuk (parça-bütün) ---------- */
  function bolumlu(hedef, tabloHedef, veri, birim) {
    var toplam = veri.degerler.reduce(function (a, b) { return a + b; }, 0);
    var oranlar = veri.degerler.map(function (v) { return v / toplam * 100; });
    $(hedef).html(
      '<div class="cubuk">' + veri.etiketler.map(function (e, i) {
        var o = oranlar[i];
        return '<span class="parca" style="width:' + o.toFixed(2) + '%;background:' + PALET[i % PALET.length] + '" title="' + k(e) + ': ' + (birim === "%" ? o.toFixed(0) + "%" : veri.degerler[i] + " kişi") + '">' +
          (o >= 9 ? '<em>' + Math.round(o) + "%</em>" : "") + "</span>";
      }).join("") + "</div>" +
      '<ul class="lejant">' + veri.etiketler.map(function (e, i) {
        return '<li><i style="background:' + PALET[i % PALET.length] + '" aria-hidden="true"></i>' + k(e) + ' <b>' + (birim === "%" ? Math.round(oranlar[i]) + "%" : veri.degerler[i]) + "</b></li>";
      }).join("") + "</ul>"
    );
    $(tabloHedef).html(tablo(["Grup", birim === "%" ? "Pay (%)" : "Kişi"], veri.etiketler.map(function (e, i) { return [e, birim === "%" ? Math.round(oranlar[i]) : veri.degerler[i]]; })));
    return toplam;
  }
  bolumlu("#g-tur", "#t-tur", ist.turDagilimi, "%");
  var ekipToplam = bolumlu("#g-ekip", "#t-ekip", ist.personel, "kişi");
  $("#ekip-ozet").text(ekipToplam + " kişilik ekibin " + ist.personel.degerler[0] + "'i veteriner hekim.");

  /* ---------- Memnuniyet: ölçek çubukları ---------- */
  var mm = ist.memnuniyet;
  $("#g-memnuniyet").html(mm.etiketler.map(function (e, i) {
    var p = mm.degerler[i];
    return '<li><span class="ad">' + k(e) + '</span><span class="iz" role="img" aria-label="' + k(e) + ': 5 üzerinden ' + p.toLocaleString("tr-TR") + '"><span class="dolu" style="--oran:' + (p / 5 * 100).toFixed(1) + '%"></span></span><span class="puan">' + p.toLocaleString("tr-TR", { minimumFractionDigits: 1 }) + "</span></li>";
  }).join(""));

  /* ---------- Chart.js grafikleri ---------- */
  if (!window.Chart) { $(".tuval").html('<p class="kucuk-not">Grafik yüklenemedi; verileri tablodan görebilirsiniz.</p>'); return; }
  var C = window.Chart;
  C.defaults.global.defaultFontFamily = "Figtree, 'Segoe UI', Arial, sans-serif";
  C.defaults.global.defaultFontColor = METIN;
  C.defaults.global.defaultFontSize = 13;
  C.defaults.global.maintainAspectRatio = false;
  C.defaults.global.legend.display = false;          // tek seri: başlık seriyi adlandırır
  C.defaults.global.animation.duration = 900;
  var ipucu = {
    backgroundColor: "#13293d", titleFontStyle: "600", bodyFontStyle: "400", xPadding: 12, yPadding: 10, cornerRadius: 8, displayColors: false,
    callbacks: { label: function (it) { return M.sayi(it.yLabel !== undefined && typeof it.yLabel === "number" ? it.yLabel : it.xLabel); } }
  };
  var eksenY = { gridLines: { color: IZGARA, drawBorder: false, zeroLineColor: IZGARA }, ticks: { beginAtZero: true, padding: 8, callback: function (v) { return M.sayi(v); } } };
  var eksenX = { gridLines: { display: false, drawBorder: false }, ticks: { padding: 6 } };
  var azHareket = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var grafikler = {
    "g-yillik": function (ctx) {
      var g = ctx.getContext("2d").createLinearGradient(0, 0, 0, 300);
      g.addColorStop(0, "rgba(0,132,111,.18)"); g.addColorStop(1, "rgba(0,132,111,0)");
      return new C(ctx, { type: "line", data: { labels: yh.etiketler, datasets: [{ label: "Muayene", data: yh.degerler, borderColor: ANA, backgroundColor: g, borderWidth: 2, pointRadius: 4, pointHoverRadius: 6, pointBackgroundColor: "#fff", pointBorderColor: ANA, pointBorderWidth: 2, lineTension: 0.25 }] },
        options: { tooltips: $.extend(true, {}, ipucu, { mode: "index", intersect: false }), hover: { mode: "index", intersect: false }, scales: { yAxes: [eksenY], xAxes: [eksenX] }, animation: { duration: azHareket ? 0 : 900 } } });
    },
    "g-aylik": function (ctx) {
      return new C(ctx, { type: "bar", data: { labels: ab.etiketler, datasets: [{ label: "Muayene", data: ab.muayene, backgroundColor: ANA, hoverBackgroundColor: "#13293d", barPercentage: 0.7, categoryPercentage: 0.9 }] },
        options: { tooltips: ipucu, scales: { yAxes: [eksenY], xAxes: [eksenX] }, animation: { duration: azHareket ? 0 : 900 } } });
    },
    "g-acil": function (ctx) {
      return new C(ctx, { type: "line", data: { labels: ab.etiketler, datasets: [{ label: "Acil başvuru", data: ab.acil, borderColor: PALET[1], backgroundColor: "rgba(201,129,18,.10)", borderWidth: 2, pointRadius: 3.5, pointHoverRadius: 6, pointBackgroundColor: "#fff", pointBorderColor: PALET[1], pointBorderWidth: 2, lineTension: 0.25 }] },
        options: { tooltips: $.extend(true, {}, ipucu, { mode: "index", intersect: false }), hover: { mode: "index", intersect: false }, scales: { yAxes: [eksenY], xAxes: [eksenX] }, animation: { duration: azHareket ? 0 : 900 } } });
    },
    "g-hizmet": function (ctx) {
      /* büyükten küçüğe sırala */
      var sira = hd.etiketler.map(function (e, i) { return [e, hd.degerler[i]]; }).sort(function (a, b) { return b[1] - a[1]; });
      return new C(ctx, { type: "horizontalBar", data: { labels: sira.map(function (s) { return s[0]; }), datasets: [{ label: "İşlem", data: sira.map(function (s) { return s[1]; }), backgroundColor: ANA, hoverBackgroundColor: "#13293d", barPercentage: 0.72, categoryPercentage: 0.9 }] },
        options: { tooltips: $.extend(true, {}, ipucu, { callbacks: { label: function (it) { return M.sayi(it.xLabel) + " işlem"; } } }),
          scales: { xAxes: [$.extend(true, {}, eksenY, { position: "top" })], yAxes: [{ gridLines: { display: false, drawBorder: false }, ticks: { fontSize: 14, fontColor: "#13293d", padding: 8 } }] }, animation: { duration: azHareket ? 0 : 900 } } });
    }
  };

  /* Ekrana girince çiz */
  var cizildi = {};
  function ciz(id) { if (cizildi[id]) return; cizildi[id] = true; grafikler[id](document.getElementById(id)); }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (g) {
      g.forEach(function (x) { if (x.isIntersecting) { ciz(x.target.id); io.unobserve(x.target); } });
    }, { threshold: 0.25 });
    Object.keys(grafikler).forEach(function (id) { io.observe(document.getElementById(id)); });
  } else {
    Object.keys(grafikler).forEach(ciz);
  }
  /* Ölçek çubukları da ekrana girince dolsun */
  var $olcer = $("#g-memnuniyet");
  if ("IntersectionObserver" in window) {
    var io2 = new IntersectionObserver(function (g) { if (g[0].isIntersecting) { $olcer.addClass("dolu-goster"); io2.disconnect(); } }, { threshold: 0.3 });
    io2.observe($olcer[0]);
  } else { $olcer.addClass("dolu-goster"); }
})(window, document, jQuery);
