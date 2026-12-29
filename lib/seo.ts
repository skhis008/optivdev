import { siteConfig } from "./config";

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Optivdev",
  alternateName: "Optivdev Web & AI",
  description:
    "Layanan web & AI remote dari Indonesia. Jasa pembuatan website fullstack, toko online, dashboard, dan integrasi AI.",
  url: siteConfig.url,
  email: siteConfig.email,
  areaServed: [{ "@type": "Country", name: "Indonesia" }],
  address: {
    "@type": "PostalAddress",
    addressCountry: "ID",
  },
  sameAs: [
    siteConfig.socials.github,
    siteConfig.socials.linkedin,
    siteConfig.socials.fastwork,
  ],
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
