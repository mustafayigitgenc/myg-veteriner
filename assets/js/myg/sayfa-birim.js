/* =====================================================================
   MYG Veteriner: Birimlerimiz ve birim detay (sayfa-birim.js)
   birimlerimiz.html : bina kesiti (hangi birim hangi katta) + birim listesi
   birim-detay.html?id=acil-servis : birimin ayrıntıları
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var sayfa = document.body.getAttribute("data-sayfa");
  var birimler = M.al("birimler");
  var site = M.al("site");

  /* Birimlerde verilen hizmetler (detay sayfasında bağlantı olarak gösterilir) */
  var birimHizmet = {
    "acil-servis": ["cerrahi", "genel-muayene"],
    "cerrahi-unitesi": ["cerrahi", "dis-bakimi"],
    "laboratuvar": ["genel-muayene", "asilama"],
    "kedi-dostu-klinik": ["genel-muayene", "asilama", "pet-kuafor"]
  };

  function birimUrl(b) { return "birim-detay.html?id=" + encodeURIComponent(b.id); }

  function birimSatiri(b) {
    return '<a class="myg-birim" href="' + birimUrl(b) + '">' +
      '<img src="' + k(b.gorsel) + '" alt="" loading="lazy">' +
      '<span class="icerik">' +
        '<span class="kat">' + k(b.kat || "") + '</span>' +
        '<h3>' + k(b.ad) + '</h3>' +
        '<p>' + k(b.kisa) + '</p>' +
        '<span class="bilgi"><span><i class="far fa-clock" aria-hidden="true"></i> ' + k(b.saat) + '</span><span><i class="fas fa-user-md" aria-hidden="true"></i> ' + k(b.sorumlu) + '</span></span>' +
      '</span>' +
    '</a>';
  }

  /* ---------------- Birimlerimiz ---------------- */
  if (sayfa === "birimlerimiz") {
    var b = {}; birimler.forEach(function (x) { b[x.id] = x; });
    function oda(ad, url, sinif) {
      return '<a class="oda ' + (sinif || "") + '" href="' + url + '">' + k(ad) + '</a>';
    }
    var katlar = [
      { ad: "2", aciklama: "İkinci kat", odalar: [oda("Pet otel", "hizmet-detay.html?id=pet-otel", "genis")] },
      { ad: "1", aciklama: "Birinci kat", odalar: [
        oda(b["cerrahi-unitesi"] ? b["cerrahi-unitesi"].ad : "Ameliyathane", "birim-detay.html?id=cerrahi-unitesi"),
        oda(b["laboratuvar"] ? b["laboratuvar"].ad : "Laboratuvar", "birim-detay.html?id=laboratuvar") ] },
      { ad: "Z", aciklama: "Zemin kat", odalar: [
        oda("Köpek polikliniği ve kuaför", "hizmet-detay.html?id=pet-kuafor"),
        oda(b["kedi-dostu-klinik"] ? b["kedi-dostu-klinik"].ad : "Kedi polikliniği", "birim-detay.html?id=kedi-dostu-klinik"),
        oda(b["acil-servis"] ? b["acil-servis"].ad : "Acil servis", "birim-detay.html?id=acil-servis", "acil") ] }
    ];
    $("#bina").html(
      '<svg class="cati" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 26 L0 6 Q0 0 6 2.5 L50 22 L94 2.5 Q100 0 100 6 L100 26 Z"/></svg>' +
      katlar.map(function (kt) {
        return '<div class="kat"><span class="kat-no" title="' + kt.aciklama + '">' + kt.ad + '<span class="sr-only"> (' + kt.aciklama + ')</span></span><div class="odalar">' + kt.odalar.join("") + '</div></div>';
      }).join("") +
      '<div class="zemin" aria-hidden="true"><span>Hürriyet Caddesi</span><span>Arka sokak, acil girişi</span></div>'
    );
    $("#birim-listesi").html(birimler.map(birimSatiri).join(""));
  }

  /* ---------------- Birim detay ---------------- */
  if (sayfa === "birim-detay") {
    var id = M.parametre("id"), br = M.birim(id), $d = $("#birim-detay");
    if (!br) {
      M.sayfaBasligi("Birim bulunamadı", "Birimlerimiz|birimlerimiz.html", null, "Bağlantı hatalı olabilir.");
      $d.html('<div class="col-lg-8"><a class="myg-btn" href="birimlerimiz.html">Birimlere dön</a></div>');
    } else {
      document.title = br.ad + " | " + site.ad;
      M.sayfaBasligi(br.ad, "Birimlerimiz|birimlerimiz.html", br.gorsel, br.kisa);
      var hz = (birimHizmet[br.id] || []).map(M.hizmet).filter(Boolean);
      var acil = br.id === "acil-servis";
      $d.html(
        '<div class="col-lg-7">' +
          '<div class="myg-detay-metin">' + br.aciklama.map(function (p) { return "<p>" + k(p) + "</p>"; }).join("") +
            '<h2>Birimdeki olanaklar</h2>' +
            '<ul class="myg-tik-liste buyuk">' + br.imkanlar.map(function (x) { return "<li>" + k(x) + "</li>"; }).join("") + '</ul>' +
            (br.yapilacaklar ? '<div class="myg-acil-not"><h2>Acile gelmeden önce</h2><ul>' + br.yapilacaklar.map(function (x) { return "<li>" + k(x) + "</li>"; }).join("") + '</ul></div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="col-lg-4 offset-lg-1">' +
          '<aside class="myg-bilgi-kart" aria-label="Birim bilgileri">' +
            '<dl>' +
              '<div><dt>Yeri</dt><dd>' + k(br.kat || "") + '</dd></div>' +
              '<div><dt>Çalışma saatleri</dt><dd>' + k(br.saat) + '</dd></div>' +
              '<div><dt>Sorumlu hekim</dt><dd>' + k(br.sorumlu) + '</dd></div>' +
            '</dl>' +
            '<a class="myg-btn ' + (acil ? "myg-btn-acil" : "") + ' d-flex" href="' + M.telLink(acil ? site.acilTelefon : site.telefon) + '"><i class="fas fa-phone" aria-hidden="true"></i> ' + k(acil ? site.acilTelefon : site.telefon) + '</a>' +
            (hz.length ? '<h3>Bu birimde verilen hizmetler</h3><ul class="myg-link-liste">' + hz.map(function (h) { return '<li><a href="hizmet-detay.html?id=' + encodeURIComponent(h.id) + '">' + k(h.ad) + '</a></li>'; }).join("") + '</ul>' : '') +
          '</aside>' +
        '</div>'
      );
    }
    $("#diger-birimler").html(birimler.filter(function (x) { return !br || x.id !== br.id; }).map(birimSatiri).join(""));
  }
})(window, document, jQuery);
