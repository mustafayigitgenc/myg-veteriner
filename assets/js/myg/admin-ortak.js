/* =====================================================================
   MYG Veteriner: Yönetim paneli ortak altyapısı (admin-ortak.js)
   ---------------------------------------------------------------------
   Sunucu tarafı kod yoktur. Panelde yapılan her değişiklik store.js
   üzerinden tarayıcının localStorage alanına yazılır ve aynı tarayıcıda
   açılan site sayfalarına anında yansır. Gerçek bir kurulumda MYG.kaydet()
   bir REST API'ye (ör. POST /api/duyurular) istek atacak şekilde
   değiştirilir; panel arayüzü aynen kullanılabilir.
   Giriş ekranı bir tasarım prototipidir (demo hesabı: admin / myg2026).
   ===================================================================== */
(function (window, document, $) {
  "use strict";
  var M = window.MYG, k = M.kacis;
  var sayfa = document.body.getAttribute("data-sayfa");
  var OTURUM = "myg_admin_oturum";

  /* ---------- Oturum kontrolü ---------- */
  function oturumVar() { try { return sessionStorage.getItem(OTURUM) === "1"; } catch (e) { return true; } }
  if (sayfa !== "giris" && !oturumVar()) {
    location.replace("giris.html?geri=" + encodeURIComponent(location.pathname.split("/").pop() + location.search));
    return;
  }

  var A = {};
  window.ADMIN = A;

  A.yol = function (u) { return !u ? "" : (/^(data:|https?:|blob:)/.test(u) ? u : "../" + u); };
  A.girisYap = function (kul, sifre) {
    if (kul.trim().toLowerCase() === "admin" && sifre === "myg2026") { try { sessionStorage.setItem(OTURUM, "1"); } catch (e) {} return true; }
    return false;
  };
  A.cikis = function () { try { sessionStorage.removeItem(OTURUM); } catch (e) {} location.href = "giris.html"; };

  /* ---------- Türkçe karakterli metinden adres dostu kimlik ---------- */
  A.slug = function (t) {
    var tr = { "ç": "c", "ğ": "g", "ı": "i", "İ": "i", "ö": "o", "ş": "s", "ü": "u", "Ç": "c", "Ğ": "g", "Ö": "o", "Ş": "s", "Ü": "u" };
    return String(t || "").replace(/[çğıİöşüÇĞÖŞÜ]/g, function (c) { return tr[c]; }).toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "kayit-" + Date.now().toString(36);
  };
  A.bugun = function () { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

  /* ---------- Bildirim (toast) ---------- */
  A.bildir = function (mesaj, tur, baglanti) {
    var $b = $('<div class="adm-bildirim ' + (tur || "basari") + '" role="status"><span>' + k(mesaj) + "</span>" +
      (baglanti ? '<a href="' + k(baglanti.url) + '" target="_blank" rel="noopener">' + k(baglanti.yazi) + "</a>" : "") +
      '<button type="button" aria-label="Bildirimi kapat">&times;</button></div>');
    $("#adm-bildirimler").append($b);
    setTimeout(function () { $b.addClass("goster"); }, 10);
    var kapat = function () { $b.removeClass("goster"); setTimeout(function () { $b.remove(); }, 250); };
    $b.find("button").on("click", kapat);
    setTimeout(kapat, tur === "hata" ? 8000 : 4500);
  };

  /* ---------- Onay penceresi (silme vb.) ---------- */
  A.onayla = function (mesaj, evet) {
    return new Promise(function (coz) {
      var onceki = document.activeElement;
      var $o = $('<div class="adm-onay" role="alertdialog" aria-modal="true" aria-labelledby="adm-onay-metin"><div class="kutu">' +
        '<p id="adm-onay-metin">' + k(mesaj) + '</p><div class="butonlar">' +
        '<button type="button" class="myg-btn myg-btn-ikincil myg-btn-kucuk" data-sonuc="0">Vazgeç</button>' +
        '<button type="button" class="myg-btn adm-btn-tehlike myg-btn-kucuk" data-sonuc="1">' + k(evet || "Sil") + '</button></div></div></div>');
      $("body").append($o);
      $o.find('[data-sonuc="0"]').focus();
      function bitir(s) { $o.remove(); if (onceki) onceki.focus(); coz(s); }
      $o.on("click", "[data-sonuc]", function () { bitir($(this).attr("data-sonuc") === "1"); });
      $o.on("keydown", function (e) { if (e.key === "Escape") bitir(false); });
      $o.on("click", function (e) { if (e.target === $o[0]) bitir(false); });
    });
  };

  /* ---------- Kaydet + işlem günlüğü ---------- */
  A.kaydet = function (anahtar, deger, gunlukMetni) {
    if (!M.kaydet(anahtar, deger)) {
      A.bildir("Kaydedilemedi: tarayıcı depolama alanı doldu. Büyük ekleri silin ya da daha küçük dosya yükleyin.", "hata");
      return false;
    }
    if (gunlukMetni) {
      var g = M.al("islemGunlugu") || [];
      g.unshift({ zaman: new Date().toISOString(), metin: gunlukMetni });
      M.kaydet("islemGunlugu", g.slice(0, 30));
    }
    A.depolamaGoster();
    return true;
  };

  /* ---------- Depolama kullanımı ---------- */
  A.depolama = function () {
    var t = 0;
    try { Object.keys(localStorage).forEach(function (x) { if (x.indexOf("myg_v1_") === 0) t += (localStorage.getItem(x) || "").length * 2; }); } catch (e) {}
    return t;
  };
  A.depolamaGoster = function () {
    var kb = A.depolama() / 1024, oran = Math.min(100, kb / (5 * 1024) * 100);
    $(".adm-depolama .dolu").css("width", oran.toFixed(1) + "%").toggleClass("uyari", oran > 80);
    $(".adm-depolama .yazi").text((kb < 1024 ? Math.round(kb) + " KB" : (kb / 1024).toFixed(1) + " MB") + " / 5 MB");
  };

  /* ---------- Dosya okuma: resimler tarayıcıda küçültülür ---------- */
  A.dosyaOku = function (dosya, secenek) {
    secenek = secenek || {};
    return new Promise(function (coz, reddet) {
      if (!dosya) return reddet("Dosya seçilmedi.");
      var ad = dosya.name, uzanti = (ad.split(".").pop() || "").toLowerCase();
      var tur = /^(jpe?g|png|webp|gif)$/.test(uzanti) || /^image\//.test(dosya.type) ? "resim" :
                uzanti === "pdf" ? "pdf" : /^(docx?|odt|rtf)$/.test(uzanti) ? "word" : null;
      if (!tur || (secenek.tur && secenek.tur !== tur)) return reddet(ad + ": bu alana " + ({ resim: "yalnızca resim (JPG, PNG, WebP)", pdf: "yalnızca PDF", word: "yalnızca Word belgesi (DOC, DOCX)" }[secenek.tur] || "PDF, Word ya da resim") + " yükleyebilirsiniz.");
      if (tur !== "resim" && dosya.size > 1.5 * 1024 * 1024) return reddet(ad + " çok büyük (" + (dosya.size / 1048576).toFixed(1) + " MB). En fazla 1,5 MB yükleyebilirsiniz.");
      var okuyucu = new FileReader();
      okuyucu.onerror = function () { reddet(ad + " okunamadı."); };
      okuyucu.onload = function () {
        if (tur !== "resim") return coz({ ad: ad, tur: tur, url: okuyucu.result, boyut: dosya.size });
        var img = new Image();
        img.onload = function () {
          var max = secenek.maxGenislik || 1400, o = Math.min(1, max / Math.max(img.width, img.height));
          var c = document.createElement("canvas");
          c.width = Math.round(img.width * o); c.height = Math.round(img.height * o);
          var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
          var url = c.toDataURL("image/jpeg", 0.8);
          coz({ ad: ad.replace(/\.[^.]+$/, "") + ".jpg", tur: "resim", url: url, boyut: Math.round(url.length * 0.75) });
        };
        img.onerror = function () { reddet(ad + " resim olarak açılamadı."); };
        img.src = okuyucu.result;
      };
      okuyucu.readAsDataURL(dosya);
    });
  };
  A.boyutYaz = function (b) { return b < 1024 * 1024 ? Math.max(1, Math.round(b / 1024)) + " KB" : (b / 1048576).toFixed(1) + " MB"; };

  /* ---------- Zengin metin düzenleyici (duyuru içeriği) ---------- */
  A.duzenleyici = function (kap, ilkHtml) {
    var $k = $(kap);
    $k.addClass("adm-editor").html(
      '<div class="arac" role="toolbar" aria-label="Metin biçimlendirme">' +
        '<button type="button" data-k="bold" aria-label="Kalın"><b>K</b></button>' +
        '<button type="button" data-k="italic" aria-label="İtalik"><i>İ</i></button>' +
        '<button type="button" data-k="insertUnorderedList" aria-label="Madde işaretli liste"><i class="fas fa-list-ul" aria-hidden="true"></i></button>' +
        '<button type="button" data-k="insertOrderedList" aria-label="Numaralı liste"><i class="fas fa-list-ol" aria-hidden="true"></i></button>' +
        '<button type="button" data-k="createLink" aria-label="Bağlantı ekle"><i class="fas fa-link" aria-hidden="true"></i></button>' +
        '<button type="button" data-k="removeFormat" aria-label="Biçimi temizle"><i class="fas fa-eraser" aria-hidden="true"></i></button>' +
      '</div><div class="alan-metin" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Duyuru içeriği"></div>');
    var $m = $k.find(".alan-metin").html(ilkHtml || "<p></p>");
    try { document.execCommand("defaultParagraphSeparator", false, "p"); } catch (e) {}
    $k.on("mousedown", ".arac button", function (e) { e.preventDefault(); });
    $k.on("click", ".arac button", function () {
      var komut = $(this).attr("data-k"), deger = null;
      if (komut === "createLink") { deger = window.prompt("Bağlantı adresi (https://…)", "https://"); if (!deger) return; }
      $m.focus(); document.execCommand(komut, false, deger);
    });
    return {
      al: function () { return M.temizHtml($m.html()).replace(/<p><br><\/p>/g, "").trim(); },
      metin: function () { return $m.text().trim(); },
      ayarla: function (h) { $m.html(h || "<p></p>"); }
    };
  };

  /* ---------- Satır listesi (her satıra bir öğe) yardımcıları ---------- */
  A.satirdan = function (t) { return String(t || "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean); };
  A.paragraftan = function (t) { return String(t || "").split(/\n\s*\n/).map(function (x) { return x.replace(/\s*\n\s*/g, " ").trim(); }).filter(Boolean); };

  /* ---------- Satır düzenleyici: tekrar eden kayıtlar (ekip, saatler, seriler) ----------
     alanlar: [{ ad, etiket, tur: "text"|"number"|"textarea"|"resim"|"url", genislik: "2fr", adim }] */
  var satirSayaci = 0;   // tüm düzenleyicilerde benzersiz id için
  A.satirEditoru = function (kap, alanlar, veri, secenek) {
    secenek = secenek || {};
    var $k = $(kap).addClass("adm-satirlar");
    var kolon = alanlar.map(function (a) { return a.genislik || "1fr"; }).join(" ") + " auto";
    function satirHtml(d) {
      var no = satirSayaci++;
      return '<div class="adm-satir" style="grid-template-columns:' + kolon + '">' + alanlar.map(function (a) {
        var id = "se-" + a.ad + "-" + no, v = d && d[a.ad] != null ? d[a.ad] : "";
        var etiket = '<label class="baslik-etiket" for="' + id + '">' + k(a.etiket) + "</label>";
        if (a.tur === "textarea") return "<div>" + etiket + '<textarea id="' + id + '" data-alan="' + a.ad + '" rows="2" style="min-height:64px">' + k(v) + "</textarea></div>";
        if (a.tur === "resim") return '<div><span class="baslik-etiket">' + k(a.etiket) + '</span><div class="adm-satir-resim"><img src="' + k(A.yol(v)) + '" alt="" data-resim-onizleme><input type="hidden" data-alan="' + a.ad + '" value="' + k(v) + '"><label for="' + id + '">Değiştir</label><input type="file" id="' + id + '" accept="image/*" data-resim-yukle></div></div>';
        return "<div>" + etiket + '<input id="' + id + '" type="' + (a.tur || "text") + '"' + (a.adim ? ' step="' + a.adim + '"' : "") + ' data-alan="' + a.ad + '" value="' + k(v) + '"></div>';
      }).join("") +
      '<div class="islemler">' +
        (secenek.siralama !== false ? '<button type="button" class="adm-islem" data-yukari aria-label="Yukarı taşı"><i class="fas fa-arrow-up" aria-hidden="true"></i></button><button type="button" class="adm-islem" data-asagi aria-label="Aşağı taşı"><i class="fas fa-arrow-down" aria-hidden="true"></i></button>' : "") +
        '<button type="button" class="adm-islem sil" data-satir-sil aria-label="Satırı sil"><i class="far fa-trash-alt" aria-hidden="true"></i></button>' +
      "</div></div>";
    }
    $k.html((veri || []).map(satirHtml).join(""));
    var $ekle = $('<button type="button" class="adm-btn-metin adm-satir-ekle"><i class="fas fa-plus" aria-hidden="true"></i> ' + k(secenek.ekleYazi || "Satır ekle") + "</button>");
    $k.after($ekle);
    $ekle.on("click", function () { var $s = $(satirHtml(secenek.yeni || {})); $k.append($s); $s.find("input,textarea").first().focus(); });
    $k.on("click", "[data-satir-sil]", function () { $(this).closest(".adm-satir").remove(); });
    $k.on("click", "[data-yukari]", function () { var $s = $(this).closest(".adm-satir"); $s.prev().before($s); $(this).focus(); });
    $k.on("click", "[data-asagi]", function () { var $s = $(this).closest(".adm-satir"); $s.next().after($s); $(this).focus(); });
    $k.on("change", "[data-resim-yukle]", function () {
      var $r = $(this).closest(".adm-satir-resim"), f = this.files[0]; this.value = "";
      A.dosyaOku(f, { tur: "resim", maxGenislik: 700 }).then(function (s) { $r.find("[data-alan]").val(s.url); $r.find("img").attr("src", s.url); }, function (h) { A.bildir(h, "hata"); });
    });
    return {
      al: function () {
        return $k.children(".adm-satir").map(function () {
          var o = {};
          $(this).find("[data-alan]").each(function () {
            var a = $(this).attr("data-alan"), tanim = alanlar.filter(function (x) { return x.ad === a; })[0];
            o[a] = tanim && tanim.tur === "number" ? Number(String(this.value).replace(",", ".")) || 0 : this.value.trim();
          });
          return o;
        }).get();
      }
    };
  };

  /* Hatalı alan düzeltilince hata mesajı kalksın (tüm panel formları) */
  $(document).on("input change", ".myg-form .hatali input, .myg-form .hatali textarea, .myg-form .hatali select", function () {
    var $a = $(this).closest(".alan");
    $a.removeClass("hatali").find(".hata").text("");
    $(this).attr("aria-invalid", "false");
  });

  /* ---------- Panel iskeleti: kenar menüsü ve üst çubuk ---------- */
  if (sayfa === "giris") return;
  var okunmamis = (M.al("mesajlar") || []).filter(function (m) { return !m.okundu; }).length;
  var menu = [
    { id: "pano", ad: "Pano", ikon: "fas fa-th-large", url: "index.html" },
    { baslik: "Ana sayfa" },
    { id: "duyurular", ad: "Duyurular", ikon: "fas fa-bullhorn", url: "duyurular.html" },
    { id: "slider", ad: "Slider", ikon: "far fa-images", url: "slider.html" },
    { baslik: "İçerik" },
    { id: "hizmetler", ad: "Hizmetler ve ücretler", ikon: "fas fa-stethoscope", url: "hizmetler.html" },
    { id: "birimler", ad: "Birimler", ikon: "fas fa-hospital", url: "birimler.html" },
    { id: "sayfalar", ad: "Kurumsal sayfalar", ikon: "far fa-file-alt", url: "sayfalar.html" },
    { id: "istatistik", ad: "Sayılarla MYG", ikon: "fas fa-chart-bar", url: "istatistik.html" },
    { baslik: "İletişim" },
    { id: "mesajlar", ad: "Gelen mesajlar", ikon: "far fa-envelope", url: "mesajlar.html", rozet: okunmamis },
    { id: "ayarlar", ad: "Yedek ve ayarlar", ikon: "fas fa-cog", url: "ayarlar.html" }
  ];
  $("#adm-yan").html(
    '<a class="adm-logo" href="index.html" aria-label="Yönetim paneli ana sayfası"><img src="../assets/img/logo/logo-beyaz.svg" alt="MYG Veteriner Kliniği" width="160" height="38"><span>Yönetim</span></a>' +
    '<nav aria-label="Yönetim menüsü"><ul>' + menu.map(function (o) {
      if (o.baslik) return '<li class="grup">' + k(o.baslik) + "</li>";
      return '<li><a href="' + o.url + '"' + (o.id === sayfa ? ' class="aktif" aria-current="page"' : "") + '><i class="' + o.ikon + '" aria-hidden="true"></i><span>' + k(o.ad) + "</span>" +
        (o.rozet ? '<b class="rozet" aria-label="' + o.rozet + ' okunmamış">' + o.rozet + "</b>" : "") + "</a></li>";
    }).join("") + "</ul></nav>" +
    '<div class="adm-depolama" title="Panelde yüklenen içerik tarayıcıda saklanır"><span class="etiket">Depolama</span><span class="iz"><span class="dolu"></span></span><span class="yazi"></span></div>' +
    '<button type="button" class="adm-cikis" id="adm-cikis"><i class="fas fa-sign-out-alt" aria-hidden="true"></i> Çıkış yap</button>'
  );
  var baslik = document.body.getAttribute("data-baslik") || "";
  var aciklama = document.body.getAttribute("data-aciklama") || "";
  var siteUrl = document.body.getAttribute("data-site") || "index.html";
  $("#adm-ust").html(
    '<button type="button" class="adm-menu-ac" id="adm-menu-ac" aria-label="Menüyü aç" aria-expanded="false" aria-controls="adm-yan"><i class="fas fa-bars" aria-hidden="true"></i></button>' +
    '<div class="adm-ust-baslik"><h1>' + k(baslik) + "</h1>" + (aciklama ? "<p>" + k(aciklama) + "</p>" : "") + "</div>" +
    '<a class="myg-btn myg-btn-ikincil myg-btn-kucuk" href="../' + siteUrl + '" target="_blank" rel="noopener"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Sitede gör</a>'
  );
  $("body").append('<div id="adm-bildirimler" class="adm-bildirimler" aria-live="polite"></div>');
  $("#adm-cikis").on("click", A.cikis);
  $("#adm-menu-ac").on("click", function () {
    var acik = $("body").toggleClass("menu-acik").hasClass("menu-acik");
    $(this).attr("aria-expanded", acik);
  });
  A.depolamaGoster();
})(window, document, jQuery);
