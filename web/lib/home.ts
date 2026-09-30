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
    title: "Ferrous & Non-Ferrous Metal Recycling & Manufacturing",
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
  Manufacture: "Recovered metal is recast and formed into new industrial products. No compromise in quality and spec in manufacturing.",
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

/** Two-line "what it is / where it comes from" blurbs shown under each Materials We Buy preview photo. */
export const MATERIAL_DESCRIPTIONS: Record<string, string> = {
  "Ferrous Scrap": "Iron and steel scrap that contains iron and is magnetic, recycled into new steel. Sourced from demolition, shipyards, industrial plants, vehicles and construction.",
  "Non-Ferrous Scrap": "Metal scrap without iron, such as aluminium, copper, brass and zinc, valued for its high recycling worth. Collected from factories, utilities, workshops and dismantled equipment.",
  "Aluminium Scrap": "Lightweight, corrosion-resistant metal in profiles, sheets, castings and cans. Comes from building offcuts, window frames, vehicles and manufacturing waste.",
  "Copper Scrap": "High-value conductive metal in wire, tube, sheet and offcuts. Recovered from power and telecom cabling, plumbing, motors and electrical installations.",
  "Brass Scrap": "A copper-zinc alloy used in fittings, valves, taps and machined parts. Sourced from plumbing works, machine shops, marine and industrial maintenance.",
  "Lead Scrap": "Dense, soft metal found in wheel weights, sheet, pipe and cable sheathing. Collected from workshops, tyre shops, battery plants and construction.",
  "Zinc Scrap": "Metal used for die-castings and galvanizing, recycled into new alloys. Comes from automotive and hardware castings, die-casting plants and industrial offcuts.",
  "Stainless Steel": "Corrosion-resistant iron-chromium alloy from food, chemical and process equipment. Sourced from plant decommissioning, fabrication offcuts, kitchens and tanks.",
  "Cables": "Insulated copper and aluminium wire and cable, stripped to recover the metal. Sourced from power and telecom networks, buildings, and decommissioned sites.",
  "Motors": "Electric motors and rotors containing copper windings and steel cores. Recovered from industrial plants, pumps, compressors and decommissioned equipment.",
  "Batteries": "Spent lead-acid and other batteries, recycled to recover lead and plastics safely. Collected from vehicles, workshops, telecom sites and industrial backup power.",
  "Electrical Scrap": "Electrical and electronic equipment holding mixed metals and components. Sourced from offices, switchgear, appliances and decommissioned installations.",
  "Industrial Scrap": "Mixed metal offcuts, machinery and plant waste from production and maintenance. Collected from factories, fabrication yards, refineries and workshops.",
  "Demolition Scrap": "Structural steel, pipes and mixed metals from dismantled structures. Sourced from decommissioned plants, buildings, platforms and industrial demolition projects.",
  "Other Materials": "Other approved metal-bearing materials not listed above, assessed case by case. Sourced from industrial, commercial and project-based clearances.",
};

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

/** Two-line "what it is / where it is used" blurbs shown under each Products We Produce preview photo (keyed by PRODUCTS title). */
export const PRODUCT_DESCRIPTIONS: Record<string, string> = {
  "Lead Ingots & Alloys": "Lead ingots and alloys remelted and refined from recovered lead scrap and batteries. Used in battery manufacturing, radiation shielding, cable sheathing and industrial casting.",
  "Aluminium Ingots & Alloys": "Aluminium ingots and casting alloys produced from recycled aluminium scrap. Supplied to foundries and manufacturers for automotive, building and general engineering parts.",
  "Copper Ingots": "Copper ingots recycled from recovered copper scrap and cable. Used for wire, tube, sheet, electrical components and further alloy production.",
  "Brass Ingots": "Brass ingots and alloys made from recycled brass and copper-zinc scrap. Used for valves, fittings, taps and machined and cast components.",
  "Future Steel Products": "Steel products planned for the Samail Steel Plant, expected 2027, made from recycled ferrous scrap. Intended for construction and industrial supply.",
};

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
