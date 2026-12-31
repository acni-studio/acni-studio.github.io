(function () {
  "use strict";

  var VALID_VIEWS = ["home", "services", "showcase", "productions", "store", "partners", "careers"];
  var NY_BADGE_EXPIRES_MS = Date.parse("2027-01-03T23:59:59+05:30");

  var I18N = {
    en: {
      navHome: "Home", navServices: "Services", navWork: "Showcase", navProd: "Productions",
      navStore: "Store", navPartners: "Partners", navCareers: "Careers",
      navCareersFull: "Careers & Opportunities",
      heroTitle: '<span class="t-ink">One brand.</span><span class="t-spec">Global standard.</span>',
      heroSub: "Business websites, real estate promoter landing pages, 3D logos, cinematic promo videos and full-spectrum digital marketing.",
      heroWa: "Book Consultation", heroExplore: "View Showcase →",
      qsSvc: "Web, 3D & Marketing", qsWork: "3D Logos & Reveals", qsPart: "Trusted Network", qsCar: "40% Partner Program",
      svcTitle: "What we craft for ambitious brands.", svcHint: "Direct consultation via WhatsApp",
      s1: "Business Websites", s1d: "Mobile-first, conversion-ready websites built to impress on every screen.",
      s2: "Real Estate Promoter Landing Pages", s2d: "Plot maps, aerial project presentations & direct buyer inquiry flows.",
      s3: "3D Logos", s3d: "Signature metallic, chrome & sculptural 3D brand emblems crafted from scratch.",
      s4: "Cinematic Promo Videos", s4d: "Vertical 9:16 launch reels, 3D logo reveals & high-impact brand promos.",
      s5: "All Kinds of Digital Marketing", s5d: "Targeted social campaigns, creative ad production & WhatsApp-first growth strategy across India, Dubai, Singapore, Malaysia & UK.",
      workTitle: "3D Logos & Promo Showcase.", tapCat: "Tap a category to expand",
      catReveals: "3D Logo Reveals & Promo Motion", catRevealsD: "ACNi Fitness · ACNi Preview · Paavai Venkat",
      catRefs: "Logo References & Brand Marks", catRefsD: "The First Shine",
      workCta: "Request Custom Quote on WhatsApp",
      prodChip: "FEATURE FILM",
      prodFilmTitle: "Upcoming Feature Film — நானும் நானும்",
      prodRelease: "Theatrical Release Expected — Summer 2027",
      prodNote: "An original theatrical production from ACNi Productions. Official teaser and release updates will be announced on our channels.",
      storeHeading: "Digital Store", storeSub: "Tools, planners & digital packs available for daily use.",
      gumDesc: "Instant-download planners, trackers & digital templates.", topDesc: "Curated ACNi digital packs & resources.",
      eliteDesc: "Turnkey residential architecture, luxury interiors & joint venture development.", eliteCta: "Request Quote / JV Enquiry",
      sunnyDesc: "Undertaking Corporate Bulk Orders.", sunnyCta: "Corporate Bulk Order Enquiry",
      partnerDisclosure: "Partner services are delivered by the respective businesses. ACNi coordinates enquiries and may receive a referral fee."
    },
    ta: {
      navHome: "முகப்பு", navServices: "சேவைகள்", navWork: "Showcase", navProd: "Productions",
      navStore: "ஸ்டோர்", navPartners: "கூட்டாளிகள்", navCareers: "வாய்ப்புகள்",
      navCareersFull: "Careers & Partner Opportunity",
      heroTitle: '<span class="t-ink">ஒரே அடையாளம்.</span><span class="t-spec">உலகத் தரம்.</span>',
      heroSub: "Business websites, real estate promoter landing pages, 3D logos, cinematic promo videos மற்றும் அனைத்து வகை டிஜிட்டல் மார்க்கெட்டிங்.",
      heroWa: "ஆலோசனை பெறவும்", heroExplore: "Showcase பார்க்கவும் →",
      qsSvc: "Web, 3D & Marketing", qsWork: "3D Logos & Reveals", qsPart: "நம்பகமான கூட்டாளிகள்", qsCar: "40% பார்ட்னர் வாய்ப்பு",
      svcTitle: "உங்கள் தொழிலுக்கான முக்கிய சேவைகள்.", svcHint: "WhatsApp மூலம் நேரடி ஆலோசனை",
      s1: "Business Websites", s1d: "Mobile-first, வாடிக்கையாளர்களை உடனே WhatsApp-ல் இணைக்கும் இணையதளங்கள்.",
      s2: "Real Estate Promoter Landing Pages", s2d: "Plot map, aerial project காட்சி & நேரடி வாங்குபவர் விசாரணைகள்.",
      s3: "3D Logos", s3d: "பிரத்யேக metallic, chrome & sculptural 3D பிராண்ட் லோகோக்கள்.",
      s4: "Cinematic Promo Videos", s4d: "9:16 launch ரீல்கள், 3D logo reveal & பிராண்ட் promo வீடியோக்கள்.",
      s5: "All Kinds of Digital Marketing", s5d: "India, Dubai, Singapore, Malaysia & UK முழுவதும் targeted campaigns & creative ads.",
      workTitle: "3D Logos & Promo Showcase.", tapCat: "பார்க்க category-ஐ தட்டவும்",
      catReveals: "3D Logo Reveals & Promo Motion", catRevealsD: "ACNi Fitness · ACNi Preview · Paavai Venkat",
      catRefs: "Logo References & Brand Marks", catRefsD: "The First Shine",
      workCta: "WhatsApp-ல் தனிப்பயன் Quote கேளுங்கள்",
      prodChip: "வரவிருக்கும் திரைப்படம்",
      prodFilmTitle: "Upcoming Feature Film — நானும் நானும்",
      prodRelease: "Theatrical Release Expected — Summer 2027",
      prodNote: "ACNi Productions வழங்கும் புதிய திரைப்படம். டீஸர் மற்றும் வெளியீட்டு அறிவிப்புகள் விரைவில் அதிகாரப்பூர்வ தளங்களில் வெளியிடப்படும்.",
      storeHeading: "டிஜிட்டல் ஸ்டோர்", storeSub: "தினசரி பயன்பாட்டுக்கான tools, planners & digital packs.",
      gumDesc: "உடனடி download planners, trackers & digital templates.", topDesc: "தேர்ந்தெடுக்கப்பட்ட ACNi digital packs & resources.",
      eliteDesc: "வீட்டுக் கட்டிடக்கலை, சொகுசு இன்டீரியர்ஸ் & JV மேம்பாடு.", eliteCta: "மேற்கோள் / JV விசாரணை",
      sunnyDesc: "Undertaking Corporate Bulk Orders.", sunnyCta: "கார்ப்பரேட் பல்க் ஆர்டர் விசாரணை",
      partnerDisclosure: "கூட்டாளர் சேவைகள் அந்தந்த நிறுவனங்களால் வழங்கப்படுகின்றன. ACNi விசாரணைகளை ஒருங்கிணைக்கிறது; பரிந்துரைக் கட்டணம் பெறலாம்."
    }
  };

  var CAREER_I18N = {
    en: {
      heading: "Careers & Opportunities",
      sub: "TIME = MONEY · Make every second count.",
      m1Title: "Your Partner Commission",
      m1Desc: "On every completed eligible service payment from clients you refer.",
      m2Title: "Fast Payout",
      m2Desc: "Paid within 24 hours after work completion & full client payment receipt.",
      m3Title: "Investment to Start",
      m3Desc: "No joining fee. No technical experience needed — just your time & interest.",
      whatTitle: "What Do You Need to Do?",
      st1t: "Understand Our Services",
      st1d: "Explore this website to see our core offerings: Business Websites, 3D Logos, Branding & Cinematic Promo Videos.",
      st2t: "Introduce Clients With Permission",
      st2d: "Whenever someone needs a website, logo, branding or promo video, introduce them to ACNi with their consent. We handle the rest.",
      whyTitle: "What You Gain & Learn",
      b1: "Start immediately with zero personal investment — only your mobile & internet.",
      b2: "Practical guidance on free digital tools from Google, Meta & official platforms.",
      b3: "Real clients. Real services. Real commission. When you grow, we grow together.",
      b4: "Open to students, homemakers, freelancers & aspiring entrepreneurs.",
      ctaPrimary: "Become an ACNi Partner",
      ctaGroup: "Join Official WhatsApp Group ↗",
      dlLabel: "Optional Public Welcome Letters (PDF):",
      restrictedNote: "Note: Only the public Welcome Letters are listed here. Private quotation brochures, confidential commission guides, and formal partner agreements are restricted and shared privately after onboarding / via direct DM."
    },
    ta: {
      heading: "புதிய வாய்ப்பு, புதிய அடையாளம்.",
      sub: "TIME = MONEY · நேரத்தை ஒதுக்குங்கள். வருமான வாய்ப்பை உருவாக்குங்கள்.",
      m1Title: "உங்களுக்கான பார்ட்னர் கமிஷன்",
      m1Desc: "நீங்கள் அறிமுகப்படுத்தும் வாடிக்கையாளர்களின் தகுதியான சேவை முழுப் பணம் கிடைத்த பிறகு.",
      m2Title: "24 மணி நேரத்தில் பேமெண்ட்",
      m2Desc: "வேலை முடிந்து முழுக் கட்டணம் கிடைத்த 24 மணி நேரத்துக்குள் உங்கள் Account-க்கு.",
      m3Title: "முதலீடு தேவையில்லை",
      m3Desc: "சேர்வதற்கு கட்டணம் இல்லை. முன் அனுபவமும் தேவையில்லை — நேரமும் ஆர்வமும் போதும்.",
      whatTitle: "நீங்கள் என்ன செய்ய வேண்டும்?",
      st1t: "எங்கள் சேவைகளைப் புரிந்துகொள்ளுங்கள்",
      st1d: "இந்த website-ல் உள்ள Business Websites, 3D Logos, Branding, Promo Videos சேவைகளைத் தெரிந்துகொள்ளுங்கள்.",
      st2t: "அனுமதியுடன் அறிமுகப்படுத்துங்கள்",
      st2d: "சேவை தேவைப்படுபவர்களை அவர்களின் அனுமதியோடு ACNi-க்கு அறிமுகப்படுத்துங்கள். மீதியை நாங்கள் பார்த்துக்கொள்கிறோம்.",
      whyTitle: "உங்களுக்குக் கிடைப்பது",
      b1: "பண முதலீடு இல்லாமல் mobile & internet மூலம் உடனே தொடங்கலாம்.",
      b2: "Google, Meta போன்ற அதிகாரப்பூர்வ தளங்களின் இலவச டிஜிட்டல் கருவிகளைக் கற்றுக்கொள்ள வழிகாட்டுதல்.",
      b3: "Real clients. Real services. Real commission. நீங்கள் வளர்ந்தால் நாங்களும் வளர்வோம்.",
      b4: "மாணவர்கள், இல்லத்தரசிகள், freelancers மற்றும் தொழில் தொடங்க விரும்பும் அனைவருக்கும்.",
      ctaPrimary: "ACNi பார்ட்னராக இணையுங்கள்",
      ctaGroup: "Official WhatsApp Group-ல் சேரவும் ↗",
      dlLabel: "விருப்பம் இருந்தால் Public Welcome Letters (PDF):",
      restrictedNote: "குறிப்பு: Public Welcome Letters மட்டுமே இங்கே உள்ளன. தனிப்பட்ட quotation brochures, confidential commission guides மற்றும் partner agreements அனைத்தும் பாதுகாக்கப்பட்டவை — onboarding / DM மூலம் தனியாகப் பகிரப்படும்."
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
    partnerElite: "Hi ACNi, I would like to enquire about elite Space Concepts — Architecture / Builders / Interiors. Ref: ACNI-WEB-ELITE",
    partnerSunny: "Hi ACNi, I would like to enquire about Sunny Hyderabad Biryani — corporate bulk order. Ref: ACNI-WEB-SUNNY",
    partnerJoin: "Hi ACNi, I would like to become an ACNi Business Partner (40% commission program). Please share the next steps."
  };

  var state = { lang: "en", careerLang: "en", tpl: "studio", view: "home" };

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

  function applyCareerLang(lang) {
    state.careerLang = lang === "ta" ? "ta" : "en";
    var d = CAREER_I18N[state.careerLang];
    document.querySelectorAll("[data-career]").forEach(function (el) {
      var k = el.getAttribute("data-career");
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll("[data-career-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-career-lang") === state.careerLang));
    });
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
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = state.lang === "en" ? "தமிழ்" : "EN";
    applyCareerLang(state.lang);
  }

  function updateModeBtn() {
    var dark = document.documentElement.getAttribute("data-mode") === "dark";
    var btn = document.getElementById("mode-toggle");
    var lbl = document.getElementById("mode-label");
    if (btn) btn.setAttribute("aria-pressed", String(dark));
    if (lbl) lbl.textContent = dark ? "Light" : "Dark";
  }

  function showView(viewName, updateHash) {
    var next = VALID_VIEWS.indexOf(viewName) >= 0 ? viewName : "home";
    state.view = next;
    document.querySelectorAll("[data-view]").forEach(function (sec) {
      var active = sec.getAttribute("data-view") === next;
      sec.hidden = !active;
      sec.classList.toggle("is-active", active);
    });
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      var active = link.getAttribute("data-nav") === next;
      link.classList.toggle("is-current", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (updateHash) {
      var targetHash = next === "home" ? "#home" : "#" + next;
      if (location.hash !== targetHash) history.pushState(null, "", targetHash);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function viewFromHash() {
    var h = (location.hash || "").replace(/^#/, "").trim().toLowerCase();
    if (!h || h === "top" || h === "home") return "home";
    return VALID_VIEWS.indexOf(h) >= 0 ? h : "home";
  }

  function initNewYearBadge() {
    var badge = document.getElementById("ny-badge");
    var closeBtn = document.getElementById("ny-close");
    if (!badge) return;
    var dismissed = false;
    try { dismissed = sessionStorage.getItem("acni_ny2027_dismissed") === "1"; } catch (e) {}
    if (!dismissed && Date.now() <= NY_BADGE_EXPIRES_MS) {
      badge.hidden = false;
      document.documentElement.classList.add("has-ny-badge");
    }
    if (closeBtn) {
      closeBtn.onclick = function () {
        badge.hidden = true;
        document.documentElement.classList.remove("has-ny-badge");
        try { sessionStorage.setItem("acni_ny2027_dismissed", "1"); } catch (e) {}
      };
    }
  }

  function init() {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = "https://wa.me/918610080715?text=" + encodeURIComponent(WA_MSGS[a.getAttribute("data-wa")] || WA_MSGS.general);
    });

    // Global & Careers language toggles
    document.getElementById("lang-toggle").onclick = function () { applyLang(state.lang === "en" ? "ta" : "en"); };
    document.querySelectorAll("[data-career-lang]").forEach(function (b) {
      b.onclick = function () { applyCareerLang(b.getAttribute("data-career-lang")); };
    });

    // Dark Mode default + persistent toggle
    updateModeBtn();
    document.getElementById("mode-toggle").onclick = function () {
      var next = document.documentElement.getAttribute("data-mode") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-mode", next);
      try { localStorage.setItem("acni_mode", next); } catch (e) {}
      updateModeBtn();
    };

    // Mobile drawer
    var mBtn = document.getElementById("mobile-menu-btn");
    var mDrawer = document.getElementById("mobile-drawer");
    if (mBtn && mDrawer) {
      mBtn.onclick = function () {
        var o = mDrawer.hidden;
        mDrawer.hidden = !o;
        mBtn.setAttribute("aria-expanded", String(o));
      };
    }

    // Selected-section navigation
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        showView(link.getAttribute("data-nav"), true);
        if (mDrawer && mBtn) {
          mDrawer.hidden = true;
          mBtn.setAttribute("aria-expanded", "false");
        }
      });
    });
    window.addEventListener("hashchange", function () { showView(viewFromHash(), false); });
    window.addEventListener("popstate", function () { showView(viewFromHash(), false); });

    // Showcase collapsible categories (collapsed by default)
    document.querySelectorAll(".cat-toggle").forEach(function (btn) {
      btn.onclick = function () {
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (!panel) return;
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
      };
    });

    // Service modals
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

    // Lightbox modal (lazy-loads video only when tapped)
    var lb = document.getElementById("lightbox");
    var media = document.getElementById("lb-media");
    var cap = document.getElementById("lb-cap");
    document.querySelectorAll("[data-video],[data-image]").forEach(function (b) {
      b.onclick = function () {
        cap.textContent = b.dataset.caption || "";
        media.textContent = "";
        var el = document.createElement(b.dataset.video ? "video" : "img");
        el.src = b.dataset.video || b.dataset.image;
        if (b.dataset.video) {
          if (b.dataset.poster) el.poster = b.dataset.poster;
          el.controls = true; el.playsInline = true; el.muted = true; el.preload = "metadata";
        }
        media.appendChild(el);
        lb.showModal();
        if (b.dataset.video) el.play().catch(function () {});
      };
    });
    document.getElementById("lb-close").onclick = function () { lb.close(); };
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", function () {
      var v = media.querySelector("video");
      if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
      media.textContent = "";
    });

    // Website template preview toggles
    document.querySelectorAll("[data-template]").forEach(function (b) {
      b.onclick = function () {
        document.querySelectorAll("[data-template]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        state.tpl = b.dataset.template;
        renderTemplate();
      };
    });
    document.querySelectorAll("[data-vp]").forEach(function (b) {
      b.onclick = function () {
        document.querySelectorAll("[data-vp]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        document.getElementById("browser-3d").classList.toggle("is-mobile", b.dataset.vp === "mobile");
      };
    });

    // Social share buttons
    document.getElementById("share-wa").onclick = function () {
      window.open("https://wa.me/?text=" + encodeURIComponent("Explore ACNi — " + location.origin + "/"), "_blank", "noopener,noreferrer");
    };
    document.getElementById("share-fb").onclick = function () {
      window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(location.origin + "/"), "_blank", "noopener,noreferrer");
    };

    renderTemplate();
    applyLang("en");
    showView(viewFromHash(), false);
    initNewYearBadge();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
