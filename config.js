/**
 * ACNi Flagship Website V1 — Editable Configuration
 * Update phone, links, offer copy, feature flags, and media filenames here.
 * All paths for media are relative to dist/ (place files in dist/assets/).
 */
window.ACNI_CONFIG = {
  brand: "ACNi",
  whatsappNumber: "918610080715",
  phoneDisplay: "+91 86100 80715",
  phoneHref: "tel:+918610080715",
  instagramHandle: "@acni_realty",
  instagramUrl: "https://www.instagram.com/acni_realty/",
  email: "ACNi.realestate@gmail.com",

  defaultLang: "ta",

  // Feature flags
  SHOW_PLOT_DEMO: false,
  PLOT_DEMO_URL: "https://thaiyur-plots.netlify.app/",

  // Referral persistence
  referralStorageKey: "acni_ref_code",
  referralDays: 30,

  // Editable offer text used in Brand Kit section
  brandKitOffer: {
    ta: "3D Logo, Logo Animation, Services Poster, Promo Reel. New Year offer ₹599 — முதல் 10 பேருக்கு.",
    en: "3D logo, logo animation, services poster and promo reel. New Year offer ₹599, first 10 customers."
  },

  // Pre-filled WhatsApp messages (Ref: CODE is appended automatically when present)
  messages: {
    general: "Hi ACNi, I would like to know about your services.",
    brandKit: "Hi ACNi, I want the ₹599 Brand Kit.",
    website: "Hi ACNi, I need a business website.",
    realty: "Hi ACNi, I want a demo for my project.",
    fitness: "Hi ACNi, I would like to know about ACNi Fitness."
  },

  // Media assets — leave empty ("") until files are copied into dist/assets/
  // Setting paths here only when the files exist prevents browser 404 console errors.
  media: {
    // Example: "assets/logo.png"
    logo: "",

    // Example: "assets/hero.mp4" and "assets/hero.jpg"
    heroVideo: "",
    heroPoster: "",

    // Brand Kit gallery items: type can be "image" or "video"
    // Examples:
    //   { id: "kit-1", type: "image", src: "assets/kit-1.jpg", poster: "", label: "kit-1" }
    //   { id: "kit-2", type: "video", src: "assets/kit-2.mp4", poster: "assets/kit-2.jpg", label: "kit-2" }
    kitItems: [
      { id: "kit-1", type: "image", src: "", poster: "", label: "kit-1" },
      { id: "kit-2", type: "video", src: "", poster: "", label: "kit-2" },
      { id: "kit-3", type: "video", src: "", poster: "", label: "kit-3" }
    ],

    // Example: "assets/realty.mp4" or "assets/realty.jpg"
    realtyVideo: "",
    realtyImage: ""
  }
};
