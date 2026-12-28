(function () {
  "use strict";

  var I18N = {
    en: {
      navServices: "Services", navWork: "Showcase", navProd: "Productions", navStore: "Store", navPartners: "Partners",
      heroTitle: '<span class="t-ink">One brand.</span><span class="t-spec">Global standard.</span>',
      heroSub: "Business websites, real estate promoter landing pages, 3D logos, cinematic promo videos and full-spectrum digital marketing.",
      heroWa: "Book Consultation", heroExplore: "View Showcase ↓",
      svcTitle: "What we craft for ambitious brands.", svcHint: "Direct consultation via WhatsApp",
      s1: "Business Websites", s1d: "Mobile-first, conversion-ready websites built to impress on every screen.",
      s2: "Real Estate Promoter Landing Pages", s2d: "Plot maps, aerial project presentations & direct buyer inquiry flows.",
      s3: "3D Logos", s3d: "Signature metallic, chrome & sculptural 3D brand emblems crafted from scratch.",
      s4: "Cinematic Promo Videos", s4d: "Vertical 9:16 launch reels, 3D logo reveals & high-impact brand promos.",
      s5: "All Kinds of Digital Marketing", s5d: "Targeted social campaigns, creative ad production & WhatsApp-first growth strategy across India, Dubai, Singapore, Malaysia & UK.",
      workTitle: "3D Logos & Promo Showcase.", tapPlay: "Tap any piece to preview",
      workCta: "Request Custom Quote on WhatsApp",
      prodFilm: 'Upcoming Feature Film: <strong>"Naanum Naanum"</strong> — Theatrical release expected Summer 2027.',
      storeHeading: "Digital Store", storeSub: "Tools, planners & digital packs available for daily use.",
      gumDesc: "Instant-download planners, trackers & digital templates.", topDesc: "Curated ACNi digital packs & resources.",
      eliteDesc: "Turnkey residential architecture, luxury interiors & joint venture development.", eliteCta: "Request Quote / JV Enquiry",
      partnerDisclosure: "Partner services are delivered by the respective businesses. ACNi coordinates enquiries and may receive a referral fee."
    },
    ta: {
      navServices: "சேவைகள்", navWork: "Showcase", navProd: "Productions", navStore: "ஸ்டோர்", navPartners: "கூட்டாளிகள்",
      heroTitle: '<span class="t-ink">ஒரே அடையாளம்.</span><span class="t-spec">உலகத் தரம்.</span>',
      heroSub: "Business websites, real estate promoter landing pages, 3D logos, cinematic promo videos மற்றும் அனைத்து வகை டிஜிட்டல் மார்க்கெட்டிங்.",
      heroWa: "ஆலோசனை பெறவும்", heroExplore: "Showcase பார்க்கவும் ↓",
      svcTitle: "உங்கள் தொழிலுக்கான முக்கிய சேவைகள்.", svcHint: "WhatsApp மூலம் நேரடி ஆலோசனை",
      s1: "Business Websites", s1d: "Mobile-first, வாடிக்கையாளர்களை உடனே WhatsApp-ல் இணைக்கும் இணையதளங்கள்.",
      s2: "Real Estate Promoter Landing Pages", s2d: "Plot map, aerial project காட்சி & நேரடி வாங்குபவர் விசாரணைகள்.",
      s3: "3D Logos", s3d: "பிரத்யேக metallic, chrome & sculptural 3D பிராண்ட் லோகோக்கள்.",
      s4: "Cinematic Promo Videos", s4d: "9:16 launch ரீல்கள், 3D logo reveal & பிராண்ட் promo வீடியோக்கள்.",
      s5: "All Kinds of Digital Marketing", s5d: "India, Dubai, Singapore, Malaysia & UK முழுவதும் targeted campaigns & creative ads.",
      workTitle: "3D Logos & Promo Showcase.", tapPlay: "முழுப் பதிவைப் பார்க்கத் தட்டவும்",
      workCta: "WhatsApp-ல் தனிப்பயன் Quote கேளுங்கள்",
      prodFilm: 'வரவிருக்கும் திரைப்படம்: <strong>"Naanum Naanum"</strong> — Summer 2027 வெளியீடு எதிர்பார்க்கப்படுகிறது.',
      storeHeading: "டிஜிட்டல் ஸ்டோர்", storeSub: "தினசரி பயன்பாட்டுக்கான tools, planners & digital packs.",
      gumDesc: "உடனடி download planners, trackers & digital templates.", topDesc: "தேர்ந்தெடுக்கப்பட்ட ACNi digital packs & resources.",
      eliteDesc: "வீட்டுக் கட்டிடக்கலை, சொகுசு இன்டீரியர்ஸ் & JV மேம்பாடு.", eliteCta: "மேற்கோள் / JV விசாரணை",
      partnerDisclosure: "கூட்டாளர் சேவைகள் அந்தந்த நிறுவனங்களால் வழங்கப்படுகின்றன. ACNi விசாரணைகளை ஒருங்கிணைக்கிறது; பரிந்துரைக் கட்டணம் பெறலாம்."
    }
  };

  var TEMPLATES = {
    studio: {
      url: "https://www.acni-showcase.com",
      bg: "linear-gradient(135deg,#070b14,#2b54f6)",
      ink: "#ffffff", kicker: "GLOBAL STUDIO",
      title: "Brands that command attention.",
      sub: "3D logos, cinematic launch reels & conversion-ready websites.",
      cta: "Book Consultation"
    },
    realty: {
      url: "https://www.layout-showcase.com",
      bg: "linear-gradient(135deg,#070b14,#0ea5e9)",
      ink: "#ffffff", kicker: "PROMOTER LANDING PAGE",
      title: "Explore plots before your site visit.",
      sub: "Interactive plot maps, aerial visuals & instant WhatsApp enquiry.",
      cta: "Request Site Visit"
    },
    corporate: {
      url: "https://www.yourcompany.com",
      bg: "linear-gradient(135deg,#f3f5fa,#e2e8f0)",
      ink: "#070b14", kicker: "BUSINESS WEBSITE",
      title: "Fast, crisp & built for mobile.",
      sub: "Showcase services and connect customers straight to WhatsApp.",
      cta: "Contact Us"
    }
  };

  var WA_MSGS = {
    general: "Hi ACNi, I would like a consultation regarding your services.",
    website: "Hi ACNi, I would like to enquire about a Business Website.",
    realty: "Hi ACNi, I would like a demo for a Real Estate Promoter Landing Page.",
    logos: "Hi ACNi, I would like to enquire about a 3D Logo.",
    videos: "Hi ACNi, I would like to enquire about a Cinematic Promo Video.",
    marketing: "Hi ACNi, I would like to enquire about Digital Marketing services.",
    partnerElite: "Hi ACNi, I would like to enquire about elite Space Concepts — Architecture / Builders / Interiors. Ref: ACNI-WEB-ELITE"
  };

  var state = { lang: "en", tpl: "studio" };

  function renderTemplate() {
    var t = TEMPLATES[state.tpl] || TEMPLATES.studio;
    var urlEl = document.getElementById("b3d-url");
    var scr = document.getElementById("b3d-screen");
    if (!scr) return;
    if (urlEl) urlEl.textContent = t.url;
    scr.style.background = t.bg;
    scr.style.color = t.ink;
    var btnBg = t.ink === "#070b14" ? "#2b54f6" : "#ffffff";
    var btnInk = t.ink === "#070b14" ? "#ffffff" : "#070b14";
    scr.innerHTML =
      '<span style="font-size:0.7rem;font-weight:700;letter-spacing:0.14em;opacity:0.85;color:' + t.ink + ';">' + t.kicker + '</span>' +
      '<h3 style="font-family:var(--font-display);font-size:1.5rem;line-height:1.15;margin:0;color:' + t.ink + ';">' + t.title + '</h3>' +
      '<p style="font-size:0.9rem;opacity:0.88;max-width:44ch;margin:0;color:' + t.ink + ';">' + t.sub + '</p>' +
      '<span style="margin-top:8px;display:inline-flex;width:max-content;padding:9px 18px;border-radius:999px;background:' + btnBg + ';color:' + btnInk + ';font-size:0.8rem;font-weight:700;">' + t.cta + '</span>';
  }

  function applyLang(lang) {
    state.lang = lang === "ta" ? "ta" : "en";
    document.documentElement.lang = state.lang;
    var d = I18N[state.lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n"); if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html"); if (d[k]) el.innerHTML = d[k];
    });
    document.getElementById("lang-toggle").textContent = state.lang === "en" ? "தமிழ்" : "EN";
  }

  function init() {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = "https://wa.me/918610080715?text=" + encodeURIComponent(WA_MSGS[a.getAttribute("data-wa")] || WA_MSGS.general);
    });

    document.getElementById("lang-toggle").onclick = function () { applyLang(state.lang === "en" ? "ta" : "en"); };
    document.getElementById("mode-toggle").onclick = function () {
      var dark = document.documentElement.getAttribute("data-mode") === "dark";
      document.documentElement.setAttribute("data-mode", dark ? "light" : "dark");
      this.setAttribute("aria-pressed", String(!dark));
      document.getElementById("mode-label").textContent = dark ? "Dark" : "Light";
    };

    var mBtn = document.getElementById("mobile-menu-btn");
    var mDrawer = document.getElementById("mobile-drawer");
    if (mBtn && mDrawer) {
      mBtn.onclick = function () { var o = mDrawer.hidden; mDrawer.hidden = !o; mBtn.setAttribute("aria-expanded", String(o)); };
      mDrawer.querySelectorAll("a").forEach(function (a) { a.onclick = function () { mDrawer.hidden = true; mBtn.setAttribute("aria-expanded", "false"); }; });
    }

    document.querySelectorAll("[data-open-panel]").forEach(function (b) {
      b.onclick = function () {
        var dlg = document.getElementById(b.getAttribute("data-open-panel"));
        if (dlg) dlg.showModal();
      };
    });
    document.querySelectorAll("[data-close-panel]").forEach(function (b) {
      b.onclick = function () { b.closest("dialog").close(); };
    });
    document.querySelectorAll("dialog.svc-dialog").forEach(function (d) {
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    });

    var lb = document.getElementById("lightbox");
    var media = document.getElementById("lb-media");
    var cap = document.getElementById("lb-cap");
    document.querySelectorAll("[data-video],[data-image]").forEach(function (b) {
      b.onclick = function () {
        cap.textContent = b.dataset.caption || "";
        media.textContent = "";
        var el = document.createElement(b.dataset.video ? "video" : "img");
        el.src = b.dataset.video || b.dataset.image;
        if (b.dataset.video) { if (b.dataset.poster) el.poster = b.dataset.poster; el.controls = true; el.playsInline = true; el.muted = true; }
        media.appendChild(el);
        lb.showModal();
        if (b.dataset.video) el.play().catch(function () {});
      };
    });
    document.getElementById("lb-close").onclick = function () { lb.close(); };
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", function () {
      var v = media.querySelector("video"); if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
      media.textContent = "";
    });

    document.querySelectorAll("[data-template]").forEach(function (b) {
      b.onclick = function () {
        document.querySelectorAll("[data-template]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        state.tpl = b.dataset.template; renderTemplate();
      };
    });
    document.querySelectorAll("[data-vp]").forEach(function (b) {
      b.onclick = function () {
        document.querySelectorAll("[data-vp]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        document.getElementById("browser-3d").classList.toggle("is-mobile", b.dataset.vp === "mobile");
      };
    });

    document.getElementById("share-wa").onclick = function () {
      window.open("https://wa.me/?text=" + encodeURIComponent("Explore ACNi — " + location.href), "_blank", "noopener,noreferrer");
    };
    document.getElementById("share-fb").onclick = function () {
      window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(location.href), "_blank", "noopener,noreferrer");
    };

    renderTemplate();
    applyLang("en");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
