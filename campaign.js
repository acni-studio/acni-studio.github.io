/**
 * ACNi V3 — Reel Campaign, Analytics, Social Sharing, Studios & Theme Previews
 * Loads live data from ./data/campaign.json (zero source edits required to publish!).
 * Falls back gracefully when opened over file:// without an HTTP server.
 */
(function () {
  "use strict";

  var THEME_KEY = "acni_theme_preview";
  var LOCAL_ANALYTICS_KEY = "acni_campaign_analytics_local";
  var HAS_API = /^https?:$/.test(window.location.protocol);

  var FALLBACK_DATA = {
    defaultTheme: "original",
    campaign: {
      badge: { en: "DEC 28 · 4:30 – 6:30 PM IST", ta: "டிச 28 · மாலை 4:30 – 6:30 IST" },
      bannerTitle: { en: "Today's Tamil Marketing Reel Launch", ta: "இன்றைய தமிழ் மார்க்கெட்டிங் ரீல் வெளியீடு" },
      bannerSubtitle: {
        en: "Watch our featured vertical reel, share with your network, and join our growing ACNi community.",
        ta: "எங்கள் சிறப்பு ரீலைப் பாருங்கள், உங்கள் நண்பர்களுடன் பகிருங்கள், வளரும் ACNi சமூகத்தில் இணையுங்கள்."
      },
      ctaLabel: { en: "Join Our Community", ta: "எங்கள் சமூகத்தில் சேருங்கள்" },
      communityUrl: "https://wa.me/918610080715?text=Hi%20ACNi%2C%20I%20would%20like%20to%20join%20the%20ACNi%20community.",
      memberCount: 25,
      memberCountLabel: { en: "Approximate verified members", ta: "தோராயமான சரிபார்க்கப்பட்ட உறுப்பினர்கள்" },
      milestones: [100, 200, 300, 500]
    },
    studios: {
      productionsLogo: "",
      venkatPhoto: "",
      venkatCaption: {
        en: "Founder · ACNi — Add a founder-supplied transparent portrait via Admin.",
        ta: "நிறுவனர் · ACNi — Admin மூலம் உங்கள் புகைப்படத்தைச் சேர்க்கலாம்."
      }
    },
    reels: [
      {
        id: "reel-launch-sample",
        title: { en: "ACNi Tamil Promo Reel (Sample Ready)", ta: "ACNi தமிழ் Promo ரீல் (வெளியீட்டுக்குத் தயார்)" },
        caption: {
          en: "Current project sample reel loaded until today's final launch MP4 is uploaded in the Admin Reel Manager.",
          ta: "இன்றைய இறுதி வெளியீட்டு MP4-ஐ Admin Reel Manager-ல் பதிவேற்றும் வரை, தற்போதைய தமிழ் மாதிரி ரீல் காட்டப்படுகிறது."
        },
        videoUrl: "./assets/kit-3-ta.mp4",
        thumbnailUrl: "./assets/kit-3.jpg",
        ctaText: { en: "Join Our Community", ta: "எங்கள் சமூகத்தில் சேருங்கள்" },
        ctaUrl: "https://wa.me/918610080715?text=Hi%20ACNi%2C%20I%20would%20like%20to%20join%20the%20ACNi%20community.",
        status: "published",
        order: 1
      }
    ]
  };

  var cState = {
    data: FALLBACK_DATA,
    activeReelId: "",
    activeTheme: "original",
    lang: "ta",
    visitLogged: false,
    playedThisView: {}
  };

  function getLang() {
    return document.documentElement.lang === "en" ? "en" : "ta";
  }

  function pick(obj, fallback) {
    if (!obj) return fallback || "";
    if (typeof obj === "string") return obj;
    return obj[getLang()] || obj.en || obj.ta || fallback || "";
  }

  function applyTheme(theme) {
    var allowed = ["original", "theme-a", "theme-b", "theme-c"];
    if (allowed.indexOf(theme) === -1) theme = "original";
    cState.activeTheme = theme;
    if (theme === "original") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
    try { window.sessionStorage.setItem(THEME_KEY, theme); } catch (e) {}

    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-theme") === theme));
    });
  }

  function getVisibleReels() {
    var now = Date.now();
    return (cState.data.reels || [])
      .filter(function (r) {
        if (!r || !r.videoUrl) return false;
        if (r.status === "published") return true;
        if (r.status === "scheduled" && r.scheduledAt) {
          var ts = Date.parse(r.scheduledAt);
          return !isNaN(ts) && ts <= now;
        }
        return false;
      })
      .sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
  }

  function renderAnalyticsNumbers(a) {
    a = a || {};
    var v = document.getElementById("camp-visits");
    var p = document.getElementById("camp-plays");
    var c = document.getElementById("camp-ctas");
    if (v) v.textContent = String(a.campaignVisits || 0);
    if (p) p.textContent = String(a.reelPlays || 0);
    if (c) c.textContent = String(a.ctaClicks || 0);
  }

  function readLocalAnalytics() {
    try {
      return JSON.parse(window.localStorage.getItem(LOCAL_ANALYTICS_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function logEvent(type, reelId) {
    var local = readLocalAnalytics();
    if (type === "campaign_visit") local.campaignVisits = (local.campaignVisits || 0) + 1;
    if (type === "reel_play") local.reelPlays = (local.reelPlays || 0) + 1;
    if (type === "cta_click") local.ctaClicks = (local.ctaClicks || 0) + 1;
    if (type === "share_click") local.shareClicks = (local.shareClicks || 0) + 1;
    try { window.localStorage.setItem(LOCAL_ANALYTICS_KEY, JSON.stringify(local)); } catch (e) {}

    if (HAS_API) {
      fetch("/api/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: type, reelId: reelId || "" })
      })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (json) {
          if (json && json.analytics) renderAnalyticsNumbers(json.analytics);
        })
        .catch(function () { renderAnalyticsNumbers(local); });
    } else {
      renderAnalyticsNumbers(local);
    }
  }

  function renderCampaign() {
    var camp = cState.data.campaign || {};
    var lang = getLang();

    var badgeEl = document.getElementById("camp-badge");
    var titleEl = document.getElementById("camp-title");
    var subEl = document.getElementById("camp-subtitle");
    var countEl = document.getElementById("camp-member-count");
    var countLbl = document.getElementById("camp-member-label");
    var fillEl = document.getElementById("camp-member-fill");
    var msWrap = document.getElementById("camp-milestones");
    var ctaEl = document.getElementById("camp-cta-btn");
    var nextEl = document.getElementById("camp-next-milestone");

    if (badgeEl) badgeEl.textContent = pick(camp.badge, "DEC 28 · 4:30 – 6:30 PM IST");
    if (titleEl) titleEl.textContent = pick(camp.bannerTitle, "Today's Tamil Marketing Reel Launch");
    if (subEl) subEl.textContent = pick(camp.bannerSubtitle, "");

    var members = typeof camp.memberCount === "number" ? camp.memberCount : 25;
    var milestones = Array.isArray(camp.milestones) && camp.milestones.length ? camp.milestones : [100, 200, 300, 500];
    if (countEl) countEl.textContent = "~" + members;
    if (countLbl) countLbl.textContent = pick(camp.memberCountLabel, "Approximate verified members");

    var nextMs = milestones.find(function (m) { return members < m; }) || milestones[milestones.length - 1];
    var pct = Math.min(100, Math.round((members / nextMs) * 100));
    if (fillEl) fillEl.style.width = pct + "%";
    if (nextEl) {
      nextEl.textContent = lang === "ta"
        ? "அடுத்த இலக்கு: " + nextMs + " உறுப்பினர்கள் (" + Math.max(0, nextMs - members) + " மீதி)"
        : "Next milestone: " + nextMs + " members (" + Math.max(0, nextMs - members) + " to go)";
    }

    if (msWrap) {
      msWrap.textContent = "";
      milestones.forEach(function (m) {
        var pill = document.createElement("div");
        pill.className = "milestone-pill" + (members >= m ? " reached" : "");
        pill.textContent = m + (members >= m ? " ✓" : "");
        msWrap.appendChild(pill);
      });
    }

    var reels = getVisibleReels();
    var active = reels.find(function (r) { return r.id === cState.activeReelId; }) || reels[0];
    if (active) cState.activeReelId = active.id;

    var vid = document.getElementById("camp-video");
    var rTitle = document.getElementById("camp-reel-title");
    var rCap = document.getElementById("camp-reel-caption");
    var rBadge = document.getElementById("camp-reel-badge");
    var switcher = document.getElementById("camp-reel-switcher");

    if (vid && active) {
      if (vid.getAttribute("data-active-src") !== active.videoUrl) {
        vid.pause();
        vid.src = active.videoUrl;
        vid.setAttribute("data-active-src", active.videoUrl);
        if (active.thumbnailUrl) vid.poster = active.thumbnailUrl;
      }
      if (rTitle) rTitle.textContent = pick(active.title, "");
      if (rCap) rCap.textContent = pick(active.caption, "");
      if (rBadge) {
        rBadge.textContent = active.isPlaceholderSample
          ? (lang === "ta" ? "மாதிரி ரீல்" : "SAMPLE REEL")
          : (lang === "ta" ? "சிறப்பு ரீல்" : "FEATURED REEL");
      }
      if (ctaEl) {
        ctaEl.textContent = pick(active.ctaText, pick(camp.ctaLabel, "Join Our Community"));
        ctaEl.href = active.ctaUrl || camp.communityUrl || "https://wa.me/918610080715";
      }
    }

    if (switcher) {
      switcher.textContent = "";
      switcher.hidden = reels.length <= 1;
      reels.forEach(function (r, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "reel-tab";
        btn.setAttribute("aria-pressed", String(active && r.id === active.id));
        btn.textContent = (idx + 1) + ". " + pick(r.title, r.id);
        btn.onclick = function () {
          cState.activeReelId = r.id;
          renderCampaign();
        };
        switcher.appendChild(btn);
      });
    }

    renderStudios();
  }

  function renderStudios() {
    var s = cState.data.studios || {};
    var prodSlot = document.getElementById("studio-prod-media");
    var venkatSlot = document.getElementById("studio-venkat-media");
    var venkatCap = document.getElementById("studio-venkat-caption");

    if (prodSlot) {
      prodSlot.textContent = "";
      if (s.productionsLogo) {
        var img = document.createElement("img");
        img.src = s.productionsLogo;
        img.alt = "ACNi Productions logo";
        prodSlot.appendChild(img);
      } else {
        var ph = document.createElement("div");
        ph.className = "studio-media-placeholder";
        ph.textContent = getLang() === "ta"
          ? "ACNi Productions — Transparent logo Admin மூலம் சேர்க்கவும்"
          : "ACNi Productions — Upload transparent mark in Admin";
        prodSlot.appendChild(ph);
      }
    }

    if (venkatSlot) {
      venkatSlot.textContent = "";
      if (s.venkatPhoto) {
        var vimg = document.createElement("img");
        vimg.src = s.venkatPhoto;
        vimg.alt = "Venkat — Founder, ACNi";
        venkatSlot.appendChild(vimg);
      } else {
        var vph = document.createElement("div");
        vph.className = "studio-media-placeholder";
        vph.textContent = getLang() === "ta"
          ? "Venkat — Transparent portrait Admin மூலம் சேர்க்கவும்"
          : "Venkat — Upload transparent portrait in Admin";
        venkatSlot.appendChild(vph);
      }
    }

    if (venkatCap && s.venkatCaption) {
      venkatCap.textContent = pick(s.venkatCaption, "");
    }
  }

  function setupSharing() {
    var feedback = document.getElementById("share-feedback");
    function showFeedback(msg) {
      if (feedback) feedback.textContent = msg;
    }

    function getSharePayload() {
      var url = window.location.href.split("#")[0] + "#campaign";
      var title = document.getElementById("camp-title");
      var text = (title ? title.textContent : "ACNi Reel Campaign") + " — " + url;
      return { title: "ACNi Reel Campaign", text: text, url: url };
    }

    var nativeBtn = document.getElementById("share-native");
    if (nativeBtn) {
      nativeBtn.hidden = !navigator.share;
      nativeBtn.addEventListener("click", function () {
        var payload = getSharePayload();
        logEvent("share_click");
        navigator.share(payload).catch(function () {});
      });
    }

    var waBtn = document.getElementById("share-wa");
    if (waBtn) {
      waBtn.addEventListener("click", function () {
        var payload = getSharePayload();
        logEvent("share_click");
        window.open("https://wa.me/?text=" + encodeURIComponent(payload.text), "_blank", "noopener,noreferrer");
      });
    }

    var fbBtn = document.getElementById("share-fb");
    if (fbBtn) {
      fbBtn.addEventListener("click", function () {
        var payload = getSharePayload();
        logEvent("share_click");
        window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(payload.url), "_blank", "noopener,noreferrer");
      });
    }

    var igBtn = document.getElementById("share-ig");
    if (igBtn) {
      igBtn.addEventListener("click", function () {
        var payload = getSharePayload();
        logEvent("share_click");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(payload.text).then(function () {
            showFeedback(getLang() === "ta"
              ? "Caption & link நகலெடுக்கப்பட்டது. Instagram Story/Post-ல் ஒட்டவும் (தானியங்கி பதிவேற்றம் இல்லை)."
              : "Copied! Paste into Instagram Story, Bio, or Post (automatic posting is not configured).");
          }).catch(function () {
            showFeedback(payload.url);
          });
        } else {
          showFeedback(payload.url);
        }
      });
    }

    var copyBtn = document.getElementById("share-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var payload = getSharePayload();
        logEvent("share_click");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(payload.url).then(function () {
            showFeedback(getLang() === "ta" ? "இணைப்பு நகலெடுக்கப்பட்டது!" : "Campaign link copied!");
          }).catch(function () { showFeedback(payload.url); });
        } else {
          showFeedback(payload.url);
        }
      });
    }
  }

  function setupThemeControls() {
    var trigger = document.getElementById("theme-bar-trigger");
    var bar = document.getElementById("theme-preview-bar");
    if (trigger && bar) {
      trigger.addEventListener("click", function () {
        var open = bar.hidden;
        bar.hidden = !open;
        trigger.setAttribute("aria-expanded", String(open));
      });
    }

    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.getAttribute("data-set-theme"));
      });
    });

    // Preserve session preview choice; otherwise stay on data.defaultTheme ("original")
    var sessionTheme = "";
    try { sessionTheme = window.sessionStorage.getItem(THEME_KEY) || ""; } catch (e) {}
    applyTheme(sessionTheme || cState.data.defaultTheme || "original");
  }

  function setupEvents() {
    var vid = document.getElementById("camp-video");
    if (vid) {
      vid.addEventListener("play", function () {
        var key = cState.activeReelId || "featured";
        if (!cState.playedThisView[key]) {
          cState.playedThisView[key] = true;
          logEvent("reel_play", key);
        }
      });
    }

    var ctaBtn = document.getElementById("camp-cta-btn");
    if (ctaBtn) {
      ctaBtn.addEventListener("click", function () {
        logEvent("cta_click", cState.activeReelId);
      });
    }

    // Track campaign visit whenever #campaign becomes active
    function checkVisit() {
      if (window.location.hash === "#campaign" && !cState.visitLogged) {
        cState.visitLogged = true;
        logEvent("campaign_visit");
      }
      if (window.location.hash !== "#campaign" && vid && !vid.paused) {
        vid.pause();
      }
    }
    window.addEventListener("hashchange", checkVisit);
    checkVisit();

    // Re-render bilingual campaign copy whenever EN / தமிழ் switches
    document.querySelectorAll("[data-language]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.setTimeout(renderCampaign, 0);
      });
    });
  }

  function loadData() {
    if (!HAS_API) {
      renderAnalyticsNumbers(readLocalAnalytics());
      renderCampaign();
      return;
    }

    var dataPromise = fetch("./data/campaign.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : FALLBACK_DATA; })
      .catch(function () { return FALLBACK_DATA; });

    var analyticsPromise = fetch("/api/public/analytics", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : readLocalAnalytics(); })
      .catch(function () { return readLocalAnalytics(); });

    Promise.all([dataPromise, analyticsPromise]).then(function (res) {
      cState.data = res[0] || FALLBACK_DATA;
      var sessionTheme = "";
      try { sessionTheme = window.sessionStorage.getItem(THEME_KEY) || ""; } catch (e) {}
      if (!sessionTheme && cState.data.defaultTheme) {
        applyTheme(cState.data.defaultTheme);
      }
      renderAnalyticsNumbers(res[1]);
      renderCampaign();
    });
  }

  function init() {
    setupThemeControls();
    setupSharing();
    setupEvents();
    renderCampaign();
    loadData();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
