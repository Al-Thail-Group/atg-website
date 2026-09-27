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

// Same 6 stages as CIRCLE_STEPS, with one-line copy for the 3D atom scene's
// scroll-synced label panel (components/circular-economy).
export const CIRCULAR_ECONOMY_STAGES = [
  {
    id: "collect",
    label: "Collect",
    description:
      "Scrap and end-of-life materials gathered from industrial, commercial and municipal sources.",
  },
  {
    id: "sort",
    label: "Sort",
    description:
      "Materials separated by type, grade and alloy to maximise recovery value.",
  },
  {
    id: "process",
    label: "Process",
    description:
      "Shredding, baling and preparation turn raw scrap into mill-ready feedstock.",
  },
  {
    id: "manufacture",
    label: "Manufacture",
    description:
      "Recovered metal is recast and formed into new industrial products.",
  },
  {
    id: "refine",
    label: "Refine",
    description:
      "Purification and quality control bring output up to certified specification.",
  },
  {
    id: "supply",
    label: "Supply",
    description:
      "Finished materials and products delivered back into regional supply chains.",
  },
] as const;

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
  { value: "DATA", label: "Yards & facilities", sub: "Oman & UAE", pending: true, icon: "pin" },
  { value: "DATA", label: "Countries", pending: true, icon: "globe" },
  { value: "DATA", label: "Industrial projects", pending: true, icon: "briefcase" },
  { value: "DATA", label: "Tonnes processed", sub: "Annual", pending: true, icon: "recycle" },
  { value: "DATA", label: "Tonnes recycled", sub: "Annual", pending: true, icon: "bar-chart" },
  { value: "DATA", label: "Employees", pending: true, icon: "users" },
  { value: "DATA", label: "Material categories", pending: true, icon: "grid" },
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
  "Recover",
  "Recycle",
  "Refine",
  "Manufacture",
  "Quality control",
  "Industrial supply",
];

export const ESG_PILLARS = [
  { title: "Environment", body: "Reducing waste, conserving resources & protecting nature." },
  { title: "Social", body: "Creating safer workplaces & empowering people." },
  { title: "Governance", body: "Operating with integrity, transparency & accountability." },
  { title: "Circular Value", body: "Turning waste into resources. Creating value." },
];

export const ESG_METRICS = [
  "Tonnes recycled",
  "CO₂e impact",
  "Energy saved",
  "Water saved",
  "Waste diverted",
  "Local employment",
];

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
