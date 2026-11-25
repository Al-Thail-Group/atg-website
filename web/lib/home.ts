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
  { value: "12", label: "Locations", sub: "Oman & UAE", icon: "pin" },
  { value: "2", label: "Countries",  icon: "globe" },
  { value: "100+", label: "Industrial projects",  icon: "briefcase" },
  { value: "5 Million+", label: "Tonnes processed", sub: "Annual",  icon: "recycle" },
  { value: "2 Million+", label: "Tonnes recycled", sub: "Annual", icon: "bar-chart" },
  { value: "400+", label: "Employees", icon: "users" },
  { value: "100+", label: "Material categories", icon: "grid" },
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
    title: "Ferrous & Non Ferrous Scrap Trading, Processing & Resource Recovery",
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
  {
    number: "03",
    title: "Manufacturing & Recycling of Ferrous, Non Ferrous Metals & Plastics",
    body: "Recovering value from non ferrous materials and transforming secondary raw materials into recycled metal products.",
    points: [
      "Aluminium, lead, copper, brass, steel, plastics & more",
      "Advanced recycling & smelting",
      "Ingots & customised alloys",
      "Quality-assured metal products",
    ],
    href: "/our-business/metal-recycling-manufacturing",
    cta: "Explore metal manufacturing",
  },
  {
    number: "04",
    title: "Supply of Finished Goods",
    body: "Supplying finished recycled metal products made in Oman to buyers in global markets.",
    points: [
      "Aluminium, copper, lead, zinc & brass ingots",
      "Iron & steel products",
      "Consistent quality and specifications",
      "Reliable export supply",
    ],
    href: "/materials",
    cta: "View our materials",
  },
];

export const LIFECYCLE = [
  "Source",
  "Collect",
  "Inspect",
  "Sort",
  "Process",
  "Recycle & Manufacture",
  "Refine",
  "Quality control",
  "Industrial supply",
];

export const LIFECYCLE_DESCRIPTIONS: Record<(typeof LIFECYCLE)[number], string> = {
  Source: "Approved suppliers and industrial generators mark the starting point for material recovery.",
  Collect: "Scrap and end-of-life materials gathered from industrial, commercial and municipal sources.",
  Inspect: "Incoming loads are checked on arrival to confirm material type and condition.",
  Sort: "Materials separated by type, grade and alloy to maximise recovery value.",
  Process: "Shredding, baling and preparation turn raw scrap into mill-ready feedstock.",
  Refine: "Purification and quality control bring output up to certified specification.",
  "Recycle & Manufacture": "Recovered metal is recast and formed into new industrial products. No compromise in quality and spec in manufacturing.",
  "Quality control": "Finished products are checked against specification before release.",
  "Industrial supply": "Finished materials and products delivered back into regional supply chains.",
};

export const MATERIALS = [
  "Ferrous Scrap",
  "Non Ferrous Scrap",
  "Cables",
  "Motors",
  "Batteries",
  "E Waste",
  "Stainless Steel",
  "Demolition Scrap",
  "Plastics & Rubber",
];

/** Two-line "what it is / where it comes from" blurbs shown under each Materials We Buy preview photo. */
export const MATERIAL_DESCRIPTIONS: Record<string, string> = {
  "Ferrous Scrap": "Ferrous metal category includes Rollings, Fabrications, HMS (Heavy Melting Steel), and LMS (Light Melting Steel).",
  "Non Ferrous Scrap": "Aluminium, Copper, Brass, Lead and Zinc. Metal scrap without iron, valued for its high recycling worth, collected from factories, utilities, workshops and dismantled equipment.",
  "Cables": "Insulated copper and aluminium wire and cable, stripped to recover the metal. Sourced from power and telecom networks, buildings, and decommissioned sites.",
  "Motors": "Electric motors and rotors containing copper windings and steel cores. Recovered from industrial plants, pumps, compressors and decommissioned equipment.",
  "Batteries": "Spent lead-acid and other batteries, recycled to recover lead and plastics safely. Collected from vehicles, workshops, telecom sites and industrial backup power.",
  "E Waste": "Electrical and electronic equipment holding mixed metals and components. Sourced from offices, switchgear, appliances and decommissioned installations.",
  "Stainless Steel": "Stainless steel scrap, including offcuts, sheet, pipe and plant equipment from production and maintenance. Collected from factories, fabrication yards, refineries and workshops.",
  "Demolition Scrap": "Structural steel, pipes and mixed metals from dismantled structures. Sourced from decommissioned plants, buildings, platforms and industrial demolition projects.",
  "Plastics & Rubber": "Plastic and rubber scrap, including battery casings, drums, pipes, packaging and tyres, sorted and recycled into reusable material. Sourced from industrial plants, workshops, battery recycling and project clearances.",
};

