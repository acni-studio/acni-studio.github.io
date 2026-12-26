(function () {
  "use strict";

  var cfg = window.ACNI_CONFIG || {};
  var LANG_STORAGE_KEY = "acni_lang";
  var REF_REGEX = /^[A-Za-z0-9]{3,12}$/;
  var REF_TTL_MS = (cfg.referralDays || 30) * 24 * 60 * 60 * 1000;

  var I18N = {
    ta: {
      pageTitle: "ACNi — Brand Kit, Websites, Realty, Fitness & Digital Store",
      skipLink: "முக்கிய பகுதிக்குச் செல்லவும்",
      navServices: "சேவைகள்",
      navStore: "டிஜிட்டல் ஸ்டோர்",
      navPartners: "நம்பகமான கூட்டாளிகள்",
      navPartnersShort: "கூட்டாளிகள்",
      backHome: "← ACNi-க்குத் திரும்பவும்",
      partnersTitle: "நம்பகமான கூட்டாளர் நெட்வொர்க்",
      partnersLead: "ACNi ஒருங்கிணைக்கும் வெளிப்புற கூட்டாளர் சேவைகள். விசாரணைகள் நேரடியாக ACNi WhatsApp மூலம் கையாளப்படும்.",
      eliteService: "கட்டிடக்கலை · கட்டுமானம் · இன்டீரியர்ஸ்",
      eliteScope: "வீட்டுக் கட்டிடக்கலை, சொகுசு இன்டீரியர்ஸ் மற்றும் கூட்டு முயற்சி (JV) மேம்பாடு.",
      eliteCta: "மேற்கோள் / JV விசாரணை",
      sunnyService: "கார்ப்பரேட் நிகழ்வுகள் & மொத்த ஆர்டர்கள்",
      sunnyScope: "ஹைதராபாத் தம் பிரியாணி, கோங்குரா சிறப்பு உணவுகள் மற்றும் மொத்த நிகழ்வு கேட்டரிங்.",
      sunnyCta: "Corporate / Bulk Order விசாரணை",
      partnerDisclosure: "கூட்டாளர் சேவைகள் அந்தந்த நிறுவனங்களால் வழங்கப்படுகின்றன. ACNi விசாரணைகளை ஒருங்கிணைக்கிறது; பரிந்துரைக் கட்டணம் பெறலாம்.",
      heroTitle: "ஒரே அடையாளம். வளர நான்கு வழிகள்.",
      heroSub: "Brand kit, website, digital realty showcase, மற்றும் உங்களுக்கான fitness வழிகாட்டுதல் — எல்லாம் ஒரே இடத்தில்.",
      heroCtaWa: "WhatsApp-ல் பேசுங்கள்",
      heroCtaWork: "வேலைகளைப் பாருங்கள்",
      heroBadge: "Silent Showcase",
      playShowreel: "Showreel இயக்கு",
      pauseShowreel: "நிறுத்து",
      bentoTitle: "நான்கு துறைகள். தெளிவான தீர்வுகள்.",
      bentoLead: "தொழில் வளர்ச்சி, டிஜிட்டல் அடையாளம், ரியல் எஸ்டேட் காட்சிப்படுத்தல் மற்றும் உங்களுக்கான fitness வழிகாட்டுதல்.",
      bentoMotionDesc: "3D Logo, Logo Animation, Services Poster, Promo Reel. New Year offer ₹599 — முதல் 10 பேருக்கு.",
      bentoWebEyebrow: "Digital Presence",
      viewSamples: "மாதிரிகளைப் பாருங்கள் →",
      tryPreview: "Device preview பாருங்கள் →",
      viewPreview: "காட்சிப்படுத்தலைப் பாருங்கள் →",
      exploreFitness: "விவரம் பாருங்கள் →",
      kitCta: "Kit விவரம் கேளுங்கள்",
      tapToExpand: "எந்த மாதிரியையும் தட்டி முழுத்திரையில் பாருங்கள்",
      websitesBody: "உங்கள் தொழிலுக்கு mobile-ல் அழகாகத் தெரியும் website. வாடிக்கையாளர் ஒரே tap-ல் உங்களை WhatsApp செய்யலாம்.",
      websitesCta: "Website பற்றி கேளுங்கள்",
      realtyBody: "Plot map, project website, showcase video.",
      realtyNote: "எடுத்துக்காட்டு டிஜிட்டல் காட்சிப்படுத்தல் மட்டுமே. அரசு ஒப்புதல்கள் அல்லது நில அளவீடுகள் தனிப்பட்ட முறையில் சரிபார்க்கப்பட்டதாகக் குறிப்பிடவில்லை.",
      realtyCta: "உங்கள் project-க்கு demo கேளுங்கள்",
      realtyCaption: "Thaiyur digital showcase excerpt · Silent preview",
      fitnessLead: "14 ஆண்டு fitness அனுபவத்தின் வழிகாட்டுதல்.",
      fitnessItem1: "உங்களுக்கான பயிற்சி அட்டவணை",
      fitnessItem2: "உங்களுக்கான உணவு வழிகாட்டுதல்",
      fitnessItem3: "பயிற்சி reference video",
      fitnessHow: "உங்கள் உயரம், எடை, தினசரி உணவு, வேலை விவரங்களை WhatsApp-ல் private-ஆக அனுப்புங்கள். அதற்கேற்ப plan தயார் செய்வோம்.",
      fitnessSmall: "18 வயதுக்கு மேற்பட்டவர்களுக்கு. இது மருத்துவ சிகிச்சை அல்ல. உடல்நலப் பிரச்சனை, காயம் அல்லது கர்ப்பம் இருந்தால் முதலில் மருத்துவரிடம் கேளுங்கள்.",
      fitnessCta: "Fitness பற்றி கேளுங்கள்",
      brandRevealBadge: "Brand Reveal",
      fitnessCaption: "Brand logo reveal மட்டுமே · வாடிக்கையாளர் முடிவு அல்லது பயிற்சி வீடியோ அல்ல",
      storeEyebrow: "டிஜிட்டல் ஸ்டோர்",
      storeTitle: "கருவிகள், பிளானர்கள் & டிஜிட்டல் பேக்குகள்.",
      storeLead: "தனிப்பயன் சேவைகளுக்கு WhatsApp பயன்படுத்தவும். தயார் நிலை டிஜிட்டல் கருவிகள் மற்றும் டெம்ப்ளேட்களுக்கு எங்கள் அதிகாரப்பூர்வ storefront-களைப் பாருங்கள்.",
      externalStoreBadge: "வெளி Storefront",
      gumroadTitle: "டிஜிட்டல் கருவிகள், பிளானர்கள் & டெம்ப்ளேட்கள்",
      gumroadDesc: "டிஜிட்டல் கருவிகள், பிளானர்கள் மற்றும் டெம்ப்ளேட்களைப் பாருங்கள்.",
      gumroadCta: "Gumroad-ஐப் பாருங்கள்",
      topmateTitle: "டிஜிட்டல் தயாரிப்புகள் & பேக்குகள்",
      topmateDesc: "ACNi டிஜிட்டல் தயாரிப்புகள் மற்றும் பேக்குகளைப் பாருங்கள்.",
      topmateCta: "Topmate-ஐப் பாருங்கள்",
      storeDisclaimer: "விலை மற்றும் checkout விவரங்கள் அந்தந்த storefront-ல் இருக்கும். இவை திட்டமிடல் கருவிகள் மற்றும் டெம்ப்ளேட்கள் மட்டுமே; மருத்துவ, சட்ட அல்லது நிதி ஆலோசனை அல்ல.",
      step1: "WhatsApp செய்யுங்கள்",
      step2: "விவரம் அனுப்புங்கள்",
      step3: "sample",
      step4: "மாற்றங்கள்",
      step5: "delivery",
      brochureCta: "Services Summary (PDF)",
      stickyWa: "WhatsApp-ல் பேசுங்கள்",
      previewDesktop: "Desktop view · Marigold Bakehouse",
      previewMobile: "Mobile view · Marigold Bakehouse",
      silentNote: "Silent preview · Audio இல்லை",
      imageNote: "Sample image preview"
    },
    en: {
      pageTitle: "ACNi — Brand Kit, Websites, Realty, Fitness & Digital Store",
      skipLink: "Skip to main content",
      navServices: "Services",
      navStore: "Digital Store",
      navPartners: "Trusted Partners",
      navPartnersShort: "Partners",
      backHome: "← Back to ACNi",
      partnersTitle: "Trusted Partner Network",
      partnersLead: "External partner businesses coordinated through ACNi. Enquiries are routed directly through ACNi WhatsApp.",
      eliteService: "Architecture · Builders · Interiors",
      eliteScope: "Turnkey residential architecture, luxury interiors and joint venture development.",
      eliteCta: "Request Quote / JV Enquiry",
      sunnyService: "Corporate Events & Bulk Orders Undertaken",
      sunnyScope: "Hyderabadi Dum Biryani, Gongura Specials and bulk event catering.",
      sunnyCta: "Enquire for Corporate / Bulk Order",
      partnerDisclosure: "Partner services are delivered by the respective businesses. ACNi coordinates enquiries and may receive a referral fee.",
      heroTitle: "One brand. Four ways to grow.",
      heroSub: "Brand kits, mobile-first websites, digital realty showcases and personalized fitness guidance — all in one place.",
      heroCtaWa: "Chat on WhatsApp",
      heroCtaWork: "See our work",
      heroBadge: "Silent Showcase",
      playShowreel: "Play showreel",
      pauseShowreel: "Pause",
      bentoTitle: "Four pillars. Built for clarity.",
      bentoLead: "Brand identity, conversion-ready websites, digital property presentation and personalized fitness guidance.",
      bentoMotionDesc: "3D logo, logo animation, services poster and promo reel. New Year offer ₹599, first 10 customers.",
      bentoWebEyebrow: "Digital Presence",
      viewSamples: "View samples →",
      tryPreview: "Try device preview →",
      viewPreview: "View preview →",
      exploreFitness: "Explore Fitness →",
      kitCta: "Get kit details",
      tapToExpand: "Tap any sample to open full preview",
      websitesBody: "A website that looks right on a phone. Customers reach you on WhatsApp in one tap.",
      websitesCta: "Ask about a website",
      realtyBody: "Plot maps, project websites and showcase videos.",
      realtyNote: "Illustrative digital visualization only. Maps and layouts shown are not represented as independently certified approvals.",
      realtyCta: "Request a project demo",
      realtyCaption: "Thaiyur digital showcase excerpt · Silent preview",
      fitnessLead: "Guided by 14 years of fitness experience.",
      fitnessItem1: "Personalized workout schedule",
      fitnessItem2: "Personalized food guidance",
      fitnessItem3: "Exercise reference videos",
      fitnessHow: "Share your height, weight, daily food and activity privately on WhatsApp. We prepare your plan around them.",
      fitnessSmall: "For adults (18+). General fitness guidance, not medical treatment. If you have a health condition, injury or pregnancy, check with your doctor first.",
      fitnessCta: "Ask about Fitness",
      brandRevealBadge: "Brand Reveal",
      fitnessCaption: "Brand logo reveal only · Not a client result or exercise tutorial",
      storeEyebrow: "Digital Store",
      storeTitle: "Tools, planners & digital packs.",
      storeLead: "Message us on WhatsApp for custom services. Explore our official external storefronts for ready-to-use digital tools and templates.",
      externalStoreBadge: "External Store",
      gumroadTitle: "Digital tools, planners & templates",
      gumroadDesc: "Explore digital tools, planners and templates.",
      gumroadCta: "Explore Gumroad",
      topmateTitle: "Digital products & packs",
      topmateDesc: "Browse ACNi digital products and packs.",
      topmateCta: "Explore Topmate",
      storeDisclaimer: "Current pricing and checkout live directly on each storefront. Products are practical planning tools and templates, not professional medical, legal or financial advice.",
      step1: "Message us",
      step2: "Send details",
      step3: "Sample",
      step4: "Changes",
      step5: "Delivery",
      brochureCta: "Services Summary (PDF)",
      stickyWa: "Chat on WhatsApp",
      previewDesktop: "Desktop view · Marigold Bakehouse",
      previewMobile: "Mobile view · Marigold Bakehouse",
      silentNote: "Silent preview · No audio",
      imageNote: "Sample image preview"
    }
  };

  var state = {
    lang: cfg.defaultLang === "en" ? "en" : "ta",
    preview: "desktop",
    refCode: "",
    kit3Lang: cfg.defaultLang === "en" ? "en" : "ta",
    lastFocused: null
  };

  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeStorageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }

  function safeStorageRemove(key) {
    try { window.localStorage.removeItem(key); } catch (e) {}
  }

  function resolveReferralCode() {
    var key = cfg.referralStorageKey || "acni_ref_code";
    var now = Date.now();
    var existing = "";
    var raw = safeStorageGet(key);

    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (
          parsed &&
          typeof parsed.code === "string" &&
          REF_REGEX.test(parsed.code) &&
          typeof parsed.savedAt === "number" &&
          now - parsed.savedAt < REF_TTL_MS
        ) {
          existing = parsed.code.toUpperCase();
        } else {
          safeStorageRemove(key);
        }
      } catch (e) {
        safeStorageRemove(key);
      }
    }

    if (existing) return existing;

    try {
      var params = new URLSearchParams(window.location.search);
      var candidate = (params.get("ref") || "").trim();
      if (REF_REGEX.test(candidate)) {
        var code = candidate.toUpperCase();
        safeStorageSet(key, JSON.stringify({ code: code, savedAt: now }));
        return code;
      }
    } catch (e) {}

    return "";
  }

  function buildWhatsAppUrl(messageKey) {
    var phone = cfg.whatsappNumber || "918610080715";
    var baseMsg = (cfg.messages && cfg.messages[messageKey]) ||
      (cfg.messages && cfg.messages.general) ||
      "Hi ACNi, I would like to know about your services.";
    var isPartnerMsg = messageKey === "partnerElite" || messageKey === "partnerSunny";
    var fullMsg = baseMsg;
    if (state.refCode) {
      fullMsg = baseMsg + (isPartnerMsg ? "\nSource Ref: " : "\nRef: ") + state.refCode;
    }
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(fullMsg);
  }

  function updateWhatsAppLinks() {
    var links = document.querySelectorAll("[data-wa]");
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute("href", buildWhatsAppUrl(links[i].getAttribute("data-wa")));
    }
  }

  function createSvg(type) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    if (type === "pause") {
      var r1 = document.createElementNS(ns, "rect");
      r1.setAttribute("x", "6"); r1.setAttribute("y", "4"); r1.setAttribute("width", "4"); r1.setAttribute("height", "16");
      var r2 = document.createElementNS(ns, "rect");
      r2.setAttribute("x", "14"); r2.setAttribute("y", "4"); r2.setAttribute("width", "4"); r2.setAttribute("height", "16");
      svg.appendChild(r1); svg.appendChild(r2);
    } else if (type === "expand") {
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      var p1 = document.createElementNS(ns, "polyline");
      p1.setAttribute("points", "15 3 21 3 21 9");
      var p2 = document.createElementNS(ns, "polyline");
      p2.setAttribute("points", "9 21 3 21 3 15");
      var l1 = document.createElementNS(ns, "line");
      l1.setAttribute("x1", "21"); l1.setAttribute("y1", "3"); l1.setAttribute("x2", "14"); l1.setAttribute("y2", "10");
      var l2 = document.createElementNS(ns, "line");
      l2.setAttribute("x1", "3"); l2.setAttribute("y1", "21"); l2.setAttribute("x2", "10"); l2.setAttribute("y2", "14");
      svg.appendChild(p1); svg.appendChild(p2); svg.appendChild(l1); svg.appendChild(l2);
    } else {
      var poly = document.createElementNS(ns, "polygon");
      poly.setAttribute("points", "7,5 19,12 7,19");
      svg.appendChild(poly);
    }
    return svg;
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function renderKitGallery() {
    var grid = document.getElementById("kit-grid");
    if (!grid) return;

    var items = (cfg.media && Array.isArray(cfg.media.kitItems)) ? cfg.media.kitItems : [];
    grid.textContent = "";

    items.forEach(function (item) {
      var card = createEl("article", "kit-card reveal");
      var mediaWrap = createEl("div", "kit-card-media-wrap");
      var btn = createEl("button", "kit-media-btn");
      btn.type = "button";

      var titleText = (item.title && item.title[state.lang]) || item.id;
      var metaText = (item.meta && item.meta[state.lang]) || "";
      btn.setAttribute("aria-label", titleText + " — open preview");

      if (item.poster) {
        var posterImg = document.createElement("img");
        posterImg.src = item.poster;
        posterImg.alt = titleText;
        posterImg.loading = "lazy";
        btn.appendChild(posterImg);
      } else if (item.posterFrameTime && item.src) {
        var frameVid = document.createElement("video");
        frameVid.src = item.src + "#t=" + item.posterFrameTime;
        frameVid.preload = "metadata";
        frameVid.muted = true;
        frameVid.playsInline = true;
        frameVid.setAttribute("muted", "");
        frameVid.setAttribute("playsinline", "");
        frameVid.setAttribute("aria-hidden", "true");
        frameVid.className = "kit-video-contain";
        btn.appendChild(frameVid);
      } else {
        var cover = createEl("div", "kit-editorial-cover kit-cover-" + (item.posterVariant || "gold"));
        cover.appendChild(createEl("span", "kit-cover-kicker", "4-in-1 BRAND KIT"));
        cover.appendChild(createEl("span", "kit-cover-price", "₹599"));
        cover.appendChild(createEl("span", "kit-cover-sub", "CAFE SHOWCASE"));
        btn.appendChild(cover);
      }

      var badge = createEl("span", "badge badge-gold kit-badge-pos", "SAMPLE");
      btn.appendChild(badge);

      if (item.duration) {
        btn.appendChild(createEl("span", "kit-duration-badge", item.duration));
      }

      var scrim = createEl("div", "kit-scrim");
      var ring = createEl("span", "play-ring");
      ring.appendChild(createSvg(item.type === "image" ? "expand" : "play"));
      scrim.appendChild(ring);
      btn.appendChild(scrim);

      btn.addEventListener("click", function () {
        var activeSrc = item.src;
        var activeTitle = (item.title && item.title[state.lang]) || item.id;
        if (item.type === "video-lang") {
          activeSrc = state.kit3Lang === "ta" ? item.srcTa : item.srcEn;
          activeTitle = activeTitle + (state.kit3Lang === "ta" ? " (தமிழ்)" : " (EN)");
        }
        openLightbox({
          type: item.type === "image" ? "image" : "video",
          src: activeSrc,
          poster: item.poster || "./assets/kit-1.jpg",
          title: activeTitle,
          caption: item.type === "image" ? I18N[state.lang].imageNote : I18N[state.lang].silentNote
        });
      });

      mediaWrap.appendChild(btn);

      if (item.type === "video-lang") {
        var langBar = createEl("div", "kit-lang-bar");
        langBar.setAttribute("role", "group");
        langBar.setAttribute("aria-label", "Reel sample language");

        ["en", "ta"].forEach(function (code) {
          var chip = createEl("button", "kit-lang-chip", code === "en" ? "EN" : "தமிழ்");
          chip.type = "button";
          chip.setAttribute("aria-pressed", state.kit3Lang === code ? "true" : "false");
          chip.addEventListener("click", function (e) {
            e.stopPropagation();
            state.kit3Lang = code;
            var siblings = langBar.querySelectorAll(".kit-lang-chip");
            siblings.forEach(function (s, idx) {
              s.setAttribute("aria-pressed", (idx === 0 ? "en" : "ta") === code ? "true" : "false");
            });
          });
          langBar.appendChild(chip);
        });
        mediaWrap.appendChild(langBar);
      }

      var meta = createEl("div", "kit-meta");
      meta.appendChild(createEl("h3", "kit-title", titleText));
      if (metaText) meta.appendChild(createEl("p", "kit-sub", metaText));

      card.appendChild(mediaWrap);
      card.appendChild(meta);
      card.classList.add("is-visible");
      grid.appendChild(card);
    });
  }

  function openLightbox(opts) {
    var box = document.getElementById("lightbox");
    var stage = document.getElementById("lightbox-stage");
    var titleEl = document.getElementById("lightbox-title");
    var captionEl = document.getElementById("lightbox-caption");
    var closeBtn = document.getElementById("lightbox-close");
    if (!box || !stage) return;

    state.lastFocused = document.activeElement;
    stage.textContent = "";
    titleEl.textContent = opts.title || "Sample";
    captionEl.textContent = opts.caption || "";

    if (opts.type === "video") {
      var video = document.createElement("video");
      video.src = opts.src;
      video.poster = opts.poster || "";
      video.controls = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("muted", "");
      stage.appendChild(video);
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {});
      }
    } else {
      var img = document.createElement("img");
      img.src = opts.src;
      img.alt = opts.title || "Sample";
      stage.appendChild(img);
    }

    box.hidden = false;
    document.body.classList.add("modal-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var box = document.getElementById("lightbox");
    var stage = document.getElementById("lightbox-stage");
    if (!box || box.hidden) return;

    var vid = stage.querySelector("video");
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
    }
    stage.textContent = "";
    box.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function setupLightbox() {
    var closeBtn = document.getElementById("lightbox-close");
    var backdrop = document.getElementById("lightbox-backdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (backdrop) backdrop.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }

  function setupHeroVideo() {
    var video = document.getElementById("hero-video");
    var posterImg = document.getElementById("hero-poster-img");
    var btn = document.getElementById("hero-play-btn");
    var icon = document.getElementById("hero-play-icon");
    var label = document.getElementById("hero-play-label");
    if (!video || !btn) return;

    function syncButton() {
      var playing = !video.paused && !video.hidden;
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      btn.setAttribute("aria-label", playing ? "Pause hero showcase video" : "Play hero showcase video");
      icon.textContent = "";
      icon.appendChild(createSvg(playing ? "pause" : "play"));
      label.textContent = playing ? I18N[state.lang].pauseShowreel : I18N[state.lang].playShowreel;
    }

    btn.addEventListener("click", function () {
      if (video.hidden) {
        video.hidden = false;
        posterImg.hidden = true;
        var p = video.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      } else if (video.paused) {
        var p2 = video.play();
        if (p2 && typeof p2.catch === "function") p2.catch(function () {});
      } else {
        video.pause();
      }
      syncButton();
    });

    video.addEventListener("play", syncButton);
    video.addEventListener("pause", syncButton);

    // Lightweight lazy autoplay ONLY when desktop & user allows motion
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isLarge = window.matchMedia && window.matchMedia("(min-width: 960px)").matches;
    if (!reduced && isLarge) {
      window.setTimeout(function () {
        video.hidden = false;
        var p = video.play();
        if (p && typeof p.then === "function") {
          p.then(function () {
            posterImg.hidden = true;
            syncButton();
          }).catch(function () {
            video.hidden = true;
            posterImg.hidden = false;
          });
        }
      }, 900);
    }
  }

  function setupInlineVideos() {
    var btns = document.querySelectorAll("[data-inline-video]");
    btns.forEach(function (btn) {
      var vid = document.getElementById(btn.getAttribute("data-inline-video"));
      if (!vid) return;

      function sync() {
        var playing = !vid.paused;
        btn.classList.toggle("is-playing", playing);
        btn.setAttribute("aria-pressed", playing ? "true" : "false");
        btn.textContent = "";
        var ring = createEl("span", "play-ring" + (vid.id === "fitness-video" ? " play-ring-fitness" : ""));
        ring.appendChild(createSvg(playing ? "pause" : "play"));
        btn.appendChild(ring);
      }

      btn.addEventListener("click", function () {
        if (vid.paused) {
          var p = vid.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        } else {
          vid.pause();
        }
      });

      vid.addEventListener("play", sync);
      vid.addEventListener("pause", sync);
    });
  }

  function setupFeatureFlags() {
    var plotBtn = document.getElementById("plot-demo-btn");
    if (plotBtn) {
      if (cfg.SHOW_PLOT_DEMO === true) {
        plotBtn.href = cfg.PLOT_DEMO_URL || "https://thaiyur-plots.netlify.app/";
        plotBtn.hidden = false;
      } else {
        plotBtn.hidden = true;
      }
    }

    var brochureWrap = document.getElementById("brochure-wrap");
    var footerPdfWrap = document.getElementById("footer-pdf-wrap");
    var pdfUrl = cfg.SERVICES_PDF_URL || "./assets/services.pdf";
    var showPdf = cfg.SHOW_SERVICES_PDF === true;
    if (brochureWrap) {
      brochureWrap.hidden = !showPdf;
      var link = document.getElementById("services-pdf-link");
      if (link) link.href = pdfUrl;
    }
    if (footerPdfWrap) {
      footerPdfWrap.hidden = !showPdf;
      var fLink = document.getElementById("footer-pdf-link");
      if (fLink) fLink.href = pdfUrl;
    }
  }

  function setupStoreAndFooter() {
    var gumroad = document.getElementById("gumroad-link");
    var topmate = document.getElementById("topmate-link");
    if (gumroad && cfg.store && cfg.store.gumroadUrl) gumroad.href = cfg.store.gumroadUrl;
    if (topmate && cfg.store && cfg.store.topmateUrl) topmate.href = cfg.store.topmateUrl;

    var phone = document.getElementById("footer-phone");
    if (phone) {
      phone.textContent = cfg.phoneDisplay || "+91 86100 80715";
      phone.href = cfg.phoneHref || "tel:+918610080715";
    }
    var insta = document.getElementById("footer-insta");
    if (insta && cfg.socials && cfg.socials.instagram) {
      insta.href = cfg.socials.instagram;
    }
    var fb = document.getElementById("footer-fb");
    if (fb && cfg.socials && cfg.socials.facebook) {
      fb.href = cfg.socials.facebook;
    }
    var yt = document.getElementById("footer-yt");
    if (yt && cfg.socials && cfg.socials.youtube) {
      yt.href = cfg.socials.youtube;
    }
    var email = document.getElementById("footer-email");
    if (email) {
      var addr = cfg.email || "ACNi.realestate@gmail.com";
      email.textContent = addr;
      email.href = "mailto:" + addr;
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "ta";
    state.kit3Lang = state.lang;
    document.documentElement.setAttribute("lang", state.lang);
    safeStorageSet(LANG_STORAGE_KEY, state.lang);

    var dict = I18N[state.lang];
    document.title = dict.pageTitle;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var kitCopyEl = document.getElementById("brand-kit-copy");
    if (kitCopyEl && cfg.brandKitOffer && cfg.brandKitOffer[state.lang]) {
      kitCopyEl.textContent = cfg.brandKitOffer[state.lang];
    }

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var j = 0; j < langBtns.length; j++) {
      langBtns[j].setAttribute("aria-pressed", langBtns[j].getAttribute("data-lang") === state.lang ? "true" : "false");
    }

    var heroBtn = document.getElementById("hero-play-btn");
    var heroVid = document.getElementById("hero-video");
    var heroLabel = document.getElementById("hero-play-label");
    if (heroBtn && heroVid && heroLabel) {
      var playing = !heroVid.paused && !heroVid.hidden;
      heroLabel.textContent = playing ? dict.pauseShowreel : dict.playShowreel;
    }

    updatePreviewCaption();
    renderKitGallery();
  }

  function updatePreviewCaption() {
    var captionEl = document.getElementById("preview-caption");
    if (!captionEl) return;
    var dict = I18N[state.lang];
    captionEl.textContent = state.preview === "mobile" ? dict.previewMobile : dict.previewDesktop;
  }

  function setupMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
      document.body.classList.remove("menu-open");
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
      menu.hidden = isOpen;
      document.body.classList.toggle("menu-open", !isOpen);
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  function setupPreviewToggle() {
    var frame = document.getElementById("bakery-frame");
    var buttons = document.querySelectorAll("[data-preview]");
    if (!frame || !buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-preview") === "mobile" ? "mobile" : "desktop";
        state.preview = mode;
        frame.classList.toggle("is-mobile", mode === "mobile");
        frame.classList.toggle("is-desktop", mode === "desktop");

        buttons.forEach(function (b) {
          var active = b.getAttribute("data-preview") === mode;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });

        updatePreviewCaption();
      });
    });
  }

  function setupLanguageButtons() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  }

  function setupReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    document.documentElement.classList.add("reveal-ready");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    targets.forEach(function (el) { observer.observe(el); });
  }

  function syncHashView() {
    var mainView = document.getElementById("main-view");
    var partnersView = document.getElementById("partners-view");
    if (!mainView || !partnersView) return;

    var hash = window.location.hash || "";
    var isPartners = hash === "#partners";
    mainView.hidden = isPartners;
    partnersView.hidden = !isPartners;

    var partnerLinks = document.querySelectorAll('a[href="#partners"]');
    partnerLinks.forEach(function (link) {
      link.setAttribute("aria-current", isPartners ? "page" : "false");
    });

    if (isPartners) {
      window.scrollTo({ top: 0, behavior: "auto" });
    } else if (hash && hash !== "#top") {
      var target = document.querySelector(hash);
      if (target) {
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: "auto" });
        });
      }
    }
  }

  function setupHashRouting() {
    window.addEventListener("hashchange", syncHashView);
    syncHashView();
  }

  function init() {
    var savedLang = safeStorageGet(LANG_STORAGE_KEY);
    if (savedLang === "en" || savedLang === "ta") state.lang = savedLang;
    state.refCode = resolveReferralCode();

    setupFeatureFlags();
    setupStoreAndFooter();
    setupLanguageButtons();
    setupMobileMenu();
    setupPreviewToggle();
    setupLightbox();
    setupHeroVideo();
    setupInlineVideos();
    applyLanguage(state.lang);
    updateWhatsAppLinks();
    setupReveal();
    setupHashRouting();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
