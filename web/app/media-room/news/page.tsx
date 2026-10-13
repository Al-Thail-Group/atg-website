import type { Metadata } from "next";
import Image from "next/image";
import { TwoToneH1 } from "@/components/two-tone-h1";
import { ScrollLayer } from "../../about/scroll-layer";
import "../../about/about.css";

export const metadata: Metadata = {
  title: "News — Al Thail Group in the Media",
  description: "Al Thail Group news and press coverage on reuse, recycling and sustainable industry in Oman.",
};

const NEWS = [
  {
    title: "Reinventing ‘reuse’ and ‘recycling’, Al Thail Group shows the way",
    date: "April 2024",
    source: "Times of Oman",
    href: "https://timesofoman.com/article/142831-reinventing-reuse-and-recycling-al-thail-group-shows-the-way",
    images: [
      { src: "/media/reuse-recycling-news.jpg", lang: "English", alt: "Times of Oman article in English: Reinventing reuse and recycling, Al Thail Group shows the way" },
      { src: "/media/reuse-recycling-news-ar.jpg", lang: "العربية", alt: "مقال بالعربية: مجموعة شركات الثيل نحو الطريق الصحيح لإعادة اختراع مفهومي إعادة الاستخدام وإعادة التدوير" },
    ],
  },
];

export default function NewsPage() {
  return (
    <>
      <ScrollLayer />
      <div className="an-root" data-about-new>
        <div className="an-fixedbg">
          <div aria-hidden className="an-fixedbg__clip">
            <div className="an-fixedbg__pin">
              <Image src="/backgrounds/vision-mission-values.jpg" alt="" fill sizes="100vw" className="object-cover" />
              <div className="an-onimg__scrim" />
            </div>
          </div>

          <section
            data-an-chapter
            data-sc-act="flow"
            className="an-hero an-hero--top an-hero--compact relative overflow-hidden text-black"
          >
            <div className="an-wrap relative">
              <TwoToneH1 text="News" />
            </div>
          </section>

          <section data-an-chapter data-sc-act="flow" aria-label="News articles" className="an-light py-20 sm:py-28">
            <div className="an-wrap">
              <div data-sc-in data-sc-stagger="100" className="grid gap-8">
                {NEWS.map((n) => (
                  <article key={n.href} className="an-col">
                    <p className="an-label">
                      {n.source} · {n.date}
                    </p>
                    <h2 className="an-h2">{n.title}</h2>
                    <p>
                      <a
                        href={n.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-green underline underline-offset-4"
                      >
                        Read the article →
                      </a>
                    </p>
                    <div className="mt-4 grid items-start gap-6 sm:grid-cols-2">
                      {n.images.map((img) => (
                        <figure key={img.src}>
                          <div className="overflow-hidden rounded-card">
                            <Image
                              src={img.src}
                              alt={img.alt}
                              lang={img.lang === "English" ? "en" : "ar"}
                              width={978}
                              height={1600}
                              sizes="(min-width: 640px) 45vw, 90vw"
                              className="h-auto w-full transition-transform duration-500 ease-out hover:scale-105"
                            />
                          </div>
                          <figcaption className="an-label mt-3 text-center" lang={img.lang === "English" ? "en" : "ar"}>
                            {img.lang}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