export const PRODUCTS = [
  {
    title: "Lead Ingots & Alloys",
    items: ["Pure Lead ingots", "Lead alloy ingots", "Custom lead alloys"],
    href: "/#products-we-produce",
  },
  {
    title: "Aluminium Ingots & Alloys",
    items: ["6063", "AK5M2 / ADC12", "3105 / AC4B", "Custom alloys"],
    href: "/#products-we-produce",
  },
  {
    title: "Copper Ingots",
    items: ["Custom copper products"],
    href: "/#products-we-produce",
  },
  {
    title: "Brass Ingots",
    items: ["Custom brass alloys"],
    href: "/#products-we-produce",
  },
  {
    title: "Zinc Ingots",
    items: ["Custom zinc alloys"],
    href: "/#products-we-produce",
  },
  {
    title: "Steel Billets",
    items: ["Steel recycling & manufacturing", "Madayn Samail (Ferrous Division)"],
    href: "/facilities/samail-steel",
  },
];

/** Two-line "what it is / where it is used" blurbs shown under each Products We Produce preview photo (keyed by PRODUCTS title). */
export const PRODUCT_DESCRIPTIONS: Record<string, string> = {
  "Lead Ingots & Alloys": "Lead in Oman: lead ingots and alloys remelted and refined from recovered lead scrap and batteries. Used in battery manufacturing, radiation shielding, cable sheathing and industrial casting.",
  "Aluminium Ingots & Alloys": "Aluminium in Oman: aluminium ingots and casting alloys produced from recycled aluminium scrap. Supplied to foundries and manufacturers for automotive, building and general engineering parts.",
  "Copper Ingots": "Copper in Oman: copper ingots recycled from recovered copper scrap and cable. Used for wire, tube, sheet, electrical components and further alloy production.",
  "Brass Ingots": "Brass in Oman: brass ingots and alloys made from recycled brass and copper-zinc scrap. Used for valves, fittings, taps and machined and cast components.",
  "Zinc Ingots": "Zinc in Oman: zinc ingots and alloys produced from recycled zinc scrap. Used for galvanizing, die-casting, brass production and general industrial applications.",
  "Steel Billets": "Iron and steel in Oman: steel billets produced from recycled ferrous scrap, supplied to rolling mills and steel manufacturers. Used to make bars, rebar and sections for construction and industrial supply.",
};

/** Small "supply to global markets" sub-header + line shown under each Products We Produce description (keyed by PRODUCTS title). */
export const PRODUCT_GLOBAL_SUPPLY: Record<string, { title: string; text: string }> = {
  "Lead Ingots & Alloys": { title: "Lead Supply to Global Markets", text: "Supplied globally, based on the specification each customer requires." },
  "Aluminium Ingots & Alloys": { title: "Aluminium Supply to Global Markets", text: "Supplied globally, based on the specification each customer requires." },
  "Copper Ingots": { title: "Copper Supply to Global Markets", text: "Supplied globally, based on the specification each customer requires." },
  "Brass Ingots": { title: "Brass Supply to Global Markets", text: "Supplied globally, based on the specification each customer requires." },
  "Zinc Ingots": { title: "Zinc Supply to Global Markets", text: "Supplied globally, based on the specification each customer requires." },
  "Steel Billets": { title: "Steel Billet Supply to Global Markets", text: "Supplied globally, based on the specification each customer requires." },
};

export const FACILITIES = [
  { name: "Madayn Sohar (Non Ferrous Division)", href: "/facilities/sohar" },
  { name: "Oman Yard Network", href: "/facilities/oman-yards" },
  { name: "UAE Facilities", href: "/facilities/uae" },
  { name: "Madayn Samail (Ferrous Division)", href: "/facilities/samail-steel" },
];

export const WHY = [
  { title: "Integrated capabilities", body: "Trading, processing, recovery, recycling, manufacturing and project execution." },
  { title: "Strategic presence", body: "A network of Oman locations with UAE operations." },
  { title: "Processing infrastructure", body: "Shredding, briquetting, shearing and other approved processing." },
  { title: "Manufacturing", body: "Secondary metal production across lead, aluminium, copper and brass." },
  { title: "Project experience", body: "Industrial dismantling, demolition, decommissioning and material recovery." },
  { title: "Circular economy", body: "Connecting end-of-life materials with productive industrial use." },
];
