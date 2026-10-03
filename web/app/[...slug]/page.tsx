import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, PAGE_MAP } from "@/lib/pages";
import { PageShell } from "@/components/page-shell";
import { SamailFeature } from "@/components/samail-feature";

export function generateStaticParams() {
  // "about" has its own route (app/about), so it is not generated here.
  return PAGES.filter((p) => p.slug !== "about").map((p) => ({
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
  if (!page || page.slug === "about") return {};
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
  if (!page || path === "about") notFound();
  return (
    <PageShell page={page}>
      {path === "facilities/samail-2027" ? <SamailFeature /> : null}
    </PageShell>
  );
}
