import { TwoToneH1 } from "./two-tone-h1";
import { Button } from "./ui";
import { ScrollLayer } from "@/app/about/scroll-layer";
import { visibleCtas } from "@/lib/site";
import type { PageOutline, OutlineSection } from "@/lib/pages";
import "@/app/about/about.css";

/**
 * Generic About-style page for the outline pages (app/[...slug]): the same
 * hero, type, spacing and scroll-craft reveals as /about, rendered from the
 * page's outline in lib/pages.ts. Sections with real copy become split
 * chapters; note-only outline sections become a card grid.
 */

const hasCopy = (s: OutlineSection) =>
  Boolean(s.paragraphs?.length || s.bullets?.length || s.items?.length || s.callout);

export function AboutStylePage({
  page,
  hideEyebrow = false,
  hideHeroCtas = false,
  hideOutline = false,
}: {
  page: PageOutline;
  hideEyebrow?: boolean;
  hideHeroCtas?: boolean;
  hideOutline?: boolean;
}) {
  const copy = page.sections.filter(hasCopy);
  const outline = hideOutline ? [] : page.sections.filter((s) => !hasCopy(s));

  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
        <section
          data-an-chapter
          data-sc-act="flow"
          className="an-hero an-hero--top relative overflow-hidden bg-bg"
        >
          <div aria-hidden className="an-ph" />
          <div className="an-wrap relative">
            {!hideEyebrow && <p className="an-eyebrow">{page.eyebrow}</p>}
            <TwoToneH1 text={page.h1} accent={page.h1Accent} />
            <p className="an-lead">{page.lead}</p>
            {!hideHeroCtas && (
              <div className="mt-8 flex flex-wrap gap-3">
                {visibleCtas(page.ctas).map((c) => (
                  <Button key={`${c.href}-${c.label}`} href={c.href}>
                    {c.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </section>

        {copy.map((s, i) => (
          <section
            key={s.title}
            data-an-chapter
            data-sc-act="flow"
            aria-labelledby={`as-${i}`}
            className="bg-bg py-20 sm:py-28"
          >
            <div className="an-wrap an-split">
              <h2 id={`as-${i}`} className="an-h2">
                {s.title}
              </h2>
              <div data-sc-in data-sc-stagger="100" className="an-col">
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
                {s.items ? (
                  <dl className="an-values">
                    {s.items.map((it) => (
                      <div key={it.label} className="an-card">
                        <dt>{it.label}</dt>
                        <dd>{it.text}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {s.callout ? <blockquote className="an-callout">{s.callout}</blockquote> : null}
              </div>
            </div>
          </section>
        ))}

        {outline.length > 0 && (
          <section data-an-chapter data-sc-act="flow" className="bg-bg py-20 sm:py-28">
            <div className="an-wrap">
              <dl data-sc-in data-sc-stagger="80" className="an-values">
                {outline.map((s) => (
                  <div key={s.title} className="an-card">
                    <dt>{s.title}</dt>
                    {s.note ? <dd>{s.note}</dd> : null}
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}
      </div>

    </>
  );
}
