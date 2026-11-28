/**
 * Single source of truth for all site content.
 *
 * This file is intentionally data-driven: the whole site can be re-skinned for
 * another company (e.g. "Dhanabalan and co") by editing values here, without
 * touching component markup.
 */

export const publicAsset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const company = {
  name: "EquitiFy",
  fullName: "EquitiFy Assets",
  legalName: "EquitiFy Assets",
  tagline: "Own the Deal, Skip the Syndicate",
  email: "business@EquitiFy.net",
  phone: "(214) 427-1835",
  phoneHref: "tel:+12144271835",
  address: {
    line1: "555 Republic Drive #525",
    line2: "Plano, TX 75074",
  },
  hours: "Mon-Fri: 9 AM - 5 PM",
  subsidiaries: ["Assets", "Capital", "Holding", "Realty"],
  attribution: "Powered by",
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Properties", href: "/properties" },
  { label: "about us", href: "/about" },
];

export const ctaLabel = "Contact Us";

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "COMPANY",
    links: [
      { label: "Home", href: "/" },
      { label: "How we work", href: "/how-we-work" },
      { label: "Properties", href: "/properties" },
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "Legal Disclaimer", href: "/resources/legal-disclaimer" },
      { label: "Disclosures", href: "/resources/disclosures" },
      { label: "Privacy Policy", href: "/resources/privacy-policy" },
    ],
  },
];

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/", icon: "svg-589477719_621" },
  { name: "Facebook", href: "https://www.facebook.com/", icon: "svg310011706_499" },
  { name: "Instagram", href: "https://www.instagram.com/", icon: "svg-12443171_2616" },
  { name: "YouTube", href: "https://www.youtube.com/", icon: "svg-2008878208_1064" },
  { name: "TikTok", href: "https://www.tiktok.com/", icon: "svg-883545981_460" },
] as const;

/* ------------------------------------------------------------------ */
/* Home — hero                                                         */
/* ------------------------------------------------------------------ */
export const hero = {
  prefix: "100%",
  cycle: ["Ownership", "Cash Flow", "Tax Benefits"],
  lines: [
    "EquitiFy Assets sources off-market commercial properties built around your vision.",
    "We run the deal end-to-end. You keep 100%.",
  ],
  cta: "START INVESTING",
};

/* ------------------------------------------------------------------ */
/* Home — two-up access/terms                                          */
/* ------------------------------------------------------------------ */
export const accessPoints = [
  {
    no: "01",
    title: "Exclusive Access",
    body: "The best properties never reach a listing. Ours come through an ownership network built over decades, where sellers, tenants, and advisors bring deals directly to us.",
    icon: "lock",
  },
  {
    no: "02",
    title: "Institutional Terms",
    body: "We buy the same properties we bring to you, in the same markets, held to the standards that built our own portfolio. If we would not own it ourselves, we would not bring it to you.",
    icon: "target",
  },
];

