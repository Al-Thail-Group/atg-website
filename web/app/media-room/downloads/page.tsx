import type { Metadata } from "next";
import Image from "next/image";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../../about/scroll-layer";
import "../../about/about.css";

export const metadata: Metadata = {
  title: "Downloads — Company Brochures | Al Thail Group",
  description: "Download the Al Thail Group of Companies and Al Thail Metal Recycling company brochures, including the lead and plastic recycling brochure.",
};

const FILES = [
  {
    title: "Al Thail Group of Companies",
    text: "Company brochure for the Al Thail Group.",
    href: "/downloads/Al-Thail-Group-of-Companies-Brochure-2026.pdf",
    size: "8 MB",
  },
  {
    title: "Al Thail Metal Recycling",
    text: "Company brochure for Al Thail Metal Recycling.",
    href: "/downloads/Al-Thail-Metal-Recycling-Brochure-2026.pdf",
    size: "5 MB",
  },
  {
    title: "Al Thail Metal Recycling LLC (Lead & Plastic)",
    text: "Company brochure for our lead and plastic recycling operation.",
    href: "/downloads/Al-Thail-Metal-Recycling-LLC-Brochure.pdf",
    size: "13 MB",
  },
];

export default function DownloadsPage() {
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
              <TwoToneH1 text="Downloads" />
              <p className="an-lead">Company brochures to download.</p>
            </div>
          </section>

          <section data-an-chapter data-sc-act="flow" aria-label="Brochures" className="an-light py-20 sm:py-28">
            <div className="an-wrap">
              <dl data-sc-in data-sc-stagger="80" className="an-values">
                {FILES.map((f) => (
                  <div key={f.href} className="an-card">
                    <dt>{f.title}</dt>
                    <dd>
                      {f.text}
                      <a
                        href={f.href}
                        download
                        className="mt-4 block font-bold text-green underline underline-offset-4"
                      >
                        Download PDF ({f.size}) ↓
                      </a>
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
