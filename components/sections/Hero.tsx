"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { WordReveal } from "@/components/ui/WordReveal";
import { HeroGraph } from "@/components/sections/HeroGraph";

export function Hero() {
  const { lang, t } = useLang();
  const badge = lang === "id" ? "Baru" : "New";
  const statsSummary = t.hero.stats.map((stat) => stat.value).join(" · ");

  return (
    <section id="top" className="tm-hero">
      <HeroGraph />

      <div className="tm-hero-content mx-auto max-w-5xl">
        <div className="tm-hero-pills">
          <a href="#layanan" className="tm-hero-promo group">
            <span className="tm-badge-accent">{badge}</span>
            <span>{t.hero.eyebrow}</span>
            <Icon
              name="arrow-right"
              size={15}
              className="text-brand transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </a>

          <span className="tm-hero-glass">
            <span className="flex items-center">
              {["react", "nextdotjs", "googlegemini"].map((slug) => (
                <span key={slug} className="tm-mini-logo">
                  <img src={`/tech/${slug}.svg`} alt="" width={17} height={17} />
                </span>
              ))}
            </span>
            <span>{statsSummary}</span>
          </span>
        </div>

        <WordReveal
          as="h1"
          text={t.hero.title}
          className="tm-display mx-auto mt-7 max-w-[11.5em] text-ink"
        />

        <Reveal delay={0.34}>
          <p className="tm-lead">{t.hero.subtitle}</p>
        </Reveal>

        <Reveal delay={0.44}>
          <div className="tm-hero-cta">
            <a href="#kontak" className="tm-btn tm-btn-dark tm-btn-lg">
              {t.hero.ctaPrimary}
              <Icon name="arrow-right" size={18} />
            </a>
            <a href="#paket" className="tm-btn tm-btn-ghost tm-btn-lg">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.54}>
          <ul className="tm-agents">
            {t.hero.chips.map((chip) => (
              <li key={chip} className="tm-agent">
                {chip}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal
        delay={0.3}
        className="tm-hero-content relative mx-auto mt-12 max-w-3xl"
      >
        <div className="tm-hero-stats grid grid-cols-1 divide-y divide-line-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {t.hero.stats.map((stat) => (
            <div key={stat.label} className="px-6 py-5 text-left">
              <div className="font-display text-lg font-semibold tracking-[-0.02em] text-brand-deep">
                {stat.value}
              </div>
              <div className="mt-1 text-[13px] leading-snug text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
