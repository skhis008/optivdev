import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { siteConfig } from "@/lib/config";
import { jsonLd } from "@/lib/seo";
import { content } from "@/lib/content";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: content.id.meta.title,
    template: "%s — Optivweb Kendal",
  },
  description: content.id.meta.description,
  applicationName: "Optivweb Kendal",
  keywords: [
    "jasa pembuatan website Kendal",
    "jasa website Semarang",
    "web developer Kendal",
    "integrasi AI",
    "website fullstack",
    "chatbot AI",
    "toko online",
    "dashboard bisnis",
    "Optivweb",
  ],
  authors: [{ name: "Optivweb Kendal", url: siteConfig.url }],
  creator: "Optivweb Kendal",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: siteConfig.url,
    siteName: "Optivweb Kendal",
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
    <html lang="id" className={`${sora.variable} ${jakarta.variable}`}>
      <body>
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="animate-blob absolute -left-24 top-[-6rem] h-80 w-80 rounded-full bg-brand-soft opacity-70 blur-3xl" />
            <div className="animate-blob absolute right-[-4rem] top-40 h-72 w-72 rounded-full bg-accent-soft opacity-60 blur-3xl [animation-delay:-6s]" />
            <div className="animate-blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-brand-soft opacity-50 blur-3xl [animation-delay:-12s]" />
          </div>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatWidget />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
