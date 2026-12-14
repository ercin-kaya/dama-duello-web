(function () {
  var dict = {
    tr: {
      "nav.home": "Ana Sayfa",
      "nav.features": "Özellikler",
      "nav.screens": "Ekranlar",
      "nav.store": "Mağazalar",
      "nav.privacy": "Gizlilik",
      "nav.support": "Destek",
      "nav.terms": "Koşullar",
      "hero.pill": "Türk Daması (16) • Klasik Dama (12) • Çevrimiçi Lig v1.2",
      "hero.titleBefore": "Stratejini Konuştur, ",
      "hero.titleHighlight": "Dama Düellosunu",
      "hero.titleAfter": " Kazan.",
      "hero.lead": "Dama Düello; 16 taşlı Türk Daması ve 12 taşlı Klasik Çapraz Dama kurallarını canlı çevrimiçi lig, arkadaş listesi, haftalık/aylık liderlik tabloları ve sade aydınlık & klasik koyu tema seçenekleriyle birleştirir.",
      "hero.ctaPlay": "Ekranları İncele",
      "hero.ctaPrivacy": "Gizlilik Politikası",
      "hero.ctaSupport": "Destek & Kurallar",
      "hero.m1": "Türk & Klasik Dama",
      "hero.m1Val": "16 & 12 Taş",
      "hero.m2": "Online Düello & 3 AI Seviyesi",
      "hero.m2Val": "Canlı Lig & Bot",
      "hero.m3": "Haftalık / Aylık / Yıllık",
      "hero.m3Val": "Arkadaş & Sıralama",
      "hero.cardSub": "Çevrimiçi Lig, Arkadaşlar & Strateji Arenası",
      "feat.title": "Öne Çıkan Özellikler",
      "feat.sub": "Gerçek kural doğruluğu, çevrimiçi arkadaş düelloları ve şık aydınlık arayüz.",
      "feat.f1t": "Türk Daması & Klasik Dama",
      "feat.f1p": "En çok taş yeme zorunluluğu, 180° geri dönüş yasağı olan uçan dama ve klasik çapraz zincir atlamalar eksiksiz uygulanır.",
      "feat.f2t": "Canlı Arkadaş Listesi & Oda Kodu",
      "feat.f2p": "E-posta veya 6 haneli kodla arkadaş ekle, çevrimiçi durumunu gör ve tek dokunuşla gerçek zamanlı düello başlat.",
      "feat.f3t": "Haftalık, Aylık & Yıllık Sıralama",
      "feat.f3p": "30 saniyelik hızlı lig maçlarında kupa kazan; podyuma çık ve haftalık, aylık, yıllık liderlik tablolarında zirveyi zorla.",
      "feat.f4t": "E-posta Bulut Profil & Aydınlık Tema",
      "feat.f4p": "Misafir oyna veya e-posta ile giriş yaparak tüm maç geçmişini ve kupalarını bulutta sakla; aydınlık veya klasik koyu tema seç.",
      "screens.title": "v1.2 Uygulama Ekranları",
      "screens.sub": "Sade ve ferah aydınlık tasarım, canlı masaüstü deneyimi ve sosyal özellikler.",
      "store.title": "iOS ve Android İçin Ücretsiz",
      "store.sub": "Ücretsiz olarak indirip oynayabilirsiniz (Google AdMob reklamları ve iOS ATT gizlilik tercihi desteğiyle). Çevrimiçi ligler, arkadaş düelloları ve akıllı bot hemen hazır.",
      "footer.copy": "© 2026 Dama Düello • Geliştirici: Ercin Kaya"
    },
    en: {
      "nav.home": "Home",
      "nav.features": "Features",
      "nav.screens": "Screens",
      "nav.store": "Stores",
      "nav.privacy": "Privacy",
      "nav.support": "Support",
      "nav.terms": "Terms",
      "hero.pill": "Turkish Checkers (16) • Classic Checkers (12) • Live Leagues v1.2",
      "hero.titleBefore": "Master the Board, ",
      "hero.titleHighlight": "Win the Checkers",
      "hero.titleAfter": " Duel.",
      "hero.lead": "Checkers Duel brings authentic 16-piece Turkish Checkers and 12-piece Classic Checkers together with live online leagues, friends lists, weekly/monthly/yearly leaderboards, and bright editorial or classic dark themes.",
      "hero.ctaPlay": "Explore Screens",
      "hero.ctaPrivacy": "Privacy Policy",
      "hero.ctaSupport": "Support & Rules",
      "hero.m1": "Turkish & Classic",
      "hero.m1Val": "16 & 12 Pieces",
      "hero.m2": "Live Matchmaking & 3 AI Tiers",
      "hero.m2Val": "Online & Smart AI",
      "hero.m3": "Weekly / Monthly / Yearly",
      "hero.m3Val": "Friends & Ranks",
      "hero.cardSub": "Online Leagues, Friends & Strategy Arena",
      "feat.title": "Key Features",
      "feat.sub": "Authentic rule enforcement, live friend duels, and clean bright design.",
      "feat.f1t": "Turkish & Classic Rules",
      "feat.f1p": "Full mandatory maximum-capture enforcement, flying kings without 180° reversal, and classic diagonal multi-jumps.",
      "feat.f2t": "Online Friends & Private Rooms",
      "feat.f2p": "Add friends by email or 6-char friend code, see live online badges, and launch instant Realtime duels.",
      "feat.f3t": "Weekly, Monthly & Yearly Ranks",
      "feat.f3p": "Earn trophies in 30-second ranked matches, climb onto the podium, and top seasonal leaderboards.",
      "feat.f4t": "Cloud Profile & Bright/Dark Themes",
      "feat.f4p": "Play as guest or sign in with email to sync your match history and trophies, with full in-app account deletion.",
      "screens.title": "v1.2 App Preview",
      "screens.sub": "Editorial light theme, live board play, social friends, and seasonal leaderboards.",
      "store.title": "Free for iOS & Android",
      "store.sub": "Free to play with Google AdMob ads and iOS ATT transparency support. Enjoy online leagues, private friend rooms, and Minimax AI anytime.",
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
