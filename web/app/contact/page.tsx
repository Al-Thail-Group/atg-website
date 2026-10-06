import type { Metadata } from "next";
import Image from "next/image";
import { PAGE_MAP } from "@/lib/pages";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { Container } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { ScrollLayer } from "../about/scroll-layer";
import "../about/about.css";

/**
 * /contact: About-style page with a working enquiry form (components/
 * contact-form.tsx -> app/api/contact/route.ts -> email via Resend).
 */

const page = PAGE_MAP["contact"];

export const metadata: Metadata = {
  title: page.h1,
  description: page.lead,
};

export default function ContactPage() {
  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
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
            className="an-hero an-hero--top an-hero--compact relative overflow-hidden text-black"
          >
            <div className="an-wrap relative">
              <TwoToneH1 text={page.h1} />
            </div>
          </section>

          <section
            data-an-chapter
            aria-label="Send us a message"
            className="relative py-16 text-black sm:py-20"
          >
            <Container>
              <h2 className="mb-10 text-xl font-extrabold uppercase tracking-[0.14em] text-green sm:text-2xl">
                Send us a message
              </h2>
              <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
                <ContactForm />
              </div>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}
