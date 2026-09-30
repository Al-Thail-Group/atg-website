import { Container } from "./ui";

/**
 * "The Next Chapter" Samail steel-plant feature band. Originally on the
 * homepage, now on the Facilities > Samail 2027 page. Samail is always
 * shown as upcoming (expected January 2027).
 */
export function SamailFeature() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-card border border-green-line bg-green-900 p-8 text-white sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">
            The Next Chapter
          </p>
          <h2 className="mt-2 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            Steel Recycling &amp; Manufacturing — Samail, Oman
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/80">
            The Samail project represents the next stage of Al Thail&apos;s
            resource-recovery and manufacturing journey. Management has stated
            that the steel plant is expected to begin operations from January
            2027.
          </p>
          <p className="mt-4">
            <span className="rounded bg-white/15 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.08em]">
              Upcoming development · Expected 2027
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
}
