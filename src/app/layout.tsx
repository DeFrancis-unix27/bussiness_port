import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import ClickSpark from "@/components/reactbits/ClickSpark";
import FloatingWhatsApp from "@/components/floating-whatsapp";
import JsonLd from "@/components/json-ld";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { siteConfig } from "@/config";

import "./globals.css";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | Websites for Nigerian businesses`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `I'm ${siteConfig.ownerName}, a freelance web developer in Anambra, Nigeria. I build websites for hospitals, schools, law firms, shops and other businesses — the kind that opens fast on a phone.`,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.ownerName }],
  creator: siteConfig.ownerName,
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Websites for Nigerian businesses`,
    description: `Websites for Nigerian businesses, built by ${siteConfig.ownerName} in Anambra, Nigeria.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Websites for Nigerian businesses`,
    description: `Websites for Nigerian businesses, built by ${siteConfig.ownerName} in Anambra, Nigeria.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2A4A",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-NG" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen font-sans">
        <noscript>
          <style>{`.split-parent{visibility:visible!important}`}</style>
        </noscript>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-white transition focus:translate-y-0"
        >
          Skip to content
        </a>
        <ClickSpark
          sparkColor={["#FF7A1A", "#2D7FF9", "#0F2A4A"]}
          sparkCount={9}
          sparkSize={7}
          sparkRadius={22}
          duration={520}
          layer="front"
        >
          <JsonLd />
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </ClickSpark>
      </body>
    </html>
  );
}
