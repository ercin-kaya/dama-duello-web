(function () {
  var dict = {
    tr: {
      "nav.home": "Ana Sayfa",
      "nav.features": "Özellikler",
      "nav.store": "Mağazalar",
      "nav.privacy": "Gizlilik",
      "nav.support": "Destek",
      "nav.terms": "Koşullar",
      "hero.pill": "Türk Daması (16) • Klasik Dama (12) • Lig Sistemi",
      "hero.titleBefore": "Stratejini Konuştur, ",
      "hero.titleHighlight": "Dama Düellosunu",
      "hero.titleAfter": " Kazan.",
      "hero.lead": "Dama Düello; dikey/yatay 16 taşlı Türk Daması ve 12 taşlı Klasik Çapraz Dama kurallarını, Minimax/Alpha-Beta akıllı botu ve Bronz'dan Efsane'ye uzanan lig sistemini koyu ahşap & neon tasarımda buluşturur.",
      "hero.ctaPlay": "Google Play & App Store",
      "hero.ctaPrivacy": "Gizlilik Politikası",
      "hero.ctaSupport": "Destek & Kurallar",
      "hero.m1": "Çift Oyun Modu",
      "hero.m1Val": "16 & 12 Taş",
      "hero.m2": "Akıllı Bot Zorluğu",
      "hero.m2Val": "3 Seviye",
      "hero.m3": "Reklam & İzleyici",
      "hero.m3Val": "Sıfır",
      "hero.cardSub": "Lig Sistemli Strateji Arenası",
      "feat.title": "Öne Çıkan Özellikler",
      "feat.sub": "Gerçek kural doğruluğu, akıcı animasyonlar ve dokunsal geri bildirim.",
      "feat.f1t": "Türk Daması & Klasik Dama",
      "feat.f1p": "En çok taş yeme zorunluluğu, 180° geri dönüş yasağı olan uçan dama ve klasik çapraz zincir atlamalar eksiksiz uygulanır.",
      "feat.f2t": "Minimax & Alpha-Beta Bot",
      "feat.f2p": "Kolay, Orta ve Zor seviyelerinde derinlemesine arama yapan akıllı yapay zeka ile her seviyede gerçek rekabet.",
      "feat.f3t": "5 Kademeli Lig & Seri",
      "feat.f3p": "30 saniyelik hızlı lig maçlarında kupa kazan; Bronz, Gümüş, Altın, Elmas ve Efsane liglerine yüksel, günlük serini koru.",
      "feat.f4t": "6 Emoji & Haptics",
      "feat.f4p": "Koyu mermer ve ceviz ahşap tahtada taş kaydırma animasyonları, taş yeme titreşimi ve anlık emoji tepkileri.",
      "store.title": "iOS ve Android İçin Hazır",
      "store.sub": "Google Play Store ve Apple App Store'da yakında — aynı cihazda 2 kişilik düello, antrenman ve lig maçlarıyla oynayın.",
      "footer.copy": "© 2026 Dama Düello • Geliştirici: Ercin Kaya"
    },
    en: {
      "nav.home": "Home",
      "nav.features": "Features",
      "nav.store": "Stores",
      "nav.privacy": "Privacy",
      "nav.support": "Support",
      "nav.terms": "Terms",
      "hero.pill": "Turkish Checkers (16) • Classic Checkers (12) • Ranked Leagues",
      "hero.titleBefore": "Master the Board, ",
      "hero.titleHighlight": "Win the Checkers",
      "hero.titleAfter": " Duel.",
      "hero.lead": "Checkers Duel brings authentic 16-piece Turkish Checkers and 12-piece Classic Checkers together with an Alpha-Beta Minimax AI bot, 30s ranked league matches, and a sleek dark walnut & neon arena.",
      "hero.ctaPlay": "Google Play & App Store",
      "hero.ctaPrivacy": "Privacy Policy",
      "hero.ctaSupport": "Support & Rules",
      "hero.m1": "Game Variants",
      "hero.m1Val": "16 & 12 Pieces",
      "hero.m2": "Smart AI Difficulty",
      "hero.m2Val": "3 Tiers",
      "hero.m3": "Ads & Trackers",
      "hero.m3Val": "Zero",
      "hero.cardSub": "Ranked Strategy Arena",
      "feat.title": "Key Features",
      "feat.sub": "Authentic rule enforcement, smooth animations, and tactile haptics.",
      "feat.f1t": "Turkish & Classic Rules",
      "feat.f1p": "Full mandatory maximum-capture enforcement, flying kings without 180° reversal, and classic diagonal multi-jumps.",
      "feat.f2t": "Minimax + Alpha-Beta AI",
      "feat.f2p": "Challenge Easy, Medium, or Hard AI powered by iterative-deepening alpha-beta pruning.",
      "feat.f3t": "5 Leagues & Daily Streak",
      "feat.f3p": "Earn trophies in 30-second ranked matches and climb Bronze, Silver, Gold, Diamond, and Legend tiers.",
      "feat.f4t": "6 Reactions & Haptics",
      "feat.f4p": "Enjoy smooth piece sliding, capture vibration feedback, and 6 quick match emoji reactions.",
      "store.title": "Built for iOS & Android",
      "store.sub": "Coming to Google Play Store and Apple App Store — play ranked bot duels, practice, or pass-and-play.",
      "footer.copy": "© 2026 Checkers Duel • Developer: Ercin Kaya"
    }
  };

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("lang");
      if (q === "tr" || q === "en") return q;
      var saved = window.localStorage.getItem("dama_web_lang");
      if (saved === "tr" || saved === "en") return saved;
    } catch (e) {}
    return "tr";
  }

  function applyLang(lang) {
    var safe = lang === "en" ? "en" : "tr";
    document.documentElement.setAttribute("lang", safe);
    document.documentElement.setAttribute("data-lang", safe);
    try {
      window.localStorage.setItem("dama_web_lang", safe);
    } catch (e) {}

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[safe][key]) {
        nodes[i].textContent = dict[safe][key];
      }
    }

    var btns = document.querySelectorAll(".lang-btn[data-set-lang]");
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle("active", btns[j].getAttribute("data-set-lang") === safe);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(getInitialLang());
    var btns = document.querySelectorAll(".lang-btn[data-set-lang]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-set-lang"));
      });
    }
  });
})();
