/**
 * ACNi Flagship Website V2 — Production Configuration
 * All asset paths are repository-relative (./assets/...) so the site works on
 * GitHub Pages (/acni-website/), Cloudflare Pages, and local file:// preview.
 */
window.ACNI_CONFIG = {
  brand: "ACNi",
  whatsappNumber: "918610080715",
  phoneDisplay: "+91 86100 80715",
  phoneHref: "tel:+918610080715",
  instagramHandle: "@acni_realty",
  instagramUrl: "https://www.instagram.com/acni_realty/",
  email: "ACNi.realestate@gmail.com",

  // External Digital Storefronts (no embedded checkout or copied pricing)
  store: {
    gumroadUrl: "https://acni.gumroad.com/",
    topmateUrl: "https://topmate.io/acni/"
  },

  // Verified connected social profiles
  socials: {
    instagram: "https://www.instagram.com/acni_realty/",
    facebook: "https://www.facebook.com/999404049917376",
    youtube: "https://www.youtube.com/channel/UC30-HNpQrh5-7d4p0JCo-Fg"
  },

  defaultLang: "ta",

  // Feature flags (flip to true after founder approval)
  SHOW_PLOT_DEMO: true,
  PLOT_DEMO_URL: "https://thaiyur-plots.netlify.app/",
  SHOW_SERVICES_PDF: false,
  SERVICES_PDF_URL: "./assets/services.pdf",

  // Referral persistence
  referralStorageKey: "acni_ref_code",
  referralDays: 30,

  // Editable offer text used in Brand Kit section (only ₹599 displayed)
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
    fitness: "Hi ACNi, I would like to know about ACNi Fitness.",
    partnerElite: "Hi ACNi, I would like to enquire about elite Space Concepts — Architecture / Builders / Interiors. Ref: ACNI-WEB-ELITE",
    partnerSunny: "Hi ACNi, I would like to enquire about Sunny Hyderabadi Biryani House — corporate event / bulk order. Ref: ACNI-WEB-SUNNY"
  },

  // Verified V2 media assets (all copied into dist/assets/)
  media: {
    heroVideo: "./assets/hero.mp4",
    heroPoster: "./assets/hero.jpg",

    logos: {
      motion: "./assets/logo-motion.png",
      realty: "./assets/logo-realty.png",
      realtyPortrait: "./assets/logo-realty-portrait.png",
      realtyBadge: "./assets/logo-realty-badge.png",
      fitness: "./assets/logo-fitness.png"
    },

    kitItems: [
      {
        id: "kit-1",
        type: "image",
        src: "./assets/kit-1.jpg",
        poster: "./assets/kit-1.jpg",
        title: { en: "3D Logo Still", ta: "3D Logo மாதிரி" },
        meta: { en: "Salon emblem frame", ta: "Salon emblem காட்சி" }
      },
      {
        id: "kit-2",
        type: "video",
        src: "./assets/kit-2.mp4",
        poster: "",
        posterFrameTime: 0.5,
        duration: "4s",
        title: { en: "Logo Animation Reveal", ta: "Logo Animation Reveal" },
        meta: { en: "4s silent motion reveal", ta: "4s silent motion மாதிரி" }
      },
      {
        id: "kit-3",
        type: "video-lang",
        srcEn: "./assets/kit-3.mp4",
        srcTa: "./assets/kit-3-ta.mp4",
        poster: "./assets/kit-1.jpg",
        duration: "18s",
        title: { en: "18s Promo Reel Sample", ta: "18s Promo Reel மாதிரி" },
        meta: { en: "EN / TA language versions", ta: "EN / தமிழ் பதிப்புகள்" }
      },
      {
        id: "kit-cafe",
        type: "video",
        src: "./assets/kit-cafe.mp4",
        poster: "",
        posterVariant: "cafe",
        title: { en: "Cafe 4-in-1 Showcase", ta: "Cafe 4-in-1 காட்சி" },
        meta: { en: "₹599 Brand Kit sample", ta: "₹599 Brand Kit மாதிரி" }
      }
    ],

    realtyVideo: "./assets/realty.mp4",
    realtyPoster: "./assets/realty.jpg",

    fitnessVideo: "./assets/fitness.mp4",
    fitnessPoster: "./assets/fitness.jpg"
  }
};
