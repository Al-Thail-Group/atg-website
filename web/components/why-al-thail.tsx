import { Container, Eyebrow } from "./ui";
import { WHY } from "@/lib/home";

/**
 * "Why Al Thail" reasons grid. Originally on the homepage, now on the
 * About Us page (rendered through the PageShell children slot).
 */
export function WhyAlThail() {
  return (
    <section className="border-y border-line bg-surface py-16 sm:py-20">
      <Container>
        <div className="mb-10 text-center">
          <Eyebrow size="2xl">Why Al Thail</Eyebrow>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="rounded-card border border-line bg-bg p-6">
              <h3 className="text-sm font-extrabold uppercase tracking-[0.05em] text-ink">
                {w.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
