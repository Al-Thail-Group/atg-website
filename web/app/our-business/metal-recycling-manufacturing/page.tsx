import type { Metadata } from "next";
import { PAGE_MAP } from "@/lib/pages";
import { METAL_RECYCLING as M } from "@/lib/metal-recycling";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { CtaBand } from "@/components/cta-band";
import { ScrollLayer } from "../../about/scroll-layer";
import "../../about/about.css";

/**
 * /our-business/metal-recycling-manufacturing: same layout, type, spacing and
 * scroll effects as the About and Industrial Dismantling pages (about.css and
 * the scroll-craft ScrollLayer). Copy is in lib/pages.ts (lead) and
 * lib/metal-recycling.ts. No photos yet.
 */

const page = PAGE_MAP["our-business/metal-recycling-manufacturing"];

export const metadata: Metadata = {
  title: page.h1,
  description: page.lead,
};

export default function MetalRecyclingPage() {
  // The intro is two statements; render each as its own paragraph.
  const leadParts = (page.lead ?? "").split(/(?<=\.) (?=Our current)/);

  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
        <section
          data-an-chapter
          data-sc-act="flow"
          className="an-hero an-hero--top relative overflow-hidden bg-bg"
        >
          <div className="an-wrap relative">
            <p className="an-eyebrow">{page.eyebrow}</p>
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
          aria-labelledby="mr-processes"
          className="bg-bg py-20 sm:py-28"
        >
          <div className="an-wrap">
            <h2 id="mr-processes" className="an-h2">
              {M.processes.title}
            </h2>
            <dl data-sc-in data-sc-stagger="110" className="an-values">
              {M.processes.items.map((it) => (
                <div key={it.title} className="an-card">
                  <dt>{it.title}</dt>
                  <dd>{it.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      <CtaBand heading="One industrial ecosystem. Multiple paths to value." ctas={page.ctas} />
    </>
  );
}
