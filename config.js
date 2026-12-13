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
  siteUrl: "https://www.vaikunthmoksha.example",  // TODO: real domain (used in sitemap/OG)

  /* --- Seva Fund (stated openly on every Standard/Premium invoice) --- */
  sevaFund: {
    perCaseInr: 500,
    sponsorFarewellInr: 15000,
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
      priceMinInr: 15000, priceMaxInr: 20000, mostChosen: false,
      whoFor: "A simple, dignified farewell. For families who want the essentials handled correctly, without a large gathering.",
      included: [
        "Personal coordinator, on call from the first call to the final rite",
        "Crematorium or burial-ground slot booking — coordinator confirms personally",
        "Hearse within the city, with attendant",
        "Officiant arranged as per your faith and family custom",
        "Samagri, kafan or coffin coordination, as your faith requires",
        "Flowers and seating for close family",
        "Tea and light refreshment for family",
        "Guidance on documents and death certificate steps"
      ],
      notIncluded: [
        "Livestream (add on request)", "Food for a large gathering",
        "Asthi collection and visarjan rites", "Newspaper obituary"
      ]
    },
    {
      id: "smriti", tier: "Standard", sanskrit: "Smriti (remembrance)",
      priceMinInr: 27000, priceMaxInr: 35000, mostChosen: true,
      whoFor: "Most families choose this. A complete farewell, with room for relatives, a condolence meeting, and every step guided.",
      included: [
        "Everything in Basic / Shanti",
        "Private livestream link for family abroad (with consent)",
        "Condolence meeting arrangements and seating for guests",
        "Food and tea for family and guests at the gathering",
        "Asthi collection after cremation",
        "Memorial photo display and a simple tribute page",
        "Document guidance, including death certificate follow-up"
      ],
      notIncluded: [
        "Asthi visarjan travel and rites (arranged on request)",
        "Tribute film production", "Newspaper obituary"
      ]
    },
    {
      id: "vaikunth", tier: "Premium", sanskrit: "Vaikunth (the divine abode)",
      priceMinInr: 45000, priceMaxInr: 65000, mostChosen: false,
      whoFor: "For larger gatherings and families who want us to carry every detail — venue, food, rituals for 13 days, and remembrance.",
      included: [
        "Everything in Standard / Smriti",
        "Larger venue and full guest seating and catering coordination",
        "Tribute film with family photos and music",
        "Aftercare rituals planned: chautha, terahvi / bhog / chehlum as your faith requires",
        "Asthi visarjan arranged at a place your family chooses",
        "Newspaper obituary placed for the family",
        "A dedicated senior coordinator for the full 13 days"
      ],
      notIncluded: ["Travel outside the city", "Repatriation flights (quoted separately)"]
    }
  ],
  atActualsNote: "Municipal, crematorium or burial-ground fees are charged at actuals, shown separately with receipt. No surge pricing — day or night.",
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
      a: "Our packages are published: Basic Shanti ₹15,000–20,000, Standard Smriti ₹27,000–35,000, Premium Vaikunth ₹45,000–65,000. Municipal or crematorium fees are at actuals, shown separately with receipt. There is no surge pricing, day or night." },
    { q: "How soon can the cremation or burial happen?",
      a: "We never present a slot as guaranteed online. Your coordinator confirms the crematorium or burial slot, the officiant, and the hearse personally, then calls you back with confirmed times." },
    { q: "What if the death is medico-legal (accident or unnatural)?",
      a: "Such cases need police and post-mortem clearance before the final rite. We stay with the family through that process and arrange everything as soon as clearance is received." },
    { q: "Can family abroad watch the funeral?",
      a: "Yes. Standard and Premium include a private livestream link (with the family's consent). We also share photos of the arrangements and an itemised bill with receipts." },
    { q: "Can I pay from abroad?",
      a: "Yes. We accept payment from abroad and share an itemised bill. Your coordinator works in your time zone — Toronto, Gulf, UK or US friendly hours." },
    { q: "What is pre-registration? Do we pay in full?",
      a: "You record your parents' wishes, ritual choices, documents and contacts with us. There is no big prepayment — only a small planning fee. The funeral is paid for only when it is needed." },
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

