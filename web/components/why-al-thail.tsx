import { Container } from "./ui";
import { WHY } from "@/lib/home";

/**
 * "Why Al Thail" reasons grid, on the About Us page. Transparent: it sits on
 * the shared fixed photo behind Vision, Mission & Values (see about/page.tsx).
 */
export function WhyAlThail() {
  return (
    <section className="relative py-16 text-white sm:py-20">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="an-why-h">Why Al Thail</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="rounded-card border border-white/30 bg-black/35 p-6">
              <h3 className="text-sm font-extrabold uppercase tracking-[0.05em] text-white">
                {w.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white">{w.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
