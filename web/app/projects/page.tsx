import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP } from "@/lib/pages";
import { DISMANTLING as D } from "@/lib/dismantling";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { Container } from "@/components/ui";
import { ScrollLayer } from "../about/scroll-layer";
import "../about/about.css";

/**
 * /projects: same layout as the About page. The completed projects (old-site
 * list, kept in lib/dismantling.ts) are shown as the translucent cards used in
 * "Why Al Thail", over the fixed photo backdrop.
 */

const page = PAGE_MAP["projects"];

export const metadata: Metadata = {
  title: page.h1,
  description: page.lead,
};

export default function ProjectsPage() {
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
            </div>
          </section>

          <section
            data-an-chapter
            data-sc-act="flow"
            aria-labelledby="pj-title"
            className="relative py-16 text-white sm:py-20"
          >
            <Container>
              <div className="mb-10 text-center">
                <h2 id="pj-title" className="an-why-h">
                  Projects Portfolio
                </h2>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {D.projects.items.map((it, i) => (
                  <div
                    key={`${it.client}-${i}`}
                    className="rounded-card border border-white/30 bg-black/35 p-6"
                  >
                    <h3 className="text-sm font-extrabold uppercase tracking-[0.05em] text-white">
                      {it.client}
                    </h3>
                    {it.work ? <p className="mt-2 text-sm leading-relaxed text-white">{it.work}</p> : null}
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.08em] text-white/80">
                      {it.country}
                    </p>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}
