"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Hero() {
  const { t } = useLang();

  const chips = [
    { label: t.hero.chips[0], className: "left-0 top-6", dot: "bg-accent" },
    { label: t.hero.chips[1], className: "right-0 top-10", dot: "bg-brand" },
    { label: t.hero.chips[2], className: "left-4 bottom-10", dot: "bg-brand" },
    { label: t.hero.chips[3], className: "right-2 bottom-2", dot: "bg-accent" },
  ];

  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
            {chips.map((chip, i) => (
              <span
                key={chip.label}
                className={`glass animate-floaty absolute inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold text-ink ${chip.className}`}
                style={{ animationDelay: `${i * -1.6}s` }}
              >
                <span className={`h-2 w-2 rounded-full ${chip.dot}`} />
                {chip.label}
              </span>
            ))}
          </div>

          <div className="relative mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {t.hero.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink text-balance">
                {t.hero.title}
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">
                {t.hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#kontak"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-deep"
                >
                  {t.hero.ctaPrimary}
                  <Icon name="arrow-right" size={18} />
                </a>
                <a
                  href="#paket"
                  className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-white"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <ul className="mt-8 flex flex-wrap items-center justify-center gap-2">
                {t.hero.pills.map((pill) => (
                  <li
                    key={pill}
                    className="rounded-full border border-white/80 bg-white/55 px-3.5 py-1.5 text-xs font-semibold text-muted"
                  >
                    {pill}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.2} className="mt-14">
          <div className="glass mx-auto grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-3xl sm:grid-cols-3">
            {t.hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="px-6 py-5 text-center sm:text-left"
              >
                <div className="font-display text-lg font-extrabold text-brand">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
