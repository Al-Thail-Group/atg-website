import type { ReactNode } from "react";
import Link from "next/link";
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
}: {
  page: PageOutline;
  children?: ReactNode;
}) {
  const [h1Lead, h1Accent] = page.h1.split("—").map((s) => s.trim());

  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container className="py-14 sm:py-20">
          <nav className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink-mute">
            <Link href="/" className="hover:text-green">
              Home
            </Link>
            <span aria-hidden>/</span>
            {page.parent ? (
              <>
                <Link href={page.parent.href} className="hover:text-green">
                  {page.parent.label}
                </Link>
                <span aria-hidden>/</span>
              </>
            ) : null}
            <span className="text-ink-soft">{h1Lead}</span>
          </nav>

          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1 className="max-w-4xl text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
            {h1Accent ? (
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

          <div className="mt-8 flex flex-wrap gap-3">
            {page.ctas.map((c) => (
              <Button key={c.href} href={c.href}>
                {c.label}
              </Button>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-green">
              Page structure
            </h2>
            <span className="rounded bg-surface-2 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-mute">
              Prototype outline · {page.source}
            </span>
          </div>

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
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-mute">
            <VerifyFlag>Prototype</VerifyFlag>{" "}
            This page is a structural walkthrough. Final copy, data, imagery and
            interactive components (maps, forms, dashboards) are added at the
            build stage from management-verified content.
          </p>
        </Container>
      </section>

      {children}

      <CtaBand heading="One industrial ecosystem. Multiple paths to value." ctas={page.ctas} />
    </>
  );
}
