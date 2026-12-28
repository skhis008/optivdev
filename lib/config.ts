export const siteConfig = {
  name: "Optivweb",
  badge: "Kendal",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://optivweb.example.com").replace(
    /\/$/,
    "",
  ),
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "6281234567890",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@optivweb.example.com",
  location: process.env.NEXT_PUBLIC_LOCATION ?? "Kendal, Jawa Tengah",
  socials: {
    github: "https://github.com/skhis008",
    linkedin: "https://www.linkedin.com/in/alif-fahri-octavianto-bb25a1432",
    instagram: "https://instagram.com/",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
