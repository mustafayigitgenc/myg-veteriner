/* MYG Veteriner: tüm sayfalarda çalışan küçük etkileşimler (ortak.js) */
(function ($) {
  "use strict";
  // "İçeriğe geç" bağlantısı: odağı ana içeriğe taşı (klavye kullanıcıları için)
  $(".skip-link").on("click", function () { setTimeout(function () { $("#icerik").focus(); }, 10); });
})(jQuery);
