/**
 * Site-wide SEO constants. Set NEXT_PUBLIC_SITE_URL on the host to change the
 * public address (no trailing slash); it feeds metadataBase, canonical URLs,
 * Open Graph, the sitemap, robots.txt and the structured data.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.althailoman.com").replace(/\/+$/, "");

export const SITE_NAME = "Al Thail Group";

/** Schema.org Organization, injected once in the root layout. Only facts already on the site. */
export const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Al Thail Group of Companies",
  alternateName: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/atg-logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  email: "info@althailoman.com",
  description:
    "Scrap metal trading, metal recycling, metal ingot manufacturing and industrial dismantling in Oman and the UAE.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Misfah",
    addressLocality: "Muscat",
    addressCountry: "OM",
  },
  areaServed: ["Oman", "United Arab Emirates"],
  foundingDate: "1998",
} as const;
