import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP, type OutlineSection } from "@/lib/pages";
import { CtaBand } from "@/components/cta-band";
import { OurCommitment } from "@/components/our-commitment";
import { WhyAlThail } from "@/components/why-al-thail";
import { ScrollLayer } from "./scroll-layer";
import { StoryPhoto } from "./story-photo";
import "./about.css";

/**
 * /about — scroll-driven About Us, built on the scroll-craft engine.
 *
 * Every word comes from PAGE_MAP["about"] in lib/pages.ts (no second copy of
 * the text). The page is complete server-rendered HTML; ScrollLayer only adds
 * motion on top. (The generic walkthrough route skips "about": see
 * app/[...slug]/page.tsx.)
 */

export const metadata: Metadata = {
  title: PAGE_MAP["about"].h1,
  description: PAGE_MAP["about"].lead,
};

// Only change to the copy: the numeric "01 · " prefixes on the pillar labels.
/**
 * Typewriter window: the text types out letter by letter between scroll
 * progress `from` and `end` of its chapter (0 = chapter enters at the bottom of
 * the screen, 1 = it has left at the top), and un-types when scrolling back.
 */
const typeWindow = (from: number, end: number) => `${from.toFixed(3)} ${end.toFixed(3)}`;

// One photo per timeline stage, in order (public/story/story-1..7.jpg).
const STORY_ALTS = [
  "A collector standing beside a pickup piled high with scrap metal, with mountains behind",
  "Workers weighing scrap at a yard while a crane lifts a baled load onto a truck",
  "Scrap vehicles feeding a shredder inside a large industrial hall",
  "A demolition excavator dismantling an industrial plant while engineers look on",
  "A worker scanning a bale of copper wire beside stacks of baled metal",
  "Molten metal poured in a foundry, with rows of cast ingots in the foreground",
  "Aerial view of an industrial processing complex with mountains and sea beyond",
];

const stripNumber = (s: string) => s.replace(/^\d+ · /, "");

function Prose({ s }: { s: OutlineSection }) {
  return (
    <>
      {s.paragraphs?.map((p) => (
        <p key={p} className="an-p">
          {p}
        </p>
      ))}
    </>
  );
}

