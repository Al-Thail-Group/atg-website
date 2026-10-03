import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, PAGE_MAP } from "@/lib/pages";
import { PageShell } from "@/components/page-shell";
import { OurCommitment } from "@/components/our-commitment";
import { WhyAlThail } from "@/components/why-al-thail";
import { SamailFeature } from "@/components/samail-feature";

export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug.split("/") }));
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
  if (!page) return {};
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
  if (!page) notFound();
  return (
    <PageShell page={page} hideHeroCtas={path === "about"} hideOutlineLabel={path === "about"}>
      {path === "about" ? (
        <>
          <WhyAlThail />
          <OurCommitment />
        </>
      ) : null}
      {path === "facilities/samail-2027" ? <SamailFeature /> : null}
    </PageShell>
  );
}
