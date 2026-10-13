import type { NextConfig } from "next";



/**
 * Old althailoman.com (WordPress) addresses, sent to their new home so links and
 * search results from the old site keep working once the domain points here.
 * Pages with no equivalent go to the closest page. Review before launch.
 */
const OLD_SITE_REDIRECTS: [string, string][] = [
  ["/overview", "/about"],
  ["/vision-and-mission", "/about/vision-mission"],
  ["/our-companies", "/about"],
  ["/clientele", "/about"],
  ["/recognitions", "/about/recognitions"],
  ["/our-team", "/about/our-team"],
  ["/messages", "/about/leaders-message"],
  ["/hse", "/our-commitment/hse"],
  ["/quality-policy", "/our-commitment/quality-policy"],
  ["/code-of-ethics-conducts", "/our-commitment/code-of-ethics"],
  ["/news", "/media-room/news"],
  ["/social-media", "/media-room/news"],
  ["/downloads", "/media-room/downloads"],
  ["/career", "/contact"],
  ["/business-verticals/scrap-processing-and-trading", "/our-business/scrap-trading-processing"],
  ["/business-verticals/dismantling-demolition-and-decommissioning", "/our-business/industrial-dismantling"],
  ["/business-verticals/recycling-and-manufacturing-of-steel", "/facilities/samail-steel"],
  ["/business-verticals/recycling-and-manufacturing-of-non-ferrous-metals", "/our-business/metal-recycling-manufacturing"],
  ["/business-verticals/recycling-processing-and-trading-of-plastic-and-rubber", "/our-business/metal-recycling-manufacturing"],
  ["/business-verticals/building-materials", "/our-business/scrap-trading-processing"],
  ["/business-verticals/construction-and-contracting", "/our-business/industrial-dismantling"],
  ["/business-verticals/manufacturing-of-caravans-porta-cabins", "/about"],
  ["/business-verticals/transportation-and-heavy-equipment-rental", "/about"],
  ["/reinventing-reuse-and-recycling-al-thail-group-shows-the-way-3", "/media-room/news"],
];

const nextConfig: NextConfig = {
   output: "standalone", //Added by me before deployment
  async redirects() {
    // The scroll-driven About page used to be previewed at /about-new.
    // "Our Business" and "Facilities" are menus only (no page of their own).
    return [
      { source: "/about-new", destination: "/about", permanent: false },
      { source: "/our-business", destination: "/", permanent: false },
      { source: "/facilities/samail-2027", destination: "/facilities/samail-steel", permanent: true },
      { source: "/facilities", destination: "/facilities/sohar", permanent: false },
      ...OLD_SITE_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
