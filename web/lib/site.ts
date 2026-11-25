/**
 * Shared site data for the prototype.
 * Shapes here are intentionally close to the Payload collections we'll define
 * at the foundation stage (nav items, CTAs, metrics, etc.).
 */

export const BRAND = {
  name: "Al Thail Group",
  legalName: "Al Thail Group of Companies",
  tagline: "FROM SCRAP TO SKY",
  supportingLine: "Transforming industrial scrap into sustainable resources.",
  regions: "Oman & UAE",
} as const;

export type NavChild = { label: string; href: string };
export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
  /** Top-level label is only a dropdown trigger, not a link (href is used for active state). */
  menuOnly?: boolean;
};

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    menuOnly: true,
    children: [
      { label: "About Us", href: "/about" },
      { label: "Our Leaders Message", href: "/about/leaders-message" },
      { label: "Head Office", href: "/about/head-office" },
      { label: "Vision and Mission", href: "/about/vision-mission" },
      { label: "Recognitions", href: "/about/recognitions" },
    ],
  },
  {
    label: "Our Business",
    href: "/our-business",
    menuOnly: true,
    children: [
      { label: "Industrial Dismantling", href: "/our-business/industrial-dismantling" },
      { label: "Scrap Trading & Processing", href: "/our-business/scrap-trading-processing" },
      { label: "Recycling & Manufacturing", href: "/our-business/metal-recycling-manufacturing" },
      { label: "Materials We Produce", href: "/materials" },
    ],
  },
  {
    label: "Our Commitments",
    href: "/our-commitment",
    menuOnly: true,
    children: [
      { label: "HSE", href: "/our-commitment/hse" },
      { label: "Quality Policy", href: "/our-commitment/quality-policy" },
      { label: "Code of Ethics & Conduct", href: "/our-commitment/code-of-ethics" },
    ],
  },
  { label: "Projects", href: "/projects" },
  {
    label: "Facilities",
    href: "/facilities",
    menuOnly: true,
    children: [
      { label: "Madayn Sohar (Non Ferrous Division)", href: "/facilities/sohar" },
      // Oman Yard Network (/facilities/oman-yards) and UAE (/facilities/uae) are hidden from the menu for now; the pages still exist.
      { label: "Madayn Samail (Ferrous Division)", href: "/facilities/samail-steel" },
    ],
  },
  {
    label: "Media Room",
    href: "/media-room",
    menuOnly: true,
    children: [
      { label: "News", href: "/media-room/news" },
      { label: "Downloads", href: "/media-room/downloads" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export type Cta = { label: string; href: string };

/** Buttons not shown for now (their target page is not built yet). */
export const visibleCtas = (ctas: Cta[]) => ctas.filter((c) => c.href !== CTAS.project.href);

export const CTAS = {
  sell: { label: "Sell Your Scrap", href: "/contact?intent=sell" },
  buy: { label: "Buy Our Product", href: "/contact?intent=buy" },
  project: { label: "Start an Industrial Project", href: "/contact/start-a-project" },
  projects: { label: "Start a Project", href: "/contact?intent=project" },
  quote: { label: "Get a Quote", href: "/contact" },
} as const satisfies Record<string, Cta>;

export const FOOTER = {
  brandStatement:
    "Al Thail Group of Companies — Transforming industrial materials into resources for a more circular industrial future.",
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Facilities", href: "/facilities/sohar" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
  solutions: [
    { label: "Materials We Buy", href: "/#materials-we-buy" },
    { label: "Metal Products", href: "/#products-we-produce" },
    { label: "Industrial Dismantling", href: "/our-business/industrial-dismantling" },
    { label: "Battery Recycling", href: "/facilities/sohar" },
    { label: "Resource Recovery", href: "/our-business/scrap-trading-processing" },
  ],
  // Privacy Policy / Cookie Policy / Terms of Use / Disclaimer — add once drafted.
  legal: [] as { label: string; href: string }[],
  contactLine: "Misfah, Muscat, Sultanate of Oman",
  email:"Email : info@althailoman.com",
  email2: "recycling@althailoman.com",
};
