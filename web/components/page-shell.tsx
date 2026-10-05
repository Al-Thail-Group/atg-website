import type { ReactNode } from "react";
import { Container, Eyebrow, Button, VerifyFlag } from "./ui";
import { CtaBand } from "./cta-band";
import type { PageOutline } from "@/lib/pages";

/**
 * Walkthrough page renderer for the visual prototype.
 * Shows the keyword H1, intro and a structured outline of the page's
 * content sections (from the client content docs). Not final copy.
 * `children`, when given, renders between the outline and the closing CTA
 * band — for real built-out sections a specific page needs ahead of the
 * rest of its content (e.g. the About page's Our Commitment card).
 */
export function PageShell({
  page,
  children,
  hideHeroCtas = false,
  hideOutlineLabel = false,
  hideOutline = false,
  hideEyebrow = false,
}: {
  page: PageOutline;
  children?: ReactNode;
  hideHeroCtas?: boolean;
  hideOutlineLabel?: boolean;
  /** Drop the whole prototype outline (cards + note), keeping hero, children and CTA band. */
  hideOutline?: boolean;
  hideEyebrow?: boolean;
}) {
  const [h1Lead, h1Accent] = page.h1.split("—").map((s) => s.trim());
  // Explicit accent (no em dash in the heading): colour that tail, keep the lead as-is.
  const tail =
    page.h1Accent && page.h1.endsWith(page.h1Accent) ? page.h1Accent : null;
  const lead = tail ? page.h1.slice(0, -tail.length).trimEnd() : null;

  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container className="pt-8 pb-14 sm:pb-20">
          {!hideEyebrow && <Eyebrow>{page.eyebrow}</Eyebrow>}
          <h1 className="max-w-4xl text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
            {tail ? (
              <>
                {lead} <span className="text-green-bright">{tail}</span>
              </>
            ) : h1Accent ? (
              <>
                {h1Lead}{" — "}
                <span className="text-green-bright">{h1Accent}</span>
              </>
            ) : (
              h1Lead
            )}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {page.lead}
          </p>

          {!hideHeroCtas && (
            <div className="mt-8 flex flex-wrap gap-3">
              {page.ctas.map((c) => (
                <Button key={c.href} href={c.href}>
                  {c.label}
                </Button>
              ))}
            </div>
          )}
        </Container>
      </section>

      {!hideOutline && (
      <section className="py-14 sm:py-20">
        <Container>
          {!hideOutlineLabel && (
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-green">
                Page structure
              </h2>
              <span className="rounded bg-surface-2 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-mute">
                Prototype outline · {page.source}
              </span>
            </div>
          )}

          <ol className="grid gap-3 sm:grid-cols-2">
            {page.sections.map((s, i) => (
              <li
                key={s.title}
                className="rounded-card border border-line bg-surface p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="tnum mt-0.5 text-sm font-bold text-green-bright">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-bold text-ink">{s.title}</p>
                    {s.note ? (
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                        {s.note}
                      </p>
                    ) : null}
                    {s.paragraphs?.map((p) => (
                      <p
                        key={p}
                        className="mt-3 text-sm leading-relaxed text-ink-soft"
                      >
                        {p}
                      </p>
                    ))}
                    {s.items ? (
                      <dl className="mt-3 space-y-3">
                        {s.items.map((it) => (
                          <div key={it.label}>
                            <dt className="text-sm font-bold text-ink">
                              {it.label}
                            </dt>
                            <dd className="text-sm leading-relaxed text-ink-soft">
                              {it.text}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                    {s.bullets ? (
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft marker:text-green-bright">
                        {s.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ) : null}
                    {s.callout ? (
                      <p className="mt-4 border-l-4 border-green-bright pl-3 text-sm font-bold text-ink">
                        {s.callout}
                      </p>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {!hideOutlineLabel && (
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-mute">
              <VerifyFlag>Prototype</VerifyFlag>{" "}
              This page is a structural walkthrough. Final copy, data, imagery and
              interactive components (maps, forms, dashboards) are added at the
              build stage from management-verified content.
            </p>
          )}
        </Container>
      </section>
      )}

      {children}

      <CtaBand heading="One industrial ecosystem. Multiple paths to value." ctas={page.ctas} />
    </>
  );
}
