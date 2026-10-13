import Link from "next/link";
import Image from "next/image";
import { Container, Eyebrow, Button, DataPending } from "@/components/ui";
import { CircularDiagram } from "./circular-diagram";
import { CircularEconomyDiagram } from "./circular-economy-diagram";
import { CountUpValue } from "./count-up";
import { CTAS } from "@/lib/site";
import {
  HERO,
  METRICS,
  PILLARS,
  type MetricIcon,
} from "@/lib/home";
import {
  LeafIcon,
  PinIcon,
  GlobeIcon,
  BriefcaseIcon,
  RecycleIcon,
  BarChartIcon,
  UsersIcon,
  GridIcon,
} from "@/components/icons";

const METRIC_ICONS: Record<MetricIcon, typeof LeafIcon> = {
  leaf: LeafIcon,
  pin: PinIcon,
  globe: GlobeIcon,
  briefcase: BriefcaseIcon,
  recycle: RecycleIcon,
  "bar-chart": BarChartIcon,
  users: UsersIcon,
  grid: GridIcon,
};

/* ------------------------------------------------------------------ HERO */
export function Hero() {
  return (
    <section id="home-hero" className="relative flex min-h-svh flex-col justify-start overflow-hidden sm:justify-end desk:justify-center border-b border-line bg-surface">
      {/* sizes is wider than the screen on phones: the photo is cover-cropped and drawn much wider than the viewport. */}
      <Image src="/hero/main-bg.png" alt="" fill priority sizes="(min-width: 1024px) 100vw, 260vw" className="object-cover object-[64%_50%] desk:object-center" />
      {/* Very light black fade (5% to 1%) over the photo; hero text keeps its original colours. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/5 to-black/[0.01]" />
      <Container className="relative grid w-full grid-cols-1 items-center gap-12 pb-16 pt-[128px] sm:pb-5 desk:grid-cols-[1.3fr_0.7fr] desk:pb-24 desk:pt-[193px]">
        <div className="min-w-0">
          <div className="relative">
            {/* 50% white wash behind the headline block only, feathered at the edges; taller on phone and tablet so it also sits under the eyebrow line, with a mask on tablets that softens its top, bottom and right edges and keeps it full strength under the left side of the text. */}
            <div className="pointer-events-none absolute -inset-x-10 -inset-y-16 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.5)_58%,transparent_85%)] desk:-inset-y-8 desk:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.5)_45%,transparent_75%)] sm:[mask-composite:intersect] sm:[mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_75%,transparent),linear-gradient(to_right,#000,#000_82%,transparent)] desk:[mask-image:none]" />
            <div className="relative">
  <h2 className="mb-3 text-[14px] font-black uppercase tracking-[0.14em] text-green sm:text-[18px] md:text-[clamp(1.5rem,2.7vw,2rem)] desk:text-[18px]">
                {HERO.eyebrow}
              </h2>
              <h1 className="max-w-4xl text-[1.65rem] font-extrabold uppercase leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-[clamp(3rem,6.2vw,4.5rem)] desk:text-5xl">
                {HERO.h1Lead}{" "}
                <span className="text-green-bright">{HERO.h1Accent}</span>
              </h1>
              <p className="mt-5 hidden max-w-xl text-base font-semibold leading-relaxed text-[#22241f] desk:block">
                {HERO.paragraph}
              </p>
            </div>
          </div>
          <div className="-mb-6 mt-2 hidden flex-nowrap gap-3 overflow-x-auto py-6 desk:flex">
            <Button href={CTAS.sell.href} className="shrink-0">
              {CTAS.sell.label}
            </Button>
            <Button href={CTAS.buy.href} className="shrink-0">
              {CTAS.buy.label}
            </Button>
            <Button href={CTAS.projects.href} className="shrink-0">
              {CTAS.projects.label}
            </Button>
          </div>
        </div>
        <div className="mx-auto hidden w-full max-w-sm desk:block">
          <CircularDiagram className="w-full" />
        </div>
      </Container>
      {/* Phone and tablet: green buttons at the bottom of the hero, below the text. Desktop uses the row inside the text column. */}
      <Container className="relative mt-auto pb-10 sm:mt-0 desk:hidden">
        <div className="flex gap-2 sm:gap-3 md:gap-[clamp(1rem,2vw,1.5rem)]">
          <Link href={CTAS.sell.href} className="btn-gradient btn-hover-glow text-white inline-flex items-center rounded-md px-3 py-3 text-[12px] font-bold uppercase tracking-[0.04em] transition-all duration-500 ease-out sm:px-5 sm:text-sm sm:tracking-[0.06em] md:px-[clamp(2rem,4vw,3rem)] md:py-[clamp(1rem,1.8vw,1.5rem)] md:text-[clamp(1.1rem,2.2vw,1.5rem)]">
            {CTAS.sell.label}
          </Link>
          <Link href={CTAS.buy.href} className="btn-gradient btn-hover-glow text-white inline-flex items-center rounded-md px-3 py-3 text-[12px] font-bold uppercase tracking-[0.04em] transition-all duration-500 ease-out sm:px-5 sm:text-sm sm:tracking-[0.06em] md:px-[clamp(2rem,4vw,3rem)] md:py-[clamp(1rem,1.8vw,1.5rem)] md:text-[clamp(1.1rem,2.2vw,1.5rem)]">
            {CTAS.buy.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------- STAT BAR */
export function StatBar() {
  return (
    <section className="bg-bg py-10">
      <Container>
        <div className="grid grid-cols-2 divide-y divide-line rounded-card border border-line bg-surface sm:grid-cols-4 sm:divide-y-0 lg:grid-cols-8">
          {METRICS.map((m) => {
            const Icon = METRIC_ICONS[m.icon];
            return (
              <div
                key={m.label}
                className="flex flex-col items-center gap-1 border-line p-5 text-center sm:border-r last:sm:border-r-0"
              >
                <Icon className="mb-1 size-8 text-green" />
                {m.pending ? (
                  <DataPending />
                ) : (
                  <CountUpValue value={m.value} className="tnum text-3xl font-extrabold text-green" />
                )}
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-soft">
                  {m.label}
                </span>
                {m.sub ? (
                  <span className="text-[11px] text-ink-mute">{m.sub}</span>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------------- PILLARS */
// Card photo per pillar, keyed by PILLARS[].number.
const PILLAR_IMAGES: Record<string, string> = {
  "01": "/pillars/industrial-dismantling-dg67-card.jpg",
  "03": "/pillars/casting-card.jpg",
  "02": "/pillars/scrap-trading.png",
};

export function Pillars() {
  return (
    <section className="pb-4 pt-16 sm:pb-8 sm:pt-20">
      <Container>
        <div className="mb-10 text-center">
          <Eyebrow size="2xl">Our Three Core Business Pillars</Eyebrow>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <Link
              key={p.number}
              href={p.href}
              className="btn-hover-glow flex flex-col rounded-card border border-line bg-surface p-5 transition-all duration-500 ease-out"
            >
              {PILLAR_IMAGES[p.number] ? (
                <div className="relative mb-4 aspect-video overflow-hidden rounded-md bg-surface-2">
                  <Image
                    src={PILLAR_IMAGES[p.number]}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <span className="text-sm font-extrabold text-green-bright">
                {p.number}
              </span>
              <h3 className="mt-3 text-lg font-extrabold uppercase leading-snug tracking-tight text-ink">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-green" aria-hidden>
                      ✓
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ----------------------------------------------------- CIRCULAR ECONOMY */
export function CircularStrip() {
  return (
    <section className="relative overflow-hidden bg-green-soft pb-16 pt-14 sm:pb-20">
      <Image src="/backgrounds/circular-economy-meadow.png" alt="" fill sizes="100vw" className="object-cover" />
      <Container className="relative text-center">
        <Eyebrow size="2xl" className="mb-0">Our Circular Economy</Eyebrow>
        <h2 className="mx-auto max-w-2xl text-2xl font-extrabold uppercase tracking-tight text-ink">
          Keeping materials in circulation.
        </h2>
        <div className="mx-auto mt-10 max-w-3xl">
          <CircularEconomyDiagram className="w-full" />
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------- MATERIALS */
export { MaterialsGrid } from "./materials-grid";

/* -------------------------------------------------------------- PRODUCTS */
export { ProductsProduced } from "./products-produced";
