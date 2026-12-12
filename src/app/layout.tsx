import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { LIVE_ORIGIN, site } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

const title = `${site.name} — ${site.owner}, Full-Stack Developer`;

export const metadata: Metadata = {
  metadataBase: new URL(LIVE_ORIGIN),
  title: { default: title, template: `%s – ${site.name}` },
  description: site.tagline,
  applicationName: site.name,
  authors: [{ name: site.owner }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.tagline,
    images: [{ url: site.portrait, width: 640, height: 640, alt: site.owner }],
  },
  twitter: { card: "summary", title, description: site.tagline },
};

export const viewport: Viewport = {
  themeColor: "#171014",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
