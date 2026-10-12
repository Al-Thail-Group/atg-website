import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, PAGE_MAP } from "@/lib/pages";
import { AboutStylePage } from "@/components/about-style-page";

// Pages with their own route (app/about, app/our-business/industrial-dismantling)
// are not generated here.
const OWN_ROUTE = new Set([
  "about",
  "projects",
  "contact",
  "our-business/industrial-dismantling",
  "our-business/metal-recycling-manufacturing",
  "our-business/scrap-trading-processing",
  "facilities/sohar",
  "facilities/oman-yards",
  "facilities/uae",
  "facilities/samail-steel",
]);

// Pages whose prototype outline (cards + note) has been removed.
const HIDE_OUTLINE = new Set(["facilities/oman-yards", "facilities/uae", "facilities/samail-steel"]);

// Facilities pages: no "Our Facilities" label and no hero buttons.
const PLAIN_HERO = new Set(["facilities/oman-yards", "facilities/uae", "facilities/samail-steel"]);

export function generateStaticParams() {
  return PAGES.filter((p) => !OWN_ROUTE.has(p.slug)).map((p) => ({
    slug: p.slug.split("/"),
  }));
}

export const dynamicParams = false;

type Params = { slug: string[] };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGE_MAP[slug.join("/")];
  if (!page || OWN_ROUTE.has(page.slug)) return {};
  return {
    title: page.h1,
    description: page.lead,
  };
}

export default async function WalkthroughPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const path = slug.join("/");
  const page = PAGE_MAP[path];
  if (!page || OWN_ROUTE.has(path)) notFound();
  return (
    <AboutStylePage
      page={page}
      hideOutline={HIDE_OUTLINE.has(path)}
      hideEyebrow={PLAIN_HERO.has(path)}
      hideHeroCtas={PLAIN_HERO.has(path)}
    />
  );
}
