import Link from "next/link";
import { Container, Eyebrow, Button, DataPending, VerifyFlag } from "@/components/ui";
import { CircularDiagram } from "./circular-diagram";
import { CircularEconomyDiagram } from "./circular-economy-diagram";
import PresenceMap from "./presence-map-loader";
import { CountUpValue } from "./count-up";
import { CTAS } from "@/lib/site";
import {
  HERO,
  METRICS,
  PILLARS,
  MATERIALS,
  PRODUCTS,
  FACILITIES,
  WHY,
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
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-[1.3fr_0.7fr] lg:py-24">
        <div>
          <h2 className="mb-4 text-[20px] font-black uppercase tracking-[0.14em] text-green sm:text-[22px]">
            {HERO.eyebrow}
          </h2>
          <h1 className="max-w-4xl text-4xl font-extrabold uppercase leading-[1.03] tracking-tight text-ink sm:text-5xl">
            {HERO.h1Lead}{" "}
            <span className="text-green-bright">{HERO.h1Accent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg font-semibold leading-relaxed text-ink-soft">
            {HERO.paragraph}
          </p>
          <div className="-mb-6 mt-2 flex flex-nowrap gap-3 overflow-x-auto py-6">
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
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.1em] text-ink-mute">
            {HERO.micro}
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <CircularDiagram className="w-full" />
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
export function Pillars() {
  return (
    <section className="py-16 sm:py-20">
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
    <section className="bg-green-soft py-16 sm:py-20">
      <Container className="text-center">
        <Eyebrow size="2xl">Our Circular Economy</Eyebrow>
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
export function MaterialsGrid() {
  return (
    <section className="border-y border-line bg-surface py-16 sm:py-20">
      <Container>
        <div className="mb-8 text-center">
          <Eyebrow size="2xl">Materials We Buy</Eyebrow>
          <p className="mx-auto max-w-2xl text-ink-soft">
            We purchase approved ferrous and non-ferrous scrap from industrial,
            commercial and other approved sources.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {MATERIALS.map((m) => (
            <Link
              key={m}
              href="/materials-we-buy"
              className="rounded-lg border border-line bg-bg px-4 py-5 text-center text-sm font-semibold text-ink-soft transition-colors hover:border-green hover:text-green"
            >
              {m}
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button href={CTAS.sell.href}>{CTAS.sell.label}</Button>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------- PRODUCTS */
export function ProductsProduced() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mb-8 text-center">
          <Eyebrow size="2xl">Products We Produce</Eyebrow>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCTS.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="btn-hover-glow flex flex-col rounded-card border border-line bg-surface p-5 transition-all duration-500 ease-out"
            >
              <div className="mb-4 h-24 rounded-md bg-surface-2" aria-hidden />
              <h3 className="text-sm font-extrabold uppercase leading-snug tracking-tight text-ink">
                {p.title}
              </h3>
              {p.future ? (
                <p className="mt-2">
                  <VerifyFlag>Expected 2027</VerifyFlag>
                </p>
              ) : null}
              <ul className="mt-3 space-y-1 text-xs text-ink-soft">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-1.5">
                    <span className="text-green" aria-hidden>
                      ✓
                    </span>
                    {it}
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

/* -------------------------------------------------------------- PRESENCE */
export function PresenceRow() {
  return (
    <section className="border-y border-line bg-surface py-16 sm:py-20">
      <Container className="grid gap-8 lg:grid-cols-4">
        <div>
          <Eyebrow>Our Facilities</Eyebrow>
          <ul className="space-y-2 text-sm">
            {FACILITIES.map((f) => (
              <li key={f.href}>
                <Link href={f.href} className="font-semibold text-ink-soft hover:text-green">
                  {f.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/facilities"
            className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.05em] text-green"
          >
            View all facilities &rarr;
          </Link>
        </div>

        <div>
          <Eyebrow>Featured Project</Eyebrow>
          <p className="font-extrabold uppercase leading-snug tracking-tight text-ink">
            Industrial Plant Decommissioning Project
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Complete dismantling, material recovery and site-clearance solution.
          </p>
          <p className="mt-2">
            <VerifyFlag>Oman · Oil &amp; Gas — verification required</VerifyFlag>
          </p>
          <Link
            href="/projects"
            className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.05em] text-green"
          >
            View all projects &rarr;
          </Link>
        </div>

        <div>
          <Eyebrow>Our Presence</Eyebrow>
          <div className="h-40 overflow-hidden rounded-card border border-line">
            <PresenceMap />
          </div>
        </div>

        <div className="rounded-card bg-green-soft p-6">
          <Eyebrow>Our Commitment</Eyebrow>
          <p className="text-sm text-ink-soft">
            We are committed to building a sustainable future through responsible
            recycling, innovation and environmental stewardship.
          </p>
          <p className="mt-4 text-2xl font-extrabold uppercase leading-none tracking-tight text-green">
            From Scrap
            <br />
            to Sky.
          </p>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- SAMAIL */
export function SamailFeature() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 rounded-card border border-green-line bg-green-900 p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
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
          <Button href="/facilities/samail-2027" variant="solid-light">
            Discover Samail 2027
          </Button>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ WHY / ESG */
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
