import type { Metadata } from "next";
import { PAGE_MAP } from "@/lib/pages";
import { DISMANTLING as D } from "@/lib/dismantling";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../../about/scroll-layer";
import { HeroSlides } from "./hero-slides";
import { StoryPhoto } from "../../about/story-photo";
import { PresenceStrip } from "../../about/presence-strip";
import "../../about/about.css";

/**
 * /our-business/industrial-dismantling: same layout, type, spacing and scroll
 * effects as the About page (about.css, the scroll-craft ScrollLayer and the
 * pinned wipe strip), with the copy from the old site's dismantling page
 * (lib/dismantling.ts). Photos are empty placeholders for now.
 */

const SHOW_PROJECTS = false;
const SHOW_SOP = false;

const page = PAGE_MAP["our-business/industrial-dismantling"];

export const metadata: Metadata = {
  title: "Industrial Dismantling & Demolition Contractor in Oman & UAE",
  description:
    "Industrial dismantling contractor and demolition contractor in Oman: plant decommissioning, demolition, tank dismantling in Oman, factory clearance, and oilfield and refinery scrap removal, with industrial dismantling in the UAE, with material recovery and recycling.",
};

export default function IndustrialDismantlingPage() {
  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
        {/* Hero */}
        <section
          data-an-chapter
          data-sc-act="flow"
          className="an-hero an-hero--top an-hero--bottom an-hero--full relative overflow-hidden bg-bg"
        >
          <HeroSlides />
          <div className="an-wrap relative an-herofade an-onphoto max-sm:sr-only">
            <TwoToneH1 text={D.h1} accent="Demolition & Decommissioning" />
          </div>
        </section>

        {/* Overview: paragraphs fade and rise one after another. */}
        <section
          data-an-chapter
          aria-labelledby="dm-overview"
          className="an-whopin bg-bg"
        >
          <div className="an-whopin__stick py-20 sm:py-28">
            <div className="an-wrap an-split">
              <div>
                <h2
                  id="dm-overview"
                  className="an-h2"
                >
                  {D.overview.title}
                </h2>
                <div className="an-who-media an-zoomable">
                  <figure className="an-who-img" data-i="0">
                    <StoryPhoto
                      src="/pillars/industrial-dismantling-dg67.jpg"
                      onScroll
                      alt="A heavy-lift crane lifting an engine onto a low-loader truck at a dismantling site"
                    />
                  </figure>
                  <figure className="an-who-img" data-i="1">
                    <StoryPhoto
                      src="/pillars/industrial-dismantling-dg67.jpg"
                      onScroll
                      alt=""
                    />
                  </figure>
                </div>
              </div>
              <div className="an-col" data-sc-in data-sc-stagger="110">
                {[D.lead, ...D.overview.paragraphs].map((t) => (
                  <p key={t} className="an-p">
                    {t.split("**").map((part, i) =>
                      i % 2 ? (
                        <strong key={i} style={{ color: "var(--color-green)", fontWeight: 800 }}>
                          {part}
                        </strong>
                      ) : (
                        part
                      ),
                    )}
                  </p>
                ))}
                <blockquote className="an-callout">
                  {D.overview.callout}
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* About Al Thail Group: statements arrive one at a time */}
        <section
          data-an-chapter
          data-sc-act="flow"
          aria-labelledby="dm-about"
          className="bg-bg py-20 sm:py-28"
        >
          <div className="an-wrap an-split">
            <h2 id="dm-about" className="an-h2">
              {D.about.title}
            </h2>
            <div className="an-col">
              {D.about.paragraphs.map((p) => (
                <p key={p} className="an-p">
                  {p}
                </p>
              ))}
              <div data-sc-in data-sc-stagger="110">
                <ul className="an-bullets">
                  {D.about.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div data-sc-reveal="left" data-sc-reveal-at="0.18 0.36" className="an-reveal">
                <blockquote className="an-callout">{D.about.callout}</blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* One fixed backdrop for everything below; only the content scrolls. */}
        <div className="an-fixedbg">
          <div aria-hidden className="an-fixedbg__clip">
            <div className="an-fixedbg__pin">
              <div className="an-fixedbg__ph" />
            </div>
          </div>

          <section
            data-an-chapter
            data-sc-act="flow"
            aria-labelledby="dm-scope"
            className="an-light py-20 sm:py-28"
          >
            <div className="an-wrap">
              <h2 id="dm-scope" className="an-h2">
                {D.scope.title}
              </h2>
              <p className="an-p">{D.scope.lead}</p>
              <dl data-sc-in data-sc-stagger="80" className="an-values an-values--chips">
                {D.scope.items.map((it) => (
                  <div key={it} className="an-card">
                    <dt>{it}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section
            data-an-chapter
            data-sc-act="flow"
            aria-labelledby="dm-process"
            className="an-light pb-20 sm:pb-28"
          >
            <div className="an-wrap an-split">
              <h2 id="dm-process" className="an-h2">
                {D.process.title}
              </h2>
              <div data-sc-in data-sc-stagger="100" className="an-col">
                {D.process.paragraphs.map((p) => (
                  <p key={p} className="an-p">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* Standard Operating Procedure: hidden for now (content kept in lib/dismantling.ts). Set SHOW_SOP to true to restore. */}
          {SHOW_SOP ? (
            <PresenceStrip
              title={D.sop.title}
              headingId="dm-sop"
              items={D.sop.steps.map((s) => ({ title: s.title, text: s.text }))}
            />
          ) : null}

          {/* Projects Completed: hidden for now (content kept in lib/dismantling.ts). Set SHOW_PROJECTS to true to restore. */}
          {SHOW_PROJECTS ? (
            <section
              data-an-chapter
              data-sc-act="flow"
              aria-labelledby="dm-projects"
              className="an-light py-20 sm:py-28"
            >
              <div className="an-wrap an-split">
                <div>
                  <h2 id="dm-projects" className="an-h2">
                    {D.projects.title}
                  </h2>
                  <p className="an-p">{D.projects.lead}</p>
                </div>
                <dl className="an-col an-rules">
                  {D.projects.items.map((it, i) => (
                    <div key={`${it.client}-${i}`} className="an-rule">
                      <span
                        aria-hidden
                        className="an-rule__line"
                        data-sc-reveal="right"
                        data-sc-reveal-at={`${0.1 + (i % 6) * 0.03} ${0.28 + (i % 6) * 0.03}`}
                      />
                      <dt>
                        {it.client}
                        <span className="an-badge">{it.country}</span>
                      </dt>
                      {it.work ? <dd>{it.work}</dd> : null}
                    </div>
                  ))}
                </dl>
              </div>
            </section>
  
          ) : null}

          <section
            data-an-chapter
            data-sc-act="flow"
            aria-labelledby="dm-hse"
            className="an-light pb-20 sm:pb-28"
          >
            <div className="an-wrap">
              <h2 id="dm-hse" className="an-h2">
                {D.hse.title}
              </h2>
              <p className="an-p">{D.hse.lead}</p>
              <dl data-sc-in data-sc-stagger="80" className="an-values">
                {D.hse.items.map((it) => (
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
            aria-labelledby="dm-guarantee"
            className="an-light pb-20 sm:pb-28"
          >
            <div className="an-wrap an-split">
              <h2 id="dm-guarantee" className="an-h2">
                {D.guarantee.title}
              </h2>
              <div className="an-col">
                {D.guarantee.paragraphs.map((p) => (
                  <p key={p} className="an-p">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
