import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MATERIAL_BY_SLUG, MATERIAL_PAGES } from "@/lib/materials";
import { MaterialPageView } from "@/components/material-page";
import { SITE_NAME } from "@/lib/seo";

/** /materials/<metal>: one SEO page per metal. Copy is in lib/materials.ts. */

export function generateStaticParams() {
  return MATERIAL_PAGES.map((m) => ({ metal: m.slug }));
}

export const dynamicParams = false;

type Params = { metal: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { metal } = await params;
  const m = MATERIAL_BY_SLUG[metal];
  if (!m) return {};
  const path = `/materials/${m.slug}`;
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: path },
    // A page-level openGraph replaces the layout's, so the shared fields are repeated here.
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_OM",
      url: path,
      title: m.title,
      description: m.description,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Al Thail Group of Companies" }],
    },
  };
}

export default async function MaterialPage({ params }: { params: Promise<Params> }) {
  const { metal } = await params;
  const m = MATERIAL_BY_SLUG[metal];
  if (!m) notFound();
  return <MaterialPageView m={m} />;
}
