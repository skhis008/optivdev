import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Urbanist } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { TopLoadbar } from "@/components/ui/TopLoadbar";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { siteConfig } from "@/lib/config";
import { jsonLd } from "@/lib/seo";
import { content } from "@/lib/content";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: content.id.meta.title,
    template: "%s — Optivdev",
  },
  description: content.id.meta.description,
  applicationName: "Optivdev",
  keywords: [
    "Optivdev",
    "layanan web & AI",
    "jasa pembuatan website",
    "jasa pembuatan website kendal",
    "jasa website kendal",
    "jasa integrasi ai",
    "jasa integrasi ai kendal",
    "jasa pembuatan website semarang",
    "jasa website semarang",
    "jasa website terjangkau dan terpercaya",
    "jasa website terjangkau",
    "jasa website profesional",
    "promo jasa website",
    "jasa website UMKM",
    "jasa website ramah UMKM",
    "jasa integrasi ai semarang",
    "jasa website",
    "web developer Indonesia",
    "web developer remote",
    "integrasi AI",
    "website fullstack",
    "chatbot AI",
    "toko online",
    "dashboard bisnis",
  ],
  authors: [{ name: "Optivdev", url: siteConfig.url }],
  creator: "Optivdev",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: siteConfig.url,
    siteName: "Optivdev",
    title: content.id.meta.title,
    description: content.id.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: content.id.meta.title,
    description: content.id.meta.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#EEF6F5",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="id" className={urbanist.variable}>
      <body>
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <TopLoadbar />
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatWidget />
          <WhatsAppFloat />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
