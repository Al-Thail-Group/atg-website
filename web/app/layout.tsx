import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { MouseGlow } from "@/components/mouse-glow";
import { SiteFooter } from "@/components/site-footer";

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
      "Al Thail Group | Metal Recycling, Scrap Trading & Industrial Dismantling in Oman",
    template: "%s | Al Thail Group",
  },
  description:
    "Al Thail Group of Companies operates across industrial recycling, scrap trading, metal manufacturing, resource recovery and dismantling in Oman and the UAE.",
  robots: { index: false, follow: false }, // prototype — not for indexing
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${raleway.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <MouseGlow />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
