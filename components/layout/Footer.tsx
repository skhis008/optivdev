"use client";

import { useLang } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/lib/config";
import { Wordmark } from "@/components/ui/Monogram";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6">
      <div className="glass rounded-3xl p-8 sm:p-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {t.footer.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/80 bg-white/60 px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-white"
              >
                GitHub
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/80 bg-white/60 px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-white"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/80 bg-white/60 px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-white"
              >
                Instagram
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-brand">
              {t.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {t.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-brand">
              {t.footer.contact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappLink(t.chat.greeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-muted transition-colors hover:text-ink"
                >
                  <Icon name="chat" size={16} className="text-brand" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 font-medium text-muted transition-colors hover:text-ink"
                >
                  <Icon name="mail" size={16} className="text-brand" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 font-medium text-muted">
                <Icon name="map-pin" size={16} className="text-brand" />
                {siteConfig.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} Optivweb Kendal. {t.footer.rights}
          </span>
          <span>{t.footer.built}</span>
        </div>
      </div>
    </footer>
  );
}
