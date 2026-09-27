"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Container, Eyebrow } from "@/components/ui";
import { CIRCULAR_ECONOMY_STAGES } from "@/lib/home";

const CircularEconomyScene = dynamic(() => import("./CircularEconomyScene"), {
  ssr: false,
});

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

const STAGE_COUNT = CIRCULAR_ECONOMY_STAGES.length;
const SCROLL_DISTANCE = STAGE_COUNT * 480; // px of scroll to cycle all 6 stages

export function CircularEconomySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);

  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Mount/unmount the WebGL canvas only while the section is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pin the section and drive scroll progress; runs regardless of reduced
  // motion (the label panel must keep syncing) — only the 3D rotation/camera
  // motion inside the canvas is gated by `reducedMotion`.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let trigger: { kill: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [{ default: gsap }, { default: ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      trigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: `+=${SCROLL_DISTANCE}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const idx = Math.min(
            STAGE_COUNT - 1,
            Math.floor(self.progress * STAGE_COUNT)
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    })();

    return () => {
      cancelled = true;
      trigger?.kill();
    };
  }, []);

  const stage = CIRCULAR_ECONOMY_STAGES[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="border-b border-line bg-surface py-16 lg:py-24"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-lg min-h-[380px] lg:min-h-[520px]">
          {inView && (
            <CircularEconomyScene
              progressRef={progressRef}
              activeIndex={activeIndex}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          )}
        </div>
        <div>
          <Eyebrow>Circular Economy</Eyebrow>
          <h2 className="text-3xl font-extrabold uppercase leading-tight text-ink sm:text-4xl">
            <span
              key={stage.id}
              className="inline-block text-green-bright transition-opacity duration-500"
            >
              {stage.label}
            </span>
          </h2>
          <p
            key={`${stage.id}-desc`}
            className="mt-4 max-w-md text-lg font-semibold leading-relaxed text-ink-soft transition-opacity duration-500"
          >
            {stage.description}
          </p>
          <div className="mt-6 flex gap-2">
            {CIRCULAR_ECONOMY_STAGES.map((s, i) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex ? "w-8 bg-green-bright" : "w-3 bg-green-line"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
