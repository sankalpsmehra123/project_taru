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
      headerImageUrl: "Website Data/Taru-Brand-Kit/01-Logos/Horizontal/taru-horizontal-forest.svg",
      // Guidelines: Primary lockup on Forest footer background
      footerImageUrl: "Website Data/Taru-Brand-Kit/01-Logos/Primary/taru-primary-rice.svg",
      monogramUrl: "Website Data/Taru-Brand-Kit/01-Logos/Monogram/taru-monogram-brass.svg",
      sealUrl: "Website Data/Taru-Brand-Kit/01-Logos/Seal/taru-seal-forest.svg",
      bilingualWordmarkUrl: "Website Data/Taru-Brand-Kit/01-Logos/Wordmark/taru-wordmark-bilingual-forest.svg",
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
    video: "Website Data/Website Videos/TARU.mp4",
    posterImage: "Website Data/Website Images/PADDLE COMB/Gemini_Generated_Image_9wupds9wupds9wup (3).png",
    imageAlt: "Taru bamboo and neem wood everyday essentials"
  },

  collections: [
    {
      id: "hair-care",
      title: "Combs & brushes",
      subtitle: "Neem wood combs and laminated bamboo paddles",
      image: "Website Data/Website Images/COMB/Gemini_Generated_Image_8juw7r8juw7r8juw (1).png",
      href: "shop.html?category=hair-care"
    },
    {
      id: "oral-care",
      title: "Oral care",
      subtitle: "Bamboo toothbrushes with soft charcoal bristles",
      image: "Website Data/Website Images/TOOTH BRUSH/Gemini_Generated_Image_6850le6850le6850 (2).png",
      href: "shop.html?category=oral-care"
    },
    {
      id: "bath-living",
      title: "Fine-tooth combs",
      subtitle: "Dual-wood styling combs with engraved seal",
      image: "Website Data/Website Images/TOOTH BRUSH/Gemini_Generated_Image_esr9cmesr9cmesr9 (3).png",
      href: "shop.html?category=bath-living"
    },
    {
      id: "signature-sets",
      title: "Home sets",
      subtitle: "Everyday objects gathered in paper and kraft",
      image: "Website Data/Website Images/PADDLE COMB/Gemini_Generated_Image_9wupds9wupds9wup (3).png",
      href: "shop.html?category=signature-sets"
    }
  ],

  editorialFeature: {
    eyebrow: "01 — WHO WE ARE",
    title: "Made from what grows. Made to last.",
    paragraphs: [
      "Taru makes the everyday objects of an Indian home — combs, brushes, bottles, bowls, candles, stationery — from bamboo, neem, cork, coconut and other natural materials, so the plastic versions can quietly leave the house.",
      "तरु is the Sanskrit word for tree. Everything we offer either grew, or came from something that did. We don’t lecture. We make good objects, price them fairly, and let the material do the talking."
    ],
    quote: "Quiet. Earthy. Made to last.",
    cta: { label: "Read our story", href: "about.html" },
    image: "Website Data/Website Images/TOOTH BRUSH/Gemini_Generated_Image_esr9cmesr9cmesr9 (1).png",
    imageAlt: "Close-up of engraved Taru seal on natural wood grain"
  },

  valuePillars: [
    {
      title: "Material first",
      detail: "Bamboo, neem wood, cork, and seasoned hardwood with honest finishes."
    },
    {
      title: "Built to keep",
      detail: "Everyday objects shaped to last for years rather than weeks."
    },
    {
      title: "Paper and kraft",
      detail: "Wrapped in uncoated paper, kraft bands, and wax seals — no plastic tape."
    },
    {
      title: "Priced fairly",
      detail: "Share your thoughts in our Pre-Launch Poll before our first batch opens."
    }
  ],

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
