/* MYG Yönetim: Yedek ve ayarlar (admin-ayarlar.js) */
(function ($) {
  "use strict";
  var M = window.MYG, k = M.kacis, A = window.ADMIN;
  var BOLUM = { site: "Firma ve iletişim bilgileri", slider: "Slider", hizmetler: "Hizmetler", birimler: "Birimler", duyurular: "Duyurular", hakkimizda: "Hakkımızda",
    misyonVizyon: "Misyon & Vizyon", yorumlar: "Yorumlar", istatistik: "Sayılarla MYG", mesajlar: "Gelen mesajlar", islemGunlugu: "İşlem günlüğü" };

  function tabloyuCiz() {
    $("#bolum-tablo").html(Object.keys(BOLUM).map(function (b) {
      var d = M.degistirildiMi(b), boyut = 0;
      try { boyut = (localStorage.getItem("myg_v1_" + b) || "").length * 2; } catch (e) {}
      return "<tr><td><strong>" + BOLUM[b] + "</strong></td><td>" + (d ? '<span style="color:var(--petrol);font-weight:700">Düzenlendi</span>' : '<span style="color:var(--metin)">İlk hâlinde</span>') + "</td>" +
        "<td>" + (d ? A.boyutYaz(boyut) : "—") + '</td><td class="sag">' + (d ? '<button type="button" class="adm-btn-metin" data-sifirla="' + b + '">İlk hâline döndür</button>' : "") + "</td></tr>";
    }).join(""));
    A.depolamaGoster();
  }
  $("#bolum-tablo").on("click", "[data-sifirla]", function () {
    var b = $(this).attr("data-sifirla");
    A.onayla(BOLUM[b] + " ilk hâline döndürülsün mü? Bu bölümde panelden yaptığınız değişiklikler silinir.", "İlk hâline döndür").then(function (evet) {
      if (!evet) return; M.sifirla(b); A.bildir(BOLUM[b] + " ilk hâline döndü.", "basari"); tabloyuCiz();
    });
  });
  $("#hepsini-sifirla").on("click", function () {
    A.onayla("Paneldeki tüm değişiklikler silinsin ve site ilk hâline dönsün mü? Önce yedek almanızı öneririz.", "Hepsini sıfırla").then(function (evet) {
      if (!evet) return; M.hepsiniSifirla(); A.bildir("Tüm içerik ilk hâline döndü.", "basari"); tabloyuCiz();
    });
  });
  $("#disa-aktar").on("click", function () {
    var veri = { surum: 1, tarih: new Date().toISOString(), site: "MYG Veteriner Kliniği", icerik: {} };
    Object.keys(BOLUM).forEach(function (b) { veri.icerik[b] = M.al(b); });
    var blob = new Blob([JSON.stringify(veri, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "myg-yedek-" + A.bugun() + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    A.bildir("Yedek dosyası indirildi.", "basari");
  });
  $("#ice-aktar").on("change", function () {
    var f = this.files[0]; this.value = ""; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var v = JSON.parse(r.result);
        if (!v || !v.icerik) throw new Error();
        A.onayla(new Date(v.tarih).toLocaleString("tr-TR") + " tarihli yedek yüklensin mi? Mevcut içeriğin üzerine yazılır.", "Geri yükle").then(function (evet) {
          if (!evet) return;
          var tamam = Object.keys(v.icerik).filter(function (b) { return BOLUM[b]; }).every(function (b) { return M.kaydet(b, v.icerik[b]); });
          A.bildir(tamam ? "Yedek geri yüklendi." : "Yedeğin bir kısmı depolama alanına sığmadı.", tamam ? "basari" : "hata");
          tabloyuCiz();
        });
      } catch (e) { A.bildir("Bu dosya bir MYG yedeği değil.", "hata"); }
    };
    r.readAsText(f);
  });
  tabloyuCiz();
})(jQuery);
