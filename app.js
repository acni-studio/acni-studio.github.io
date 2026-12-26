(function () {
  "use strict";

  var cfg = window.ACNI_CONFIG || {};
  var LANG_STORAGE_KEY = "acni_lang";
  var REF_REGEX = /^[A-Za-z0-9]{3,12}$/;
  var REF_TTL_MS = (cfg.referralDays || 30) * 24 * 60 * 60 * 1000;

  var I18N = {
    ta: {
      pageTitle: "ACNi — Brand Kit, Websites, Realty & Fitness",
      skipLink: "முக்கிய பகுதிக்குச் செல்லவும்",
      heroTitle: "உங்கள் தொழிலுக்கு ஒரு தரமான அடையாளம்.",
      heroSub: "Logo, reel, website — எல்லாம் ஒரே இடத்தில்.",
      heroCtaWork: "வேலைகளைப் பாருங்கள்",
      heroCtaWa: "WhatsApp-ல் பேசுங்கள்",
      kitCta: "Kit விவரம் கேளுங்கள்",
      websitesBody: "உங்கள் தொழிலுக்கு mobile-ல் அழகாகத் தெரியும் website. வாடிக்கையாளர் ஒரே tap-ல் உங்களை WhatsApp செய்யலாம்.",
      websitesCta: "Website பற்றி கேளுங்கள்",
      realtyBody: "Plot map, project website, showcase video.",
      realtyCta: "உங்கள் project-க்கு demo கேளுங்கள்",
      fitnessLead: "14 ஆண்டு fitness அனுபவத்தின் வழிகாட்டுதல்.",
      fitnessItem1: "உங்களுக்கான பயிற்சி அட்டவணை",
      fitnessItem2: "உங்களுக்கான உணவு வழிகாட்டுதல்",
      fitnessItem3: "பயிற்சி reference video",
      fitnessHow: "உங்கள் உயரம், எடை, தினசரி உணவு, வேலை விவரங்களை WhatsApp-ல் private-ஆக அனுப்புங்கள். அதற்கேற்ப plan தயார் செய்வோம்.",
      fitnessSmall: "18 வயதுக்கு மேற்பட்டவர்களுக்கு. இது மருத்துவ சிகிச்சை அல்ல. உடல்நலப் பிரச்சனை, காயம் அல்லது கர்ப்பம் இருந்தால் முதலில் மருத்துவரிடம் கேளுங்கள்.",
      fitnessCta: "Fitness பற்றி கேளுங்கள்",
      step1: "WhatsApp செய்யுங்கள்",
      step2: "விவரம் அனுப்புங்கள்",
      step3: "sample",
      step4: "மாற்றங்கள்",
      step5: "delivery",
      stickyWa: "WhatsApp-ல் பேசுங்கள்",
      previewDesktop: "Desktop view · Marigold Bakehouse",
      previewMobile: "Mobile view · Marigold Bakehouse",
      heroPlaceholderSub: "Showreel (hero.mp4 · hero.jpg)",
      realtyPlaceholderSub: "Project showcase (realty.mp4 · realty.jpg)",
      kitPlaceholderSub: "Add media in dist/assets/",
      playVideo: "Play video",
      pauseVideo: "Pause video"
    },
    en: {
      pageTitle: "ACNi — Brand Kit, Websites, Realty & Fitness",
      skipLink: "Skip to main content",
      heroTitle: "A brand your business can be proud of.",
      heroSub: "Logos, reels and websites in one place.",
      heroCtaWork: "See our work",
      heroCtaWa: "Chat on WhatsApp",
      kitCta: "Get kit details",
      websitesBody: "A website that looks right on a phone. Customers reach you on WhatsApp in one tap.",
      websitesCta: "Ask about a website",
      realtyBody: "Plot maps, project websites and showcase videos.",
      realtyCta: "Request a project demo",
      fitnessLead: "Guided by 14 years of fitness experience.",
      fitnessItem1: "Personalized workout schedule",
      fitnessItem2: "Personalized food guidance",
      fitnessItem3: "Exercise reference videos",
      fitnessHow: "Share your height, weight, daily food and activity privately on WhatsApp. We prepare your plan around them.",
      fitnessSmall: "For adults (18+). General fitness guidance, not medical treatment. If you have a health condition, injury or pregnancy, check with your doctor first.",
      fitnessCta: "Ask about Fitness",
      step1: "Message us",
      step2: "Send details",
      step3: "Sample",
      step4: "Changes",
      step5: "Delivery",
      stickyWa: "Chat on WhatsApp",
      previewDesktop: "Desktop view · Marigold Bakehouse",
      previewMobile: "Mobile view · Marigold Bakehouse",
      heroPlaceholderSub: "Showreel (hero.mp4 · hero.jpg)",
      realtyPlaceholderSub: "Project showcase (realty.mp4 · realty.jpg)",
      kitPlaceholderSub: "Add media in dist/assets/",
      playVideo: "Play video",
      pauseVideo: "Pause video"
    }
  };

  var state = {
    lang: cfg.defaultLang === "en" ? "en" : "ta",
    preview: "desktop",
    refCode: ""
  };

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* Ignore storage failures (private mode / restricted file://) */
    }
  }

  function safeStorageRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      /* Ignore storage failures */
    }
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

    // First valid code wins
    if (existing) {
      return existing;
    }

    var urlCode = "";
    try {
      var params = new URLSearchParams(window.location.search);
      var candidate = (params.get("ref") || "").trim();
      if (REF_REGEX.test(candidate)) {
        urlCode = candidate.toUpperCase();
        safeStorageSet(
          key,
          JSON.stringify({ code: urlCode, savedAt: now })
        );
      }
    } catch (e) {
      /* Ignore malformed URLs */
    }

    return urlCode;
  }

  function buildWhatsAppUrl(messageKey) {
    var phone = cfg.whatsappNumber || "918610080715";
    var baseMsg = (cfg.messages && cfg.messages[messageKey]) ||
      (cfg.messages && cfg.messages.general) ||
      "Hi ACNi, I would like to know about your services.";
    var fullMsg = state.refCode ? baseMsg + "\nRef: " + state.refCode : baseMsg;
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(fullMsg);
  }

  function updateWhatsAppLinks() {
    var links = document.querySelectorAll("[data-wa]");
    for (var i = 0; i < links.length; i++) {
      var key = links[i].getAttribute("data-wa");
      links[i].setAttribute("href", buildWhatsAppUrl(key));
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "ta";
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
      var isActive = langBtns[j].getAttribute("data-lang") === state.lang;
      langBtns[j].setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    updatePreviewCaption();
    updatePlaceholderCaptions();
  }

  function updatePreviewCaption() {
    var captionEl = document.getElementById("preview-caption");
    if (!captionEl) return;
    var dict = I18N[state.lang];
    captionEl.textContent =
      state.preview === "mobile" ? dict.previewMobile : dict.previewDesktop;
  }

  function updatePlaceholderCaptions() {
    var dict = I18N[state.lang];
    var heroSub = document.querySelector("[data-placeholder='hero']");
    if (heroSub) heroSub.textContent = dict.heroPlaceholderSub;

    var realtySub = document.querySelector("[data-placeholder='realty']");
    if (realtySub) realtySub.textContent = dict.realtyPlaceholderSub;

    var kitSubs = document.querySelectorAll("[data-placeholder='kit']");
    for (var i = 0; i < kitSubs.length; i++) {
      kitSubs[i].textContent = dict.kitPlaceholderSub;
    }

    var tapBtns = document.querySelectorAll(".video-tap-btn");
    for (var j = 0; j < tapBtns.length; j++) {
      var playing = tapBtns[j].classList.contains("is-playing");
      tapBtns[j].setAttribute(
        "aria-label",
        playing ? dict.pauseVideo : dict.playVideo
      );
    }
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function createPlaceholder(badgeText, titleText, subKey, defaultSub) {
    var wrap = createEl("div", "placeholder");
    var badge = createEl("span", "badge badge-gold", badgeText);
    var title = createEl("span", "placeholder-title", titleText);
    var sub = createEl("span", "placeholder-sub", defaultSub);
    if (subKey) sub.setAttribute("data-placeholder", subKey);
    wrap.appendChild(badge);
    wrap.appendChild(title);
    wrap.appendChild(sub);
    return wrap;
  }

  function renderLogo() {
    var slot = document.getElementById("brand-logo-slot");
    if (!slot) return;
    var logoSrc = cfg.media && cfg.media.logo ? String(cfg.media.logo).trim() : "";
    if (!logoSrc) {
      slot.textContent = cfg.brand || "ACNi";
      return;
    }

    var img = document.createElement("img");
    img.src = logoSrc;
    img.alt = cfg.brand || "ACNi";
    img.className = "brand-logo-img";
    img.addEventListener("error", function () {
      slot.textContent = cfg.brand || "ACNi";
    });
    slot.textContent = "";
    slot.appendChild(img);
  }

  function renderHeroMedia() {
    var container = document.getElementById("hero-visual");
    if (!container) return;

    var frame = createEl("div", "media-frame");
    var videoSrc = cfg.media && cfg.media.heroVideo ? cfg.media.heroVideo.trim() : "";
    var posterSrc = cfg.media && cfg.media.heroPoster ? cfg.media.heroPoster.trim() : "";

    function showFallback() {
      frame.textContent = "";
      frame.appendChild(
        createPlaceholder(
          "HERO",
          "ACNi Showreel",
          "hero",
          I18N[state.lang].heroPlaceholderSub
        )
      );
    }

    if (videoSrc) {
      var video = document.createElement("video");
      video.src = videoSrc;
      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("loop", "");
      video.setAttribute("playsinline", "");
      if (posterSrc) video.poster = posterSrc;
      video.addEventListener("error", showFallback);
      frame.appendChild(video);
    } else if (posterSrc) {
      var img = document.createElement("img");
      img.src = posterSrc;
      img.alt = "ACNi showcase";
      img.addEventListener("error", showFallback);
      frame.appendChild(img);
    } else {
      showFallback();
    }

    container.textContent = "";
    container.appendChild(frame);
  }

  function createPlaySvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    var poly = document.createElementNS(ns, "polygon");
    poly.setAttribute("points", "6,4 20,12 6,20");
    svg.appendChild(poly);
    return svg;
  }

  function createPauseSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    var r1 = document.createElementNS(ns, "rect");
    r1.setAttribute("x", "6");
    r1.setAttribute("y", "4");
    r1.setAttribute("width", "4");
    r1.setAttribute("height", "16");
    var r2 = document.createElementNS(ns, "rect");
    r2.setAttribute("x", "14");
    r2.setAttribute("y", "4");
    r2.setAttribute("width", "4");
    r2.setAttribute("height", "16");
    svg.appendChild(r1);
    svg.appendChild(r2);
    return svg;
  }

  function renderKitGallery() {
    var grid = document.getElementById("kit-grid");
    if (!grid) return;

    var items = (cfg.media && Array.isArray(cfg.media.kitItems) && cfg.media.kitItems.length)
      ? cfg.media.kitItems
      : [
          { id: "kit-1", type: "image", src: "", poster: "", label: "kit-1" },
          { id: "kit-2", type: "video", src: "", poster: "", label: "kit-2" },
          { id: "kit-3", type: "video", src: "", poster: "", label: "kit-3" }
        ];

    grid.textContent = "";

    items.forEach(function (item) {
      var card = createEl("article", "kit-card");
      var frame = createEl("div", "media-frame media-frame-square");
      var badge = createEl("span", "badge badge-neutral media-badge-corner", "SAMPLE");
      var src = item.src ? String(item.src).trim() : "";
      var poster = item.poster ? String(item.poster).trim() : "";
      var label = item.label || item.id || "SAMPLE";
      var isVideo = item.type === "video";

      function showFallback() {
        frame.textContent = "";
        frame.appendChild(
          createPlaceholder(
            "SAMPLE",
            label,
            "kit",
            I18N[state.lang].kitPlaceholderSub
          )
        );
      }

      if (!src) {
        showFallback();
      } else if (isVideo) {
        var video = document.createElement("video");
        video.src = src;
        video.preload = "metadata";
        video.playsInline = true;
        video.loop = true;
        video.setAttribute("playsinline", "");
        if (poster) video.poster = poster;
        video.addEventListener("error", showFallback);

        var tapBtn = createEl("button", "video-tap-btn");
        tapBtn.type = "button";
        tapBtn.setAttribute("aria-label", I18N[state.lang].playVideo);

        var circle = createEl("span", "play-circle");
        circle.appendChild(createPlaySvg());
        tapBtn.appendChild(circle);

        tapBtn.addEventListener("click", function () {
          if (video.paused) {
            var playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(function () {});
            }
          } else {
            video.pause();
          }
        });

        video.addEventListener("play", function () {
          tapBtn.classList.add("is-playing");
          tapBtn.setAttribute("aria-label", I18N[state.lang].pauseVideo);
          circle.textContent = "";
          circle.appendChild(createPauseSvg());
        });

        video.addEventListener("pause", function () {
          tapBtn.classList.remove("is-playing");
          tapBtn.setAttribute("aria-label", I18N[state.lang].playVideo);
          circle.textContent = "";
          circle.appendChild(createPlaySvg());
        });

        frame.appendChild(badge);
        frame.appendChild(video);
        frame.appendChild(tapBtn);
      } else {
        var img = document.createElement("img");
        img.src = src;
        img.alt = label + " sample";
        img.loading = "lazy";
        img.addEventListener("error", showFallback);
        frame.appendChild(badge);
        frame.appendChild(img);
      }

      var meta = createEl("div", "kit-meta");
      meta.appendChild(createEl("span", "kit-label", label));
      meta.appendChild(createEl("span", "kit-kind", isVideo ? "Video" : "Image"));

      card.appendChild(frame);
      card.appendChild(meta);
      grid.appendChild(card);
    });
  }

  function renderRealtyMedia() {
    var container = document.getElementById("realty-visual");
    if (!container) return;

    var frame = createEl("div", "media-frame");
    var badge = createEl("span", "badge badge-neutral media-badge-corner", "PREVIEW");
    var videoSrc = cfg.media && cfg.media.realtyVideo ? cfg.media.realtyVideo.trim() : "";
    var imageSrc = cfg.media && cfg.media.realtyImage ? cfg.media.realtyImage.trim() : "";

    function showFallback() {
      frame.textContent = "";
      frame.appendChild(
        createPlaceholder(
          "PREVIEW",
          "ACNi Landmark Realty",
          "realty",
          I18N[state.lang].realtyPlaceholderSub
        )
      );
    }

    if (videoSrc) {
      var video = document.createElement("video");
      video.src = videoSrc;
      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("loop", "");
      video.setAttribute("playsinline", "");
      if (imageSrc) video.poster = imageSrc;
      video.addEventListener("error", showFallback);
      frame.appendChild(badge);
      frame.appendChild(video);
    } else if (imageSrc) {
      var img = document.createElement("img");
      img.src = imageSrc;
      img.alt = "ACNi Landmark Realty preview";
      img.loading = "lazy";
      img.addEventListener("error", showFallback);
      frame.appendChild(badge);
      frame.appendChild(img);
    } else {
      showFallback();
    }

    container.textContent = "";
    container.appendChild(frame);
  }

  function setupPlotDemoFlag() {
    var btn = document.getElementById("plot-demo-btn");
    if (!btn) return;
    if (cfg.SHOW_PLOT_DEMO === true) {
      btn.href = cfg.PLOT_DEMO_URL || "https://thaiyur-plots.netlify.app/";
      btn.hidden = false;
    } else {
      btn.hidden = true;
    }
  }

  function setupFooterLinks() {
    var phone = document.getElementById("footer-phone");
    if (phone) {
      phone.textContent = cfg.phoneDisplay || "+91 86100 80715";
      phone.href = cfg.phoneHref || "tel:+918610080715";
    }
    var insta = document.getElementById("footer-insta");
    if (insta) {
      insta.textContent = cfg.instagramHandle || "@acni_realty";
      insta.href = cfg.instagramUrl || "https://www.instagram.com/acni_realty/";
    }
    var email = document.getElementById("footer-email");
    if (email) {
      var addr = cfg.email || "ACNi.realestate@gmail.com";
      email.textContent = addr;
      email.href = "mailto:" + addr;
    }
  }

  function setupLanguageButtons() {
    var buttons = document.querySelectorAll(".lang-btn");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        applyLanguage(lang);
      });
    });
  }

  function setupMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
      menu.hidden = isOpen;
    });

    var links = menu.querySelectorAll("a");
    links.forEach(function (link) {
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

  function setupReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    var reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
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

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function init() {
    var savedLang = safeStorageGet(LANG_STORAGE_KEY);
    if (savedLang === "en" || savedLang === "ta") {
      state.lang = savedLang;
    }

    state.refCode = resolveReferralCode();

    renderLogo();
    renderHeroMedia();
    renderKitGallery();
    renderRealtyMedia();
    setupPlotDemoFlag();
    setupFooterLinks();
    setupLanguageButtons();
    setupMobileMenu();
    setupPreviewToggle();
    applyLanguage(state.lang);
    updateWhatsAppLinks();
    setupReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
