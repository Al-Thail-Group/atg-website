import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP } from "@/lib/pages";
import { OMAN_YARDS as S } from "@/lib/oman-yards";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { AutoTypeSplit } from "@/components/auto-type";
import { ScrollLayer } from "../../about/scroll-layer";
import "../../about/about.css";

/**
 * /facilities/oman-yards: same layout, type and spacing as the other rebuilt pages
 * (about.css + ScrollLayer). The overview writes itself out automatically once
 * it is on screen (components/auto-type.tsx). Copy is in lib/oman-yards.ts. No
 * photos yet.
 */

const page = PAGE_MAP["facilities/oman-yards"];

export const metadata: Metadata = {
  title: "Scrap Yards in Muscat, Sohar & Salalah — Oman Yard Network",
  description:
    "Our scrap yards across Oman, including Muscat, Sohar and Salalah, where you can sell scrap metal, copper scrap, cable wire and scrap cars. Material is checked and sorted on arrival, then processed and recycled at Madayn Sohar (Non Ferrous Division).",
};

export default function Page() {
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
            className="text-black py-20 sm:py-28 an-fac-text"
          >
            <AutoTypeSplit paragraphs={S.overview.paragraphs} />
          </section>
        </div>
      </div>
    </>
  );
}
