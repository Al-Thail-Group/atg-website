import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { MouseGlow } from "@/components/mouse-glow";
import { SiteFooter } from "@/components/site-footer";
import { BrandLoader } from "@/components/loader/brand-loader";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://althailgroup.example"),
  title: {
    default:
      "Al Thail Group | Scrap Metal Dealers & Metal Recycling Company in Oman",
    template: "%s | Al Thail Group",
  },
  description:
    "Al Thail Group is a scrap metal trading and metal recycling company in Oman. We buy ferrous and non ferrous scrap, recycle steel, copper, aluminium and lead, make metal ingots, and provide industrial dismantling and decommissioning in Oman and the UAE.",
  robots: { index: false, follow: false }, // prototype — not for indexing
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
        <BrandLoader />
        <MouseGlow />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
