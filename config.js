/* ============================================================
   Vaikunth Moksha — SITE CONFIG  (edit this ONE file)
   ------------------------------------------------------------
   Change phone, WhatsApp, city or any price here and the whole
   website updates. Then re-run:  node scripts/generate-knowledge.mjs
   so the /knowledge files (for the Trestelo AI) stay in sync.
   Items marked TODO must be replaced before launch.
   ============================================================ */
window.VM_CONFIG = {
  /* TODO(owner): replace every placeholder below before launch */
  brand: "Vaikunth Moksha",
  tagline: "A professional company with a seva heart.",
  phoneDisplay: "24x7",                      // TODO: real 24x7 number (display text only)
  phoneHref: "tel:+91XXXXXXXXXX",          // TODO: match phoneDisplay
  whatsappNumber: "91XXXXXXXXXX",          // TODO: digits only, country code + number
  email: "care@vaikunthmoksha.example",    // TODO: real inbox
  cityServed: "Delhi NCR",                 // TODO: confirm launch city
  address: "2nd Floor, Basant Lok Community Centre, Vasant Vihar, New Delhi – 110057", // TODO(owner): invented demo address — replace with the real office address before launch
  hours: "Open 24 hours, every day",
  instagram: "https://instagram.com/vmoksha",   // TODO: confirm handle (@vmoksha)
  youtube: "https://youtube.com/@vaikunthmoksha", // TODO: confirm channel
  siteUrl: "https://vaikunthmoksha.com",  // TODO: real domain (used in sitemap/OG)

  /* --- Seva Fund (stated openly on every Standard/Premium invoice) --- */
  sevaFund: {
    perCaseInr: 500,
    sponsorFarewellInr: 25000,
    casesFundedPlaceholder: 0,   // TODO: update monthly with real counts
    amountSpentInrPlaceholder: 0 // TODO: update monthly with real total
  },

  /* --- Trestelo AI receptionist (plug-in; no chatbot code lives here) --- */
  trestelo: {
    enabled: true,
    widgetId: "lb_widget_4c8f02606c7170b9c28993c8d693d0ca62bb",
    baseUrl: "https://app.dev.trestelo.com",
    theme: "light",
    launcherPosition: "bottom-right",
    title: "vaikunth-moksha",
    greeting: "Hi! How can we help you today?",
    widgetScriptUrl: "https://app.dev.trestelo.com/widget/chat-widget-embed.js"
  },

  /* --- Forms: point at Trestelo/CRM endpoint later.
         Leave as "" to use email (mailto) fallback built into the site. --- */
  formEndpoint: "",                          // TODO: e.g. "https://your-crm.example/leads"

  /* --- THE single price source. Every page reads from here. --- */
  packages: [
    {
      id: "shanti", tier: "Basic", sanskrit: "Shanti (peace)",
      priceMinInr: 25000, priceMaxInr: 25000, mostChosen: false,
      whoFor: "The essentials, done correctly — for a simple, dignified farewell without a large gathering.",
      included: [
        "Named personal coordinator, from the first call to the last ritual",
        "Hearse within the Delhi NCR service area",
        "Samagri kit for the rites",
        "Pandit or priest for the antim sanskar, as per your family's faith and community",
        "Cremation or burial-ground coordination — slot confirmed personally by your coordinator",
        "Death-registration guidance, step by step"
      ],
      notIncluded: [
        "Freezer box, tent and chairs, and livestream (Standard and Premium)",
        "Aftercare rites beyond registration guidance — planned with you if needed"
      ]
    },
    {
      id: "smriti", tier: "Standard", sanskrit: "Smriti (remembrance)",
      priceMinInr: 40000, priceMaxInr: 40000, mostChosen: true,
      whoFor: "Most families choose this — the complete farewell, with time for relatives to gather.",
      included: [
        "Everything in Basic / Shanti",
        "Freezer box for up to 24 hours, while family travels",
        "Flowers for the farewell",
        "Tent and chairs at home for the gathering",
        "Asthi kalash and day-3/4 ritual coordination",
        "Documentation checklist support",
        "₹500 Seva Fund contribution, stated openly on your invoice"
      ],
      notIncluded: [
        "Livestream and recording (Premium)",
        "Haridwar asthi visarjan travel and bhajan/PA (Premium)",
        "Catering for a large gathering — quoted in writing first"
      ]
    },
    {
      id: "vaikunth", tier: "Premium", sanskrit: "Vaikunth (the divine abode)",
      priceMinInr: 70000, priceMaxInr: 70000, mostChosen: false,
      whoFor: "For larger gatherings, and families who live far away — we carry every detail, including the days after.",
      included: [
        "Everything in Standard / Smriti",
        "Private livestream with recording, for family abroad (with consent)",
        "Dedicated senior coordinator",
        "Chautha and terahvi arrangement support",
        "Haridwar asthi visarjan coordination",
        "Bhajan / PA arrangements",
        "₹500 Seva Fund contribution, stated openly on your invoice"
      ],
      notIncluded: [
        "Venue hire and catering, extra freezer days, outstation transport, extra priests or rituals, and obituary ads — at actuals, quoted in writing first"
      ]
    },
    {
      id: "param", tier: "Param", sanskrit: "Param (the highest honour)",
      priceMinInr: 200000, priceMaxInr: 200000, onwards: true, mostChosen: false,
      whoFor: "For multi-day rituals, larger gatherings and arrangements across cities — shaped entirely around your family.",
      included: [
        "Fully customised plan, quoted item-by-item in writing before anything starts",
        "Multi-day rituals and larger gatherings",
        "Outstation and multi-city arrangements",
        "Hosting support for NRI family travelling in",
        "A dedicated senior coordinator throughout",
        "A larger Seva contribution in your loved one's name, stated openly"
      ],
      notIncluded: [
        "Venue, catering, extra freezer days, outstation transport and obituary ads — at actuals, quoted in writing first"
      ]
    }
  ],
  atActualsNote: "Indicative pricing. Your final itemised estimate is confirmed in writing before anything starts. Municipal / crematorium / burial-ground fees are separate, at actuals, with receipt — Delhi MCD CNG/electric cremation is free. No surge pricing, day or night.",
  /* --- Faiths. Each faith uses its OWN vocabulary. Never impose one faith's words on another. --- */
  faiths: [
    { id: "hindu", name: "Hindu", variants: "Punjabi · Baniya / Marwari · Bengali · Arya Samaj · Gujarati · Tamil · Telugu · Malayali · Sindhi · Nepali",
      happens: "Last bath and dressing, prayers at home, the journey to the cremation ground, and the cremation rite led by your family priest or our arranged officiant.",
      timing: "Usually within 24 hours, at a slot your coordinator confirms personally with the crematorium.",
      leads: "Family priest, or an officiant we arrange who follows your family's custom.",
      after: "Asthi (ashes) collection, then chautha (4th day), and terahvi (13th day) as per family custom.",
      weArrange: "Slot booking, hearse, samagri, officiant, seating, flowers, asthi collection and later-rite planning." },
    { id: "sikh", name: "Sikh", variants: "Antam Sanskar (final rite), with Ardas (prayer) and Bhog (concluding prayers)",
      happens: "Prayers and kirtan at home or gurdwara, Ardas, and the cremation. The family follows the maryada (customary practice) of its gurdwara.",
      timing: "Usually the next day, at a slot your coordinator confirms personally.",
      leads: "Granthi Sahib or the family's chosen sevadar (volunteer).",
      after: "Bhog on the 10th day, or as the family decides, with bhog flowers (phul) immersion.",
      weArrange: "Gurdwara coordination, transport, seating, flowers, and bhog arrangements." },
    { id: "jain", name: "Jain", variants: "No elaborate ritual display; simplicity is the custom",
      happens: "A quiet farewell with prayers, in keeping with Jain simplicity. The family decides the form; we follow.",
      timing: "Usually the same day or next day, confirmed personally by your coordinator.",
      leads: "Family elder or a Jain priest, as the family prefers.",
      after: "Uthamna (rising ceremony) and prayers as per family custom.",
      weArrange: "Transport, slot booking, flowers, seating, and a calm, unhurried pace." },
    { id: "muslim", name: "Muslim", variants: "Janaza (funeral prayer), Ghusl (ritual washing), Kafan (shroud)",
      happens: "Ghusl and kafan with dignity, Janaza prayer, and burial. Family and community take part as per custom.",
      timing: "Burial usually the same day, at the burial ground your coordinator confirms personally.",
      leads: "Imam Sahib or family elder, as the family decides.",
      after: "Chehlum (40th day remembrance) and isal-e-sawab (prayers for the departed) as per family custom.",
      weArrange: "Burial-ground coordination, transport, seating, and respectful handling throughout." },
    { id: "christian", name: "Christian", variants: "Wake, Requiem / funeral Mass or service, and burial",
      happens: "Wake or prayer service at home or church, a funeral service, and burial led by the family's priest or pastor.",
      timing: "Usually within 24–48 hours, confirmed personally by your coordinator with church and burial ground.",
      leads: "Parish priest, pastor, or family-chosen clergy.",
      after: "30th-day memorial Mass or service, as per family custom.",
      weArrange: "Church and burial coordination, coffin, hearse, flowers, seating, and livestream on request." },
    { id: "buddhist", name: "Buddhist", variants: "Prayers and chanting for the departed",
      happens: "Monks or family lead prayers and chanting. The family chooses the form; we support it quietly.",
      timing: "As the family decides, confirmed personally by your coordinator.",
      leads: "Buddhist monks or family elder, as preferred.",
      after: "Remembrance prayers on days the family chooses.",
      weArrange: "Venue, transport, flowers, seating, and time kept unhurried." },
    { id: "humanist", name: "No ritual / humanist", variants: "A simple, personal farewell",
      happens: "A dignified, non-religious farewell shaped around the person's life, words, and music the family chooses.",
      timing: "At a crematorium slot your coordinator confirms personally.",
      leads: "A celebrant or family member, as you prefer.",
      after: "A remembrance gathering whenever the family wishes.",
      weArrange: "Venue, transport, flowers, music, and a tribute display." }
  ],

  communities: ["Gujarati","Marwadi / Baniya","Jain","Bengali","Punjabi","Sindhi","Nepali","Tamil","Telugu","Malayali","Muslim","Christian"],

  faqs: [
    { q: "What will it cost? Will the price change at night?",
      a: "Published fixed prices: Basic Shanti ₹25,000, Standard Smriti ₹40,000, Premium Vaikunth ₹70,000, and Param from ₹2,00,000. Indicative pricing — your final itemised estimate is confirmed in writing before anything starts. Delhi MCD CNG/electric cremation is free; other municipal fees are at actuals with receipt. No surge pricing, day or night." },
    { q: "How soon can the cremation or burial happen?",
      a: "We never present a slot as guaranteed online. Your coordinator confirms the crematorium or burial slot, the officiant, and the hearse personally, then calls you back with confirmed times." },
    { q: "What if the death is medico-legal (accident or unnatural)?",
      a: "Such cases need police and post-mortem clearance before the final rite. We stay with the family through that process and arrange everything as soon as clearance is received." },
    { q: "Can family abroad watch the funeral?",
      a: "Yes. Premium includes a private livestream and recording (with the family's consent). We also share photos of the arrangements and an itemised bill with receipts." },
    { q: "Can I pay from abroad?",
      a: "Yes. We accept payment from abroad and share an itemised bill. Your coordinator works in your time zone — Toronto, Gulf, UK or US friendly hours." },
    { q: "What is pre-registration? Do we pay in full?",
      a: "You record your parents' wishes, ritual choices, documents and contacts with us. There is no big prepayment — only a small refundable deposit. The funeral is paid for only when it is needed." },
    { q: "What is the Seva Fund? Is my money mixed with charity?",
      a: "₹500 from every Standard and Premium case goes to the Vaikunth Moksha Seva Fund, stated openly on your invoice. The fund gives a free basic farewell to a family in dire need. Charity money is never mixed invisibly; it is open, stated, and separate." },
    { q: "Do you serve all faiths?",
      a: "Yes — Hindu (all regional customs), Sikh, Jain, Muslim, Christian, Buddhist, and no-ritual humanist farewells. Your family's custom comes first. We ask, we never assume." }
  ],

  bookableServices: [
    "Urgent Coordinator Callback", "Pre-plan Consultation", "Aftercare Ritual Booking",
    "Asthi / Pind Daan Planning", "Repatriation Consultation"
  ],

  whatsappMessages: {
    default: "Hello, I need help arranging a funeral. Please guide me.",
    packages: "Hello, I need help arranging a funeral in {city}. Please share package details.",
    nri: "Hello, I am calling from abroad about my parent in India. I need help.",
    faiths: "Hello, I would like to know how you arrange funerals for my faith.",
    preplan: "Hello, I want to pre-register my parents' wishes. Please guide me.",
    seva: "Hello, I would like to know how the Seva Fund and sponsorship work.",
    callback: "Hello, please arrange an urgent coordinator callback."
  }
};

