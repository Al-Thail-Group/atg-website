/**
 * Homepage content — from file5/file6 (homepage copy) and the approved mockup.
 * "DATA"/pending values are placeholders for management-verified figures.
 */

export const HERO = {
  eyebrow: "From Scrap to Sky",
  // h1Lead: "Industrial Recycling, Metal Manufacturing &",
  h1Lead: "Transforming Industrial Scrap Into",
  h1Accent: "Sustainable Resources",
  paragraph:
    "We connect scrap trading, resource recovery, metal recycling, manufacturing and industrial dismantling to create value from materials and return them to productive use.",
  micro: "Oman & UAE · Recycling · Manufacturing · Resource Recovery · Dismantling",
};

export const CIRCLE_STEPS = [
  "Collect",
  "Sort",
  "Process",
  "Manufacture",
  "Refine",
  "Supply",
];

export type MetricIcon =
  | "leaf"
  | "pin"
  | "globe"
  | "briefcase"
  | "recycle"
  | "bar-chart"
  | "users"
  | "grid";

export type Metric = {
  value: string;
  label: string;
  sub?: string;
  pending?: boolean;
  icon: MetricIcon;
};

export const METRICS: Metric[] = [
  { value: "27+", label: "Years of experience", sub: "Journey began in 1998", icon: "leaf" },
  { value: "13", label: "Yards & facilities", sub: "Oman & UAE", icon: "pin" },
  { value: "2", label: "Countries",  icon: "globe" },
  { value: "100+", label: "Industrial projects",  icon: "briefcase" },
  { value: "20000+", label: "Tonnes processed", sub: "Annual",  icon: "recycle" },
  { value: "50000+", label: "Tonnes recycled", sub: "Annual", icon: "bar-chart" },
  { value: "400+", label: "Employees", icon: "users" },
  { value: "8+", label: "Material categories", icon: "grid" },
];

export const PILLARS = [
  {
    number: "01",
    title: "Industrial Dismantling, Demolition & Decommissioning",
    body: "Project execution combined with material segregation, recovery and responsible downstream processing.",
    points: [
      "Plant dismantling & decommissioning",
      "Asset recovery & material segregation",
      "Safe, compliant execution",
      "Serving multiple industries",
    ],
    href: "/our-business/industrial-dismantling",
    cta: "Explore dismantling services",
  },
  {
    number: "02",
    title: "Non-Ferrous Metal Recycling & Manufacturing",
    body: "Recovering value from non-ferrous materials and transforming secondary raw materials into recycled metal products.",
    points: [
      "Aluminium, lead, copper, brass & more",
      "Advanced recycling & smelting",
      "Ingots & customised alloys",
      "Quality-assured metal products",
    ],
    href: "/our-business/metal-recycling-manufacturing",
    cta: "Explore metal manufacturing",
  },
  {
    number: "03",
    title: "Ferrous & Non-Ferrous Scrap Trading, Processing & Resource Recovery",
    body: "Sourcing and processing a broad range of scrap materials through our operating network.",
    points: [
      "Scrap sourcing & trading",
      "Processing, shredding & sorting",
      "Resource recovery solutions",
      "Reliable supply to global markets",
    ],
    href: "/our-business/scrap-trading-processing",
    cta: "View materials we buy",
  },
];

export const LIFECYCLE = [
  "Source",
  "Collect",
  "Inspect",
  "Sort",
  "Process",
  "Recycle",
  "Refine",
  "Manufacture",
  "Quality control",
  "Industrial supply",
];

export const LIFECYCLE_DESCRIPTIONS: Record<(typeof LIFECYCLE)[number], string> = {
  Source: "Approved suppliers and industrial generators mark the starting point for material recovery.",
  Collect: "Scrap and end-of-life materials gathered from industrial, commercial and municipal sources.",
  Inspect: "Incoming loads are checked on arrival to confirm material type and condition.",
  Sort: "Materials separated by type, grade and alloy to maximise recovery value.",
  Process: "Shredding, baling and preparation turn raw scrap into mill-ready feedstock.",
  Recycle: "Recovered scrap is broken down and reintroduced into the production cycle.",
  Refine: "Purification and quality control bring output up to certified specification.",
  Manufacture: "Recovered metal is recast and formed into new industrial products.",
  "Quality control": "Finished products are checked against specification before release.",
  "Industrial supply": "Finished materials and products delivered back into regional supply chains.",
};

export const MATERIALS = [
  "Ferrous Scrap",
  "Non-Ferrous Scrap",
  "Aluminium Scrap",
  "Copper Scrap",
  "Brass Scrap",
  "Lead Scrap",
  "Zinc Scrap",
  "Stainless Steel",
  "Cables",
  "Motors",
  "Batteries",
  "Electrical Scrap",
  "Industrial Scrap",
  "Demolition Scrap",
  "Other Materials",
];

export const PRODUCTS = [
  {
    title: "Lead Ingots & Alloys",
    items: ["Remelted lead ingots", "Refined lead ingots", "Lead alloy ingots", "Custom lead alloys"],
    href: "/our-products",
  },
  {
    title: "Aluminium Ingots & Alloys",
    items: ["6063", "AK5M2 / ADC12", "3105 / AC4B", "Custom alloys"],
    href: "/our-products",
  },
  {
    title: "Copper Ingots",
    items: ["Recycled copper ingots", "Approved copper products"],
    href: "/our-products",
  },
  {
    title: "Brass Ingots",
    items: ["Recycled brass ingots", "Approved brass alloys"],
    href: "/our-products",
  },
  {
    title: "Future Steel Products",
    items: ["Steel recycling & manufacturing", "Samail Steel Plant (2027)"],
    href: "/facilities/samail-2027",
    future: true,
  },
];

export const FACILITIES = [
  { name: "Sohar Industrial Hub", href: "/facilities/sohar" },
  { name: "Oman Yard Network", href: "/facilities/oman-yards" },
  { name: "UAE Facilities", href: "/facilities/uae" },
  { name: "Samail Steel Project (2027)", href: "/facilities/samail-2027" },
];

export const WHY = [
  { title: "Integrated capabilities", body: "Trading, processing, recovery, recycling, manufacturing and project execution." },
  { title: "Strategic presence", body: "A network of Oman locations with UAE operations." },
  { title: "Processing infrastructure", body: "Shredding, briquetting, shearing and other approved processing." },
  { title: "Manufacturing", body: "Secondary metal production across lead, aluminium, copper and brass." },
  { title: "Project experience", body: "Industrial dismantling, demolition, decommissioning and material recovery." },
  { title: "Circular economy", body: "Connecting end-of-life materials with productive industrial use." },
];
