import type { Metadata } from "next";
import Image from "next/image";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../scroll-layer";
import "../about.css";

/**
 * /about/recognitions: ISO certificates, the JSRS approval and client
 * appreciation letters, taken from the old site's Recognitions page. Files are
 * in public/recognitions; each card opens its PDF.
 */

export const metadata: Metadata = {
  title: "Recognitions — ISO Certifications & Appreciation | Al Thail Group Oman",
  description:
    "ISO 9001 certified recycling company in Oman. Certifications and recognitions of Al Thail Metal Scrap LLC: ISO 9001, ISO 14001 and ISO 45001, JSRS approval, and appreciation certificates from Omanoil, GPDC and Sohar Aluminium.",
};

type Recognition = {
  title: string;
  text: string;
  image: string;
  w: number;
  h: number;
  pdf: string;
  alt: string;
};

const RECOGNITIONS: Recognition[] = [
  {
    title: "ISO 9001:2015",
    text: "Quality Management System",
    image: "AL-THAIL-METAL-SCRAP-LLC-QMS.jpg",
    w: 1080,
    h: 1527,
    pdf: "AL-THAIL-METAL-SCRAP-LLC-9001.pdf",
    alt: "ISO 9001:2015 certificate of registration for Al Thail Metal Scrap LLC",
  },
  {
    title: "ISO 14001:2015",
    text: "Environmental Management System",
    image: "AL-THAIL-METAL-SCRAP-LLC-EMS.jpg",
    w: 1080,
    h: 1527,
    pdf: "AL-THAIL-METAL-SCRAP-LLC-14001.pdf",
    alt: "ISO 14001:2015 certificate of registration for Al Thail Metal Scrap LLC",
  },
  {
    title: "ISO 45001:2018",
    text: "Occupational Health & Safety Management System",
    image: "AL-THAIL-METAL-SCRAP-LLC-45001.jpg",
    w: 827,
    h: 1170,
    pdf: "AL-THAIL-METAL-SCRAP-LLC-45001.pdf",
    alt: "ISO 45001:2018 certificate of registration for Al Thail Metal Scrap LLC",
  },
  {
    title: "Appreciation Certificate — Omanoil",
    text: "Certificate of appreciation from Omanoil",
    image: "Appreciation-certificate-Omanoil.jpg",
    w: 654,
    h: 925,
    pdf: "Appreciation-certificate-Omanoil.pdf",
    alt: "Omanoil appreciation certificate",
  },
  {
    title: "Appreciation Certificate — GPDC",
    text: "Certificate of appreciation from GPDC",
    image: "Appreciation-certificate-GPDC.jpg",
    w: 654,
    h: 925,
    pdf: "Appreciation-certificate-GPDC.pdf",
    alt: "GPDC appreciation certificate",
  },
  {
    title: "JSRS Certification",
    text: "Approved supplier to the Oman oil and gas industry, Joint Supplier Registration System",
    image: "JSRS-AL-THAIL-METAL-SCRAP-LLC-002.jpg",
    w: 508,
    h: 359,
    pdf: "JSRS-AL-THAIL-METAL-SCRAP-LLC-002.pdf",
    alt: "JSRS certificate of approval awarded to Al Thail Metal Scrap LLC",
  },
  {
    title: "Appreciation Certificate — Sohar Aluminium",
    text: "Certificate of appreciation from Sohar Aluminium",
    image: "Appreciation-Certificate-Sohar-Aluminium.jpg",
    w: 540,
    h: 382,
    pdf: "Appreciation-Certificate-Sohar-Aluminium.pdf",
    alt: "Sohar Aluminium appreciation certificate",
  },
];

export default function RecognitionsPage() {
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
              <TwoToneH1 text="Recognitions" />
            </div>
          </section>

          <section data-an-chapter data-sc-act="flow" aria-label="Certificates" className="an-light py-20 sm:py-28">
            <div className="an-wrap">
              <ul data-sc-in data-sc-stagger="80" className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {RECOGNITIONS.map((r) => (
                  <li key={r.pdf}>
                    <a
                      href={`/recognitions/${r.pdf}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-hover-glow flex flex-col rounded-card border border-line bg-surface p-5 transition-all duration-500 ease-out"
                    >
                      <div className="overflow-hidden rounded-md bg-surface-2">
                        <Image
                          src={`/recognitions/${r.image}`}
                          alt={r.alt}
                          width={r.w}
                          height={r.h}
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                          className="h-auto w-full"
                        />
                      </div>
                      <h2 className="mt-4 text-lg font-extrabold uppercase leading-snug tracking-tight text-ink">{r.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.text}</p>
                      <span className="mt-3 text-sm font-bold text-green">View certificate (PDF) →</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
