import Image from "next/image";
import { TwoToneH1 } from "./two-tone-h1";
import { QualityPrinciplesDiagram } from "./quality-principles-diagram";
import { ScrollLayer } from "@/app/about/scroll-layer";
import type { CommitmentContent } from "@/lib/commitment";
import "@/app/about/about.css";

/**
 * Shared layout for the Our Commitment pages: the same fixed-photo hero, type,
 * spacing and scroll reveals as the Scrap Trading and About pages.
 */
export function CommitmentPage({ content }: { content: CommitmentContent }) {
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
              <TwoToneH1 text={content.h1} />
              <p className="an-lead">{content.lead}</p>
            </div>
          </section>

          {content.sections.map((s, i) => (
            <section
              key={s.title}
              data-an-chapter
              data-sc-act="flow"
              aria-labelledby={`cm-${i}`}
              className="an-light py-20 sm:py-28"
            >
              <div className="an-wrap">
                <h2 id={`cm-${i}`} className="an-h2">
                  {s.title}
                </h2>
                {s.paragraphs || s.bullets ? (
                  <div data-sc-in data-sc-stagger="100" className="an-col mt-8">
                    {s.paragraphs?.map((p) => (
                      <p key={p} className="an-p">
                        {p}
                      </p>
                    ))}
                    {s.bullets ? (
                      <ul className="an-bullets">
                        {s.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : null}
                {s.cards ? (
                  <dl data-sc-in data-sc-stagger="80" className="an-values">
                    {s.cards.map((c) => (
                      <div key={c.title} className="an-card">
                        <dt>{c.title}</dt>
                        <dd>{c.text}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {s.callout ? (
                  <blockquote data-sc-in className="an-callout mt-8">
                    {s.callout}
                  </blockquote>
                ) : null}
                {s.isoDiagram ? <QualityPrinciplesDiagram /> : null}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
