import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * Public pages. /facilities/oman-yards and /facilities/uae are left out while they
 * are hidden from the menu; add them here when they are shown again.
 */
const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.9 },
  { path: "/about/vision-mission", priority: 0.6 },
  { path: "/about/leaders-message", priority: 0.5 },
  { path: "/about/head-office", priority: 0.5 },
  { path: "/about/recognitions", priority: 0.6 },
  { path: "/our-business/scrap-trading-processing", priority: 0.9 },
  { path: "/our-business/metal-recycling-manufacturing", priority: 0.9 },
  { path: "/our-business/industrial-dismantling", priority: 0.9 },
  { path: "/our-commitment/hse", priority: 0.5 },
  { path: "/our-commitment/quality-policy", priority: 0.5 },
  { path: "/our-commitment/code-of-ethics", priority: 0.4 },
  { path: "/projects", priority: 0.7 },
  { path: "/facilities/sohar", priority: 0.8 },
  { path: "/facilities/samail-steel", priority: 0.8 },
  { path: "/media-room/news", priority: 0.5 },
  { path: "/media-room/downloads", priority: 0.4 },
  { path: "/contact", priority: 0.8 },
  { path: "/materials", priority: 0.7 },
  { path: "/materials/aluminium", priority: 0.7 },
  { path: "/materials/copper", priority: 0.7 },
  { path: "/materials/lead", priority: 0.7 },
  { path: "/materials/iron-and-steel", priority: 0.7 },
  { path: "/materials/zinc", priority: 0.7 },
  { path: "/materials/brass", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map((p) => ({
    url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
    lastModified,
    priority: p.priority,
  }));
}
