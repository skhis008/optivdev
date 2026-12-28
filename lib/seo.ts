import { siteConfig } from "./config";

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Optivweb Kendal",
  alternateName: "Optivweb",
  description:
    "Studio web & AI dari Kendal. Jasa pembuatan website fullstack, toko online, dashboard, dan integrasi AI.",
  url: siteConfig.url,
  email: siteConfig.email,
  areaServed: [
    { "@type": "City", name: "Kendal" },
    { "@type": "City", name: "Semarang" },
    { "@type": "AdministrativeArea", name: "Jawa Tengah" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kendal",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
  priceRange: "Rp",
  knowsAbout: [
    "Fullstack web development",
    "AI integration",
    "Next.js",
    "Go",
    "FastAPI",
    "PostgreSQL",
    "SEO",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Pembuatan website fullstack",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Integrasi AI",
      },
    },
  ],
};
