import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP } from "@/lib/pages";
import { CtaBand } from "@/components/cta-band";
import { TEAM } from "@/lib/team";
import "../about.css";

export const metadata: Metadata = {
  title: "Our Team — Leadership & Chairman's Message",
  description: "Leadership and the Chairman's message from Al Thail Group of Companies.",
};

export default function OurTeamPage() {
  const page = PAGE_MAP["about"];
  const leadership = page.sections.find((s) => s.title.startsWith("Leadership"))!;

  return (
    <>
      <div className="an-root">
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
            aria-labelledby="ot-title"
            className="an-light pb-20 pt-12 sm:pb-28 sm:pt-12"
          >
            <div className="an-wrap an-split">
              <div>
                <p className="an-eyebrow">Our Team</p>
                <h1 id="ot-title" className="an-h2">
                  {leadership.title}
                </h1>
              </div>
              <div className="an-col">
                {leadership.paragraphs?.map((p) => (
                  <blockquote key={p} className="an-quote">
                    {p}
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="ot-leaders" className="an-light pb-20 sm:pb-28">
            <div className="an-wrap">
              <p className="an-eyebrow">Our Team</p>
              <h2 id="ot-leaders" className="an-h2">
                Our Leadership Team
              </h2>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {TEAM.map((m) => (
                  <li
                    key={m.name}
                    className="group overflow-hidden rounded-card border border-white/30 bg-black/35 text-white"
                  >
                    <div className="overflow-hidden">
                      <Image
                        src={`/team/${m.photo}`}
                        alt={m.name}
                        width={450}
                        height={550}
                        sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                        className="aspect-[45/55] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-sm font-extrabold uppercase tracking-[0.05em]">{m.name}</h3>
                      <p className="mt-1 text-sm">{m.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="ot-commitment" className="an-light pb-20 sm:pb-28">
            <div className="an-wrap">
              <div className="rounded-card bg-green-soft p-8 sm:p-12">
                <p id="ot-commitment" className="an-eyebrow">
                  Our Commitment
                </p>
                <p className="an-p">
                  We are committed to building a sustainable future through responsible
                  recycling, innovation and environmental stewardship.
                </p>
                <p className="an-h2 mt-4 uppercase text-green">
                  From Scrap
                  <br />
                  to Sky.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
      <CtaBand
        heading="One industrial ecosystem. Multiple paths to value."
        ctas={page.ctas}
      />
    </>
  );
}