/* ------------------------------------------------------------------ */
/* Home — tenants marquee                                              */
/* ------------------------------------------------------------------ */
export const tenants = [
  { name: "FedEx", img: publicAsset("/assets/images/tenant-fedex.webp") },
  { name: "Five Guys", img: publicAsset("/assets/images/tenant-five-guys.webp") },
  { name: "McDonald's", img: publicAsset("/assets/images/tenant-mcdonalds.webp") },
  { name: "Exxon", img: publicAsset("/assets/images/tenant-exxon.webp") },
  { name: "Take 5 Oil", img: publicAsset("/assets/images/tenant-take-5-oil.webp") },
  { name: "QuikTrip", img: publicAsset("/assets/images/tenant-quiktrip.webp") },
  { name: "Sherwin-Williams", img: publicAsset("/assets/images/tenant-sherwin-williams.webp") },
  { name: "Cracker Barrel", img: publicAsset("/assets/images/tenant-cracker-barrel.webp") },
  { name: "Outback", img: publicAsset("/assets/images/tenant-outback.webp") },
  { name: "Chili's", img: publicAsset("/assets/images/tenant-chilis.webp") },
  { name: "Portillo's", img: publicAsset("/assets/images/tenant-portillos.webp") },
  { name: "Kwik Kar", img: publicAsset("/assets/images/tenant-kwik-kar.webp") },
  { name: "Murphy USA", img: publicAsset("/assets/images/tenant-murphy-usa.webp") },
  { name: "Taco Bell", img: publicAsset("/assets/images/tenant-taco-bell.webp") },
  { name: "Pizza Hut", img: publicAsset("/assets/images/tenant-pizza-hut.webp") },
  { name: "Bird Call", img: publicAsset("/assets/images/tenant-bird-call.webp") },
  { name: "Valero", img: publicAsset("/assets/images/tenant-valero.webp") },
  { name: "First Watch", img: publicAsset("/assets/images/tenant-first-watch.webp") },
  { name: "Chipotle", img: publicAsset("/assets/images/tenant-chipotle.webp") },
  { name: "Starbucks", img: publicAsset("/assets/images/tenant-starbucks.webp") },
  { name: "Subway", img: publicAsset("/assets/images/tenant-subway.webp") },
];