function Bullets({ s }: { s: OutlineSection }) {
  if (!s.bullets) return null;
  return (
    <ul className="an-bullets">
      {s.bullets.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

function Callout({ s }: { s: OutlineSection }) {
  if (!s.callout) return null;
  return <blockquote className="an-callout">{s.callout}</blockquote>;
}

export default function AboutPage() {
  const page = PAGE_MAP["about"];
  const [who, stand, story, vmv, pillars, presence, leadership, esg, partner, group, philosophy] =
    page.sections;
  const [h1Lead, h1Accent] =
    page.h1Accent && page.h1.endsWith(page.h1Accent)
      ? [page.h1.slice(0, -page.h1Accent.length).trimEnd(), page.h1Accent]
      : [page.h1, ""];
  const vmvStatements = (vmv.items ?? []).slice(0, 2);
  const vmvValues = (vmv.items ?? []).slice(2);

  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
        {/* ACT 1 — arrival: title page on paper, nothing moves but the rail */}
        <section
          data-an-chapter
          data-sc-act="flow"
          className="an-hero relative overflow-hidden bg-bg"
        >
          <Image
            src="/backgrounds/about-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="an-hero__img"
          />
          <div aria-hidden className="an-hero__wash" />
          <div className="an-wrap relative">
            <p className="an-eyebrow">{page.eyebrow}</p>
            <h1 className="an-h1">
              {h1Lead}
              {h1Accent ? (
                <>
                  {" "}
                  <span className="text-green-bright">{h1Accent}</span>
                </>
              ) : null}
            </h1>
            <p className="an-lead">{page.lead}</p>
          </div>
        </section>

        {/* Who we are: pinned while its text types out, then released. */}
        <section
          data-an-chapter
          data-an-typepin
          aria-labelledby="an-who"
          className="an-whopin bg-bg"
        >
          <div className="an-whopin__stick py-20 sm:py-28">
            <div className="an-wrap an-split">
              <div>
                <h2
                  id="an-who"
                  className="an-h2"
                  data-an-type={typeWindow(0.04, 0.1)}
                  data-an-type-pin={typeWindow(0, 0.03)}
                >
                  {who.title}
                </h2>
                <div className="an-who-media">
                  <figure className="an-who-img" data-i="0">
                    <StoryPhoto
                      src="/who/who-1.jpg"
                      onScroll
                      alt="A worker in a hard hat and hi-vis vest inspecting copper wire at a scrap yard, with a loader behind"
                    />
                  </figure>
                  <figure className="an-who-img" data-i="1">
                    <StoryPhoto
                      src="/who/who-2.jpg"
                      onScroll
                      alt="Molten metal poured in a foundry hall, with rows of cast ingots in the foreground"
                    />
                  </figure>
                </div>
              </div>
              <div className="an-col">
                {who.paragraphs?.map((t, i) => (
                  <p
                    key={t}
                    className="an-p"
                    data-an-type={typeWindow(0.1 + i * 0.17, 0.27 + i * 0.17)}
                    data-an-type-pin={typeWindow(0.03 + i * 0.24, 0.27 + i * 0.24)}
                  >
                    {t}
                  </p>
                ))}
                {who.callout ? (
                  <blockquote
                    className="an-callout"
                    data-an-type={typeWindow(0.61, 0.7)}
                    data-an-type-pin={typeWindow(0.75, 0.9)}
                  >
                    {who.callout}
                  </blockquote>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* ACT 2 — stand: short statements arrive one at a time */}
        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="an-stand"
          className="bg-bg py-20 sm:py-28"
        >
          <div className="an-wrap an-split">
            <h2 id="an-stand" className="an-h2">
              {stand.title}
            </h2>
            <div className="an-col">
              <div data-sc-in data-sc-stagger="110">
                <Bullets s={stand} />
              </div>
              <div
                data-sc-reveal="left"
                data-sc-reveal-at="0.18 0.36"
                className="an-reveal"
              >
                <Callout s={stand} />
              </div>
            </div>
          </div>
        </section>

        {/* ACT 3 — story (the peak): pinned, the line drawn from 1998 to today */}
        <section
          id="an-story-section"
          data-an-chapter
          data-an-pin="story"
          data-sc-act="pin"
          data-sc-span="1.75"
          aria-labelledby="an-story"
          className="an-story bg-surface"
        >
          <div data-sc-stage className="an-stage">
            <div className="an-wrap an-stage__inner">
              <div className="an-story-head">
                <h2 id="an-story" className="an-h2">
                  {story.title.split(" — ")[0]}
                </h2>
                <Prose s={story} />
              </div>
              <div className="an-shots">
                {story.items?.map((it, i) => (
                  <figure key={it.label} className="an-shot" data-an-stage>
                    <div className="an-shot__media">
                      <StoryPhoto src={`/story/story-${i + 1}.jpg`} alt={STORY_ALTS[i] ?? ""} />
                    </div>
                    <figcaption className="an-shot__cap">
                      <h3 className="an-shot__h">{it.label}</h3>
                      <p className="an-shot__p">{it.text}</p>
                    </figcaption>
                  </figure>
                ))}
                <div aria-hidden className="an-shots__dots">
                  {story.items?.map((it) => (
                    <span key={it.label} data-an-dot />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT 4 — foundations: hard change of ground, even columns */}
        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="an-vmv"
          className="bg-green-soft py-20 sm:py-28"
        >
          <div className="an-wrap">
            <h2 id="an-vmv" className="an-h2">
              {vmv.title}
            </h2>
            <div className="an-statements">
              {vmvStatements.map((it, i) => (
                <div
                  key={it.label}
                  data-sc-reveal="up"
                  data-sc-reveal-at={i === 0 ? "0.12 0.28" : "0.16 0.32"}
                >
                  <h3 className="an-label">{it.label}</h3>
                  <p className="an-statement">{it.text}</p>
                </div>
              ))}
            </div>
            <dl data-sc-in data-sc-stagger="80" className="an-values">
              {vmvValues.map((it) => (
                <div key={it.label} className="an-card">
                  <dt>{it.label}</dt>
                  <dd>{it.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="an-pillars"
          className="bg-bg py-20 sm:py-28"
        >
          <div className="an-wrap an-split an-split--sticky">
            <div className="an-sticky">
              <h2 id="an-pillars" className="an-h2">
                {pillars.title}
              </h2>
              <Prose s={pillars} />
            </div>
            <div data-sc-in data-sc-stagger="120" className="an-col">
              {pillars.items?.map((it) => (
                <div key={it.label} className="an-pillar">
                  <h3>{stripNumber(it.label)}</h3>
                  <p>{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Existing component, unchanged, normal flow */}
        <WhyAlThail />

        {/* ACT 5 — trust: ordinary reading flow */}
        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="an-presence"
          className="relative overflow-hidden bg-bg py-20 sm:py-28"
        >
          <div className="an-wrap an-split relative">
            <h2 id="an-presence" className="an-h2">
              {presence.title}
            </h2>
            <div data-sc-in data-sc-stagger="100" className="an-col">
              <Prose s={presence} />
            </div>
          </div>
        </section>

        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="an-leadership"
          className="bg-surface py-20 sm:py-28"
        >
          <div className="an-wrap an-split">
            <h2 id="an-leadership" className="an-h2">
              {leadership.title}
            </h2>
            <div className="an-col">
              {leadership.paragraphs?.map((p, i) => (
                <blockquote
                  key={p}
                  data-sc-reveal="up"
                  data-sc-reveal-at={i === 0 ? "0.12 0.3" : "0.18 0.36"}
                  className="an-quote"
                >
                  {p}
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="an-esg"
          className="bg-bg pb-10 pt-20 sm:pb-14 sm:pt-28"
        >
          <div className="an-wrap">
            <h2 id="an-esg" className="an-h2">
              {esg.title}
            </h2>
            <Prose s={esg} />
            <dl data-sc-in data-sc-stagger="120" className="an-esg">
              {esg.items?.map((it) => (
                <div key={it.label} className="an-card">
                  <dt>{it.label}</dt>
                  <dd>{it.text}</dd>
                </div>
              ))}
            </dl>
            <Callout s={esg} />
          </div>
        </section>

        {/* Existing component, unchanged, normal flow */}
        <OurCommitment />

        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="an-partner"
          className="bg-surface py-20 sm:py-28"
        >
          <div className="an-wrap an-split">
            <h2 id="an-partner" className="an-h2">
              {partner.title}
            </h2>
            <dl className="an-col an-rules">
              {partner.items?.map((it, i) => (
                <div key={it.label} className="an-rule">
                  <span
                    aria-hidden
                    className="an-rule__line"
                    data-sc-reveal="right"
                    data-sc-reveal-at={`${0.1 + i * 0.03} ${0.28 + i * 0.03}`}
                  />
                  <dt>{it.label}</dt>
                  <dd>{it.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Authored silence: plain flow, no effect, the quiet before the close */}
        <section
          data-an-chapter
          aria-labelledby="an-group"
          className="bg-bg py-20 sm:py-28"
        >
          <div className="an-wrap an-split">
            <h2 id="an-group" className="an-h2">
              {group.title}
            </h2>
            <div className="an-col">
              <Prose s={group} />
              <Bullets s={group} />
            </div>
          </div>
        </section>

        {/* ACT 6 — close: pinned, the lines accumulate, the line goes straight */}
        <section
          id="an-close-section"
          data-an-chapter
          data-an-pin="close"
          data-sc-act="pin"
          data-sc-span="3"
          aria-labelledby="an-close"
          className="an-dark bg-green-900 text-white"
        >
          <div data-sc-stage className="an-stage">
            <div className="an-wrap an-stage__inner">
              <h2 id="an-close" className="an-h2 an-h2--light">
                {philosophy.title}
              </h2>
              <ul className="an-philosophy">
                {philosophy.bullets?.map((b) => (
                  <li key={b} className="an-row" data-an-row>
                    {b}
                  </li>
                ))}
              </ul>
              {philosophy.callout ? (
                <blockquote className="an-callout an-callout--light an-row" data-an-row data-an-last>
                  {philosophy.callout}
                </blockquote>
              ) : null}
            </div>
          </div>
        </section>
      </div>

      <CtaBand
        heading="One industrial ecosystem. Multiple paths to value."
        ctas={page.ctas}
      />
    </>
  );
}
