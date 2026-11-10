/**
 * Copy for the /materials/<metal> SEO pages. Every statement is taken from
 * wording already on the site (lib/home.ts, lib/scrap-trading.ts,
 * lib/metal-recycling.ts, lib/sohar.ts, lib/samail.ts, lib/oman-yards.ts);
 * zinc production at Madayn Sohar was confirmed by management. No capacities,
 * prices, purities or certifications are stated.
 */

export type MaterialSection = { heading: string; paragraphs: string[] };

export type MaterialPage = {
  slug: string;
  /** Short name used in the breadcrumb and the cross-links. */
  name: string;
  /** <title>, written in full (brand included), 60 characters or fewer. */
  title: string;
  /** Meta description, 155 characters or fewer. */
  description: string;
  /** H1 text; the part after " — " is shown in green. */
  h1: string;
  lead: string;
  image: { src: string; alt: string };
  image2: { src: string; alt: string; caption: string };
  sections: MaterialSection[];
};

export const MATERIAL_PAGES: MaterialPage[] = [
  {
    slug: "aluminium",
    name: "Aluminium",
    title: "Aluminium Ingots & Alloys in Oman | Al Thail Group",
    description:
      "Aluminium in Oman: Al Thail Group recycles aluminium scrap and dross into ingots and casting alloys, including 6063, AK5M2 / ADC12 and 3105 / AC4B.",
    h1: "Aluminium in Oman — Recycled Ingots & Casting Alloys",
    lead: "Al Thail Group recycles aluminium scrap in Oman and casts it into aluminium ingots and casting alloys for foundries and manufacturers.",
    image: {
      src: "/products/aluminium-ingots-stack.jpg",
      alt: "Stack of cast aluminium ingots on a workshop floor at an Al Thail Group plant in Oman",
    },
    image2: {
      src: "/materials/aluminium-scrap.png",
      alt: "Pile of aluminium scrap sheet and offcuts under a blue sky, ready for sorting by grade",
      caption: "Aluminium scrap, sorted by grade and alloy type before melting.",
    },
    sections: [
      {
        heading: "Aluminium scrap we handle",
        paragraphs: [
          "Aluminium in Oman starts with scrap that is collected from approved sources and sorted by grade and alloy type. Sorting keeps the material suitable for processing and melting, and aluminium recovered this way can serve as feedstock for our own aluminium ingot production.",
          "We also process aluminium dross. Dross is received from smelters and foundries, and it is worked to recover the aluminium metal it contains. Aluminium reaches us inside other materials too: cables, radiators and compressors are dismantled and sorted so that the aluminium in them can be recovered.",
        ],
      },
      {
        heading: "Aluminium ingots and alloys we produce",
        paragraphs: [
          "Our aluminium products are ingots and casting alloys. The alloy grades we list are 6063, AK5M2 / ADC12 and 3105 / AC4B, and we also make custom alloys to the composition a customer requires.",
        ],
      },
      {
        heading: "How aluminium is processed",
        paragraphs: [
          "The process starts with aluminium scrap that has been sorted by grade and prepared for melting. The molten metal is alloyed to the target composition and cast into ingots. Each batch is tested before it is released as finished aluminium ingots.",
        ],
      },
      {
        heading: "Where we recycle aluminium",
        paragraphs: [
          "Scrap is checked and sorted at our yards in Oman, including Muscat, Sohar and Salalah, and grouped into copper, aluminium, ferrous and other metal streams. The sorted aluminium then goes to Madayn Sohar (Non Ferrous Division) in Sohar, where aluminium is melted and alloyed. The Sohar hub covers aluminium recycling and aluminium alloy manufacturing on one site, from scrap intake to finished product.",
        ],
      },
      {
        heading: "From dismantled plants to finished ingots",
        paragraphs: [
          "Aluminium also comes from our industrial dismantling projects. Metal recovered from demolition and dismantling work is sorted into ferrous and non ferrous streams, and non ferrous metals such as aluminium go on to recycling. Recovered metal is recast and formed into new industrial products, with no compromise in quality and specification. Finished products are checked against specification before release and delivered back into regional supply chains.",
        ],
      },
      {
        heading: "Who uses our aluminium",
        paragraphs: [
          "Aluminium in Oman from Al Thail Group is supplied as ingots and casting alloys to foundries and manufacturers for automotive, building and general engineering parts. Aluminium is supplied globally, based on the specification each customer requires.",
        ],
      },
    ],
  },
  {
    slug: "copper",
    name: "Copper",
    title: "Copper Scrap Recycling & Ingots in Oman | Al Thail Group",
    description:
      "Copper in Oman: Al Thail Group buys copper scrap, Millberry wire and cable, and recycles it into copper ingots supplied to global markets.",
    h1: "Copper in Oman — Copper Scrap Recycling & Ingots",
    lead: "Al Thail Group buys copper scrap in Oman, from Millberry wire to cable and motors, and recycles it into copper ingots.",
    image: {
      src: "/products/copper-ingots-pallet.jpg",
      alt: "Pallet of cast copper ingots strapped together with green bands",
    },
    image2: {
      src: "/materials/copper-scrap.png",
      alt: "Coils and bundles of copper wire scrap in a recycling yard in front of sorting equipment",
      caption: "Copper wire scrap collected for sorting and recovery.",
    },
    sections: [
      {
        heading: "Copper scrap we buy",
        paragraphs: [
          "Copper scrap includes Millberry copper wire, tubing and other copper-bearing material from approved sources. It is inspected and separated by quality so that its recovery value is protected.",
          "A lot of copper arrives inside other equipment. Used and surplus cables are processed to separate the copper from the insulation. Electric motors contain copper windings and steel cores, so we dismantle and sort them to recover each metal by type. Radiators and compressors from vehicles, plants and air-conditioning equipment are handled the same way to recover copper, aluminium, brass and steel.",
        ],
      },
      {
        heading: "Copper ingots we produce",
        paragraphs: [
          "Copper in Oman from Al Thail Group means the copper ingot, recycled from recovered copper scrap and cable. We also supply custom copper products to the requirements of the customer.",
        ],
      },
      {
        heading: "How copper is recycled",
        paragraphs: [
          "Copper recycling starts with copper scrap, including Millberry wire, which is sorted and processed for recovery. The metal is melted and cast into copper ingots, with quality control checks along the way to meet the intended specification. Where an alloy is needed, the material is melted and alloyed as required.",
        ],
      },
      {
        heading: "Where copper is collected and processed",
        paragraphs: [
          "Our collection network in Oman runs through Misfah, Ghala, Nizwa, Salalah, Duqm, Sohar and Samail. At each yard material is checked on arrival and basic sorting is done on site, so that copper goes into its own stream. Sorted lots are then sent to Madayn Sohar (Non Ferrous Division), where copper and brass are recovered.",
        ],
      },
      {
        heading: "Recovered copper stays in the supply chain",
        paragraphs: [
          "Copper also comes from our industrial dismantling and demolition projects, where recovered metal is sorted into ferrous and non ferrous streams so that the copper can be recycled. When cables are processed, the recovered copper is returned to the supply chain instead of being lost with the insulation. Finished copper ingots are checked against specification before release. If you have another copper-bearing material, we also consider other scrap and recoverable materials on request, and each is assessed against our approval and handling requirements before acceptance.",
        ],
      },
      {
        heading: "What copper ingots are used for",
        paragraphs: [
          "Copper in Oman from Al Thail Group is supplied as ingots that are used for wire, tube, sheet, electrical components and further alloy production. Copper is supplied to global markets, based on the specification each customer requires.",
        ],
      },
    ],
  },
  {
    slug: "lead",
    name: "Lead",
    title: "Lead Ingots & Battery Recycling in Oman | Al Thail Group",
    description:
      "Lead in Oman: refined lead ingots and lead alloys made from recycled lead scrap and used lead-acid batteries at our Sohar lead smelting hub.",
    h1: "Lead in Oman — Refined Lead Ingots & Battery Recycling",
    lead: "Al Thail Group is a refined lead ingot manufacturer and lead smelter in Oman, and our lead-acid battery recycling feeds the process.",
    image: {
      src: "/products/lead-ingots-new.jpg",
      alt: "Stacked lead ingots on a wooden pallet in an industrial facility",
    },
    image2: {
      src: "/materials/lead-scrap.jpg",
      alt: "Close-up of lead scrap pieces collected for recycling and smelting",
      caption: "Lead scrap received under controlled procedures.",
    },
    sections: [
      {
        heading: "Lead scrap and batteries we receive",
        paragraphs: [
          "Lead scrap is received from approved sources and handled under controlled procedures. It is sorted and processed to recover usable lead.",
          "Spent lead-acid batteries are a main feed for our lead. They are collected from vehicles, workshops, telecom sites and industrial backup power, and they are handled with care because of their hazardous content. Battery breaking and separation lets the lead be recovered, and the plastics are recovered at the same time.",
        ],
      },
      {
        heading: "Lead ingots and alloys we produce",
        paragraphs: [
          "Lead in Oman from Al Thail Group comes as pure lead ingots, lead alloy ingots and custom lead alloys. They are remelted and refined from recovered lead scrap and batteries and cast as refined lead ingots.",
        ],
      },
      {
        heading: "How lead is smelted and refined",
        paragraphs: [
          "The lead process starts with carefully sourced feedstock, which is processed and smelted to recover the metal. The metal is then refined and alloyed to the required specification before casting. Every batch goes through quality testing before it is released as finished refined lead ingots.",
        ],
      },
      {
        heading: "Our lead smelting base in Sohar",
        paragraphs: [
          "Madayn Sohar (Non Ferrous Division) is our lead-acid battery recycling and lead smelting base, and it produces our refined lead ingots. Intake, processing and manufacturing run on a single site, which makes it easier to track materials from arrival to finished metal.",
        ],
      },
      {
        heading: "Controlled handling of lead and batteries",
        paragraphs: [
          "Used batteries and lead scrap come only from approved sources. Because of the hazardous content of batteries, health, safety and environmental controls give particular care to batteries and lead, and emissions, waste and residues are managed responsibly in line with applicable regulations. Recovered lead may be used as feedstock for our lead refining and ingot production, which means the lead in a spent battery can return to industry as a finished lead ingot. Nickel cadmium and lithium battery scrap is a separate stream, also received from approved sources and handled under controlled procedures.",
        ],
      },
      {
        heading: "What lead is used for",
        paragraphs: [
          "Lead in Oman, as ingots and alloys, is used in battery manufacturing, radiation shielding, cable sheathing and industrial casting. Lead is supplied globally, based on the specification each customer requires.",
        ],
      },
    ],
  },
  {
    slug: "iron-and-steel",
    name: "Iron and Steel",
    title: "Iron & Steel Scrap and Billets in Oman | Al Thail Group",
    description:
      "Iron and steel in Oman: ferrous scrap (HMS 1 & 2, MS) and steel billets recycled at our Madayn Samail plant for rolling mills and steel manufacturers.",
    h1: "Iron and Steel in Oman — Recycled Steel Billets & Ferrous Scrap",
    lead: "Al Thail Group trades iron and steel scrap in Oman and recycles it into steel billets at Madayn Samail (Ferrous Division).",
    image: {
      src: "/products/steel-billets.jpg",
      alt: "Stack of square-section steel billets lying side by side",
    },
    image2: {
      src: "/materials/ferrous-scrap.png",
      alt: "Large heap of mixed ferrous scrap metal and end-of-life vehicles in a scrap yard",
      caption: "Ferrous scrap, inspected and graded before it is melted or dispatched.",
    },
    sections: [
      {
        heading: "Iron and steel scrap we trade",
        paragraphs: [
          "Our ferrous scrap is iron and steel scrap sourced from industrial, commercial and demolition streams. The categories include Rollings, Fabrications, HMS (Heavy Melting Steel) and LMS (Light Melting Steel). Each lot is inspected and segregated by type and grade before processing.",
          "HMS 1 & 2 and MS (Mild Steel) scrap is supplied from Oman to steel mills and export buyers, and each lot is inspected and graded before dispatch. Stainless steel is identified and separated from other steel so that it keeps its alloy value.",
        ],
      },
      {
        heading: "Steel billets we produce",
        paragraphs: [
          "Iron and steel in Oman from Al Thail Group includes the steel billet, produced from recycled ferrous scrap. Billets are the starting material for rolling mills, which turn them into reinforcement bar, wire rod and other steel products used in construction and industry.",
        ],
      },
      {
        heading: "How scrap becomes steel",
        paragraphs: [
          "Approved ferrous scrap is received from our network of yards in Oman and from approved suppliers. Each lot is checked and sorted on arrival, so that only suitable material is charged to the furnace and the chemistry of every heat stays under control. The scrap is melted and refined, and the molten steel is cast into billets.",
          "Quality is checked at every stage, from incoming scrap to the finished billet, and samples are tested so that each batch meets its required specification before release. Emissions, slag and other residues are managed responsibly in line with applicable regulations.",
        ],
      },
      {
        heading: "Madayn Samail (Ferrous Division)",
        paragraphs: [
          "Madayn Samail (Ferrous Division) is our steel recycling and manufacturing plant in Oman. Scrap collected in Oman is processed, recovered and made into steel billets close to where it was collected, which keeps valuable metal in the local economy instead of exporting it as scrap and supports local employment.",
        ],
      },
      {
        heading: "Where our iron and steel scrap comes from",
        paragraphs: [
          "Our ferrous scrap includes demolition scrap: structural steel, pipes and mixed metals from dismantled structures, sourced from decommissioned plants, buildings, platforms and industrial demolition projects. Because Al Thail also carries out industrial dismantling, this metal is sorted into ferrous and non ferrous streams and processed for responsible downstream use. Motors and other equipment that contain steel cores are dismantled and sorted by type, so the steel is recovered separately from the copper windings.",
        ],
      },
      {
        heading: "Supply",
        paragraphs: [
          "Iron and steel in Oman from our Samail plant leaves as steel billets, supplied to rolling mills and steel manufacturers, and supplied globally, based on the specification each customer requires.",
        ],
      },
    ],
  },
  {
    slug: "zinc",
    name: "Zinc",
    title: "Zinc Ingots & Alloys in Oman | Al Thail Group",
    description:
      "Zinc in Oman: zinc ingots and custom zinc alloys produced from recycled zinc scrap at our Madayn Sohar facility, supplied to global markets.",
    h1: "Zinc in Oman — Recycled Zinc Ingots & Alloys",
    lead: "Al Thail Group produces zinc ingots and alloys in Oman from recycled zinc scrap, made at our Sohar facility.",
    image: {
      src: "/products/zinc-ingots-new.jpg",
      alt: "Stacked zinc ingots with a bright metallic finish",
    },
    image2: {
      src: "/materials/zinc-scrap.png",
      alt: "Pile of cast zinc-alloy scrap parts, fittings and housings awaiting sorting",
      caption: "Zinc scrap, segregated by type before processing.",
    },
    sections: [
      {
        heading: "Zinc scrap we source",
        paragraphs: [
          "Zinc scrap is sourced from approved industrial streams and segregated by type. Clear separation keeps the material suitable for processing and recovery, and approved zinc is prepared for responsible downstream use. Zinc sits in our non ferrous category, alongside aluminium, copper, brass and lead, and we sort and grade these metals to preserve their value and recovery potential.",
        ],
      },
      {
        heading: "Zinc ingots and alloys we produce",
        paragraphs: [
          "Zinc in Oman from Al Thail Group means zinc ingots and alloys, produced from recycled zinc scrap. We also make custom zinc alloys to the requirements of the customer.",
        ],
      },
      {
        heading: "Produced at Madayn Sohar",
        paragraphs: [
          "Zinc is produced at Madayn Sohar (Non Ferrous Division) in Sohar, our flagship facility, where procurement, processing, recycling and manufacturing work as one connected chain. Approved scrap comes in, is processed and recovered, and leaves as finished metal products. Everything is brought together on one site under a single operation, from scrap intake to manufacturing.",
          "Inspection and testing are carried out along the process so that each batch meets its required specification before release. Health, safety and environmental controls protect people and operations, and emissions, waste and residues are managed responsibly in line with applicable regulations.",
        ],
      },
      {
        heading: "Zinc and brass",
        paragraphs: [
          "Zinc is also one of the two metals in brass. Our brass ingots are made from recycled brass and copper-zinc scrap, so our zinc and brass activity is connected.",
        ],
      },
      {
        heading: "Quality and specification",
        paragraphs: [
          "Zinc follows the same principle as everything we make: no compromise in quality and specification. Recovered metal is recast and formed into new industrial products, and finished products are checked against specification before release. Logistics support the full chain at Sohar, covering inbound collection of approved material and outbound delivery of finished products, supported by the hub's location in Sohar.",
        ],
      },
      {
        heading: "What zinc is used for",
        paragraphs: [
          "Zinc in Oman, as ingots and alloys, is used for galvanizing, die-casting, brass production and general industrial applications. Zinc is supplied globally, based on the specification each customer requires.",
        ],
      },
    ],
  },
  {
    slug: "brass",
    name: "Brass",
    title: "Brass Ingots & Brass Scrap in Oman | Al Thail Group",
    description:
      "Brass in Oman: Al Thail Group collects brass and copper-zinc scrap and recycles it into brass ingots and custom brass alloys, supplied globally.",
    h1: "Brass in Oman — Recycled Brass Ingots & Alloys",
    lead: "Al Thail Group collects brass scrap in Oman and recycles it into brass ingots and custom brass alloys.",
    image: {
      src: "/products/brass-ingots-real.jpg",
      alt: "Pyramid stack of brass ingots held together with a steel strap in a warehouse",
    },
    image2: {
      src: "/materials/brass-scrap.png",
      alt: "Bulk bag full of brass fittings, hinges and valve parts collected as brass scrap",
      caption: "Brass scrap, segregated by type so the alloy content stays clear.",
    },
    sections: [
      {
        heading: "Brass scrap we collect",
        paragraphs: [
          "Brass scrap is collected from industrial and commercial sources and segregated by type. Correct sorting keeps the alloy content clear for processing, and approved brass is prepared for recovery and for use as feedstock where suitable. Bronze scrap is segregated separately from brass and other alloys.",
          "Brass also arrives in radiators and compressors from vehicles, plants and air-conditioning equipment, which are dismantled and sorted to recover copper, aluminium, brass and steel.",
        ],
      },
      {
        heading: "Brass ingots we produce",
        paragraphs: [
          "Brass in Oman from Al Thail Group means brass ingots and alloys, made from recycled brass and copper-zinc scrap. We also supply custom brass alloys to the requirements of the customer.",
        ],
      },
      {
        heading: "How brass is made",
        paragraphs: [
          "Copper and brass production starts with scrap feedstock that is sorted and processed for recovery. The material is then melted and alloyed as required, and cast into ingots. Quality control checks run through the process to meet the intended specification.",
        ],
      },
      {
        heading: "Where brass is recycled",
        paragraphs: [
          "Scrap is sorted at our yards across Oman and sent on to Madayn Sohar (Non Ferrous Division), where copper and brass are recovered and recycled. The hub brings intake, processing and manufacturing together on a single site under one operation.",
        ],
      },
      {
        heading: "Brass and the wider Oman network",
        paragraphs: [
          "Brass scrap reaches us through the same collection network as our other metals, spread across Misfah Central Warehouse, Ghala, Nizwa, Salalah, Duqm, Sohar and Samail, with scrap yards in Muscat, Sohar and Salalah. Each location serves its own region and receives scrap from industrial, commercial and demolition sources. Material is checked on arrival, and early sorting reduces handling later and helps keep the quality of each lot intact.",
          "Brass is an alloy of copper and zinc, which is why copper-zinc scrap is a feedstock for our brass ingots and why our brass activity sits alongside our copper and zinc production. Where a particular composition is required, the material is alloyed as required before casting.",
        ],
      },
      {
        heading: "What brass is used for",
        paragraphs: [
          "Brass in Oman, supplied as ingots, is used for valves, fittings, taps and machined and cast components. Brass is supplied globally, based on the specification each customer requires.",
        ],
      },
    ],
  },
];

export const MATERIAL_BY_SLUG: Record<string, MaterialPage> = Object.fromEntries(
  MATERIAL_PAGES.map((m) => [m.slug, m]),
);

/** Home "Products We Produce" card title → its materials page. */
export const PRODUCT_TO_MATERIAL: Record<string, string> = {
  "Lead Ingots & Alloys": "/materials/lead",
  "Aluminium Ingots & Alloys": "/materials/aluminium",
  "Copper Ingots": "/materials/copper",
  "Brass Ingots": "/materials/brass",
  "Zinc Ingots": "/materials/zinc",
  "Steel Billets": "/materials/iron-and-steel",
};
