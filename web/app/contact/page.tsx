import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP } from "@/lib/pages";
import { Container } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { MATERIALS, PRODUCTS } from "@/lib/home";
import { DISMANTLING } from "@/lib/dismantling";
import { CTAS } from "@/lib/site";
import { ScrollLayer } from "../about/scroll-layer";
import "../about/about.css";

/**
 * /contact: About-style page with a working enquiry form (components/
 * contact-form.tsx -> app/api/contact/route.ts -> email via Resend).
 */

const page = PAGE_MAP["contact"];

export const metadata: Metadata = {
  title: "Contact Al Thail Group — Sell Scrap Metal or Buy Recycled Metal in Oman",
  description:
    "Sell scrap metal in Oman or buy copper, aluminium, lead, brass and zinc ingots. Contact Al Thail Group, scrap metal dealers and metal recycling company in Oman, for scrap buying, metal sales and industrial dismantling projects.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { intent } = await searchParams;
  // Arrived from "Sell Your Scrap" / "Buy Our Product": the left column lists what we buy / what we make.
  const mode = intent === "sell" ? "sell" : intent === "buy" ? "buy" : intent === "project" ? "project" : intent === "dismantle" ? "dismantle" : "general";
  const list = mode === "sell" ? { title: "Materials We Buy", items: MATERIALS } : mode === "buy" ? { title: "Buy Our Products", items: PRODUCTS.map((p) => p.title) } : mode === "project" ? { title: "Project Scope", lead: DISMANTLING.scope.lead, items: DISMANTLING.scope.items.slice(0, 6) } : mode === "dismantle" ? { title: "Dismantling Scope", lead: DISMANTLING.scope.lead, items: DISMANTLING.scope.items.slice(0, 10) } : null;

  // Heading follows the button the visitor came from.
  const heading = mode === "sell" ? CTAS.sell.label : mode === "buy" ? CTAS.buy.label : mode === "project" ? "Start a Project" : mode === "dismantle" ? CTAS.dismantle.label : "Contact Us";

  return (
    <>
      <ScrollLayer />
      <div className="an-root an-contact" data-about-new>
        <div className="an-fixedbg">
          <div aria-hidden className="an-fixedbg__clip">
            <div className="an-fixedbg__pin">
              <Image
                src="/backgrounds/vision-mission-values.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="an-onimg__scrim" />
            </div>
          </div>

          <section
            data-an-chapter
            data-sc-act="flow"
            className="an-hero an-hero--top an-hero--compact an-hero--tight relative overflow-hidden text-black"
          >
            <div className={mode === "general" ? "relative grid w-full gap-6 px-3 text-center lg:grid-cols-[2fr_1fr] lg:gap-10" : "an-wrap relative text-center"}>
              {/* Contact Us is centred over the form column (same grid as the form below). */}
              <h1 className={`an-h1 mx-auto ${list ? "max-lg:sr-only" : ""}`}>{heading}</h1>
            </div>
          </section>

          <section
            data-an-chapter
            aria-label="Send us a message"
            className="relative py-6 text-black sm:py-8"
          >
            <Container>
              <div className={`grid gap-6 lg:gap-10 ${list ? "lg:grid-cols-[1fr_2fr]" : "lg:grid-cols-[2fr_1fr]"}`}>
                {list ? (
                  <aside className="lg:pr-6">
                    <h3 className="mb-4 text-center text-lg font-extrabold uppercase tracking-[0.1em] text-black lg:text-left">{list.title}</h3>
                    {"lead" in list ? <p className="mb-4 text-base font-semibold text-black">{list.lead}</p> : null}
                    <ul className="text-base font-semibold text-black max-lg:columns-2 max-lg:gap-x-4 lg:space-y-2">
                      {list.items.map((it) => (
                        <li key={it} className="flex gap-2 max-lg:mb-2 max-lg:break-inside-avoid">
                          <span aria-hidden className="text-green">✓</span>
                          {it}
                        </li>
                      ))}
                    </ul>
                  </aside>
                ) : null}
                {!list ? (
                  <aside className="lg:order-2 lg:self-center lg:pl-6">
                    <h3 className="text-2xl font-extrabold leading-tight text-black sm:text-3xl">Write to us for any enquiry</h3>
                    <p className="mt-3 max-w-sm text-lg font-semibold leading-relaxed text-black">
                      Tell us what you need and our team will get back to you shortly.
                    </p>
                  </aside>
                ) : null}
                <ContactForm defaultSubject={mode === "sell" ? "Sell Scrap" : mode === "buy" ? "Buy Products" : mode === "project" ? "Start Project" : mode === "dismantle" ? "Dismantling Request" : ""} />
              </div>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}
