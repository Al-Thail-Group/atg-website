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
          "Our operating story includes Oman-based facilities and yards, UAE presence, industrial project capabilities and a growing focus on non ferrous metal manufacturing. The Group's strategic direction is to strengthen the connection between recycling, manufacturing, industrial project execution and circular-economy value creation.",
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
          { label: "Recycling · Resource recovery", text: "Greater focus on recovering value from ferrous and non ferrous materials." },
          { label: "Manufacturing · Secondary metals", text: "Development of non ferrous recycling and secondary metal manufacturing capabilities." },
          { label: "Today · Integrated model", text: "Connecting trading, processing, recycling, manufacturing and industrial resource recovery." },
        ],
      },
      {
        title: "Vision, Mission & Values",
        items: [
          { label: "Vision", text: "To be a leading environmentally responsible enterprise, enhancing quality of life and contributing to a sustainable future through innovative, efficient, and eco-friendly waste recycling and management solutions." },
          { label: "Mission", text: "To achieve business excellence through the optimal utilization of resources, continuous improvement, and the highest standards of integrity, ethics, and professionalism in all our business dealings. We are committed to sustainable growth by strategically expanding and diversifying our business across the Middle East, while creating long-term value for our customers, employees, stakeholders, and the communities we serve." },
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
          { label: "02 · Ferrous & Non Ferrous Metal Recycling & Manufacturing", text: "Processing recyclable feedstock into secondary metal products including lead, aluminium, copper and brass, subject to approved specifications." },
          { label: "03 · Ferrous & Non Ferrous Scrap Trading, Processing & Resource Recovery", text: "Sourcing, purchasing, inspecting, processing and recovering value from approved industrial scrap materials." },
        ],
      },
      {
        title: "Our presence — Oman & UAE",
        paragraphs: [
          "Al Thail's operating footprint is centred in Oman, with a wider UAE presence and a strategic GCC growth ambition.",
          "Twelve locations across two countries. Oman: Head Office (Misfah), Misfah Central Warehouse, Ghala, Sohar Industrial Hub, Madayn Sohar (Non Ferrous Division), Madayn Samail (Ferrous Division), Nizwa, Salalah and Duqm. UAE: Abu Dhabi, Sharjah and Dubai.",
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
          "For Al Thail, sustainability is closely connected to the way industrial materials are managed. As a sustainable recycling company in Oman, we recover metals, process secondary raw materials and return resources to productive use, which forms an important part of a circular industrial model.",
          "Our green recycling and responsible scrap disposal practices support the circular economy in Oman, in line with the direction of Oman Vision 2040. Our ISO certified recycling operations follow the requirements of the Ministry of Environment and Climate Affairs (MECA), and recycling scrap metal saves energy, reduces landfill and cuts the need for virgin ore.",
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
      { title: "Pillar 02 — Ferrous & Non Ferrous Metal Recycling & Manufacturing" },
      { title: "Pillar 03 — Ferrous & Non Ferrous Scrap Trading, Processing & Resource Recovery" },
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
    h1: "Ferrous & Non Ferrous Metal Recycling & Manufacturing — Oman & UAE",
    lead: "We connect the recovery of non ferrous materials with secondary metal manufacturing. Through sorting, processing, melting, refining, alloying, casting and quality control, recyclable feedstock can be transformed into industrial metal products according to approved product specifications. Our current management-provided product direction includes lead, aluminium, copper and brass products, with customised alloy capability subject to technical and production approval.",
    sections: [
      { title: "Metals & product families — Lead, Aluminium, Copper, Brass, Steel" },
      { title: "Manufacturing processes", note: "Feedstock → Processing → Melting/Refining → Alloying → Casting → Testing → Finished ingots" },
      { title: "Feedstock" },
      { title: "Alloying & casting", note: "Chemical compositions only after QC approval" },
      { title: "Quality & testing" },
      { title: "Applications", note: "End-use sectors only where technically and commercially approved" },
      { title: "Request a metal quotation (RFQ)" },
    ],
    ctas: [S.buy],
    parent: { label: "Our Business", href: "/our-business" },
  },
  {
    slug: "our-business/scrap-trading-processing",
    source: "file8.json — Pillar 03",
    eyebrow: "Our Business",
    h1: "Scrap Trading, Processing & Resource Recovery",
    lead: "We source and process approved ferrous and non ferrous scrap materials through our operating network. Our approach combines procurement, inspection, material segregation, processing and resource recovery to prepare materials for responsible downstream use.\n\nAs a scrap metal trading company in Oman, we buy scrap metal from sellers across the country at our scrap yards in Muscat, Sohar and Salalah, and supply it to mills and buyers in Oman and overseas. As a scrap metal exporter, we also supply steel scrap from Oman to India.",
    sections: [
      { title: "Core material categories", note: "16 categories — clear distinction between purchased / processed / feedstock" },
      { title: "Material handling & processing journey", note: "Source collection → Inspection → Sorting/Processing → Resource recovery → Storage/Dispatch" },
      { title: "Processing capabilities", note: "Shredding, briquetting, shearing, battery breaking/separation — verified only" },
      { title: "Sourcing & industries" },
      { title: "Locations" },
      { title: "Scrap buying workflow" },
    ],
    ctas: [S.sell],
    parent: { label: "Our Business", href: "/our-business" },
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
      { title: "Oman location directory", note: "Head Office · Misfah Central Warehouse · Ghala · Sohar Industrial Hub · Madayn Sohar (Non Ferrous Division) · Madayn Samail (Ferrous Division) · Nizwa · Salalah · Duqm" },
      { title: "Flagship: Madayn Sohar (Non Ferrous Division)" },
      { title: "Oman Yard Network" },
      { title: "UAE presence", note: "MANAGEMENT VERIFICATION REQUIRED" },
      { title: "Madayn Samail (Ferrous Division) — recycling & manufacturing plant" },
    ],
    ctas: [
      { label: "View Madayn Sohar (Non Ferrous Division)", href: "/facilities/sohar" },
      { label: "Contact the nearest facility", href: "/contact" },
    ],
  },
  {
    slug: "facilities/sohar",
    source: "file2.json — §7 & §8",
    eyebrow: "Our Facilities",
    h1: "Madayn Sohar (Non Ferrous Division) — Metal Recycling & Manufacturing, Oman",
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
      { title: "Yard directory", note: "Misfah Central Warehouse · Ghala · Madayn Sohar (Non Ferrous Division) · Madayn Samail (Ferrous Division) · Nizwa · Salalah · Duqm" },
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
    slug: "facilities/samail-steel",
    source: "file2.json — §11",
    eyebrow: "Our Facilities",
    h1: "Madayn Samail (Ferrous Division) — Recycling & Manufacturing, Oman",
    lead: "Madayn Samail (Ferrous Division) is Al Thail's steel recycling and manufacturing plant in Oman, turning recovered ferrous scrap into steel billets.",
    sections: [
      { title: "Plant overview & status" },
      { title: "Location · Technology · Feedstock · Processing" },
      { title: "Steel manufacturing · Products · Quality · HSE" },
      { title: "Environmental controls · Local value creation · Employment" },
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
];

export const PAGE_MAP: Record<string, PageOutline> = Object.fromEntries(
  PAGES.map((p) => [p.slug, p]),
);
