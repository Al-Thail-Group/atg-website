import type { Metadata } from "next";
import Link from "next/link";
import { PAGE_MAP } from "@/lib/pages";
import { MATERIAL_PAGES } from "@/lib/materials";
import { METAL_RECYCLING as M } from "@/lib/metal-recycling";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../../about/scroll-layer";
import { StoryPhoto } from "../../about/story-photo";
import { HeroSlides } from "../industrial-dismantling/hero-slides";
import "../../about/about.css";

/**
 * /our-business/metal-recycling-manufacturing: same layout, type, spacing and
 * scroll effects as the About and Industrial Dismantling pages (about.css and
 * the scroll-craft ScrollLayer). Copy is in lib/pages.ts (lead) and
 * lib/metal-recycling.ts. Hero is a photo slideshow with cinematic gradients.
 */

const HERO_SLIDES = ["/metal-hero/crew-1.jpg", "/metal-hero/wide-2.jpg", "/metal-hero/mask-3.jpg"];
// Crop focus per slide (matters on tall phone screens): slides 1 and 3 keep a worker in the middle.
const HERO_POSITIONS = ["77% 50%", "", "38% 50%"];

const page = PAGE_MAP["our-business/metal-recycling-manufacturing"];

// Process cards that have their own page(s) under /materials.
const PROCESS_LINKS: Record<string, string[]> = {
  "Lead Manufacturing Process": ["lead"],
  "Aluminium Manufacturing Process": ["aluminium"],
  "Copper / Brass Process": ["copper", "brass"],
  "Copper Recycling & Copper Ingots": ["copper"],
  "Aluminium Recycling & Dross Recovery": ["aluminium"],
  "Steel Manufacturing Process": ["iron-and-steel"],
};
// "Our Process" flow. Set `src` (e.g. "/process/1-scrap.jpg") once each photo is added to public/process/.
const PROCESS_STEPS: { title: string; src?: string; alt: string }[] = [
  { title: "Stock Pile of Scrap", alt: "Stock pile of scrap metal at the yard" },
  { title: "Briquettes", alt: "Compressed scrap briquettes" },
  { title: "Smelting", alt: "Smelting furnace" },
  { title: "Finished Goods", alt: "Finished metal ingots" },
];
const METAL_NAME = Object.fromEntries(MATERIAL_PAGES.map((m) => [m.slug, m.name]));

export const metadata: Metadata = {
  title: "Metal Recycling Company in Oman — Steel, Copper, Aluminium & Lead Recycling",
  description:
    "Metal recycling in Oman: steel recycling and steel billets in Oman, copper and aluminium recycling, aluminium dross recovery in Oman, lead acid battery recycling and refined lead ingots, copper ingots, plastic and rubber recycling in Oman.",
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
          className="an-hero an-hero--top an-hero--bottom an-hero--full an-hero--cine relative overflow-hidden bg-bg"
        >
          {/* Cover-cropped on tall phones the photo is drawn ~2.6x wider than the screen, so ask for a larger file than 100vw (keeps it sharp). */}
          <HeroSlides slides={HERO_SLIDES} positions={HERO_POSITIONS} sizes="(max-width: 1023px) 260vw, 100vw" />
          <div className="an-wrap relative an-herofade max-sm:sr-only">
            <h2 className="an-h1 an-h1--onphoto">
              Manufacturing &amp; Recycling of Ferrous, Non Ferrous Metals &amp; Plastics
            </h2>
          </div>
        </section>

        <section data-an-chapter aria-label="Overview" className="an-whopin bg-bg">
          <div className="an-whopin__stick py-20 sm:py-28">
            <div className="an-wrap an-split an-split--rev">
              <div>
                <TwoToneH1 text="Manufacturing & Recycling of Ferrous, Non Ferrous Metals & Plastics" />
                {leadParts.map((t) => (
                  <p key={t} className="an-lead">
                    {t}
                  </p>
                ))}
              </div>
              <div className="an-who-media an-zoomable">
                <figure className="an-who-img" data-i="0">
                  <StoryPhoto
                    src="/pillars/casting-card.jpg"
                    onScroll
                    alt="Molten metal being tapped from a furnace ladle in a recycling plant"
                  />
                </figure>
              </div>
            </div>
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
            <p className="an-subtag">No Compromise in Quality and Specification</p>
            <dl data-sc-in data-sc-stagger="110" className="an-values">
              {M.processes.items.map((it) => (
                <div key={it.title} className="an-card">
                  <dt>{it.title}</dt>
                  <dd>
                    {it.text}
                    {(PROCESS_LINKS[it.title] ?? []).map((slug) => (
                      <span key={slug} className="mt-2 block">
                        <Link href={`/materials/${slug}`} className="font-bold text-green underline underline-offset-4">
                          {METAL_NAME[slug]} in Oman: products and supply
                        </Link>
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="an-p mt-8">
              More on each metal we produce:{" "}
              {MATERIAL_PAGES.map((m, i) => (
                <span key={m.slug}>
                  {i > 0 ? ", " : ""}
                  <Link href={`/materials/${m.slug}`} className="font-bold text-green underline underline-offset-4">
                    {m.name} in Oman
                  </Link>
                </span>
              ))}
              .
            </p>
          </div>
        </section>

        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="mr-our-process"
          className="bg-bg pb-20 sm:pb-28"
        >
          <div className="an-wrap">
            <h2 id="mr-our-process" className="an-h2">
              Our Process
            </h2>
            <ol data-sc-in data-sc-stagger="110" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((st, i) => (
                <li key={st.title} className="an-card list-none">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-black/10">
                    {st.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={st.src} alt={st.alt} loading="lazy" className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.08em] text-green">Step {i + 1}</p>
                  <p className="mt-1 text-lg font-extrabold">{st.title}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </>
  );
}
