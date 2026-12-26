/**
 * ACNi Flagship Website V2.2 — Production Configuration
 * Compact 7-view layout shell matching GP's approved prototype.
 * All asset paths are repository-relative (./assets/...) for GitHub Pages,
 * Cloudflare Pages, and local file:// preview.
 */
window.ACNI_CONFIG = {
  brand: "ACNi",
  whatsappNumber: "918610080715",
  phoneDisplay: "+91 86100 80715",
  phoneHref: "tel:+918610080715",
  instagramHandle: "@acni_realty",
  email: "ACNi.realestate@gmail.com",

  store: {
    gumroadUrl: "https://acni.gumroad.com/",
    topmateUrl: "https://topmate.io/acni/"
  },

  socials: {
    instagram: "https://www.instagram.com/acni_realty/",
    facebook: "https://www.facebook.com/999404049917376",
    youtube: "https://www.youtube.com/channel/UC30-HNpQrh5-7d4p0JCo-Fg"
  },

  // Tamil default unless visitor switches language (persisted in localStorage)
  defaultLang: "ta",

  // Feature flags
  SHOW_PLOT_DEMO: true,
  PLOT_DEMO_URL: "https://thaiyur-plots.netlify.app/",
  SHOW_SERVICES_PDF: false,
  SERVICES_PDF_URL: "./assets/services.pdf",

  // Referral persistence (never hardcoded; only appended when ?ref=CODE is present/saved)
  referralStorageKey: "acni_ref_code",
  referralDays: 30,

  messages: {
    general: "Hi ACNi, I would like to know about your services.",
    brandKit: "Hi ACNi, I want the ₹599 Brand Kit.",
    website: "Hi ACNi, I need a business website.",
    realty: "Hi ACNi, I want a demo for my project.",
    fitness: "Hi ACNi, I would like to know about ACNi Fitness.",
    partnerElite: "Hi ACNi, I would like to enquire about elite Space Concepts — Architecture / Builders / Interiors. Ref: ACNI-WEB-ELITE",
    partnerSunny: "Hi ACNi, I would like to enquire about Sunny Hyderabadi Biryani House — corporate event / bulk order. Ref: ACNI-WEB-SUNNY"
  },

  media: {
    headerEmblem: "./assets/logo-realty-badge.png",
    heroPoster: "./assets/hero.jpg",
    heroVideo: "./assets/hero.mp4",
    motionLogo: "./assets/logo-motion.png",
    realtyLogo: "./assets/logo-realty.png",
    realtyPoster: "./assets/realty.jpg",
    realtyVideo: "./assets/realty.mp4",
    fitnessPoster: "./assets/fitness.jpg",
    fitnessVideo: "./assets/fitness.mp4",
    partnerSunnyLogo: "./assets/partner-sunny.jpg"
  }
};
