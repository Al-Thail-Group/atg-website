import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP } from "@/lib/pages";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../scroll-layer";
import "../about.css";

/**
 * /about/vision-mission: the Vision, Mission and Values that used to sit in the
 * middle of the About Us page. Copy is still PAGE_MAP["about"] (lib/pages.ts),
 * the fourth section; the first two items are Vision and Mission, the rest Values.
 */

export const metadata: Metadata = {
  title: "Vision, Mission & Values — Al Thail Group Oman",
  description:
    "The vision, mission and values of Al Thail Group: environmentally responsible recycling, integrity, excellence and long-term partnerships across Oman and the region.",
};

export default function VisionMissionPage() {
  const vmv = PAGE_MAP["about"].sections[3];
  const statements = (vmv.items ?? []).slice(0, 2);
  const values = (vmv.items ?? []).slice(2);

  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
        <div className="an-fixedbg">
          <div aria-hidden className="an-fixedbg__clip">
            <div className="an-fixedbg__pin">
              <Image src="/backgrounds/vision-mission-values.jpg" alt="" fill sizes="100vw" className="object-cover" />
              <div className="an-onimg__scrim" />
            </div>
          </div>

          <section
            data-an-chapter
            data-sc-act="flow"
            className="an-hero an-hero--top an-hero--compact relative overflow-hidden text-black"
          >
            <div className="an-wrap relative">
              <TwoToneH1 text="Vision & Mission" />
            </div>
          </section>

          <section
            data-an-chapter
            data-sc-act="flow"
            aria-label="Vision and Mission"
            className="an-light py-20 sm:py-28"
          >
            <div className="an-wrap">
              <dl data-sc-in data-sc-stagger="80" className="an-values an-vm">
                {statements.map((it) => (
                  <div key={it.label} className="an-card">
                    <dt>{it.label}</dt>
                    <dd>{it.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section
            data-an-chapter
            data-sc-act="flow"
            aria-labelledby="vm-values"
            className="an-light pb-20 sm:pb-28"
          >
            <div className="an-wrap">
              <h2 id="vm-values" className="an-h2">
                Values
              </h2>
              <dl data-sc-in data-sc-stagger="80" className="an-values">
                {values.map((it) => (
                  <div key={it.label} className="an-card">
                    <dt>{it.label}</dt>
                    <dd>{it.text}</dd>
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
