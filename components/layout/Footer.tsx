"use client";

import { useLang } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/lib/config";
import { Wordmark } from "@/components/ui/Monogram";
import { Icon } from "@/components/ui/Icon";

const socials: { label: string; href: string; icon: string; wide?: boolean }[] = [
  { label: "GitHub", href: siteConfig.socials.github, icon: "/tech/github.svg" },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: "/tech/linkedin.svg" },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: "/tech/instagram.svg" },
  {
    label: "Fastwork",
    href: siteConfig.socials.fastwork,
    icon: "/tech/fastwork.svg",
    wide: true,
  },
];

export function Footer() {
  const { lang, t } = useLang();
  const year = new Date().getFullYear();
  const waMessage =
    lang === "id"
      ? "Halo Optivdev, saya ingin konsultasi soal website."
      : "Hi Optivdev, I would like to consult about a website.";

  return (
    <footer className="px-3 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14">
      <div className="tm-foot">
        <div className="grid gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1.25fr_1.4fr_1fr] lg:px-14 lg:py-14">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
              {t.footer.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`inline-flex h-11 items-center justify-center rounded-[13px] bg-mist transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-tint ${
                    social.wide ? "px-3" : "w-11"
                  }`}
                >
                  <img
                    src={social.icon}
                    alt=""
                    width={social.wide ? 78 : 18}
                    height={social.wide ? 20 : 18}
                    className={social.wide ? "h-5 w-auto" : "h-[18px] w-[18px]"}
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-8 sm:gap-x-16">
            <div>
              <h3 className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-ink">
                {t.footer.explore}
              </h3>
              <ul className="mt-3 space-y-0.5">
                {t.nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block py-1.5 text-sm text-muted transition-colors hover:text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-ink">
                {t.footer.contact}
              </h3>
              <ul className="mt-3 space-y-3 text-sm">
                <li>
                  <a
                    href={whatsappLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
                  >
                    <Icon name="chat" size={16} className="text-brand" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
                  >
                    <Icon name="mail" size={16} className="text-brand" />
                    {siteConfig.email}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 text-muted">
                  <Icon name="map-pin" size={16} className="text-brand" />
                  {siteConfig.location}
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:text-right">
            <p className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-ink">
              {siteConfig.location}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line-2 px-6 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
          <span>
            © {year} Optivdev. {t.footer.rights}
          </span>
          <span>Optivdev</span>
        </div>
      </div>
    </footer>
  );
}
