export const siteConfig = {
  name: "Optivdev",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.optivdev.web.id"
  ).replace(/\/$/, ""),
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "6287857428178",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "halo@optivdev.web.id",
  location: process.env.NEXT_PUBLIC_LOCATION ?? "Remote, Indonesia",
  socials: {
    github: "https://github.com/skhis008",
    linkedin: "https://www.linkedin.com/in/alif-fahri-octavianto-bb25a1432",
    instagram: "https://instagram.com/",
    fastwork:
      "https://fastwork.id/byob/KCOAC3Oc15?openExternalBrowser=1&source=byob",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
