import type { Metadata } from "next";
import Image from "next/image";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../scroll-layer";
import "../about.css";

const HEAD_OFFICE = [
  "Our head office is the corporate centre of Al Thail Group of Companies. From here the Group's leadership sets direction, coordinates strategy and supports every business under the Group.",
  "The head office is connected to the various offices of the Group's companies, each serving a different activity, including scrap trading and processing, metal recycling and manufacturing, transportation and logistics, and industrial dismantling and decommissioning. These offices work from different destinations across three countries, and the head office keeps them aligned as one integrated organisation.",
  "Through this connected structure our customers, partners and suppliers are served with consistent standards of quality, safety and professionalism, wherever they deal with us.",
  "As a part of our vision, we would like to expand our network into other GCC countries, bringing our expertise, infrastructure and wide network closer to the markets we serve.",
];

const PHOTO = {
  src: "/head-office/office-1.jpg",
  alt: "Entrance of the Al Thail Group of Companies head office, with the ATG logo on a wood-panelled wall and a flower garland at the door",
};

export const metadata: Metadata = {
  title: "Head Office | Al Thail Group of Companies",
  description:
    "The Al Thail Group corporate office, connected to the group's offices serving different activities across three countries.",
};

export default function HeadOfficePage() {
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
              <TwoToneH1 text="Head Office" />
            </div>
          </section>

          <section data-an-chapter data-sc-act="flow" className="an-light pb-20 sm:pb-28">
            <div className="an-wrap an-split an-split--photo">
              <div className="an-photo-left">
                <figure className="overflow-hidden rounded-card">
                  <Image
                    src={PHOTO.src}
                    alt={PHOTO.alt}
                    width={4608}
                    height={3072}
                    unoptimized
                    sizes="(min-width: 860px) 60vw, 90vw"
                    className="h-auto w-full transition-transform duration-500 ease-out hover:scale-105"
                  />
                </figure>
              </div>
              <div className="an-col" data-sc-in data-sc-stagger="110">
                {HEAD_OFFICE.map((p) => (
                  <blockquote key={p} className="an-quote">
                    {p}
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
