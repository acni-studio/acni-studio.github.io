(function () {
  "use strict";

  var cfg = window.ACNI_CONFIG || {};
  var LANG_KEY = "acni_lang";
  var REF_REGEX = /^[A-Za-z0-9]{3,12}$/;
  var REF_TTL_MS = (cfg.referralDays || 30) * 24 * 60 * 60 * 1000;

  var TA = {
    navHome: "முகப்பு",
    navCampaign: "ரீல் முகாம்",
    navThemes: "Themes",
    navStudios: "Productions & Venkat",
    heroCampaignPill: "டிச 28 ரீல் முகாம் · சமூகத்தில் சேருங்கள் →",
    themePreviewLabel: "வண்ண முன்னோட்டம் (70% வெளிர் · 20% அடர் · 10% accent):",
    joinCommunity: "எங்கள் சமூகத்தில் சேருங்கள்",
    shareHeading: "பகிருங்கள் (Share)",
    shareNative: "Share",
    shareCopy: "Copy Link",
    trackerHeading: "சமூக வளர்ச்சி இலக்கு (Member Growth)",
    analyticsHeading: "Website Activity",
    lblVisits: "Campaign Visits",
    lblPlays: "Reel Plays",
    lblCtas: "CTA Clicks",
    analyticsNote: "Website visits, reel plays மற்றும் CTA clicks ஆகியவை சரிபார்க்கப்பட்ட community joins-இல் இருந்து வேறுபட்டவை.",
    studiosTitle: "ACNi Productions, Venkat & Motion Studio",
    studiosLead: "நிறுவனரின் வெளிப்படையான (transparent) லோகோக்கள் மற்றும் புகைப்படங்களை மாற்ற Admin மூலம் பதிவேற்றலாம்.",
    prodDesc: "Cinematic பிராண்ட் கதைசொல்லல், launch ரீல்கள் மற்றும் விஷுவல் தயாரிப்புகள்.",
    themeGridTitle: "மூன்று வண்ண முன்னோட்டங்கள் (நிரந்தர மாற்றம் இல்லை)",
    navStore: "டிஜிட்டல் ஸ்டோர்",
    navPartners: "நம்பகமான கூட்டாளிகள்",
    navPartnersShort: "கூட்டாளிகள்",
    heroTitle: "ஒரே அடையாளம்.<br>வளர நான்கு வழிகள்.",
    heroDesc: "Brand kit, website, digital realty showcase, மற்றும் உங்களுக்கான fitness வழிகாட்டுதல் — எல்லாம் ஒரே இடத்தில்.",
    chat: "WhatsApp-ல் பேசுங்கள்",
    work: "வேலைகளைப் பாருங்கள்",
    showreel: "Showreel இயக்கு",
    pillars: "நான்கு துறைகள். தெளிவான தீர்வுகள்.",
    brandShort: "3D Logo, Logo Animation, Services Poster, Promo Reel.",
    samples: "மாதிரிகளைப் பாருங்கள்",
    webShort: "Mobile website · ஒரே tap-ல் WhatsApp.",
    device: "Device preview",
    realtyShort: "Plot map, project website, showcase video.",
    live: "Live demo",
    fitShort: "பயிற்சி அட்டவணை, உணவு வழிகாட்டுதல், reference video.",
    explore: "விவரம் பாருங்கள்",
    step1: "WhatsApp",
    step2: "விவரம்",
    step3: "sample",
    step4: "மாற்றங்கள்",
    step5: "delivery",
    back: "‹ முகப்பு",
    brandDesc: "3D Logo, Logo Animation, Services Poster, Promo Reel. New Year offer ₹599 — முதல் 10 பேருக்கு.",
    kit1: "3D Logo மாதிரி",
    kit1desc: "Salon emblem காட்சி",
    kit2desc: "4s silent motion மாதிரி",
    kit3: "18s Promo Reel மாதிரி",
    kit3desc: "EN / தமிழ் பதிப்புகள்",
    kit4: "Cafe 4-in-1 காட்சி",
    kit4desc: "₹599 Brand Kit மாதிரி",
    kitCTA: "Kit விவரம் கேளுங்கள்",
    tapSample: "எந்த மாதிரியையும் தட்டி முழுத்திரையில் பாருங்கள்",
    webDesc: "உங்கள் தொழிலுக்கு mobile-ல் அழகாகத் தெரியும் website. வாடிக்கையாளர் ஒரே tap-ல் உங்களை WhatsApp செய்யலாம்.",
    webCTA: "Website பற்றி கேளுங்கள்",
    realtyNote: "எடுத்துக்காட்டு டிஜிட்டல் காட்சிப்படுத்தல் மட்டுமே. அரசு ஒப்புதல்கள் அல்லது நில அளவீடுகள் தனிப்பட்ட முறையில் சரிபார்க்கப்பட்டதாகக் குறிப்பிடவில்லை.",
    realtyCTA: "உங்கள் project-க்கு demo கேளுங்கள்",
    play: "Preview இயக்கு",
    realtyMedia: "Thaiyur digital showcase excerpt · Silent preview",
    fitDesc: "14 ஆண்டு fitness அனுபவத்தின் வழிகாட்டுதல்.",
    fit1: "உங்களுக்கான பயிற்சி அட்டவணை",
    fit2: "உங்களுக்கான உணவு வழிகாட்டுதல்",
    fit3: "பயிற்சி reference video",
    fitIntake: "உங்கள் உயரம், எடை, தினசரி உணவு, வேலை விவரங்களை WhatsApp-ல் private-ஆக அனுப்புங்கள். அதற்கேற்ப plan தயார் செய்வோம்.",
    fitNote: "18 வயதுக்கு மேற்பட்டவர்களுக்கு. இது மருத்துவ சிகிச்சை அல்ல. உடல்நலப் பிரச்சனை, காயம் அல்லது கர்ப்பம் இருந்தால் முதலில் மருத்துவரிடம் கேளுங்கள்.",
    fitCTA: "Fitness பற்றி கேளுங்கள்",
    fitMedia: "Brand logo reveal மட்டுமே · வாடிக்கையாளர் முடிவு அல்லது பயிற்சி வீடியோ அல்ல",
    storeTitle: "கருவிகள், பிளானர்கள் & டிஜிட்டல் பேக்குகள்.",
    storeDesc: "தனிப்பயன் சேவைகளுக்கு WhatsApp பயன்படுத்தவும். தயார் நிலை டிஜிட்டல் கருவிகள் மற்றும் டெம்ப்ளேட்களுக்கு எங்கள் அதிகாரப்பூர்வ storefront-களைப் பாருங்கள்.",
    gumTitle: "டிஜிட்டல் கருவிகள், பிளானர்கள் & டெம்ப்ளேட்கள்",
    gumDesc: "டிஜிட்டல் கருவிகள், பிளானர்கள் மற்றும் டெம்ப்ளேட்களைப் பாருங்கள்.",
    gumCta: "Gumroad-ஐப் பாருங்கள்",
    topTitle: "டிஜிட்டல் தயாரிப்புகள் & பேக்குகள்",
    topDesc: "ACNi டிஜிட்டல் தயாரிப்புகள் மற்றும் பேக்குகளைப் பாருங்கள்.",
    topCta: "Topmate-ஐப் பாருங்கள்",
    storeNote: "விலை மற்றும் checkout விவரங்கள் அந்தந்த storefront-ல் இருக்கும். இவை திட்டமிடல் கருவிகள் மற்றும் டெம்ப்ளேட்கள் மட்டுமே; மருத்துவ, சட்ட அல்லது நிதி ஆலோசனை அல்ல.",
    partnersTitle: "நம்பகமான கூட்டாளர் நெட்வொர்க்",
    partnersLead: "ACNi ஒருங்கிணைக்கும் வெளிப்புற கூட்டாளர் சேவைகள். விசாரணைகள் ACNi WhatsApp மூலம் கையாளப்படும்.",
    eliteService: "கட்டிடக்கலை · கட்டுமானம் · இன்டீரியர்ஸ்",
    eliteScope: "வீட்டுக் கட்டிடக்கலை, சொகுசு இன்டீரியர்ஸ் மற்றும் கூட்டு முயற்சி (JV) மேம்பாடு.",
    eliteCta: "மேற்கோள் / JV விசாரணை",
    sunnyService: "கார்ப்பரேட் நிகழ்வுகள் & மொத்த ஆர்டர்கள்",
    sunnyScope: "ஹைதராபாத் தம் பிரியாணி, கோங்குரா சிறப்பு உணவுகள் மற்றும் மொத்த நிகழ்வு கேட்டரிங்.",
    sunnyCta: "Corporate / Bulk Order விசாரணை",
    partnerDisclosure: "கூட்டாளர் சேவைகள் அந்தந்த நிறுவனங்களால் வழங்கப்படுகின்றன. ACNi விசாரணைகளை ஒருங்கிணைக்கிறது; பரிந்துரைக் கட்டணம் பெறலாம்."
  };

  var EN = {
    navHome: "Home",
    navCampaign: "Campaign",
    navThemes: "Themes",
    navStudios: "Productions & Venkat",
    heroCampaignPill: "Dec 28 Reel Campaign · Join Community →",
    themePreviewLabel: "Visual Theme Preview (70% light · 20% dark · 10% accent):",
    joinCommunity: "Join Our Community",
    shareHeading: "Share This Campaign",
    shareNative: "Share",
    shareCopy: "Copy Link",
    trackerHeading: "Member Growth Tracker",
    analyticsHeading: "Website Activity",
    lblVisits: "Campaign Visits",
    lblPlays: "Reel Plays",
    lblCtas: "CTA Clicks",
    analyticsNote: "Website visits, reel plays and CTA clicks are distinct from verified community joins.",
    studiosTitle: "ACNi Productions, Venkat & Motion Studio",
    studiosLead: "Upload founder-supplied transparent logos and portraits anytime through Admin.",
    prodDesc: "Cinematic brand storytelling, launch reels, and visual production campaigns.",
    themeGridTitle: "Interactive Theme Previews (No Permanent Change)",
    navStore: "Digital Store",
    navPartners: "Trusted Partners",
    navPartnersShort: "Partners",
    heroTitle: "One brand.<br>Four ways to grow.",
    heroDesc: "Brand kits, mobile-first websites, digital realty showcases and personalized fitness guidance — all in one place.",
    chat: "Chat on WhatsApp",
    work: "See our work",
    showreel: "Play showreel",
    pillars: "Four pillars. Built for clarity.",
    brandShort: "3D logo, logo animation, services poster and promo reel.",
    samples: "View samples",
    webShort: "Mobile-first websites. One-tap WhatsApp enquiries.",
    device: "Device preview",
    realtyShort: "Plot maps, project websites and showcase videos.",
    live: "Live demo",
    fitShort: "Workout schedules, food guidance and reference videos.",
    explore: "Explore Fitness",
    step1: "Message us",
    step2: "Send details",
    step3: "Sample",
    step4: "Changes",
    step5: "Delivery",
    back: "‹ Home",
    brandDesc: "3D logo, logo animation, services poster and promo reel. New Year offer ₹599, first 10 customers.",
    kit1: "3D Logo Still",
    kit1desc: "Salon emblem frame",
    kit2desc: "4s silent motion reveal",
    kit3: "18s Promo Reel Sample",
    kit3desc: "EN / தமிழ் language versions",
    kit4: "Cafe 4-in-1 Showcase",
    kit4desc: "₹599 Brand Kit sample",
    kitCTA: "Get kit details",
    tapSample: "Tap any sample to open full preview",
    webDesc: "A website that looks right on a phone. Customers reach you on WhatsApp in one tap.",
    webCTA: "Ask about a website",
    realtyNote: "Illustrative digital visualization only. Maps and layouts shown are not represented as independently certified approvals.",
    realtyCTA: "Request a project demo",
    play: "Play preview",
    realtyMedia: "Thaiyur digital showcase excerpt · Silent preview",
    fitDesc: "Guided by 14 years of fitness experience.",
    fit1: "Personalized workout schedule",
    fit2: "Personalized food guidance",
    fit3: "Exercise reference videos",
    fitIntake: "Share your height, weight, daily food and activity privately on WhatsApp. We prepare your plan around them.",
    fitNote: "For adults (18+). General fitness guidance, not medical treatment. If you have a health condition, injury or pregnancy, check with your doctor first.",
    fitCTA: "Ask about Fitness",
    fitMedia: "Brand logo reveal only · Not a client result or exercise tutorial",
    storeTitle: "Tools, planners & digital packs.",
    storeDesc: "Message us on WhatsApp for custom services. Explore our official external storefronts for ready-to-use digital tools and templates.",
    gumTitle: "Digital tools, planners & templates",
    gumDesc: "Explore digital tools, planners and templates.",
    gumCta: "Explore Gumroad",
    topTitle: "Digital products & packs",
    topDesc: "Browse ACNi digital products and packs.",
    topCta: "Explore Topmate",
    storeNote: "Current pricing and checkout live directly on each storefront. Products are practical planning tools and templates, not professional medical, legal or financial advice.",
    partnersTitle: "Trusted Partner Network",
    partnersLead: "External partner businesses coordinated through ACNi. Enquiries are routed directly through ACNi WhatsApp.",
    eliteService: "Architecture · Builders · Interiors",
    eliteScope: "Turnkey residential architecture, luxury interiors and joint venture development.",
    eliteCta: "Request Quote / JV Enquiry",
    sunnyService: "Corporate Events & Bulk Orders Undertaken",
    sunnyScope: "Hyderabadi Dum Biryani, Gongura Specials and bulk event catering.",
    sunnyCta: "Enquire for Corporate / Bulk Order",
    partnerDisclosure: "Partner services are delivered by the respective businesses. ACNi coordinates enquiries and may receive a referral fee."
  };

  var state = {
    lang: cfg.defaultLang === "en" ? "en" : "ta",
    refCode: ""
  };

  function safeGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function safeDel(k) { try { window.localStorage.removeItem(k); } catch (e) {} }

  function resolveReferralCode() {
    var key = cfg.referralStorageKey || "acni_ref_code";
    var now = Date.now();
    var raw = safeGet(key);

    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed.code === "string" && REF_REGEX.test(parsed.code) && typeof parsed.savedAt === "number" && (now - parsed.savedAt) < REF_TTL_MS) {
          return parsed.code.toUpperCase();
        }
        safeDel(key);
      } catch (e) {
        safeDel(key);
      }
    }

    try {
      var params = new URLSearchParams(window.location.search);
      var candidate = (params.get("ref") || "").trim();
      if (REF_REGEX.test(candidate)) {
        var code = candidate.toUpperCase();
        safeSet(key, JSON.stringify({ code: code, savedAt: now }));
        return code;
      }
    } catch (e) {}

    return "";
  }

  function updateWhatsAppLinks() {
    var phone = cfg.whatsappNumber || "918610080715";
    var msgs = cfg.messages || {};
    var links = document.querySelectorAll("[data-wa]");
    for (var i = 0; i < links.length; i++) {
      var key = links[i].getAttribute("data-wa");
      var base = msgs[key] || msgs.general || "Hi ACNi, I would like to know about your services.";
      var isPartner = key === "partnerElite" || key === "partnerSunny";
      var full = base;
      if (state.refCode) {
        full = base + (isPartner ? "\nSource Ref: " : "\nRef: ") + state.refCode;
      }
      links[i].setAttribute("href", "https://wa.me/" + phone + "?text=" + encodeURIComponent(full));
    }
  }

  function setLanguage(lang) {
    state.lang = lang === "en" ? "en" : "ta";
    var dict = state.lang === "ta" ? TA : EN;
    document.documentElement.lang = state.lang;
    safeSet(LANG_KEY, state.lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, k)) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(dict, k)) el.innerHTML = dict[k];
    });

    document.querySelectorAll("[data-language]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-language") === state.lang));
    });

    var reelBtn = document.getElementById("reel-button");
    if (reelBtn) {
      reelBtn.dataset.video = state.lang === "ta" ? "./assets/kit-3-ta.mp4" : "./assets/kit-3.mp4";
    }

    updateTitle();
  }

  var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-view]"));
  var activeViewId = "home";

  function updateTitle() {
    var activeNav = navLinks.find(function (n) { return n.dataset.view === activeViewId; });
    var label = activeNav ? activeNav.textContent : "";
    document.title = activeViewId === "home" ? "ACNi — Compact Flagship Website" : "ACNi · " + label;
  }

  function showView() {
    var rawHash = (window.location.hash || "").replace("#", "");
    var id = rawHash;
    if (id === "" || id === "top" || id === "services" || id === "main") id = "home";
    if (!pages.some(function (p) { return p.id === id; })) id = "home";

    activeViewId = id;
    pages.forEach(function (p) { p.hidden = p.id !== id; });
    navLinks.forEach(function (a) {
      if (a.dataset.view === id) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    // Pause any playing preview video if leaving modal/route
    var dlg = document.getElementById("media-dialog");
    if (dlg && dlg.open) dlg.close();

    window.scrollTo({ top: 0, behavior: "auto" });

    if (rawHash === "services") {
      var grid = document.getElementById("services");
      if (grid) {
        grid.focus({ preventScroll: true });
      }
    }

    updateTitle();
  }

  function setupFlagsAndLinks() {
    var plotBtn = document.getElementById("plot-demo-btn");
    if (plotBtn) {
      plotBtn.hidden = cfg.SHOW_PLOT_DEMO !== true;
      if (cfg.PLOT_DEMO_URL) plotBtn.href = cfg.PLOT_DEMO_URL;
    }

    var pdfLink = document.getElementById("footer-pdf-link");
    if (pdfLink) {
      pdfLink.hidden = cfg.SHOW_SERVICES_PDF !== true;
      if (cfg.SERVICES_PDF_URL) pdfLink.href = cfg.SERVICES_PDF_URL;
    }

    var gum = document.getElementById("gumroad-link");
    var top = document.getElementById("topmate-link");
    if (gum && cfg.store && cfg.store.gumroadUrl) gum.href = cfg.store.gumroadUrl;
    if (top && cfg.store && cfg.store.topmateUrl) top.href = cfg.store.topmateUrl;

    var insta = document.getElementById("footer-insta");
    var fb = document.getElementById("footer-fb");
    var yt = document.getElementById("footer-yt");
    if (insta && cfg.socials && cfg.socials.instagram) insta.href = cfg.socials.instagram;
    if (fb && cfg.socials && cfg.socials.facebook) fb.href = cfg.socials.facebook;
    if (yt && cfg.socials && cfg.socials.youtube) yt.href = cfg.socials.youtube;

    var phone = document.getElementById("footer-phone");
    if (phone) {
      phone.textContent = cfg.phoneDisplay || "+91 86100 80715";
      phone.href = cfg.phoneHref || "tel:+918610080715";
    }
    var email = document.getElementById("footer-email");
    if (email) {
      var addr = cfg.email || "ACNi.realestate@gmail.com";
      email.textContent = addr;
      email.href = "mailto:" + addr;
    }
  }

  function setupDeviceToggle() {
    var btns = document.querySelectorAll("[data-device]");
    var frame = document.getElementById("device-frame");
    var label = document.getElementById("device-label");
    if (!btns.length || !frame) return;

    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var mode = b.getAttribute("data-device");
        btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        frame.classList.toggle("mobile", mode === "mobile");
        if (label) label.textContent = (mode === "mobile" ? "Mobile" : "Desktop") + " view · Marigold Bakehouse";
      });
    });
  }

  function setupDialog() {
    var dlg = document.getElementById("media-dialog");
    var media = document.getElementById("dialog-media");
    var cap = document.getElementById("dialog-caption");
    var closeBtn = document.getElementById("close-dialog");
    if (!dlg || !media) return;
    var opener = null;

    document.querySelectorAll("[data-video], [data-image]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        opener = btn;
        var isVid = Boolean(btn.dataset.video);
        var caption = state.lang === "ta"
          ? (btn.dataset.captionTa || btn.dataset.captionEn || "")
          : (btn.dataset.captionEn || btn.dataset.captionTa || "");
        if (cap) cap.textContent = caption;

        var el = document.createElement(isVid ? "video" : "img");
        el.src = isVid ? btn.dataset.video : btn.dataset.image;
        if (isVid) {
          if (btn.dataset.poster) el.poster = btn.dataset.poster;
          el.controls = true;
          el.playsInline = true;
          el.muted = true;
          el.preload = "metadata";
        } else {
          el.alt = caption || "Sample";
        }

        media.textContent = "";
        media.appendChild(el);
        dlg.showModal();
        if (isVid) {
          var p = el.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () {
      var v = media.querySelector("video");
      if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
      media.textContent = "";
      if (opener && typeof opener.focus === "function") opener.focus();
    });
  }

  function init() {
    var savedLang = safeGet(LANG_KEY);
    if (savedLang === "en" || savedLang === "ta") state.lang = savedLang;
    state.refCode = resolveReferralCode();

    setupFlagsAndLinks();
    setupDeviceToggle();
    setupDialog();

    document.querySelectorAll("[data-language]").forEach(function (b) {
      b.addEventListener("click", function () { setLanguage(b.getAttribute("data-language")); });
    });

    window.addEventListener("hashchange", showView);

    setLanguage(state.lang);
    updateWhatsAppLinks();
    showView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
