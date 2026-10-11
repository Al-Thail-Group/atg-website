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
      { label: "Our Team", href: "/about/our-team" },
    ],
  },
  {
    label: "Our Business",
    href: "/our-business",
    menuOnly: true,
    children: [
      { label: "Industrial Dismantling", href: "/our-business/industrial-dismantling" },
      { label: "Recycling & Manufacturing", href: "/our-business/metal-recycling-manufacturing" },
      { label: "Scrap Trading & Processing", href: "/our-business/scrap-trading-processing" },
    ],
  },
  {
    label: "Facilities",
    href: "/facilities",
    menuOnly: true,
    children: [
      { label: "Sohar Industrial Hub", href: "/facilities/sohar" },
      { label: "Oman Yard Network", href: "/facilities/oman-yards" },
      { label: "UAE", href: "/facilities/uae" },
      { label: "Steel Industry", href: "/facilities/samail-2027" },
    ],
  },
  { label: "Projects", href: "/projects" },
  // Sustainability hidden from the nav for now — re-enable when ready.
  // {
  //   label: "Sustainability",
  //   href: "/sustainability",
  //   children: [
  //     { label: "Environment", href: "/sustainability/environment" },
  //     { label: "Social", href: "/sustainability/social" },
  //     { label: "Governance", href: "/sustainability/governance" },
  //     { label: "Our Impact", href: "/sustainability/our-impact" },
  //     { label: "Oman Vision 2040", href: "/sustainability/oman-vision-2040" },
  //   ],
  // },
  // Insights hidden from the nav for now — re-enable when ready.
  // { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export type Cta = { label: string; href: string };

/** Buttons not shown for now (their target page is not built yet). */
export const visibleCtas = (ctas: Cta[]) => ctas.filter((c) => c.href !== CTAS.project.href);

export const CTAS = {
  sell: { label: "Sell Your Scrap", href: "/contact?intent=sell" },
  buy: { label: "Buy Our Product", href: "/contact?intent=buy" },
  project: { label: "Start an Industrial Project", href: "/contact/start-a-project" },
  projects: { label: "Our Projects", href: "/projects" },
  quote: { label: "Get a Quote", href: "/contact" },
} as const satisfies Record<string, Cta>;

export const FOOTER = {
  brandStatement:
    "Al Thail Group of Companies — Transforming industrial materials into resources for a more circular industrial future.",
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Facilities", href: "/facilities/sohar" },
    { label: "Projects", href: "/projects" },
    { label: "Sustainability", href: "/sustainability" },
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
  email:"Email : info@althailoman.com"
};
