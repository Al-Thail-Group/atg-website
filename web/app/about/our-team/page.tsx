import type { Metadata } from "next";
import Image from "next/image";
import { TEAM } from "@/lib/team";
import "../about.css";

export const metadata: Metadata = {
  title: "Our Team — Al Thail Group Leadership Team",
  description: "Meet the leadership team of Al Thail Group of Companies.",
};

export default function OurTeamPage() {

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
          <section aria-labelledby="ot-leaders" className="an-light pb-20 pt-[calc(3rem+var(--hdr-h))] sm:pb-28 sm:pt-[calc(4rem+var(--hdr-h))]">
            <div className="an-wrap">
              <h1 id="ot-leaders" className="an-h2">
                Our Leadership Team
              </h1>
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
        </div>
      </div>
    </>
  );
}
