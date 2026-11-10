import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PAGE_MAP } from "@/lib/pages";
import { SCRAP_TRADING as S } from "@/lib/scrap-trading";
import { MATERIAL_BY_SLUG } from "@/lib/materials";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../../about/scroll-layer";
import "../../about/about.css";

/**
 * /our-business/scrap-trading-processing: same layout, type, spacing and scroll
 * effects as the About, Industrial Dismantling and Metal Recycling pages. Copy
 * is in lib/pages.ts (lead) and lib/scrap-trading.ts. No photos yet.
 */

const page = PAGE_MAP["our-business/scrap-trading-processing"];

// Material cards that have their own page under /materials.
const METAL_LINKS: Record<string, string> = {
  "Aluminium Scrap": "aluminium",
  "Copper Scrap": "copper",
  "Brass Scrap": "brass",
  "Lead Scrap": "lead",
  "Zinc Scrap": "zinc",
  "Ferrous Scrap": "iron-and-steel",
  "HMS 1 & 2 and MS Scrap": "iron-and-steel",
};

export const metadata: Metadata = {
  title: "Scrap Metal Trading Company in Oman — Sell Scrap in Muscat, Sohar & Salalah",
  description:
    "Scrap metal dealers and exporters in Oman. Sell scrap in Muscat, Sohar and Salalah: we are buyers of ferrous scrap (HMS 1 & 2, MS), copper scrap, aluminium, brass, bronze, stainless steel, cable wire scrap, radiators, batteries, e-waste and scrap cars at our scrap yards.",
};

export default function ScrapTradingPage() {
  const leadParts = (page.lead ?? "").split("\n\n");

  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
        <div className="an-fixedbg">
          <div aria-hidden className="an-fixedbg__clip">
            <div className="an-fixedbg__pin">
              <Image
                src="/backgrounds/vision-mission-values.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="an-onimg__scrim" />
            </div>
          </div>

          <section
            data-an-chapter
            data-sc-act="flow"
            className="an-hero an-hero--top an-hero--compact relative overflow-hidden text-black"
          >
            <div className="an-wrap relative">
              <TwoToneH1 text={page.h1} />
              {leadParts.map((t) => (
                <p key={t} className="an-lead">
                  {t}
                </p>
              ))}
            </div>
          </section>

        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="st-materials"
          className="an-light py-20 sm:py-28"
        >
          <div className="an-wrap">
            <h2 id="st-materials" className="an-h2">
              {S.materials.title}
            </h2>
            <dl data-sc-in data-sc-stagger="80" className="an-values">
              {S.materials.items.map((it) => (
                <div key={it.title} className="an-card">
                  <dt>{it.title}</dt>
                  <dd>
                    {it.text}
                    {METAL_LINKS[it.title] ? (
                      <>
                        {" "}
                        <Link
                          href={`/materials/${METAL_LINKS[it.title]}`}
                          className="font-bold text-green underline underline-offset-4"
                        >
                          {MATERIAL_BY_SLUG[METAL_LINKS[it.title]].name} in Oman: what we produce
                        </Link>
                      </>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        </div>
      </div>
    </>
  );
}
