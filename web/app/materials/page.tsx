import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/home";
import { MATERIAL_BY_SLUG, PRODUCT_TO_MATERIAL } from "@/lib/materials";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../about/scroll-layer";
import "../about/about.css";

/**
 * /materials: the "Products We Produce" cards from the home page, as plain
 * links to each metal's page (no hover preview here).
 */

const TITLE = "Metals We Produce in Oman | Al Thail Group";
const DESCRIPTION =
  "Recycled aluminium, copper, lead, iron and steel, zinc and brass products made in Oman by Al Thail Group, supplied to global markets.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/materials" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_OM",
    url: "/materials",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Al Thail Group of Companies" }],
  },
};

export default function MaterialsIndexPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Materials", item: `${SITE_URL}/materials` },
    ],
  };

  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div className="an-fixedbg">
        <div aria-hidden className="an-fixedbg__clip">
          <div className="an-fixedbg__pin">
            <Image src="/backgrounds/vision-mission-values.jpg" alt="" fill sizes="100vw" className="object-cover" />
            <div className="an-onimg__scrim" />
          </div>
        </div>

      <section data-an-chapter data-sc-act="flow" className="an-hero an-hero--top an-hero--compact relative overflow-hidden text-black">
        <div className="an-wrap relative">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm font-semibold text-ink-soft">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="hover:text-green">
                  Home
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li aria-current="page" className="text-ink">
                Materials
              </li>
            </ol>
          </nav>
          <TwoToneH1 text="Products We Produce" accent="We Produce" />
          <p className="an-lead">
            Recycled copper, lead, aluminium, brass, zinc and iron &amp; steel products made in Oman, supplied to
            global markets.
          </p>
        </div>
      </section>

      <section data-an-chapter data-sc-act="flow" aria-label="Products we produce" className="relative py-16 sm:py-20">
        <div className="mx-auto w-full max-w-none px-3">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
            {PRODUCTS.map((p) => {
              const href = PRODUCT_TO_MATERIAL[p.title];
              const m = MATERIAL_BY_SLUG[href.replace("/materials/", "")];
              return (
                <Link
                  key={p.title}
                  href={href}
                  className="btn-hover-glow flex flex-col rounded-card border border-white/30 bg-black/35 p-4 transition-all duration-500 ease-out motion-reduce:transition-opacity motion-reduce:duration-150"
                >
                  <div className="relative mb-4 h-24 overflow-hidden rounded-md bg-surface-2">
                    <Image
                      src={m.image.src}
                      alt={m.image.alt}
                      fill
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-[50%_35%]"
                    />
                  </div>
                  <h2 className="text-sm font-extrabold uppercase leading-snug tracking-tight text-white">{p.title}</h2>
                  <ul className="mt-3 space-y-1 text-xs text-white">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-1.5">
                        <span className="text-white" aria-hidden>
                          ✓
                        </span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      </div>
      </div>
    </>
  );
}