/* ------------------------------------------------------------------ */
/* Home — investment strategy (4 steps)                                */
/* ------------------------------------------------------------------ */
export const strategy = {
  badge: "Investment Strategy",
  heading: "Invest With Strategy, Own With Confidence",
  intro:
    "At EquitiFy Assets, every deal is sourced and structured before it reaches you. Our experience ensures every asset is positioned to hold its value long after the closing.",
  steps: [
    {
      no: "01",
      tab: "Sourcing",
      title: "We Source",
      body: "Our preferred title partners run the search, clearance, and settlement alongside the acquisition rather than behind it.",
      coin: "search",
    },
    {
      no: "02",
      tab: "Selection",
      title: "You Choose",
      body: "Review pre-vetted opportunities and choose the one that fits your goals.",
      coin: "badge",
    },
    {
      no: "03",
      tab: "Execution",
      title: "We Close",
      body: "Every stage of the transaction is handled in-house by 50+ full-time specialists, from financing to closing.",
      coin: "handshake",
    },
    {
      no: "04",
      tab: "Ownership",
      title: "You Own",
      body: "Own 100% of a commercial property that generates cash flow from day one without any operational responsibility.",
      coin: "building",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Home / About — animated counters                                    */
/* ------------------------------------------------------------------ */
export type Stat = {
  from: number;
  to: number;
  prefix: string;
  suffix: string;
  /** Decimal places, e.g. 1 for "$1.5B". */
  decimals?: number;
  label: string;
};

export const stats: {
  badge: string;
  heading: string;
  intro: string;
  items: Stat[];
} = {
  badge: "Proven record",
  heading: "Markets Move, Our Standards Don't",
  intro:
    "Every acquisition behind these numbers was made the same way and held under a standard that has never changed.",
  items: [
    { from: 0, to: 1.5, prefix: "$", suffix: "B", decimals: 1, label: "In Transactions Completed" },
    { from: 0, to: 750, prefix: "$", suffix: "M", label: "Targeted Transaction Amount in 2026" },
    { from: 0, to: 435, prefix: "$", suffix: "M", label: "Pre-Vetted Investments in Our Pipeline" },
  ],
};

/* ------------------------------------------------------------------ */
/* Home — divisions                                                    */
/* ------------------------------------------------------------------ */
export const divisions = {
  badge: "DIVISIONS",
  heading: "Full Cycle Under One Point of Contact",
  image: publicAsset("/assets/images/divisions.webp"),
  items: [
    {
      title: "Deal Sourcing",
      body: "We reach owners directly and negotiate terms long before a property ever reaches the market.",
      icon: "key",
    },
    {
      title: "Financing & Lending",
      body: "Financing is arranged through lenders who come back with terms in days rather than weeks.",
      icon: "chart",
    },
    {
      title: "Legal Counsel",
      body: "Our counsel drafts and reviews every document in the transaction from first offer to closing.",
      icon: "scales",
    },
    {
      title: "Title Services",
      body: "Our preferred title partners run the search, clearance, and settlement alongside the acquisition rather than behind it.",
      icon: "badge",
    },
    {
      title: "Brokerage & Leasing",
      body: "Our licensed brokers negotiate directly with the seller to secure your price and terms.",
      icon: "handshake",
    },
    {
      title: "Asset Management",
      body: "A dedicated in-house team operates the property day to day so owning it never becomes a second job.",
      icon: "building",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Deals / portfolio                                                   */
/* ------------------------------------------------------------------ */
export type Deal = {
  name: string;
  location: string;
  type: string;
  slug: string;
  img: string;
  overlay: "grey" | "green" | "orange";
};

export const deals: Deal[] = [
  {
    name: "Shops at Eastside",
    location: "Richardson, TX",
    type: "Retail",
    slug: "shops-at-eastside",
    img: publicAsset("/assets/images/deal-shops-at-eastside.webp"),
    overlay: "grey",
  },
  {
    name: "District 121",
    location: "McKinney, TX",
    type: "Retail",
    slug: "district-121",
    img: publicAsset("/assets/images/deal-district-121.png"),
    overlay: "green",
  },
  {
    name: "Hub 121",
    location: "McKinney, TX",
    type: "Entertainment",
    slug: "hub-121",
    img: publicAsset("/assets/images/deal-hub-121.webp"),
    overlay: "orange",
  },
  {
    name: "Quik Trip",
    location: "Arlington, TX",
    type: "Gas Station",
    slug: "quik-trip",
    img: publicAsset("/assets/images/deal-quik-trip.webp"),
    overlay: "grey",
  },
  {
    name: "7-Eleven",
    location: "Allen, TX",
    type: "Gas Station",
    slug: "7-eleven",
    img: publicAsset("/assets/images/deal-7-eleven.webp"),
    overlay: "green",
  },
  {
    name: "Shell",
    location: "Grapevine, TX",
    type: "Gas Station",
    slug: "shell",
    img: publicAsset("/assets/images/deal-shell.webp"),
    overlay: "orange",
  },
];

/** Extra deals surfaced on the Properties page after "Load More". */
export const additionalDeals: Deal[] = [
  {
    name: "Outback Steakhouse",
    location: "Allen, TX",
    type: "Restaurant",
    slug: "outback-steakhouse",
    img: publicAsset("/assets/images/deal-outback.webp"),
    overlay: "grey",
  },
  {
    name: "Whiskey Cake",
    location: "Fort Worth, TX",
    type: "Restaurant",
    slug: "whiskey-cake",
    img: publicAsset("/assets/images/deal-whiskey-cake.webp"),
    overlay: "green",
  },
  {
    name: "Portillo's",
    location: "Grapevine, TX",
    type: "Retail",
    slug: "portillos",
    img: publicAsset("/assets/images/deal-portillos.webp"),
    overlay: "orange",
  },
];

export const portfolioHome = {
  badge: "portfolio",
  heading: "Deals Closed",
  intro:
    "EquitiFy Assets buys retail, gas stations, and land under a single standard the market rarely offers.",
  filterLabel: "OUR PORTFOLIO",
};

export const propertiesPage = {
  title: "Commercial Real Estate Beyond the Traditional Market",
  intro:
    "We offer opportunities that range from income-producing properties to land positioned for growth. Each offering clear value today and long-term potential tomorrow.",
  badge: "selected portfolio",
  heading: "Recently Closed Deals",
  subheading: "Curation Is The Advantage",
  subcopy:
    "We search nationwide for properties aligned with your goals, focusing on strong tenants, quality locations, and a lease structure that supports long-term ownership.",
  filters: ["View all", "Retail", "Gas station", "Medical", "Land"],
};

/* ------------------------------------------------------------------ */
/* Closing banner (all pages)                                          */
/* ------------------------------------------------------------------ */
export const closing = {
  lines: ["What We Built for Ourselves", "We Now Build for You"],
  cta: "START INVESTING",
  video: publicAsset("/assets/videos/closing.mp4"),
};

/* ------------------------------------------------------------------ */
/* How We Work                                                         */
/* ------------------------------------------------------------------ */
export const howWeWork = {
  title: "This is How Capital Becomes Wealth",
  intro:
    "EquitiFy Assets runs the acquisition end-to-end. You review, you choose, you sign. We handle the rest.",
  processBadge: "OUR PROCESS",
  processHeading: "From First Look to Final Signature",
  steps: [
    {
      no: "01",
      title: "Sourcing",
      body: "Most firms have two or three ways to find a deal. We run hundreds of channels, from public records to relationships built over decades, and the first call is almost always ours.",
    },
    {
      no: "02",
      title: "Diligence",
      body: "We inspect every property in person and review the tenant, the lease, and the location line by line. That is weeks of work finished long before anything reaches you.",
    },
    {
      no: "03",
      title: "Terms",
      body: "Price, structure, and timing are negotiated directly with the owner. You see every number before you commit to a single one of them.",
    },
    {
      no: "04",
      title: "Ownership",
      body: "The title goes in your name and stays there. Our team runs the property day to day so the only thing that reaches you is the income it produces.",
    },
  ],
  underwriting: "Every Step Rests on the Underwriting",
  principles: {
    badge: "OUR PRINCIPLES",
    heading: "The Standards Behind Every Acquisition",
    intro:
      "At EquitiFy Assets, our principles guide every decision we make and set the standard for the work that carries our name.",
    items: [
      {
        no: "01",
        title: "Foresight",
        body: "We invest before demand becomes obvious. Many of our strongest assets were acquired years before the market recognized what was coming.",
      },
      {
        no: "02",
        title: "Diligence",
        body: "We inspect every property before we buy it. Decisions are based on what we see, verify, and understand, not on a broker's package or a satellite image.",
      },
      {
        no: "03",
        title: "Transparency",
        body: "You see the same numbers we do. Every assumption behind an acquisition is shared before you commit to it.",
      },
    ],
  },
  edge: {
    badge: "OUR EDGE",
    heading: "We Connect What Others Separate",
    intro:
      "Most firms treat each stage as its own task. We keep the process connected so each decision builds on what came before.",
    cta: "START INVESTING",
    columns: ["On Your Own", "With EquitiFy Assets"],
    rows: [
      {
        label: "Access",
        left: "The search begins with properties already listed and visible to other buyers.",
        right:
          "We contact owners directly and often find properties before they are listed for sale.",
      },
      {
        label: "Selection",
        left: "You sort through the available listings and decide which ones deserve a closer look.",
        right:
          "We review each property first and only bring you the ones that fit your goals and meet our standards.",
      },
      {
        label: "Property Review",
        left: "The buyer starts with the listing and must arrange the inspections and verify the information provided.",
        right:
          "We visit the property and verify its lease, income and condition before bringing it to you.",
      },
      {
        label: "Negotiation",
        left: "The price and terms are often negotiated first. The property's income and costs are confirmed later",
        right:
          "We confirm what the property earns and what it costs to own before negotiating the price and terms.",
      },
      {
        label: "Execution",
        left: "You coordinate each outside party and make sure every deadline is met.",
        right:
          "One point of contact coordinates every step from contract through closing and keeps the transaction moving.",
      },
      {
        label: "Ownership",
        left: "After closing you handle the daily work yourself or hire another company to manage it.",
        right:
          "After closing we collect rent, respond to tenants and arrange maintenance while keeping you informed.",
      },
    ],
  },
  faq: {
    badge: "FAQ",
    heading: "What to Know Before You Own",
    intro:
      "We answer the questions that matter most before you buy and long after the property becomes yours.",
    items: [
      {
        no: "01",
        q: "What does EquitiFy Assets do?",
        a: "EquitiFy Assets helps clients acquire and own commercial real estate through one connected process. We find the opportunity, evaluate the property, guide the acquisition through closing and oversee it once it becomes yours.",
      },
      {
        no: "02",
        q: "Do you always have properties available?",
        a: "Our pipeline is always active, but availability alone is never enough. A property must fit what you want to own and meet our standards before we bring it to you.",
      },
      {
        no: "03",
        q: "How are new opportunities shared?",
        a: "When a property fits, we share it with you directly. You see why it passed our review and the facts behind our decision before you make yours.",
      },
      {
        no: "04",
        q: "Who do you work with?",
        a: "We work with individual buyers, family offices and businesses seeking direct ownership of commercial real estate. For some, it is their first acquisition. For others, it is the next addition to an established portfolio.",
      },
      {
        no: "05",
        q: "How involved do I need to be?",
        a: "Your role is to make the decisions that shape the investment. Ours is to handle the work between them and keep the acquisition moving.",
      },
      {
        no: "06",
        q: "What happens if a property falls short?",
        a: "We pass. Our job is not to make every deal work. It is to bring you only the properties we would own ourselves.",
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* About                                                              */
/* ------------------------------------------------------------------ */
export const about = {
  title: "Commercial Real Estate Made Easier to Own",
  intro:
    "EquitiFy Assets takes private buyers from the first look to full ownership. The work behind the acquisition stays with us while every major decision stays with you",
  story: {
    badge: "OUR STORY",
    heading: "The Challenge that Shaped Our Firm",
    body: "EquitiFy Assets is a Texas-based commercial real estate acquisition firm shaped by more than a decade of investing across the United States. That experience showed our founders that every acquisition required several specialists while the buyer remained responsible for coordinating the entire process. They connected every stage through one disciplined approach, giving private buyers a simpler path to ownership while every major decision remains theirs.",
  },
  journey: {
    badge: "OUR JOURNEY",
    heading: "One Standard Behind Every Transaction",
    body: "More than $1.5 billion in transactions across the United States shaped the process we use today. As the scale grew, the standard behind each acquisition never changed. What changed was the name on the deed. The same process that built our portfolio now helps private buyers build their own.",
  },
  team: {
    badge: "our team",
    heading: "Who Sets the Standard",
    intro:
      "A strong acquisition is never the work of one person. Our specialists bring their expertise together from the first review through closing and into ownership, allowing each stage to build on what came before. By the time a property reaches you, it reflects the judgment of the entire firm.",
    members: [
      { name: "Asim Shamim", role: "Founder", img: publicAsset("/assets/images/team-01.webp") },
      { name: "Hisham Ahmad", role: "Co-President", img: publicAsset("/assets/images/team-02.webp") },
      { name: "Rehan Nazar", role: "Co-President", img: publicAsset("/assets/images/team-03.webp") },
      {
        name: "Sadia Khan",
        role: "Chief Operating Officer",
        img: publicAsset("/assets/images/team-04.webp"),
      },
      {
        name: "Jawad Khan",
        role: "Investment Sales Associate",
        img: publicAsset("/assets/images/team-05.webp"),
      },
      {
        name: "Beck Spitler",
        role: "Investment Sales Associate",
        img: publicAsset("/assets/images/team-02.webp"),
      },
      {
        name: "Vishnu Rajan",
        role: "INVESTMENT SALES ASSOCIATE",
        img: publicAsset("/assets/images/team-03.webp"),
      },
      { name: "Jason R. Stancil", role: "General Counsel", img: publicAsset("/assets/images/team-04.webp") },
      { name: "Hunter Hines", role: "Property Manager", img: publicAsset("/assets/images/team-05.webp") },
    ],
    hero: publicAsset("/assets/images/about-hero.webp"),
    storyImage: publicAsset("/assets/images/about-story.webp"),
    journeyImage: publicAsset("/assets/images/about-journey.webp"),
  },
};

/* ------------------------------------------------------------------ */
/* Contact                                                            */
/* ------------------------------------------------------------------ */
export const contact = {
  title: "Connect With Our Team",
  badge: "contact us",
  heroImage: publicAsset("/assets/images/contact-hero.webp"),
  fields: {
    name: "Name*",
    email: "Email*",
    phone: "Phone Number*",
    accredited: "Are you an accredited investor?",
    message: "Message",
  },
  accreditedOptions: ["Yes", "No"],
  submit: "Submit",
  details: {
    office: "Office Location",
    phone: "Phone",
    email: "Email",
    hours: "Business Hours",
  },
};

/* ------------------------------------------------------------------ */
/* Newsletter                                                         */
/* ------------------------------------------------------------------ */
export const newsletter = {
  heading: "Own the Deal, Skip the Syndicate",
  placeholder: "Subscribe to our newsletter",
  submit: "Submit",
  note: "Enable JavaScript to submit this form.",
};

/* ------------------------------------------------------------------ */
/* Resources                                                          */
/* ------------------------------------------------------------------ */
export type ResourcePage = {
  slug: string;
  title: string;
  updated: string;
  blocks: { heading?: string; body: string[] }[];
};

export const resourcePages: ResourcePage[] = [
  {
    slug: "legal-disclaimer",
    title: "Legal Disclaimer",
    updated: "Last updated: 2026",
    blocks: [
      {
        body: [
          "The information provided on this website is for general informational purposes only and does not constitute an offer to sell, a solicitation of an offer to buy, or a recommendation of any security, property, or investment strategy.",
          "Any property, financial, or performance information presented is illustrative and subject to change without notice. Nothing on this website should be relied upon as legal, tax, accounting, or investment advice. Prospective buyers should consult their own advisors before making any acquisition decision.",
          "EquitiFy Assets makes no representation or warranty, express or implied, as to the accuracy or completeness of the information contained herein.",
        ],
      },
    ],
  },
  {
    slug: "disclosures",
    title: "Disclosures",
    updated: "Last updated: 2026",
    blocks: [
      {
        heading: "General Disclosures",
        body: [
          "EquitiFy Assets is a commercial real estate acquisition firm. Nothing on this website constitutes an offer of securities or an invitation to invest in any pooled vehicle.",
          "All property descriptions, financial figures, and timelines are provided for illustration and may not reflect the terms of any specific transaction. Individual results vary.",
        ],
      },
      {
        heading: "Forward-Looking Statements",
        body: [
          "Certain statements on this website are forward-looking and involve risks and uncertainties. Actual outcomes may differ materially from those expressed or implied.",
        ],
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    updated: "Last updated: 2026",
    blocks: [
      {
        heading: "Information We Collect",
        body: [
          "We collect the information you provide directly to us, such as your name, email address, phone number, and any message you submit through our contact forms or newsletter sign-up.",
        ],
      },
      {
        heading: "How We Use Information",
        body: [
          "We use the information we collect to respond to enquiries, share opportunities, and operate and improve our services. We do not sell your personal information.",
        ],
      },
      {
        heading: "Contact",
        body: [
          `If you have questions about this policy, contact us at ${company.email} or ${company.phone}.`,
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Page metadata                                                       */
/* ------------------------------------------------------------------ */
export const pageMeta = {
  home: {
    title: "EquitiFy Assets | Home",
    description:
      "We source off-market commercial property, run the acquisition end to end, and hand you 100% ownership. No syndicates, no partners.",
  },
  howWeWork: {
    title: "EquitiFy Assets | How We Work",
    description:
      "EquitiFy Assets runs the acquisition end-to-end. You review, you choose, you sign. We handle the rest.",
  },
  properties: {
    title: "EquitiFy Assets | Properties",
    description:
      "Commercial real estate beyond the traditional market — from income-producing properties to land positioned for growth.",
  },
  about: {
    title: "EquitiFy Assets | About Us",
    description:
      "EquitiFy Assets takes private buyers from the first look to full ownership. More than $1.5 billion in transactions across the United States.",
  },
  contact: {
    title: "EquitiFy Assets | Contact Us",
    description: "Connect with the EquitiFy Assets team.",
  },
};

export const currentYear = new Date().getFullYear();
