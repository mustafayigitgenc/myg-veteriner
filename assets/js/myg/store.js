/* =====================================================================
   MYG Veteriner: İçerik deposu (store.js)
   ---------------------------------------------------------------------
   Ön yüz ve yönetim paneli içeriğe yalnızca bu katman üzerinden erişir.
   MYG.al(anahtar)      → localStorage'da kayıt varsa onu, yoksa data.js
                          içindeki varsayılanı döndürür.
   MYG.kaydet(anahtar,v)→ değişikliği localStorage'a yazar (admin paneli).
   Gerçek bir projede bu fonksiyonlar bir REST API'ye (ör. /api/duyurular)
   istek atacak şekilde değiştirilebilir; sayfaların geri kalanı aynı kalır.
   ===================================================================== */
(function (window) {
  "use strict";
  var ONEK = "myg_v1_";

  function kopya(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }

  var MYG = {
    al: function (anahtar) {
      try {
        var v = window.localStorage.getItem(ONEK + anahtar);
        if (v !== null) return JSON.parse(v);
      } catch (e) { /* localStorage kapalı olabilir */ }
      return kopya(window.MYG_VARSAYILAN[anahtar]);
    },
    kaydet: function (anahtar, deger) {
      try {
        window.localStorage.setItem(ONEK + anahtar, JSON.stringify(deger));
        return true;
      } catch (e) {
        return false; // kota dolu veya erişim yok
      }
    },
    degistirildiMi: function (anahtar) {
      try { return window.localStorage.getItem(ONEK + anahtar) !== null; } catch (e) { return false; }
    },
    sifirla: function (anahtar) {
      try { window.localStorage.removeItem(ONEK + anahtar); } catch (e) {}
    },
    hepsiniSifirla: function () {
      try {
        Object.keys(window.localStorage).forEach(function (k) {
          if (k.indexOf(ONEK) === 0) window.localStorage.removeItem(k);
        });
      } catch (e) {}
    },

    /* -------- Yardımcılar -------- */
    kacis: function (s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    },
    tarih: function (iso, uzun) {
      if (!iso) return "";
      var d = new Date(iso + "T12:00:00");
      return d.toLocaleDateString("tr-TR", uzun ? { day: "numeric", month: "long", year: "numeric", weekday: "long" } : { day: "numeric", month: "long", year: "numeric" });
    },
    para: function (n) {
      return Number(n).toLocaleString("tr-TR") + " ₺";
    },
    sayi: function (n) { return Number(n).toLocaleString("tr-TR"); },
    parametre: function (ad) {
      var m = new RegExp("[?&]" + ad + "=([^&#]*)").exec(window.location.search);
      return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : null;
    },
    hizmet: function (id) {
      return MYG.al("hizmetler").filter(function (h) { return h.id === id; })[0] || null;
    },
    birim: function (id) {
      return MYG.al("birimler").filter(function (b) { return b.id === id; })[0] || null;
    },
    /* Duyurular her zaman en yeniden en eskiye sıralanır */
    duyurular: function () {
      return MYG.al("duyurular").slice().sort(function (a, b) {
        return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0;
      });
    },
    ekIkon: function (tur) {
      return { pdf: "fas fa-file-pdf", word: "fas fa-file-word", resim: "fas fa-file-image" }[tur] || "fas fa-paperclip";
    },
    /* Yönetim panelinden gelen zengin metni güvenli hâle getirir:
       yalnızca p, br, strong, b, em, i, u, ul, ol, li, h3, h4, a etiketlerine izin verir */
    temizHtml: function (html) {
      var izinli = { P: 1, BR: 1, STRONG: 1, B: 1, EM: 1, I: 1, U: 1, UL: 1, OL: 1, LI: 1, H3: 1, H4: 1, A: 1 };
      var kap = document.createElement("div");
      kap.innerHTML = String(html || "");
      (function gez(el) {
        Array.prototype.slice.call(el.childNodes).forEach(function (n) {
          if (n.nodeType === 3) return;
          if (n.nodeType !== 1 || !izinli[n.nodeName]) {
            if (n.nodeType === 1 && !/^(SCRIPT|STYLE|IFRAME|OBJECT)$/.test(n.nodeName)) {
              while (n.firstChild) el.insertBefore(n.firstChild, n);
            }
            el.removeChild(n); return;
          }
          var href = n.nodeName === "A" ? n.getAttribute("href") : null;
          Array.prototype.slice.call(n.attributes).forEach(function (a) { n.removeAttribute(a.name); });
          if (href && /^(https?:|mailto:|tel:|#|[a-z0-9-]+\.html)/i.test(href)) {
            n.setAttribute("href", href);
            if (/^https?:/i.test(href)) { n.setAttribute("target", "_blank"); n.setAttribute("rel", "noopener"); }
          }
          gez(n);
        });
      })(kap);
      return kap.innerHTML;
    },
    yeniId: function (onek) { return (onek || "id") + Date.now().toString(36); },
    telLink: function (t) { return "tel:+90" + String(t).replace(/\D/g, "").replace(/^0/, ""); }
  };

  window.MYG = MYG;
})(window);
