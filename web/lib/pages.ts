/**
 * Walkthrough page outlines for the visual prototype.
 *
 * Every non-homepage route renders from this map via app/[...slug]/page.tsx.
 * Content is a STRUCTURED OUTLINE taken from the client content docs
 * (file2, file3, file8, file9, file10-file16) — not final copy.
 *
 * H1s are keyword-bearing (locked decision). "FROM SCRAP TO SKY" is eyebrow only.
 */

import { CTAS, type Cta } from "./site";

export type OutlineSection = {
  title: string;
  note?: string;
  /** Real copy shown inside the card (About page). */
  paragraphs?: string[];
  bullets?: string[];
  /** Labelled rows: a short label with its description. */
  items?: { label: string; text: string }[];
  /** Highlighted closing line. */
  callout?: string;
};

export type PageOutline = {
  slug: string; // no leading slash
  source: string; // which client doc this maps to
  eyebrow: string;
  h1: string; // keyword-bearing
  /** Optional trailing part of `h1` (no em dash) to render in the accent green. */
  h1Accent?: string;
  lead: string;
  sections: OutlineSection[];
  ctas: Cta[];
  parent?: { label: string; href: string };
};

const S = CTAS;

export const PAGES: PageOutline[] = [
  /* ---------------------------------------------------------------- ABOUT */
  {
    slug: "about",
    source: "file3.json — About Us",
    eyebrow: "About Us",
    h1: "FROM TRADING MATERIALS TO INDUSTRIAL RESOURCE RECOVERY",
    h1Accent: "INDUSTRIAL RESOURCE RECOVERY",
    // h1: "About Al Thail Group — Industrial Recycling & Resource Recovery in Oman",
    lead: `Al Thail Group of Companies is an Oman-based industrial group whose journey has evolved from trading into a broader ecosystem of scrap trading, resource recovery, metal recycling, secondary metal manufacturing and industrial dismantling. Our focus is on recovering value from industrial materials and connecting them with their next productive use.`,
    sections: [
      {
        title: "Who we are",
        paragraphs: [
          "Al Thail Group of Companies is building an integrated industrial resource-recovery ecosystem from its roots in Oman. Our business has evolved from trading activities into a broader platform that connects scrap procurement, collection, processing, resource recovery, recycling, secondary metal manufacturing and industrial dismantling.",
          "We work at the point where industrial materials reach the end of one application and can become valuable inputs for another. Through responsible sourcing, material segregation, processing, recovery and manufacturing, our objective is to keep valuable materials in circulation and create practical industrial value from secondary raw materials.",
          "Our operating story includes Oman-based facilities and yards, UAE presence, industrial project capabilities and a growing focus on non-ferrous metal manufacturing. The Group's strategic direction is to strengthen the connection between recycling, manufacturing, industrial project execution and circular-economy value creation.",
        ],
        callout: "We do not view scrap simply as a commodity. We view it as a source of recoverable materials, industrial inputs and future value.",
      },
      {
        title: "What we stand for",
        bullets: [
          "We recover value from industrial materials.",
          "We transform secondary raw materials into industrial products.",
          "We connect industrial dismantling with material recovery.",
          "We connect scrap trading and processing with manufacturing.",
          "We support responsible resource utilisation.",
          "We create value through local processing and industrial activity in Oman.",
          "We are building a regional platform with Oman as a core operating base and the GCC as a wider growth opportunity.",
        ],
        callout: "We do not simply buy scrap. We recover value from industrial materials.",
      },
      {
        title: "Our story — from 1998 to the next chapter",
        paragraphs: [
          "The Al Thail story is one of capability expansion: from trading and collection into processing, industrial services, resource recovery, recycling and secondary metal manufacturing.",
        ],
        items: [
          { label: "1998 · Origins", text: "The beginning of the Al Thail journey." },
          { label: "Trading · Capability development", text: "Expansion from trading activities toward scrap procurement, collection and material handling." },
          { label: "Processing · Industrial capability", text: "Development of material-processing and recovery capabilities." },
          { label: "Dismantling · Industrial projects", text: "Expansion into industrial dismantling, demolition and decommissioning activities." },
          { label: "Recycling · Resource recovery", text: "Greater focus on recovering value from ferrous and non-ferrous materials." },
          { label: "Manufacturing · Secondary metals", text: "Development of non-ferrous recycling and secondary metal manufacturing capabilities." },
          { label: "Today · Integrated model", text: "Connecting trading, processing, recycling, manufacturing and industrial resource recovery." },
        ],
      },
      {
        title: "Vision, Mission & Values",
        items: [
          { label: "Vision", text: "To be a leading environmentally responsible enterprise, enhancing quality of life and contributing to a sustainable future through innovative, efficient, and eco-friendly waste recycling and management solutions." },
          { label: "Mission", text: "To achieve business excellence through the optimal utilization of resources, continuous improvement, and the highest standards of integrity, ethics, and professionalism in all our business dealings. We are committed to sustainable growth by strategically expanding and diversifying our business across the Middle East, with the ambition of tripling our revenue every three years while creating long-term value for our customers, employees, stakeholders, and the communities we serve." },
          { label: "Integrity", text: "We act responsibly, communicate honestly and build trust through our actions." },
          { label: "Excellence", text: "We pursue disciplined execution, quality and continuous improvement." },
          { label: "Innovation", text: "We seek better ways to recover resources, improve processes and create industrial value." },
          { label: "Sustainability", text: "We focus on sustainable and environment-friendly recycling of waste and promoting a circular economy through responsible waste management." },
          { label: "Accountability", text: "We take ownership of our responsibilities, decisions and outcomes." },
          { label: "Partnership", text: "We build long-term relationships with customers, suppliers, employees and stakeholders." },
        ],
      },
      {
        title: "Our core business identity — three pillars",
        paragraphs: [
          "Al Thail's identity is built around three connected business pillars.",
        ],
        items: [
          { label: "01 · Industrial Dismantling, Demolition & Decommissioning", text: "Planning and executing industrial asset dismantling while identifying and recovering material value." },
          { label: "02 · Ferrous & Non-Ferrous Metal Recycling & Manufacturing", text: "Processing recyclable feedstock into secondary metal products including lead, aluminium, copper and brass, subject to approved specifications." },
          { label: "03 · Ferrous & Non-Ferrous Scrap Trading, Processing & Resource Recovery", text: "Sourcing, purchasing, inspecting, processing and recovering value from approved industrial scrap materials." },
        ],
      },
      {
        title: "Our presence — Oman & UAE",
        paragraphs: [
          "Al Thail's operating footprint is centred in Oman, with a wider UAE presence and a strategic GCC growth ambition.",
          "Oman locations: Misfah, Jifnain, Nizwa, Salalah, Sohar Yard, OHI Yard, Ghala, Gadafan Yard and Duqm.",
          "Sohar is a major industrial, recycling and manufacturing location.",
        ],
      },
      {
        title: "Leadership & Chairman's Message",
        paragraphs: [
          "“Our journey has always been driven by the belief that industrial materials can retain value beyond their first life. As Al Thail has evolved, our focus has expanded from trading into processing, recovery, recycling, manufacturing and industrial project execution. Our ambition is to build an integrated platform that creates value from recovered resources while maintaining a strong commitment to people, responsible operations and the future of our region.”",
          "“From Scrap to Sky represents this journey — from the materials we recover today to the industrial value we can create tomorrow. We look forward to strengthening our capabilities in Oman, expanding our regional reach and building a more connected circular-economy ecosystem.”",
        ],
      },
      {
        title: "Our approach to ESG & responsible business",
        paragraphs: [
          "For Al Thail, sustainability is closely connected to the way industrial materials are managed. Recovering metals, processing secondary raw materials and returning resources to productive use can form an important part of a circular industrial model.",
        ],
        items: [
          { label: "Environment", text: "Resource recovery, recycling, responsible waste management, resource efficiency, energy and water management, emissions management and pollution prevention." },
          { label: "Social", text: "Health and safety, employee welfare, skills development, training, local employment, community engagement and responsible workforce practices." },
          { label: "Governance", text: "Ethics, compliance, responsible procurement, risk management, quality, HSE governance, supplier responsibility and management accountability." },
        ],
        callout: "Recover resources. Create industrial value. Protect people. Build for the future.",
      },
      {
        title: "Why partner with Al Thail",
        items: [
          { label: "Integrated value chain", text: "Trading, processing, recovery, recycling, manufacturing and industrial project capabilities are connected within one strategic ecosystem." },
          { label: "Resource-recovery mindset", text: "Industrial materials are assessed not only as scrap, but as sources of recoverable and reusable value." },
          { label: "Oman-based industrial platform", text: "Oman is the core operating base, supported by a wider network and regional growth ambition." },
          { label: "Manufacturing connection", text: "Recovered materials can move into secondary metal production, linking recycling with manufacturing." },
          { label: "Industrial project capability", text: "Dismantling and decommissioning activities can be connected to segregation and material recovery." },
          { label: "Long-term approach", text: "The Group's strategy is focused on capability development, responsible operations and sustainable industrial value creation." },
        ],
      },
      {
        title: "Our Group — broader activities",
        paragraphs: [
          "The wider Al Thail Group includes business activities beyond its three primary pillars, reflecting the broader organisation.",
        ],
        bullets: [
          "Metal recycling and resource recovery",
          "Metal trading",
          "Construction and contracting",
          "Transportation and logistics",
          "Heavy equipment",
          "Building materials",
        ],
      },
      {
        title: "Brand philosophy",
        bullets: [
          "We see value where others see waste.",
          "We recover what can be recovered.",
          "We transform secondary raw materials into industrial resources.",
          "We support responsible resource use.",
          "We create value in Oman.",
          "We connect recycling with manufacturing.",
          "We connect industrial dismantling with resource recovery.",
          "We connect scrap with the next life of materials.",
        ],
        callout: "From Scrap to Sky.",
      },
    ],
    ctas: [S.buy, S.sell, S.project],
  },

  /* --------------------------------------------------------- OUR BUSINESS */
  {
    slug: "our-business",
    source: "file8.json — Our Business",
    eyebrow: "Our Business",
    h1: "Our Business — Integrated Industrial Recycling in Oman",
    lead: "An integrated industrial resource-recovery ecosystem: from industrial dismantling and scrap trading to resource recovery, recycling and secondary metal manufacturing.",
    sections: [
      { title: "The integrated ecosystem", note: "Scrap → Recovery → Processing → Recycling → Refining → Manufacturing → Supply → Circular economy" },
      { title: "Pillar 01 — Industrial Dismantling, Demolition & Decommissioning" },
      { title: "Pillar 02 — Ferrous & Non-Ferrous Metal Recycling & Manufacturing" },
      { title: "Pillar 03 — Ferrous & Non-Ferrous Scrap Trading, Processing & Resource Recovery" },
      { title: "Facilities & operating capability" },
      { title: "Industries served" },
      { title: "Quality, HSE & operations" },
      { title: "Featured projects" },
    ],
    ctas: [S.sell, S.buy, S.project],
  },
  {
    slug: "our-business/industrial-dismantling",
    source: "file8.json — Pillar 01",
    eyebrow: "Our Business",
    h1: "Industrial Dismantling, Demolition & Decommissioning — Oman & UAE",
    lead: "Project execution connected with material segregation, recovery and responsible downstream processing — from site assessment and planning through dismantling, segregation, recovery and final reporting.",
    sections: [
      { title: "Why Al Thail — dismantling connected to resource recovery" },
      { title: "Capabilities", note: "15 services — publish only verified items" },
      { title: "Project delivery methodology", note: "Survey → Planning → Risk assessment → Method statement → Execution → Segregation → Recovery → Reporting" },
      { title: "Industries served", note: "Publish only sectors with documented project experience" },
      { title: "HSE approach", note: "Approved policies and statistics only" },
      { title: "Recovered materials" },
      { title: "Project case studies" },
    ],
    ctas: [S.project, { label: "Explore our capabilities", href: "/projects" }],
    parent: { label: "Our Business", href: "/our-business" },
  },
  {
    slug: "our-business/metal-recycling-manufacturing",
    source: "file8.json — Pillar 02",
    eyebrow: "Our Business",
    h1: "Ferrous & Non-Ferrous Metal Recycling & Manufacturing — Oman & UAE",
    lead: "We connect the recovery of non-ferrous materials with secondary metal manufacturing. Through sorting, processing, melting, refining, alloying, casting and quality control, recyclable feedstock can be transformed into industrial metal products according to approved product specifications. Our current management-provided product direction includes lead, aluminium, copper and brass products, with customised alloy capability subject to technical and production approval.",
    sections: [
      { title: "Metals & product families — Lead, Aluminium, Copper, Brass, (Future) Steel" },
      { title: "Manufacturing processes", note: "Feedstock → Processing → Melting/Refining → Alloying → Casting → Testing → Finished ingots" },
      { title: "Feedstock" },
      { title: "Alloying & casting", note: "Chemical compositions only after QC approval" },
      { title: "Quality & testing" },
      { title: "Applications", note: "End-use sectors only where technically and commercially approved" },
      { title: "Request a metal quotation (RFQ)" },
    ],
    ctas: [{ label: "View our products", href: "/our-products" }, S.buy],
    parent: { label: "Our Business", href: "/our-business" },
  },
  {
    slug: "our-business/scrap-trading-processing",
    source: "file8.json — Pillar 03",
    eyebrow: "Our Business",
    h1: "Scrap Trading, Processing & Resource Recovery — Oman & UAE",
    lead: "We source and process approved ferrous and non-ferrous scrap materials through our operating network. Our approach combines procurement, inspection, material segregation, processing and resource recovery to prepare materials for responsible downstream use.",
    sections: [
      { title: "Core material categories", note: "16 categories — clear distinction between purchased / processed / feedstock" },
      { title: "Material handling & processing journey", note: "Source collection → Inspection → Sorting/Processing → Resource recovery → Storage/Dispatch" },
      { title: "Processing capabilities", note: "Shredding, briquetting, shearing, battery breaking/separation — verified only" },
      { title: "Sourcing & industries" },
      { title: "Locations" },
      { title: "Scrap buying workflow" },
    ],
    ctas: [S.sell, { label: "View materials we buy", href: "/materials-we-buy" }],
    parent: { label: "Our Business", href: "/our-business" },
  },

  /* ---------------------------------------------------- MATERIALS WE BUY */
  {
    slug: "materials-we-buy",
    source: "file10.json — Materials We Buy",
    eyebrow: "Materials We Buy",
    h1: "Scrap Metal Buyers in Oman — Ferrous & Non-Ferrous Materials We Purchase",
    lead: "Al Thail purchases approved ferrous and non-ferrous industrial scrap across Oman — subject to material specification, quality, quantity, location and commercial terms.",
    sections: [
      { title: "Searchable / filterable material grid", note: "Filter by category, form, source type, location served" },
      { title: "15 category pages", note: "Ferrous · Non-Ferrous · Aluminium · Copper · Brass · Lead · Zinc · Stainless · Cables · Motors · Batteries · Electrical · Industrial · Demolition · Other" },
      { title: "How selling works", note: "Submit details → Material review → Quotation → Collection & payment" },
      { title: "Grade pages", note: "Created only where Al Thail actually purchases that grade and purchasing approves the spec" },
      { title: "Locations served" },
      { title: "E-Waste / WEEE", note: "Held — LEGAL/COMPLIANCE REVIEW before any page" },
    ],
    ctas: [S.sell],
  },

  /* ------------------------------------------------------- OUR PRODUCTS */
  {
    slug: "our-products",
    source: "file11.json — Our Products",
    eyebrow: "Our Products",
    h1: "Recycled Metal Products from Oman — Lead, Aluminium, Copper & Brass Ingots",
    lead: "Secondary metal products manufactured from recovered and processed raw materials. Grades, specifications and availability are subject to production and quality approval.",
    sections: [
      { title: "5 categories — Lead · Aluminium · Copper · Brass · Future Steel (2027)" },
      { title: "How our products are made", note: "Feedstock → Processing → Melting/Refining → Alloying → Casting → Testing → Finished ingots" },
      { title: "Product pages", note: "Spec sheet: grade, chemistry, standard, form, dimensions, packaging, QC, applications, MOQ, TDS — TECHNICAL VERIFICATION REQUIRED" },
      { title: "Aluminium grades", note: "Examples: 6063, AK5M2, ADC12, 3105, AC4B — QC to confirm which are produced" },
      { title: "Quality & testing" },
      { title: "Buyer RFQ" },
    ],
    ctas: [S.buy],
  },

  /* --------------------------------------------------------- FACILITIES */
  {
    slug: "facilities",
    source: "file2.json — Facilities",
    eyebrow: "Our Facilities",
    h1: "Recycling & Scrap Processing Facilities — Oman & the UAE",
    lead: "A network built around access, recovery, processing and industrial value creation. Capabilities vary by location; each facility profile is presented according to its verified services, equipment, materials and operating status.",
    sections: [
      { title: "Interactive Oman & UAE map", note: "Marker categories + filter by service; verified pins only" },
      { title: "Oman location directory", note: "Misfah · Jifnain · Nizwa · Salalah · Sohar · OHI · Ghala · Gadafan · Duqm" },
      { title: "Flagship: Sohar Industrial Hub" },
      { title: "Oman Yard Network" },
      { title: "UAE presence", note: "MANAGEMENT VERIFICATION REQUIRED" },
      { title: "Samail 2027 — future steel development" },
    ],
    ctas: [
      { label: "View Sohar Industrial Hub", href: "/facilities/sohar" },
      { label: "Contact the nearest facility", href: "/contact" },
    ],
  },
  {
    slug: "facilities/sohar",
    source: "file2.json — §7 & §8",
    eyebrow: "Our Facilities",
    h1: "Sohar Industrial Hub — Metal Recycling & Manufacturing, Oman",
    lead: "A strategic industrial hub connecting material sourcing, processing, resource recovery, recycling and secondary metal manufacturing.",
    sections: [
      { title: "Facility overview" },
      { title: "Capabilities", note: "Battery recycling · Lead manufacturing · Aluminium/Copper/Brass recycling & alloy manufacturing — VERIFY each" },
      { title: "Process narrative", note: "Sourcing → Receiving & inspection → Sorting → Processing → Recovery → Recycling/Refining → Manufacturing QC → Dispatch" },
      { title: "Equipment · Processing · Production" },
      { title: "Quality · HSE · Environmental management · Logistics" },
      { title: "Battery Recycling & Lead Recovery module", note: "No capacity / licence / regulatory claims until verified" },
      { title: "Gallery · Video · Enquiry" },
    ],
    ctas: [S.sell, S.buy, S.project],
    parent: { label: "Facilities", href: "/facilities" },
  },
  {
    slug: "facilities/oman-yards",
    source: "file2.json — §9",
    eyebrow: "Our Facilities",
    h1: "Our Oman Yard Network — Scrap Yards Across the Sultanate",
    lead: "Each yard plays a specific role within the wider resource-recovery ecosystem, with services and capabilities determined by its verified operating profile.",
    sections: [
      { title: "Yard directory", note: "Misfah · Duqm · Jifnain · Nizwa · Salalah · Sohar · OHI · Ghala · Gadafan" },
      { title: "Standard facility page template", note: "Hero · Overview · Capabilities/Materials/Processing · Infrastructure · Quality · HSE · Logistics · Gallery · Location · CTA" },
      { title: "Per-yard verification", note: "The site must not publish a service list for a specific yard until management confirms it" },
    ],
    ctas: [S.sell, { label: "Contact Al Thail", href: "/contact" }],
    parent: { label: "Facilities", href: "/facilities" },
  },
  {
    slug: "facilities/uae",
    source: "file2.json — §10",
    eyebrow: "Our Facilities",
    h1: "Al Thail in the UAE — Trading, Sourcing & Processing",
    lead: "Our UAE presence forms part of Al Thail's broader regional platform. This section must be built from current corporate records and management-approved information.",
    sections: [
      { title: "UAE entities & locations", note: "MANAGEMENT VERIFICATION REQUIRED — do not publish until legal entities, addresses, services and materials are confirmed" },
      { title: "Verified role, services, materials, processing, contact per entity" },
    ],
    ctas: [{ label: "Contact Al Thail", href: "/contact" }],
    parent: { label: "Facilities", href: "/facilities" },
  },
  {
    slug: "facilities/samail-2027",
    source: "file2.json — §11",
    eyebrow: "The Next Chapter",
    h1: "Samail Steel — Recycling & Manufacturing, Oman",
    lead: "The Samail development represents the next stage of Al Thail's resource-recovery and manufacturing journey. Management has stated that the steel plant is expected to begin operations from January 2027.",
    sections: [
      { title: "Project vision & status", note: "Badges: UPCOMING DEVELOPMENT | EXPECTED 2027 · NOT A CURRENT OPERATING FACILITY" },
      { title: "Location · Technology · Feedstock · Processing" },
      { title: "Steel manufacturing · Products · Quality · HSE" },
      { title: "Environmental controls · Local value creation · Employment · Future growth" },
      { title: "Future-development vision film", note: "Clearly labelled as upcoming" },
    ],
    ctas: [{ label: "Contact Al Thail", href: "/contact" }],
    parent: { label: "Facilities", href: "/facilities" },
  },

  /* ----------------------------------------------------------- PROJECTS */
  {
    slug: "projects",
    source: "file9.json — Projects",
    eyebrow: "Our Projects",
    h1: "Industrial Projects & Dismantling Portfolio — Oman & UAE",
    lead: "Projects that connect disciplined execution with the responsible recovery of industrial materials. Each published case study is based on verified project information and approved visual evidence.",
    sections: [
      { title: "Portfolio filters", note: "Dismantling · Demolition · Decommissioning · Recycling · Resource Recovery · Metal Manufacturing · Battery Recycling · Other" },
      { title: "Featured project cards" },
      { title: "Standard case-study template", note: "Overview · Challenge · Scope · Approach · Delivery · Material recovery · HSE · Environmental management · Outcome · Before/During/After · Gallery · Testimonial" },
      { title: "Industrial dismantling project story" },
      { title: "Sector landing pages", note: "Created only where verified project history supports substantive content" },
      { title: "Project enquiry" },
    ],
    ctas: [S.project, { label: "Explore industrial dismantling", href: "/our-business/industrial-dismantling" }],
  },

  /* ----------------------------------------------------- SUSTAINABILITY */
  {
    slug: "sustainability",
    source: "file12.json — Sustainability & ESG",
    eyebrow: "Sustainability & ESG",
    h1: "Sustainability & ESG — Circular Economy Recycling in Oman",
    lead: "Sustainability is embedded in how Al Thail thinks about materials, resources and industrial operations. Our circular-economy model recovers value, reduces resource loss and supports responsible industrial development.",
    sections: [
      { title: "Turning waste into resources. Turning resources into value." },
      { title: "The circular economy explained" },
      { title: "Three ESG pillars — Environment · Social · Governance" },
      { title: "Our Impact preview", note: "Metrics show DATA COLLECTION IN PROGRESS until verified" },
      { title: "Framework alignment", note: "GRI · ISSB/IFRS · SASB · UN SDGs · Oman Vision 2040 — only where genuine and approved" },
      { title: "Oman Vision 2040 & local value creation" },
      { title: "Governance & claim control", note: "No 'net zero' / 'carbon neutral' / 'zero waste' without independent verification" },
    ],
    ctas: [{ label: "View our impact", href: "/sustainability/our-impact" }, { label: "Contact Al Thail", href: "/contact" }],
  },
  {
    slug: "sustainability/environment",
    source: "file12.json — Environment pillar",
    eyebrow: "Sustainability & ESG",
    h1: "Environmental Responsibility — Resource Recovery & Recycling in Oman",
    lead: "Resource recovery, recycling, responsible waste management, resource efficiency, energy and water management, emissions management and pollution prevention.",
    sections: [
      { title: "Approach narrative" },
      { title: "Operational controls in place", note: "VERIFY" },
      { title: "Environmental metrics", note: "Placeholders — DATA COLLECTION IN PROGRESS" },
      { title: "Related facilities & projects" },
    ],
    ctas: [{ label: "View our impact", href: "/sustainability/our-impact" }],
    parent: { label: "Sustainability", href: "/sustainability" },
  },
  {
    slug: "sustainability/social",
    source: "file12.json — Social pillar",
    eyebrow: "Sustainability & ESG",
    h1: "Our People & Communities — Safety, Skills & Local Employment",
    lead: "Health and safety, employee welfare, skills development, training, local employment, community engagement and responsible workforce practices.",
    sections: [
      { title: "Approach narrative" },
      { title: "HSE summary", note: "Links to Quality → HSE" },
      { title: "Training & skills programmes", note: "VERIFY" },
      { title: "Omanisation / local workforce", note: "Figures — MANAGEMENT VERIFICATION REQUIRED" },
      { title: "Community initiatives", note: "Evidence-backed only" },
    ],
    ctas: [{ label: "Careers at Al Thail", href: "/careers" }],
    parent: { label: "Sustainability", href: "/sustainability" },
  },
  {
    slug: "sustainability/governance",
    source: "file12.json — Governance pillar",
    eyebrow: "Sustainability & ESG",
    h1: "Governance & Ethics — Compliance at Al Thail Group",
    lead: "Ethics, compliance, responsible procurement, risk management, quality, HSE governance, supplier responsibility and management accountability.",
    sections: [
      { title: "Governance approach" },
      { title: "Policies in place", note: "List only approved, published policies" },
      { title: "Responsible procurement", note: "VERIFY" },
      { title: "Grievance / whistleblowing channel", note: "LEGAL REVIEW before publishing any mechanism" },
      { title: "Board & management accountability" },
    ],
    ctas: [{ label: "Contact Al Thail", href: "/contact" }],
    parent: { label: "Sustainability", href: "/sustainability" },
  },
  {
    slug: "sustainability/our-impact",
    source: "file12.json — Our Impact",
    eyebrow: "Sustainability & ESG",
    h1: "Our Impact — Recycling & Resource Recovery Metrics",
    lead: "A data page that renders verified, approved metrics and shows 'DATA COLLECTION IN PROGRESS' for the rest. Built to be populated over time.",
    sections: [
      { title: "Headline indicators", note: "Tonnes Recycled · Waste Diverted · CO₂e Impact · Local Employment" },
      { title: "Impact dashboard", note: "22 metric slots — each shows value + unit + period + methodology, or DATA COLLECTION IN PROGRESS" },
      { title: "Reporting period & baseline", note: "Management to confirm before any figure is shown" },
      { title: "Targets", note: "Published only after Management + Legal approval" },
    ],
    ctas: [{ label: "Contact Al Thail", href: "/contact" }],
    parent: { label: "Sustainability", href: "/sustainability" },
  },
  {
    slug: "sustainability/oman-vision-2040",
    source: "file12.json — Oman Vision 2040",
    eyebrow: "Sustainability & ESG",
    h1: "Contributing to Oman Vision 2040 — Circular Economy & Local Industry",
    lead: "How Al Thail's model supports circular economy, resource efficiency, industrial development, economic diversification, local manufacturing, employment and sustainable resource management.",
    sections: [
      { title: "Alignment with each Vision 2040 focus area" },
      { title: "Local value creation evidence", note: "VERIFY — actual figures only" },
      { title: "Samail 2027 as a Vision 2040-aligned development" },
    ],
    ctas: [{ label: "The Samail 2027 project", href: "/facilities/samail-2027" }],
    parent: { label: "Sustainability", href: "/sustainability" },
  },

  /* ------------------------------------------------------------ QUALITY */
  {
    slug: "quality",
    source: "file13.json — Quality, HSE & Certifications",
    eyebrow: "Quality & HSE",
    h1: "Quality & Safety — Traceability at Al Thail Group",
    lead: "How Al Thail controls material quality, production, health & safety and traceability across its recycling, manufacturing and industrial dismantling operations.",
    sections: [
      { title: "Quality & Testing", note: "Incoming inspection → Sorting → Segregation → Production controls → Sampling → Chemical analysis → Batch traceability → Testing → Final inspection → CoA → Dispatch" },
      { title: "HSE", note: "Risk assessment · Permit to work · Method statements · PPE · Training · Emergency response — performance statistics only if HSE-approved" },
      { title: "Certifications", note: "ISO 9001 / 14001 / 45001 referenced in company material — number, scope, issuer, expiry all MANAGEMENT VERIFICATION REQUIRED; page renders verified certificates only" },
      { title: "Traceability", note: "Source → Collection → Inspection → Sorting → Processing → Storage → Batch ID → Testing → Manufacturing → Dispatch" },
    ],
    ctas: [{ label: "Request a metal quotation", href: "/contact" }, S.project],
  },

  /* ----------------------------------------------------------- INSIGHTS */
  {
    slug: "insights",
    source: "file14.json — Insights & Knowledge Centre",
    eyebrow: "Insights",
    h1: "Insights & Knowledge Centre — Metal Recycling & the Circular Economy",
    lead: "Guides and updates on metal recycling, scrap processing, industrial dismantling, the circular economy and Oman's resource-recovery industry.",
    sections: [
      { title: "Knowledge Centre", note: "Evergreen guides — answer-first, each links to a commercial page" },
      { title: "News", note: "Dated company updates — no placeholder items in production" },
      { title: "Category taxonomy", note: "16 categories" },
      { title: "Seed topic list", note: "20 articles with target keywords and internal-link targets" },
      { title: "Editorial governance", note: "SME + management review; no AI filler; named sources for figures" },
    ],
    ctas: [S.sell, S.buy, S.project],
  },

  /* ------------------------------------------------------------ CAREERS */
  {
    slug: "careers",
    source: "file15.json — Careers",
    eyebrow: "Careers",
    h1: "Careers at Al Thail Group — Recycling & Industrial Jobs in Oman",
    lead: "Industrial recycling, metal manufacturing, scrap operations and project roles across Oman and the UAE.",
    sections: [
      { title: "Why work with us", note: "Proposition cards — HR to approve every claim" },
      { title: "Life at Al Thail" },
      { title: "Training & development", note: "Programmes that genuinely exist — VERIFY" },
      { title: "Omanisation / local workforce statement", note: "HR VERIFY" },
      { title: "Current vacancies", note: "Live list — JobPosting schema only for genuine open roles; no fake listings" },
      { title: "Application form", note: "Approved privacy notice, consent, retention required before launch" },
    ],
    ctas: [
      { label: "View current vacancies", href: "/careers" },
      { label: "Contact HR", href: "/contact" },
    ],
  },

  /* ------------------------------------------------------------ CONTACT */
  {
    slug: "contact",
    source: "file16.json — Contact & Conversion",
    eyebrow: "Contact",
    h1: "Contact Us — Scrap, Recycled Metals & Project Enquiries",
    lead: "A fast route to the right team — Scrap Purchasing, Metal Sales or Projects — plus general, HR and press contact.",
    sections: [
      { title: "Three primary actions", note: "Sell Your Scrap · Buy Recycled Metals · Start an Industrial Project" },
      { title: "General enquiry form" },
      { title: "Department directory", note: "Routing emails / phone / WhatsApp — MANAGEMENT VERIFICATION REQUIRED" },
      { title: "Head office & interactive map", note: "Verified NAP and coordinates only" },
      { title: "Facility contact list" },
      { title: "Official social links", note: "Verified accounts only" },
    ],
    ctas: [S.sell, S.buy, S.project],
  },
  {
    slug: "contact/sell-your-scrap",
    source: "file16.json — Conversion: Sell Your Scrap",
    eyebrow: "Contact",
    h1: "Sell Your Scrap Metal in Oman — Request a Quotation",
    lead: "Submit material, grade, quantity and location details and the Scrap Purchasing team will respond with a quotation.",
    sections: [
      { title: "Form", note: "Company · Contact · Phone · Email · Location · Material · Grade · Quantity · Unit · Photos · Pickup required · Additional info" },
      { title: "What happens next", note: "Enquiry → Material review → Quotation → Collection & payment (response time VERIFY)" },
      { title: "Routing", note: "Scrap Purchasing · conversion event: scrap_enquiry_submit" },
    ],
    ctas: [{ label: "View materials we buy", href: "/materials-we-buy" }],
    parent: { label: "Contact", href: "/contact" },
  },
  {
    slug: "contact/buy-recycled-metals",
    source: "file16.json — Conversion: Buy Recycled Metals",
    eyebrow: "Contact",
    h1: "Buy Recycled Metals from Oman — Lead, Aluminium, Copper & Brass",
    lead: "Tell us your product, grade, quantity and technical requirements. RFQ document upload supported.",
    sections: [
      { title: "Form", note: "Company · Country · Product · Grade · Quantity · Specification · Delivery location · Delivery date · Packaging · RFQ upload" },
      { title: "Routing", note: "Metal Sales · conversion event: metal_rfq_submit" },
    ],
    ctas: [{ label: "View our products", href: "/our-products" }],
    parent: { label: "Contact", href: "/contact" },
  },
  {
    slug: "contact/start-a-project",
    source: "file16.json — Conversion: Start an Industrial Project",
    eyebrow: "Contact",
    h1: "Start a Project — Industrial Dismantling & Decommissioning in Oman",
    lead: "Share project location, scope, site information and required services. Drawings, photos and documents upload supported.",
    sections: [
      { title: "Form", note: "Company · Contact · Location · Project type · Site · Industry · Estimated scope · Expected start · Duration · Materials · Drawings · Photos · Documents · Additional requirements" },
      { title: "Routing", note: "Projects · conversion event: project_enquiry_submit" },
    ],
    ctas: [{ label: "Explore industrial dismantling", href: "/our-business/industrial-dismantling" }],
    parent: { label: "Contact", href: "/contact" },
  },
];

export const PAGE_MAP: Record<string, PageOutline> = Object.fromEntries(
  PAGES.map((p) => [p.slug, p]),
);
