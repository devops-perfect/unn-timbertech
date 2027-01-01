export interface NavItem {
  label: string;
  href: string;
}

export interface ProductSummary {
  id: string;
  index: string;
  brand: string;
  title: string;
  tagline: string;
  shortDescription: string;
  href: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface FeatureItem {
  index: string;
  title: string;
  detail?: string;
}

export interface DoorLayer {
  number: number;
  label: string;
  role: string;
  thicknessClass: string;
  toneClass: string;
}

export interface ClientGroup {
  region: string;
  clients: string[];
}

export const SITE_INFO = {
  siteTitle: "UNN Timbertech",
  siteTagline: "UNN Timbertech",
  companyName: "UNN Timbertech Pvt. Ltd.",
  shortName: "UNN Timbertech",
  brandUpper: "UNN TIMBERTECH PVT. LTD.",
  certification: "An ISO 9001:2015 Company",
  location: "Surat, Gujarat, India",
  address:
    "Opp. Green Park BRTS, At & Post Unn, Surat – Sachin Main Road, Surat, Gujarat, India",
  phone: "+91 98241 29803",
  phoneHref: "tel:+919824129803",
  email: "unntimbertech@rediffmail.com",
  emailHref: "mailto:unntimbertech@rediffmail.com",
  copyright: "© 2027 UNN Timbertech Pvt. Ltd. | All Rights Reserved",
  poweredBy: "Perfect Designing Solutions",
  poweredByUrl: "https://perfectdesigning.in/",
  social: [
    { label: "Facebook", href: "https://www.facebook.com" },
    { label: "Instagram", href: "https://www.instagram.com" },
  ],
  subBrands: [
    {
      name: "WUDDSAM",
      descriptor: "Premium Plywood & Board",
    },
    {
      name: "UNN DORS®",
      descriptor: "Precision Flush Doors",
    },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Wuddsam Blockboard", href: "/wuddsam-blockboard" },
  { label: "Wuddsam Plywood", href: "/wuddsam-plywood" },
  { label: "UNN Doors", href: "/unn-doors" },
];

export const FOOTER_PRODUCT_LINKS: NavItem[] = [
  { label: "Wuddsam Blockboard", href: "/wuddsam-blockboard" },
  { label: "Wuddsam Plywood", href: "/wuddsam-plywood" },
  { label: "UNN Doors", href: "/unn-doors" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Contact Us", href: "/contact" },
];

export const HOME_CONTENT = {
  hero: {
    label: "An ISO 9001:2015 Company · Surat, Gujarat",
    headline: "Upgrade Your Living Space",
    description:
      "Premium Plywood, Block Board, and Engineered Flush Doors manufactured with modern timber technology for enduring architectural and interior spaces.",
    primaryCta: { label: "Explore Products", href: "#products" },
    secondaryCta: { label: "Get in Touch", href: "/contact" },
    image: "/images/hero-home.webp",
    imageAlt:
      "Family smiling outside a contemporary timber-clad architectural home",
  },
  strengths: {
    label: "Why UNN Timbertech",
    heading: "Engineered for enduring architectural performance.",
    description:
      "From raw timber selection to resin formulation and chemical treatment, every stage is guided by modern manufacturing discipline.",
    items: [
      {
        index: "01",
        title: "ISO 9001:2015 Certified Manufacturing",
        detail:
          "Consistent quality systems governing plywood, blockboard, and flush door production across modern manufacturing units.",
      },
      {
        index: "02",
        title: "Double Core & Glue Core Technology",
        detail:
          "Indigenous core engineering delivers uniform density, unmatchable finish, dimensional stability, and lasting bonding strength.",
      },
      {
        index: "03",
        title: "In-House PF Resin Plant & Equipped Lab",
        detail:
          "Un-extended Phenol Formaldehyde resin formulation and laboratory oversight enable resistance to high temperature variations.",
      },
      {
        index: "04",
        title: "Selected Timber & Chemical Protection",
        detail:
          "Chemically treated seasoned timber and hardwood species safeguard every board and door against borers, termites, and moisture.",
      },
    ] satisfies FeatureItem[],
  },
  cta: {
    label: "Start a Conversation",
    heading: "Any questions about our timber solutions? We will answer them.",
    description:
      "Connect with UNN Timbertech Pvt. Ltd. for product specifications, architectural enquiries, and project requirements.",
    primaryCta: { label: "Contact Us", href: "/contact" },
    secondaryCta: { label: "View UNN Doors", href: "/unn-doors" },
  },
} as const;

export const PRODUCTS_OVERVIEW: ProductSummary[] = [
  {
    id: "wuddsam-blockboard",
    index: "01",
    brand: "WUDDSAM – Premium Plywood & Board",
    title: "Wuddsam Blockboard",
    tagline: "Premium Blockboard",
    shortDescription:
      "All-weather heavy-duty blockboard crafted from handpicked seasoned pinewood timber with double core technology and chemical treatment prior to pressing.",
    href: "/wuddsam-blockboard",
    image: "/images/wuddsam-blockboard.webp",
    imageAlt: "Wuddsam Blockboard stacked wood board samples",
    highlights: [
      "Double Core Technology",
      "Seasoned Pinewood Core",
      "Borer & Termite Resistant",
    ],
  },
  {
    id: "wuddsam-plywood",
    index: "02",
    brand: "WUDDSAM – Premium Plywood & Board",
    title: "Wuddsam Plywood",
    tagline: "Premium Plywood",
    shortDescription:
      "Manufactured from exclusive hardwood species using Glue Core technology for 100% borer and termite resistance across varied climatic conditions.",
    href: "/wuddsam-plywood",
    image: "/images/wuddsam-plywood.webp",
    imageAlt: "Wuddsam Plywood hardwood veneer finish samples",
    highlights: [
      "IS 303 Alternate (BWR Grade)",
      "IS 710 Gurjan (Marine Grade)",
      "High Load-Bearing Capacity",
    ],
  },
  {
    id: "unn-doors",
    index: "03",
    brand: "UNN DORS®",
    title: "UNN Doors",
    tagline: "Premium Doors",
    shortDescription:
      "Architectural flush, laminated, veneer, and lamination doors constructed from selected seasoned timber and available in a 7-layer balanced structure.",
    href: "/unn-doors",
    image: "/images/unn-doors-7layers-home.webp",
    imageAlt: "UNN Doors seven-layer wood construction diagram",
    highlights: [
      "7-Layer Balanced Structure",
      "In-House PF Resin Bonding",
      "WWR · BWR · Marine Grades",
    ],
  },
];

export const CLIENT_GROUPS: ClientGroup[] = [
  {
    region: "Mumbai & Pune",
    clients: [
      "GAIL",
      "INDIAN OIL LTD",
      "KALPATARU CONSTRUCTION",
      "L & T",
      "LOKHANDWALA BUILDERS",
      "NTPC",
      "ONGC",
      "PENINSULA LAND LTD",
      "PURANIK BUILDERS",
      "RACHANA LIFESPACES",
      "RAHEJA CONSTRUCTION",
      "RAHEJA CORPORATION",
      "RAHEJA UNIVERSAL",
      "RELIANCE INDUSTRIES LTD",
      "SHAPOORJI PALLONJI & CO.",
      "TATA HOTELS",
    ],
  },
  {
    region: "Surat & Surrounding",
    clients: [
      "AASTHA DEVELOPERS",
      "AVADH GROUP",
      "BARDOLIA GROUP",
      "BURHANI GROUP",
      "CUBE CONSTRUCTION",
      "DIVINE GROUP",
      "ESSAR LTD",
      "M.V. OMNI PROJECTS LTD",
      "MILESTONE DEVELOPERS",
      "NIYATI ENGINEERING",
      "PARIMAL DESAI",
      "R. N. DOBARIA",
      "RAJHANS BUILDERS",
      "SHALEEN GROUP",
      "SHALIBHADRA CONSTRUCTION",
      "SIDDHI CONSTRUCTION",
      "SURANA BUILDERS",
      "TORRENT ENERGY",
      "VATIKA BUILDERS",
    ],
  },
];

export const BLOCKBOARD_PAGE = {
  tagline: "Premium Blockboard",
  brand: "WUDDSAM – Premium Plywood & Board",
  title: "Wuddsam Blockboard",
  subtext:
    "Wuddsam is a renowned manufacturer and exporter of Premium Blockboard.",
  image: "/images/wuddsam-blockboard-hero.jpg",
  imageAlt:
    "Modern living room featuring timber slat partition, ceiling paneling, and wood flooring",
  overviewHeading: "A wide range to choose from for every need.",
  paragraphs: [
    "WUDDSAM Premium Blockboard is the perfect all-weather partner for heavy-duty usage. Made of handpicked, high-quality seasoned pinewood timber, this blockboard has the advantage of receiving special chemical treatment before pressing that ensures robustness, termite resistance, durability, and equal distribution of moisture and adhesive.",
    "This blockboard has an unmatchable finish because of the double core technology which is a unique property of our product. We provide ideal solutions for personal and office spaces using indigenous technology that gives your furniture a distinctive edge in terms of craft and endurance.",
  ],
  featuresHeading: "Premium Technical Features",
  featuresSubtitle:
    "Its superior technical features provide strength and durability suited to all weather conditions.",
  features: [
    { index: "01", title: "Superior Strength" },
    { index: "02", title: "Higher stability, bend and warp resistant" },
    { index: "03", title: "Better bonding for more durable furniture" },
    { index: "04", title: "Borer & Termite Resistance" },
    { index: "05", title: "Glue Line Protection treatment" },
    { index: "06", title: "Special Ingredients for Toughness" },
  ] satisfies FeatureItem[],
} as const;

export const PLYWOOD_PAGE = {
  tagline: "Premium Plywood",
  brand: "WUDDSAM – Premium Plywood & Board",
  title: "Wuddsam Plywood",
  subtext: "Wuddsam is a renowned manufacturer and exporter of Premium Plywood.",
  image: "/images/wuddsam-plywood-hero.webp",
  imageAlt:
    "Modern living and kitchen interior featuring warm wood veneer wall paneling and cabinetry",
  overviewHeading: "A wide range to choose from for every need.",
  description:
    "A great variety of products in various sizes and shapes can be manufactured using exclusive hardwood species. This plywood is manufactured with Glue Core technology which makes it 100% borer and termite resistant. It is engineered to suit different climatic conditions and carries a high load-bearing capacity, making it ideal for all architectural as well as home decor purposes.",
  specifications: [
    {
      code: "IS 303",
      name: "Alternate Plywood",
      grade: "BWR Grade",
    },
    {
      code: "IS 710",
      name: "Gurjan Plywood",
      grade: "Marine Grade",
    },
  ],
  featuresHeading: "Premium Technical Features",
  featuresSubtitle:
    "Its superior technical features provide strength and durability suited to all weather conditions.",
  features: [
    { index: "01", title: "Uniform & Higher Density" },
    { index: "02", title: "High Moisture Resistance" },
    { index: "03", title: "Long Lasting & Value for Money" },
    { index: "04", title: "Borer & Termite Resistance" },
    { index: "05", title: "Superior Strength" },
    { index: "06", title: "Special Ingredients for Toughness" },
  ] satisfies FeatureItem[],
} as const;

export const DOORS_PAGE = {
  tagline: "Premium Doors",
  brand: "UNN DORS®",
  title: "UNN Doors",
  subtext:
    "UNN Timbertech is a renowned manufacturer and exporter of Premium Doors.",
  image: "/images/unn-doors-hero.webp",
  imageAlt:
    "Door sample catalogue, architectural floor plans, and wood finish swatches showing UNN Doors options",
  overviewHeading: "Designed for architects, designers, and developers.",
  paragraphs: [
    "Quality Flush Doors designed for every need and purpose. Whether from the point of view of an Architect, an Interior Designer, or a Developer, we offer a door for every application.",
    "Manufactured as per required thickness, sizes, and specifications to suit architectural and project requirements.",
  ],
  layersHeading: "Also available in 7 layers.",
  layersSubtitle:
    "A balanced seven-layer architectural assembly engineered for flatness, dimensional stability, and enduring surface integrity.",
  layers: [
    {
      number: 1,
      label: "Layer 1",
      role: "FACE",
      thicknessClass: "h-4",
      toneClass: "bg-[#8A6240]",
    },
    {
      number: 2,
      label: "Layer 2",
      role: "CORE",
      thicknessClass: "h-6",
      toneClass: "bg-[#C7A782]",
    },
    {
      number: 3,
      label: "Layer 3",
      role: "CORE",
      thicknessClass: "h-6",
      toneClass: "bg-[#B8936A]",
    },
    {
      number: 4,
      label: "Layer 4",
      role: "FILLER",
      thicknessClass: "h-12",
      toneClass: "bg-[#DFC9AA]",
    },
    {
      number: 5,
      label: "Layer 5",
      role: "CORE",
      thicknessClass: "h-6",
      toneClass: "bg-[#B8936A]",
    },
    {
      number: 6,
      label: "Layer 6",
      role: "CORE",
      thicknessClass: "h-6",
      toneClass: "bg-[#C7A782]",
    },
    {
      number: 7,
      label: "Layer 7",
      role: "FACE",
      thicknessClass: "h-4",
      toneClass: "bg-[#8A6240]",
    },
  ] satisfies DoorLayer[],
  grades: ["WWR", "BWR", "MARINE"],
  callouts: [
    {
      title: "Un-Extended PF Resin Bonding",
      text: "Bonded with an un-extended PF (Phenol Formaldehyde) glue so it can withstand high temperature variations. Supported by an in-house resin plant and a highly equipped laboratory.",
    },
    {
      title: "Structural & Acoustic Performance",
      text: "Higher screw holding capacity alongside heavy impact tolerance. Acts as an effective insulator against dust, heat, and noise.",
    },
  ],
  featuresHeading: "Premium UNN Doors Features",
  features: [
    { index: "01", title: "Chemically Treated" },
    { index: "02", title: "All Weather Proof" },
    { index: "03", title: "Borer & Termite Resistance" },
    { index: "04", title: "Structure Balanced" },
    { index: "05", title: "Uniform Strength" },
    { index: "06", title: "100% Selected Timber" },
  ] satisfies FeatureItem[],
} as const;

export interface DoorShowcaseItem {
  id: string;
  number: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
}

export const DOOR_SHOWCASE_ITEMS: DoorShowcaseItem[] = [
  {
    id: "flush-doors",
    number: "01",
    name: "Premium Flush Doors",
    description:
      "Precision-calibrated solid flush construction crafted to architectural specifications.",
    image: "/images/door-showcase-01.webp",
    imageAlt: "UNN Doors – Premium Flush Doors collection",
    width: 1599,
    height: 518,
  },
  {
    id: "laminated-door",
    number: "02",
    name: "Premium Laminated Door",
    description:
      "Bonded for smooth, durable surfaces suited to high-use interior spaces.",
    image: "/images/door-showcase-02.webp",
    imageAlt: "UNN Doors – Premium Laminated Door collection",
    width: 1080,
    height: 907,
  },
  {
    id: "veneer-door",
    number: "03",
    name: "Premium Veneer Door",
    description:
      "Refined natural veneer finishing pairing timeless wood grain with balanced core strength.",
    image: "/images/door-showcase-03.webp",
    imageAlt: "UNN Doors – Premium Veneer Door collection",
    width: 1600,
    height: 612,
  },
  {
    id: "lamination-door",
    number: "04",
    name: "Premium Lamination Door",
    description:
      "Engineered lamination designed for dependable finish consistency and easy upkeep.",
    image: "/images/door-showcase-04.webp",
    imageAlt: "UNN Doors – Premium Lamination Door collection",
    width: 1600,
    height: 739,
  },
];

export const ALSO_DEALING_IN = {
  label: "Extended Range",
  heading: "Also Dealing In",
  image: "/images/unn-doors-also-dealing.webp",
  imageAlt: "Modern wood veneer interior door set within a contemporary hallway",
  width: 1206,
  height: 1462,
  categories: [
    { number: "01", name: "PVC Foil Door" },
    { number: "02", name: "Fire Retardant Door" },
    { number: "03", name: "PB / MDF / HDHMR Door" },
  ],
  details: [
    {
      title: "Manufacturing Quality",
      text: "Manufactured with excellent quality kiln-dried timber and waterproof plywood.",
    },
    {
      title: "Construction & Finish",
      text: "Overlaid with waterproof plywood and a thicker face for long life and a superior finish.",
    },
    {
      title: "Customisation",
      text: "Can be painted, veneered, or laminated according to requirement.",
    },
    {
      title: "Applications",
      text: "Widely used for interiors of homes and offices, and can also be used for exterior doors in projects and mass housing developments.",
    },
  ],
  grades: ["WWR", "BWR", "MARINE"],
} as const;

export const CONTACT_PAGE = {
  tagline: "Contact",
  heading: "Feel free to send message",
  subtext: "Any questions? We will answer them.",
} as const;
