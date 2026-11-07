import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { MouseGlow } from "@/components/mouse-glow";
import { SiteFooter } from "@/components/site-footer";
import { BrandLoader } from "@/components/loader/brand-loader";
import { ORGANIZATION_JSONLD, SITE_NAME, SITE_URL } from "@/lib/seo";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Al Thail Group | Scrap Metal Dealers & Metal Recycling Company in Oman",
    template: "%s | Al Thail Group",
  },
  description:
    "Al Thail Group is a scrap metal trading and metal recycling company in Oman. We buy ferrous and non ferrous scrap, recycle steel, copper, aluminium and lead, make metal ingots, and provide industrial dismantling and decommissioning in Oman and the UAE. Recycling, copper, lead, aluminium, zinc, brass and iron in Oman, with copper supply to global markets.",
  // Each page's canonical URL is its own path on metadataBase.
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_OM",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Al Thail Group of Companies" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${raleway.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/brand/atg-outer.webp" type="image/webp" />
        <link rel="preload" as="image" href="/brand/atg-inner.webp" type="image/webp" />
        {/* Skip the loader (before first paint) when this session has already seen it; ?loader= always shows it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("atg-loader-seen")&&!/[?&]loader=/.test(location.search))document.documentElement.dataset.loader="skip"}catch(e){}',
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSONLD) }}
        />
        <BrandLoader />
        <MouseGlow />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
