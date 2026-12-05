/* MYG Yönetim: giriş ekranı (admin-giris.js). Sunucu yok; demo hesabıyla oturum açılır. */
(function ($) {
  "use strict";
  var A = window.ADMIN;
  $("#g-kul").focus();
  $("#giris-formu").on("submit", function (e) {
    e.preventDefault();
    var kul = $("#g-kul").val(), sifre = $("#g-sifre").val();
    if (!kul || !sifre) { $("#giris-hata").text("Kullanıcı adı ve şifreyi yazın.").prop("hidden", false); return; }
    if (!A.girisYap(kul, sifre)) {
      $("#giris-hata").text("Kullanıcı adı ya da şifre hatalı.").prop("hidden", false);
      $("#g-sifre").val("").focus();
      return;
    }
    var m = /[?&]geri=([^&]+)/.exec(location.search);
    var geri = m ? decodeURIComponent(m[1]) : "index.html";
    location.href = /^[a-z-]+\.html(\?.*)?$/.test(geri) ? geri : "index.html";
  });
})(jQuery);
