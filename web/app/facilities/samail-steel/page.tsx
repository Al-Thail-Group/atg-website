import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP } from "@/lib/pages";
import { SAMAIL as S } from "@/lib/samail";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { AutoTypeSplit } from "@/components/auto-type";
import { ScrollLayer } from "../../about/scroll-layer";
import "../../about/about.css";

/**
 * /facilities/samail-steel: same layout, type and spacing as the other rebuilt pages
 * (about.css + ScrollLayer). The overview writes itself out automatically once
 * it is on screen (components/auto-type.tsx). Copy is in lib/samail.ts. No
 * photos yet.
 */

const page = PAGE_MAP["facilities/samail-steel"];

export const metadata: Metadata = {
  title: "Steel Billets in Oman — Madayn Samail (Ferrous Division) Steel Recycling & Manufacturing",
  description:
    "Steel billets in Oman: Madayn Samail (Ferrous Division) is Al Thail's steel recycling and manufacturing plant, turning recovered ferrous scrap into steel billets for rolling mills.",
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
