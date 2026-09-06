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
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Our Business",
    href: "/our-business",
    children: [
      { label: "Industrial Dismantling", href: "/our-business/industrial-dismantling" },
      { label: "Metal Recycling & Manufacturing", href: "/our-business/metal-recycling-manufacturing" },
      { label: "Scrap Trading & Processing", href: "/our-business/scrap-trading-processing" },
    ],
  },
  { label: "Materials We Buy", href: "/materials-we-buy" },
  { label: "Our Products", href: "/our-products" },
  {
    label: "Facilities",
    href: "/facilities",
    children: [
      { label: "Sohar Industrial Hub", href: "/facilities/sohar" },
      { label: "Oman Yard Network", href: "/facilities/oman-yards" },
      { label: "UAE", href: "/facilities/uae" },
      { label: "Samail 2027", href: "/facilities/samail-2027" },
    ],
  },
  { label: "Projects", href: "/projects" },
  {
    label: "Sustainability",
    href: "/sustainability",
    children: [
      { label: "Environment", href: "/sustainability/environment" },
      { label: "Social", href: "/sustainability/social" },
      { label: "Governance", href: "/sustainability/governance" },
      { label: "Our Impact", href: "/sustainability/our-impact" },
      { label: "Oman Vision 2040", href: "/sustainability/oman-vision-2040" },
    ],
  },
  { label: "Quality", href: "/quality" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export type Cta = { label: string; href: string };

export const CTAS = {
  sell: { label: "Sell Your Scrap", href: "/contact/sell-your-scrap" },
  buy: { label: "Buy Recycled Metals", href: "/contact/buy-recycled-metals" },
  project: { label: "Start an Industrial Project", href: "/contact/start-a-project" },
  projects: { label: "Our Industrial Projects", href: "/projects" },
  quote: { label: "Get a Quote", href: "/contact" },
} as const satisfies Record<string, Cta>;

export const FOOTER = {
  brandStatement:
    "Al Thail Group of Companies — from scrap to sky. Transforming industrial materials into resources for a more circular industrial future.",
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Our Business", href: "/our-business" },
    { label: "Facilities", href: "/facilities" },
    { label: "Projects", href: "/projects" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  solutions: [
    { label: "Materials We Buy", href: "/materials-we-buy" },
    { label: "Metal Products", href: "/our-products" },
    { label: "Industrial Dismantling", href: "/our-business/industrial-dismantling" },
    { label: "Battery Recycling", href: "/facilities/sohar" },
    { label: "Resource Recovery", href: "/our-business/scrap-trading-processing" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
    { label: "Disclaimer", href: "#" },
  ],
  contactLine: "Sohar, Sultanate of Oman",
} as const;
