import { Container, Eyebrow } from "./ui";

/**
 * "Our Commitment" statement card — originally part of the homepage's
 * Our Presence/Our Commitment row, moved to the About Us page on its own.
 */
export function OurCommitment() {
  return (
    <section className="pb-14 sm:pb-20">
      <Container>
        <div className="rounded-card bg-green-soft p-8 sm:p-12">
          <Eyebrow>Our Commitment</Eyebrow>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
            We are committed to building a sustainable future through responsible
            recycling, innovation and environmental stewardship.
          </p>
          <p className="mt-4 text-3xl font-extrabold uppercase leading-none tracking-tight text-green sm:text-4xl">
            From Scrap
            <br />
            to Sky.
          </p>
        </div>
      </Container>
    </section>
  );
}
