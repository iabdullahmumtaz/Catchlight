import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, IBM_Plex_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCta } from "@/components/layout/MobileCta";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { Providers } from "@/components/layout/Providers";
import { JsonLd } from "@/components/shared/JsonLd";
import { site } from "@/lib/content/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "digital marketing agency",
    "SEO",
    "Meta ads",
    "Google ads",
    "lead generation",
    "social media management",
    "Vireo",
  ],
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${plex.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-navy font-sans text-cream">
        <Providers>
          <JsonLd />
          <BackgroundEffects />
          <div className="relative z-10 flex min-h-full flex-1 flex-col">
            <Header />
            <main className="flex-1 pb-20 lg:pb-0">{children}</main>
            <Footer />
          </div>
          <MobileCta />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
