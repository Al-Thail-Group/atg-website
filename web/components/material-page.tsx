import Image from "next/image";
import Link from "next/link";
import { CTAS } from "@/lib/site";
import { SITE_URL } from "@/lib/seo";
import { MATERIAL_PAGES, type MaterialPage } from "@/lib/materials";
import { TwoToneH1 } from "@/components/two-tone-h1";
import "../app/about/about.css";

const SCRAP_TRADING = "/our-business/scrap-trading-processing";
const METAL_RECYCLING = "/our-business/metal-recycling-manufacturing";

/**
 * Shared layout for the /materials/<metal> pages: breadcrumb, H1, lead, photo,
 * text sections, links to the Scrap Trading and Metal Recycling pages, the
 * other metals, and a call to action to the Contact page. Copy is in
 * lib/materials.ts. Uses the About-style type and colours (about.css).
 */
export function MaterialPageView({ m }: { m: MaterialPage }) {
  const url = `${SITE_URL}/materials/${m.slug}`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Materials", item: `${SITE_URL}/materials` },
      { "@type": "ListItem", position: 3, name: m.name, item: url },
    ],
  };

  return (
    <div className="an-root" data-about-new>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <section className="an-hero an-hero--top an-hero--compact relative overflow-hidden text-black">
        <div className="an-wrap relative">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm font-semibold text-ink-soft">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="hover:text-green">
                  Home
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li>
                <Link href="/materials" className="hover:text-green">
                  Materials
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li aria-current="page" className="text-ink">
                {m.name}
              </li>
            </ol>
          </nav>
          <TwoToneH1 text={m.h1} />
          <p className="an-lead">{m.lead}</p>
          <div className="mt-6 flex flex-nowrap gap-2 sm:justify-start sm:gap-3">
            <Link
              href={CTAS.buy.href}
              className="btn-gradient btn-hover-glow inline-flex items-center rounded-md whitespace-nowrap px-2 py-3 text-[clamp(10px,3.4vw,14px)] font-bold uppercase tracking-[0.04em] text-white transition-all duration-500 ease-out max-sm:min-w-0 max-sm:flex-1 max-sm:justify-center max-sm:text-center sm:px-5 sm:text-sm sm:tracking-[0.06em]"
            >
              Enquiry-{m.slug === "iron-and-steel" ? "Steel" : m.name}
            </Link>
            <Link
              href={CTAS.sell.href}
              className="btn-gradient btn-hover-glow inline-flex items-center rounded-md whitespace-nowrap px-2 py-3 text-[clamp(10px,3.4vw,14px)] font-bold uppercase tracking-[0.04em] text-white transition-all duration-500 ease-out max-sm:min-w-0 max-sm:flex-1 max-sm:justify-center max-sm:text-center sm:px-5 sm:text-sm sm:tracking-[0.06em]"
            >
              Sell your scrap
            </Link>
          </div>
        </div>
      </section>

      <section aria-label={`${m.name} in Oman`} className="py-16 sm:py-20">
        <div className="an-wrap an-split an-split--sticky">
          <div className="an-sticky space-y-5">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line bg-surface-2">
                <Image
                  src={m.image.src}
                  alt={m.image.alt}
                  fill
                  priority
                  sizes="(min-width: 860px) 32vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line bg-surface-2">
                <Image
                  src={m.image2.src}
                  alt={m.image2.alt}
                  fill
                  sizes="(min-width: 860px) 32vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-soft">{m.image2.caption}</figcaption>
            </figure>
          </div>

          <div className="an-col">
            {m.sections.map((s) => (
              <section key={s.heading} className="space-y-3">
                <h2 className="an-h2" style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="an-p">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <section className="space-y-3">
              <h2 className="an-h2" style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>Related Al Thail Group services</h2>
              <p className="an-p">
                Read how we buy and grade {m.name.toLowerCase()} and other materials on our{" "}
                <Link href={SCRAP_TRADING} className="font-bold text-green underline underline-offset-4">
                  scrap metal trading and processing
                </Link>{" "}
                page, and how scrap is melted, alloyed and cast into ingots on our{" "}
                <Link href={METAL_RECYCLING} className="font-bold text-green underline underline-offset-4">
                  metal recycling and manufacturing
                </Link>{" "}
                page.
              </p>
            </section>

            <nav aria-label="Metals we produce" className="pt-4">
              <h2 className="an-h2" style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>
                Metals we produce
              </h2>
              <ul className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {MATERIAL_PAGES.map((o) => {
                  const short = o.slug === "iron-and-steel" ? "Steel" : o.name;
                  const chip =
                    "btn-gradient inline-flex items-center rounded-md px-3 py-1.5 text-xs font-bold uppercase tracking-[0.06em] text-white max-sm:w-full max-sm:justify-center";
                  return (
                    <li key={o.slug}>
                      {o.slug === m.slug ? (
                        <span aria-current="page" className={`${chip} opacity-50`}>
                          {short}
                        </span>
                      ) : (
                        <Link
                          href={`/materials/${o.slug}`}
                          aria-label={`${o.name} in Oman`}
                          className={`${chip} btn-hover-glow transition-all duration-500 ease-out`}
                        >
                          {short}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}
