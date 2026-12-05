/* =====================================================================
   MYG Yönetim: Duyurular (admin-duyurular.js)
   Duyuru eklerken: başlık, kategori, tarih, kısa açıklama, zengin metin
   içerik, kapak görseli ve PDF / Word / resim ekleri. Kaydedince sitedeki
   ana sayfa listesine, Duyurular sayfasına ve modal pencereye yansır.
   ===================================================================== */
(function ($) {
  "use strict";
  var M = window.MYG, k = M.kacis, A = window.ADMIN;
  var duzenlenen = null;     // düzenlenen duyurunun id'si (yeni ise null)
  var ekler = [], kapak = "";
  var editor = A.duzenleyici("#d-icerik");

  function liste() { return M.al("duyurular") || []; }
  function sirali() { return M.duyurular(); }
  function sinif(kat) { return String(kat || "").toLowerCase().replace("ı", "i"); }

  /* ---------------- Liste ---------------- */
  function listeyiCiz() {
    var d = sirali();
    $("#liste-baslik").text("Tüm duyurular (" + d.length + ")");
    $("#duyuru-tablo").html(d.length ? d.map(function (x, i) {
      return "<tr>" +
        '<td style="white-space:nowrap">' + M.tarih(x.tarih) + (i < 5 ? '<br><small style="color:var(--petrol);font-weight:600">Ana sayfada</small>' : "") + "</td>" +
        '<td><span class="myg-etiket ' + k(sinif(x.kategori)) + '">' + k(x.kategori) + "</span></td>" +
        '<td class="baslik-hucre"><strong>' + k(x.baslik) + "</strong><span>" + k(x.ozet) + "</span></td>" +
        '<td class="ortala">' + ((x.ekler || []).length ? '<i class="fas fa-paperclip" aria-hidden="true"></i> ' + x.ekler.length : "—") + "</td>" +
        '<td class="sag">' +
          '<button type="button" class="adm-islem" data-onizle="' + k(x.id) + '" aria-label="Önizle: ' + k(x.baslik) + '" title="Önizle"><i class="far fa-eye" aria-hidden="true"></i></button>' +
          '<button type="button" class="adm-islem" data-duzenle="' + k(x.id) + '" aria-label="Düzenle: ' + k(x.baslik) + '" title="Düzenle"><i class="fas fa-edit" aria-hidden="true"></i></button>' +
          '<button type="button" class="adm-islem sil" data-sil="' + k(x.id) + '" aria-label="Sil: ' + k(x.baslik) + '" title="Sil"><i class="far fa-trash-alt" aria-hidden="true"></i></button>' +
        "</td></tr>";
    }).join("") : '<tr><td colspan="5" class="adm-bos">Henüz duyuru yok. "Yeni duyuru" ile ilkini ekleyin.</td></tr>');
  }

  /* ---------------- Form ---------------- */
  function ekleriCiz() {
    $("#ek-liste").html(ekler.map(function (e, i) {
      return '<li><i class="' + M.ekIkon(e.tur) + '" aria-hidden="true"></i><span class="ad">' + k(e.ad) + '</span>' +
        (e.boyut ? '<span class="boyut">' + A.boyutYaz(e.boyut) + "</span>" : '<span class="boyut">sitedeki dosya</span>') +
        '<button type="button" class="adm-islem sil" data-ek-sil="' + i + '" aria-label="Eki kaldır: ' + k(e.ad) + '"><i class="fas fa-times" aria-hidden="true"></i></button></li>';
    }).join(""));
  }
  function kapagiCiz() {
    $("#kapak-onizleme").html(kapak ? '<figure><img src="' + k(A.yol(kapak)) + '" alt="Kapak görseli önizlemesi"><button type="button" id="kapak-kaldir" aria-label="Kapak görselini kaldır"><i class="fas fa-times" aria-hidden="true"></i></button></figure>' : "");
  }
  function hatalariTemizle() { $("#duyuru-formu .alan").removeClass("hatali"); $("#duyuru-formu .hata").text(""); }

  function formuAc(d) {
    duzenlenen = d ? d.id : null;
    $("#form-baslik").text(d ? "Duyuruyu düzenle" : "Yeni duyuru");
    $("#d-baslik").val(d ? d.baslik : "");
    $("#d-kategori").val(d ? d.kategori : "Duyuru");
    $("#d-tarih").val(d ? d.tarih : A.bugun());
    $("#d-ozet").val(d ? d.ozet : "").trigger("input");
    editor.ayarla(d ? d.icerik : "");
    kapak = d && d.gorsel ? d.gorsel : "";
    ekler = d && d.ekler ? d.ekler.slice() : [];
    $("#d-sil").prop("hidden", !d);
    hatalariTemizle(); kapagiCiz(); ekleriCiz();
    $("#liste-gorunum").prop("hidden", true);
    $("#duzenle-gorunum").prop("hidden", false);
    window.scrollTo(0, 0);
    $("#d-baslik").focus();
  }
  function listeyeDon() {
    $("#duzenle-gorunum").prop("hidden", true);
    $("#liste-gorunum").prop("hidden", false);
    if (history.replaceState) history.replaceState(null, "", location.pathname);
    listeyiCiz();
  }

  function formdanNesne() {
    return {
      id: duzenlenen || A.slug($("#d-baslik").val()).slice(0, 30) + "-" + Date.now().toString(36).slice(-4),
      tarih: $("#d-tarih").val() || A.bugun(),
      kategori: $("#d-kategori").val(),
      baslik: $("#d-baslik").val().trim(),
      ozet: $("#d-ozet").val().trim(),
      icerik: editor.al(),
      gorsel: kapak,
      ekler: ekler.map(function (e) { return { tur: e.tur, ad: e.ad, url: e.url }; })
    };
  }
  function dogrula() {
    hatalariTemizle();
    var ok = true;
    function hata(id, m) { $("#" + id + "-hata").text(m); $("#" + id).closest(".alan").addClass("hatali").end().attr("aria-invalid", "true"); if (ok) $("#" + id).focus(); ok = false; }
    if ($("#d-baslik").val().trim().length < 5) hata("d-baslik", "Başlık en az 5 karakter olmalı.");
    if ($("#d-ozet").val().trim().length < 10) hata("d-ozet", "Kısa açıklama en az 10 karakter olmalı.");
    return ok;
  }

  /* ---------------- Dosya yükleme ---------------- */
  function dosyalariIsle(dosyalar, tur) {
    Array.prototype.forEach.call(dosyalar, function (f) {
      A.dosyaOku(f, { tur: tur }).then(function (sonuc) {
        ekler.push(sonuc); ekleriCiz();
        A.bildir(sonuc.ad + " eklendi.", "basari");
      }, function (hata) { A.bildir(hata, "hata"); });
    });
  }
  $("#duyuru-formu").on("change", "input[type=file][data-tur]", function () { dosyalariIsle(this.files, $(this).attr("data-tur")); this.value = ""; });
  $("#d-kapak").on("change", function () {
    var f = this.files[0]; this.value = "";
    A.dosyaOku(f, { tur: "resim", maxGenislik: 1400 }).then(function (s) { kapak = s.url; kapagiCiz(); }, function (h) { A.bildir(h, "hata"); });
  });
  /* Sürükle-bırak */
  $(".adm-yukle-kutu").on("dragover dragenter", function (e) { e.preventDefault(); $(this).addClass("uzerinde"); })
    .on("dragleave drop", function () { $(this).removeClass("uzerinde"); })
    .on("drop", function (e) {
      e.preventDefault();
      var f = e.originalEvent.dataTransfer.files, $inp = $(this).find("input");
      if ($inp.is("#d-kapak")) { A.dosyaOku(f[0], { tur: "resim" }).then(function (s) { kapak = s.url; kapagiCiz(); }, function (h) { A.bildir(h, "hata"); }); }
      else dosyalariIsle(f, $inp.attr("data-tur"));
    });
  $(document).on("click", "[data-ek-sil]", function () { ekler.splice(+$(this).attr("data-ek-sil"), 1); ekleriCiz(); });
  $(document).on("click", "#kapak-kaldir", function () { kapak = ""; kapagiCiz(); });
  $("#d-ozet").on("input", function () { $("#d-ozet-sayac").text(this.value.length + " / 220"); });

  /* ---------------- Kaydet / sil / önizle ---------------- */
  $("#duyuru-formu").on("submit", function (e) {
    e.preventDefault();
    if (!dogrula()) return;
    var yeni = formdanNesne(), l = liste(), i = l.findIndex(function (x) { return x.id === yeni.id; });
    if (i > -1) l[i] = yeni; else l.unshift(yeni);
    if (!A.kaydet("duyurular", l, (i > -1 ? "Duyuru güncellendi: " : "Duyuru eklendi: ") + yeni.baslik)) return;
    A.bildir(i > -1 ? "Duyuru güncellendi." : "Duyuru yayınlandı.", "basari", { url: "../duyurular.html#duyuru-" + yeni.id, yazi: "Sitede gör" });
    listeyeDon();
  });
  $("#d-onizle").on("click", function () {
    var d = formdanNesne();
    if (!d.baslik) d.baslik = "(Başlık yazılmadı)";
    M.duyuruGoster(d, true);
  });
  function sil(id) {
    var d = liste().filter(function (x) { return x.id === id; })[0];
    if (!d) return;
    A.onayla('"' + d.baslik + '" duyurusu silinsin mi? Bu işlem geri alınamaz.', "Duyuruyu sil").then(function (evet) {
      if (!evet) return;
      if (A.kaydet("duyurular", liste().filter(function (x) { return x.id !== id; }), "Duyuru silindi: " + d.baslik)) {
        A.bildir("Duyuru silindi.", "basari");
        listeyeDon();
      }
    });
  }
  $("#d-sil").on("click", function () { sil(duzenlenen); });
  $("#yeni-duyuru").on("click", function () { formuAc(null); });
  $("#listeye-don").on("click", listeyeDon);
  $("#duyuru-tablo").on("click", "[data-duzenle]", function () { formuAc(liste().filter(function (x) { return x.id === $(this).attr("data-duzenle"); }, this)[0]); })
    .on("click", "[data-sil]", function () { sil($(this).attr("data-sil")); })
    .on("click", "[data-onizle]", function () { M.duyuruGoster(liste().filter(function (x) { return x.id === $(this).attr("data-onizle"); }, this)[0], true); });

  /* Adres çubuğundan: ?yeni=1 ya da ?duzenle=id */
  listeyiCiz();
  if (M.parametre("yeni")) formuAc(null);
  var dz = M.parametre("duzenle");
  if (dz) { var bulunan = liste().filter(function (x) { return x.id === dz; })[0]; if (bulunan) formuAc(bulunan); }
})(jQuery);
