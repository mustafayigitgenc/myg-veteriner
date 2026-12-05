/* MYG Yönetim: Birimler (admin-birimler.js) */
(function ($) {
  "use strict";
  var M = window.MYG, k = M.kacis, A = window.ADMIN;
  var duzenlenen = null, gorsel = "";
  function liste() { return M.al("birimler") || []; }
  function listeyiCiz() {
    var l = liste();
    $("#kayit-tablo").html(l.map(function (b, i) {
      return '<tr><td><img class="kucuk-resim" src="' + k(A.yol(b.gorsel)) + '" alt=""></td><td class="baslik-hucre"><strong>' + k(b.ad) + "</strong><span>" + k(b.kisa) + "</span></td>" +
        "<td>" + k(b.kat || "") + "</td><td>" + k(b.sorumlu || "") + "</td>" +
        '<td class="sag"><button type="button" class="adm-islem" data-duzenle="' + i + '" aria-label="Düzenle: ' + k(b.ad) + '"><i class="fas fa-edit" aria-hidden="true"></i></button>' +
        '<button type="button" class="adm-islem sil" data-sil="' + i + '" aria-label="Sil: ' + k(b.ad) + '"><i class="far fa-trash-alt" aria-hidden="true"></i></button></td></tr>';
    }).join("") || '<tr><td colspan="5" class="adm-bos">Birim yok.</td></tr>');
  }
  function gorseliCiz() { $("#b-gorsel").html(gorsel ? '<figure><img src="' + k(A.yol(gorsel)) + '" alt="Birim görseli"></figure>' : ""); }
  function formuAc(i) {
    var b = i == null ? null : liste()[i]; duzenlenen = i == null ? null : i;
    $("#form-baslik").text(b ? "Birimi düzenle" : "Yeni birim");
    $("#b-ad").val(b ? b.ad : ""); $("#b-kat").val(b ? b.kat : ""); $("#b-kisa").val(b ? b.kisa : "");
    $("#b-sorumlu").val(b ? b.sorumlu : ""); $("#b-saat").val(b ? b.saat : "");
    $("#b-aciklama").val(b ? b.aciklama.join("\n\n") : ""); $("#b-imkanlar").val(b ? b.imkanlar.join("\n") : "");
    $("#b-yapilacaklar").val(b && b.yapilacaklar ? b.yapilacaklar.join("\n") : "");
    gorsel = b ? b.gorsel : ""; gorseliCiz();
    $("#b-sil").prop("hidden", !b);
    $("#kayit-formu .alan").removeClass("hatali"); $("#kayit-formu .hata").text("");
    $("#liste-gorunum").prop("hidden", true); $("#duzenle-gorunum").prop("hidden", false); window.scrollTo(0, 0); $("#b-ad").focus();
  }
  function listeyeDon() { $("#duzenle-gorunum").prop("hidden", true); $("#liste-gorunum").prop("hidden", false); listeyiCiz(); }
  $("#b-gorsel-yukle").on("change", function () {
    var f = this.files[0]; this.value = "";
    A.dosyaOku(f, { tur: "resim", maxGenislik: 1200 }).then(function (s) { gorsel = s.url; gorseliCiz(); }, function (h) { A.bildir(h, "hata"); });
  });
  $("#kayit-formu").on("submit", function (e) {
    e.preventDefault();
    if ($("#b-ad").val().trim().length < 3) { $("#b-ad-hata").text("Birim adını yazın."); $("#b-ad").closest(".alan").addClass("hatali"); $("#b-ad").focus(); return; }
    var l = liste(), eski = duzenlenen != null ? l[duzenlenen] : null, ad = $("#b-ad").val().trim();
    var y = { id: eski ? eski.id : A.slug(ad), ad: ad, ikon: eski ? eski.ikon : "fas fa-hospital", kat: $("#b-kat").val().trim(), kisa: $("#b-kisa").val().trim(),
      sorumlu: $("#b-sorumlu").val().trim(), saat: $("#b-saat").val().trim(), aciklama: A.paragraftan($("#b-aciklama").val()),
      imkanlar: A.satirdan($("#b-imkanlar").val()), gorsel: gorsel || "assets/img/myg/cerrahi-2.jpg" };
    var yp = A.satirdan($("#b-yapilacaklar").val()); if (yp.length) y.yapilacaklar = yp;
    if (eski) l[duzenlenen] = y; else l.push(y);
    if (A.kaydet("birimler", l, (eski ? "Birim güncellendi: " : "Birim eklendi: ") + ad)) {
      A.bildir("Birim kaydedildi.", "basari", { url: "../birim-detay.html?id=" + encodeURIComponent(y.id), yazi: "Sayfayı aç" }); listeyeDon();
    }
  });
  function sil(i) {
    var l = liste(), b = l[i];
    A.onayla('"' + b.ad + '" birimi silinsin mi?', "Birimi sil").then(function (evet) {
      if (!evet) return; l.splice(i, 1);
      if (A.kaydet("birimler", l, "Birim silindi: " + b.ad)) { A.bildir("Birim silindi.", "basari"); listeyeDon(); }
    });
  }
  $("#kayit-tablo").on("click", "[data-duzenle]", function () { formuAc(+$(this).attr("data-duzenle")); }).on("click", "[data-sil]", function () { sil(+$(this).attr("data-sil")); });
  $("#b-sil").on("click", function () { sil(duzenlenen); });
  $("#yeni-kayit").on("click", function () { formuAc(null); });
  $("#listeye-don").on("click", listeyeDon);
  listeyiCiz();
})(jQuery);
