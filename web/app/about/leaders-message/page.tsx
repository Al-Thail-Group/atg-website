import type { Metadata } from "next";
import Image from "next/image";
import { TEAM } from "@/lib/team";
import { ScrollLayer } from "../scroll-layer";
import "../about.css";

const CHAIRMAN_MESSAGE = [
  "Since our humble beginning in 1998, Al Thail Group’s focus has been providing customers with the highest quality of service, be it Selling or Buying. Our relationship with our customers does not end with mere sales transaction, it only begins there. Today companies are aggressively competing one another to provide the best product to its customers, however we go a step further to ensure that they get the highest standards of services. We are also committed to our Corporate social responsibility to the society at large we live in.",
  "We value and cherish the ‘Relationship of Trust’ with all our Business Associates, customers, counterparts, Governmental authorities as well as our valuable Employees. We believe in adopting fair means, ethical practices & moral values, following highest standards of professional ethics and Integrity in our Business dealings. This has stood us in good stead in our growth.",
];

const CEO_MESSAGE = [
  "Al Thail began its humble journey with a single Trading Division. Al Thail Group is in the business of Trading in Ferrous and Nonferrous scraps for well over 25 years in Sultanate of Oman and UAE. Now we have built up an empire with 17 companies in the group operating in 3 countries.",
  "Over the years the group metamorphosed into a major player in Oman’s industry sector, actively integrated with the economic progress of the Sultanate, with multiple businesses encompassing metal scrap trading & processing, Manufacturing & Recycling of Ferrous and Non-Ferrous metals, Transportation and logistics, construction with dismantling and decommissioning of commercial and industrial structures.",
  "As a CEO I am glad that we could think differently and take up challenges with more enthusiasm. Our strong pillars are our team members with expertise in all fields and hard work remains the mantra behind our success.",
  "As a part of our vision, hopefully we will expand our activities in all GCC countries very shortly with all facilities.",
];

const COO_MESSAGE = [
  "As a COO I am overwhelmed by the successful journey of our group. Al Thail carefully crafted its journey from single trading segment to the diversified business verticals. We always understand the intricacy of each business vertical and focus to collaborate to our existing one with better potential.",
  "I am proud that sustainability became an integral part of our vision where Sustainability always starts with individual to institution. Al Thail Group is striving at its best level to contribute to the sustainability and circular economy with its vision of recreation and recycling.",
  "As a part of our vision, we are still reinventing recreation and recycling. We proudly launched our first recycling initiative “Used Lead Acid Battery recycling plant” in Sohar, Oman by targeting the scientific management of hazardous waste. Our Research and Development is still expanding and covers the various segments of waste management and recycling of Ferrous and Non-Ferrous metals in a sustainable way.",
  "Being a human being, being a mother, we care, and we take the responsibility to cater to a sustainable and safer environment for our future generations. Thus, we always promise to save our mother nature and assure an efficient and responsible utilization of energy.",
  "Let us dream big and aim high to create a better earth for our future generations!",
];

/** Scroll-typed paragraphs: paragraph i of n types out in its own slice of the section's scroll. */
const typeWindow = (i: number, n: number) => {
  const slice = 0.62 / n;
  const from = 0.1 + i * slice;
  return `${from.toFixed(3)} ${(from + slice).toFixed(3)}`;
};

const FOUNDER_MESSAGE = [
  "Since inception in 1998, Al Thail Group has registered steady growth to the present level as an Independent, Self Reliant market leader.",
  "During the course of our long journey, we faced several challenges such as War in the Middle East, Global economic recession, Covid Pandemic etc; Despite all these challenges we registered steady growth in our business due to sheer dedication and hard work.",
  "We innovate and keep pace with the changing nature of the world. We continue to explore new opportunities and new avenues for business expansion.",
  "We are driven by the relentless pursuit of excellence through professionalism and dedicated services; we are focused on customer satisfaction; we are passionate about people around us and the quality of their lives. We are committed to our Business counterparts and nation building. As a corporate entity, we recognize our responsibility towards the environment we live in.",
  "While we are proud of our achievements, we look to the years ahead with an ambition to attain further excellence and reaching new heights. I express my gratitude to all our Customers, Counterparts, Regulatory authorities, Governmental authorities and last but not the least, our dedicated workforce and Managers for their contribution in our accomplishment.",
  "“From Scrap to Sky represents this journey — from the materials we recover today to the industrial value we can create tomorrow. We look forward to strengthening our capabilities in Oman, expanding our regional reach and building a more connected circular-economy ecosystem.”",
];

export const metadata: Metadata = {
  title: "Our Leaders Message — Leadership & Chairman's Message",
  description: "Leadership and the Chairman's message from Al Thail Group of Companies.",
};

