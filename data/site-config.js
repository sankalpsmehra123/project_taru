/**
 * TARU (तरु) — OFFICIAL BRAND & PRE-LAUNCH SITE CONFIGURATION
 * Content, voice, logos, colours, and messaging follow Project Taru — Guidelines.pdf
 */

window.TARU_CONFIG = {
  brand: {
    name: "TARU",
    hindiName: "तरु",
    tagline: "Quiet. Earthy. Made to last.",
    originLine: "Natural goods · Made in India",
    logo: {
      mode: "image",
      // Guidelines: Horizontal lockup for website header (min 180px on screen)
      headerImageUrl: "website-data/brand-kit/logos/horizontal/taru-horizontal-forest.svg",
      // Guidelines: Primary lockup on Forest footer background
      footerImageUrl: "website-data/brand-kit/logos/primary/taru-primary-rice.svg",
      monogramUrl: "website-data/brand-kit/logos/monogram/taru-monogram-brass.svg",
      sealUrl: "website-data/brand-kit/logos/seal/taru-seal-forest.svg",
      bilingualWordmarkUrl: "website-data/brand-kit/logos/wordmark/taru-wordmark-bilingual-forest.svg",
      alt: "Taru — Natural Goods"
    },
    copyright: "© 2026 Taru (तरु). Quiet. Earthy. Made to last."
  },

  launchMode: "pre-launch",

  announcements: [
    "तरु · Natural goods · Made in India · Pre-launch preview",
    "Made from what grows. Made to last. · Share your interest in our Pre-Launch Poll",
    "Bamboo, neem, cork and coconut, for the Indian home"
  ],

  navigation: [
    { label: "Home", href: "index.html" },
    { label: "Collection", href: "shop.html" },
    { label: "The Objects", href: "index.html#signatures" },
    { label: "Who We Are", href: "about.html" },
    { label: "Pre-Launch Poll", href: "index.html#interest-poll" }
  ],

  hero: {
    eyebrow: "तरु · NATURAL GOODS · MADE IN INDIA",
    headline: "Everyday things, made from what grows.",
    subheadline:
      "Bamboo, neem, cork and coconut, for the Indian home. Currently in pre-launch preview — explore our first objects and share your pricing thoughts in the Pre-Launch Poll.",
    primaryCta: { label: "Preview collection", href: "shop.html" },
    secondaryCta: { label: "Pre-Launch Poll", href: "index.html#interest-poll" },
    video: "website-data/videos/TARU.mp4",
    posterImage: "website-data/images/paddle-comb/Gemini_Generated_Image_9wupds9wupds9wup (3).png",
    imageAlt: "Taru bamboo and neem wood everyday essentials"
  },

  editorialFeature: {
    eyebrow: "02 — MATERIAL & PURPOSE",
    title: "Made from what grows. Made to last.",
    paragraphs: [
      "Taru makes the everyday objects of an Indian home — combs, brushes, bottles, bowls, candles, stationery — from bamboo, neem, cork, coconut and other natural materials, so the plastic versions can quietly leave the house.",
      "तरु is the Sanskrit word for tree. Everything we offer either grew, or came from something that did. We don’t lecture. We make good objects, price them fairly, and let the material do the talking."
    ],
    image: "website-data/images/toothbrush/Gemini_Generated_Image_esr9cmesr9cmesr9 (1).png",
    imageAlt: "Close-up of engraved Taru seal on natural wood grain"
  },

  poll: {
    eyebrow: "PRE-LAUNCH POLL",
    title: "Pre-Launch Poll — Which objects belong in your home.",
    subtitle:
      "Our first batch is not yet open for purchase. Select the objects you would bring home, vote on a fair price range, and leave your email to hear when doors open.",
    popupDelayMs: 3000,
    priceRanges: [
      { id: "under-399", label: "Under ₹399", hint: "Single toothbrushes & small objects" },
      { id: "400-699", label: "₹400 – ₹699", hint: "Neem combs & wooden trays" },
      { id: "700-999", label: "₹700 – ₹999", hint: "Bamboo paddle brushes" },
      { id: "1000-1499", label: "₹1,000 – ₹1,499", hint: "Paired objects & small sets" },
      { id: "1500-plus", label: "₹1,500+", hint: "Complete home gift boxes" }
    ],
    intentLevels: [
      "Planning to order when the first batch opens",
      "Interested — depends on final pricing",
      "Exploring the collection for now"
    ]
  },

  contact: {
    email: "care@projecttaru.com",
    phone: "+91 00000 00000",
    address: "Studio Address Placeholder, City, State, India",
    hours: "Mon – Sat, 10:00 AM – 6:30 PM IST",
    instagram: "#",
    pinterest: "#"
  }
};
