import type { Metadata } from "next";
import Image from "next/image";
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
// "Our Process" flow: each step has text on one side and one photo on the other (sides alternate).
// Set `photo` (e.g. "/process/1-scrap.jpg") once the photos are added to public/process/.
const PROCESS_STEPS: { title: string; text: string[]; photo?: string; photoMobile?: string; alt: string }[] = [
  {
    title: "Stock Pile of Scrap",
    text: [
      "Every process starts with collection. Ferrous and non-ferrous scrap, including aluminium, copper, brass, lead and steel, is collected from different areas and sources and moved to our central warehouse.",
      "On arrival the material is weighed, inspected and segregated by metal and grade, so that each type goes to the right process. Segregated material is stock-piled in its own area, ready for processing.",
    ],
    photo: "/pillars/scrap-trading.png", // same image as the home page Scrap Trading card
    photoMobile: "/process/1-stockpile-m.jpg",
    alt: "Scrap collected and segregated at the central warehouse",
  },
  {
    title: "Briquettes",
    text: [
      "Segregated scrap is processed and compressed into dense briquettes. Briquetting makes the material easier to handle, store and load, and gives the furnace a more consistent feed.",
      "Each briquette batch is identified by metal and grade, so the material stays traceable on its way to the furnace.",
    ],
    photo: "/process/2-briquettes.png",
    photoMobile: "/process/2-briquettes-m.jpg", // compressed copy for phones only
    alt: "Compressed scrap briquettes",
  },
  {
    title: "Smelting",
    text: [
      "The feedstock is charged into the furnace and melted, and the metal is recovered. It is then refined and alloyed to the required composition for the product being made.",
      "Quality control checks run through the process, so that each batch meets the intended specification before it is cast.",
    ],
    photo: "/process/3-smelting.png",
    photoMobile: "/process/3-smelting-m.jpg", // compressed copy for phones only
    alt: "Smelting furnace",
  },
  {
    title: "Finished Goods",
    text: [
      "The molten metal is cast into ingots and billets. Every batch is tested before release, and the finished goods are labelled and prepared for dispatch.",
      "Our finished metal products are supplied to customers in Oman and to global markets.",
    ],
    photo: "/pillars/finished-goods-card.jpg", // same image as the home page Finished Goods card
    photoMobile: "/process/4-finished-goods-m.jpg",
    alt: "Finished metal ingots",
  },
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

        <div className="an-fixedbg">
          <div aria-hidden className="an-fixedbg__clip">
            <div className="an-fixedbg__pin">
              <Image src="/backgrounds/vision-mission-values.jpg" alt="" fill sizes="100vw" className="object-cover" />
              <div className="an-onimg__scrim" />
            </div>
          </div>
        <section data-an-chapter aria-label="Overview" className="an-whopin text-black">
          <div className="an-whopin__stick py-20 sm:py-28">
            <div className="an-wrap an-split an-split--rev">
              <div>
                <TwoToneH1 text="Manufacturing & Recycling of Ferrous, Non Ferrous Metals & Plastics" accent="Metals & Plastics" />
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
          className="relative py-20 sm:py-28"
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
          </div>
        </section>

        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="mr-our-process"
          className="relative py-16 sm:py-24"
        >
          <div className="an-wrap">
            <h2 id="mr-our-process" className="an-why-h text-center">
              Our Process
            </h2>
            <ol className="mt-12 space-y-16 sm:space-y-24">
              {PROCESS_STEPS.map((st, i) => (
                <li
                  key={st.title}
                  data-sc-in
                  className="an-proc-card list-none grid items-center gap-6 rounded-card border border-white/30 bg-black/35 p-5 sm:p-8 lg:grid-cols-2 lg:gap-14"
                >
                  <div>
                    <p className="text-base font-extrabold uppercase tracking-[0.08em] text-[#0b3d1a] sm:text-lg">Step {i + 1}</p>
                    <h3 className="an-h2 mt-1">{st.title}</h3>
                    {st.text.map((t) => (
                      <p key={t} className="an-lead mt-4">
                        {t}
                      </p>
                    ))}
                  </div>
                  <div
                    className={`relative aspect-[3/2] overflow-hidden rounded-card bg-black/10 ${i % 2 ? "lg:order-first" : ""}`}
                  >
                    {st.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <picture>
                        {st.photoMobile ? <source media="(max-width: 767px)" srcSet={st.photoMobile} /> : null}
                        <img src={st.photo} alt={st.alt} loading="lazy" className="h-full w-full object-cover" />
                      </picture>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        </div>
      </div>
    </>
  );
}
