import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP } from "@/lib/pages";
import { SOHAR as S } from "@/lib/sohar";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { AutoTypeSplit } from "@/components/auto-type";
import { SoharPhoto } from "./sohar-photo";
import { ScrollLayer } from "../../about/scroll-layer";
import "../../about/about.css";

/**
 * /facilities/sohar: same layout, type and spacing as the other rebuilt pages
 * (about.css + ScrollLayer). The overview writes itself out automatically once
 * it is on screen (components/auto-type.tsx). Copy is in lib/sohar.ts. No
 * photos yet.
 */

const page = PAGE_MAP["facilities/sohar"];

export const metadata: Metadata = {
  title: "Madayn Sohar (Non Ferrous Division) — Recycling in Oman, Lead Smelting & Battery Recycling",
  description:
    "Recycling in Oman at Madayn Sohar (Non Ferrous Division), our lead acid battery recycling and lead smelting base, with aluminium, copper and brass recycling and refined lead ingot production, bringing scrap intake, processing and manufacturing together in Oman.",
};

export default function SoharPage() {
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
            aria-label="Overview"
            className="text-black py-20 sm:py-28 an-fac-text an-sohar-text relative"
          >
            <SoharPhoto />
            <AutoTypeSplit
              paragraphs={S.overview.paragraphs}
              insertBefore={{
                index: 3,
                node: (
                  <SoharPhoto
                    side="left"
                    src="/backgrounds/sohar-plant.jpg"
                    alt="Inside the production hall at Madayn Sohar (Non Ferrous Division)"
                    width={1920}
                    height={1080}
                  />
                ),
              }}
            />
          </section>
        </div>
      </div>
    </>
  );
}
