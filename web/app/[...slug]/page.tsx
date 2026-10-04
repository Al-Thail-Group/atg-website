import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, PAGE_MAP } from "@/lib/pages";
import { PageShell } from "@/components/page-shell";
import { SamailFeature } from "@/components/samail-feature";

// Pages with their own route (app/about, app/our-business/industrial-dismantling)
// are not generated here.
const OWN_ROUTE = new Set(["about", "our-business/industrial-dismantling"]);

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
    <PageShell page={page}>
      {path === "facilities/samail-2027" ? <SamailFeature /> : null}
    </PageShell>
  );
}