export default function LeadersMessagePage() {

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
          <section data-an-chapter data-sc-act="flow"
            aria-labelledby="ot-title"
            className="an-light pb-20 pt-[calc(3rem+var(--hdr-h))] sm:pb-28 sm:pt-[calc(4rem+var(--hdr-h))]"
          >
            <div className="an-wrap an-split an-split--photo">
              <div className="an-photo-left">
                <h1 id="ot-title" className="an-h2">
                  {TEAM[0].name}
                  <span className="an-h1-role">{TEAM[0].role}</span>
                </h1>
                <figure className="mt-8 overflow-hidden rounded-card">
                  <Image
                    src="/team/chairman.jpg"
                    alt="The Chairman of Al Thail Group, seated at his desk"
                    width={1000}
                    height={671}
                    sizes="(min-width: 860px) 40vw, 90vw"
                    className="h-auto w-full transition-transform duration-500 ease-out hover:scale-105"
                    priority
                  />
                </figure>
              </div>
              <div className="an-col">
                {FOUNDER_MESSAGE.map((p, i, a) => (
                  <blockquote key={p} className="an-quote" data-an-type={typeWindow(i, a.length)}>
                    {p}
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          <section data-an-chapter data-sc-act="flow" aria-labelledby="ot-chairman" className="an-light pb-20 sm:pb-28">
            <div className="an-wrap an-split an-split--photo an-split--photo-r">
              <div className="an-photo-left">
                <h2 id="ot-chairman" className="an-h2">
                  {TEAM[1].name.replace(/^Mr\.\s*/, "")}
                  <span className="an-h1-role">{TEAM[1].role}</span>
                </h2>
                <figure className="mt-8 overflow-hidden rounded-card">
                  <Image
                    src="/team/chairman-oman.jpg"
                    alt="The Chairman, Mohammed Said Abdullah Al Siyabi, seated at his desk"
                    width={1600}
                    height={1067}
                    sizes="(min-width: 860px) 60vw, 90vw"
                    className="h-auto w-full transition-transform duration-500 ease-out hover:scale-105"
                  />
                </figure>
              </div>
              <div className="an-col">
                {CHAIRMAN_MESSAGE.map((p, i, a) => (
                  <blockquote key={p} className="an-quote" data-an-type={typeWindow(i, a.length)}>
                    {p}
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          <section data-an-chapter data-sc-act="flow" aria-labelledby="ot-ceo" className="an-light pb-20 sm:pb-28">
            <div className="an-wrap an-split an-split--photo">
              <div className="an-photo-left">
                <h2 id="ot-ceo" className="an-h2">
                  {TEAM[2].name.replace(/^Mr\.\s*/, "")}
                  <span className="an-h1-role">{TEAM[2].role}</span>
                </h2>
                <figure className="mt-8 overflow-hidden rounded-card">
                  <Image
                    src="/team/ceo.jpg"
                    alt="Shihab Sulaiman Rawther, Group CEO and Director"
                    width={1600}
                    height={1067}
                    sizes="(min-width: 860px) 60vw, 90vw"
                    className="h-auto w-full transition-transform duration-500 ease-out hover:scale-105"
                  />
                </figure>
              </div>
              <div className="an-col">
                {CEO_MESSAGE.map((p, i, a) => (
                  <blockquote key={p} className="an-quote" data-an-type={typeWindow(i, a.length)}>
                    {p}
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          <section data-an-chapter data-sc-act="flow" aria-labelledby="ot-coo" className="an-light pb-20 sm:pb-28">
            <div className="an-wrap an-split an-split--photo an-split--photo-r">
              <div className="an-photo-left">
                <h2 id="ot-coo" className="an-h2">
                  {TEAM[3].name}
                  <span className="an-h1-role">{TEAM[3].role}</span>
                </h2>
                <figure className="mt-8 overflow-hidden rounded-card">
                  <Image
                    src="/team/coo.jpg"
                    alt="Dr Rahina Shihab Jameela Abdul Rahim, Group COO and Director"
                    width={1600}
                    height={1067}
                    sizes="(min-width: 860px) 60vw, 90vw"
                    className="h-auto w-full transition-transform duration-500 ease-out hover:scale-105"
                  />
                </figure>
              </div>
              <div className="an-col">
                {COO_MESSAGE.map((p, i, a) => (
                  <blockquote key={p} className="an-quote" data-an-type={typeWindow(i, a.length)}>
                    {p}
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="ot-commitment" className="an-light pb-20 sm:pb-28">
            <div className="an-wrap">
              <div className="rounded-card bg-green-soft p-8 sm:p-12">
                <p id="ot-commitment" className="an-eyebrow">
                  Our Commitment
                </p>
                <p className="an-p">
                  We are committed to building a sustainable future through responsible
                  recycling, innovation and environmental stewardship.
                </p>
                <p className="an-h2 mt-4 uppercase text-green">
                  From Scrap
                  <br />
                  to Sky.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
