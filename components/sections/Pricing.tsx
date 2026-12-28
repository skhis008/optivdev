"use client";

import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Pricing() {
  const { t } = useLang();

  return (
    <section id="paket" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={t.pricing.eyebrow}
        title={t.pricing.title}
        subtitle={t.pricing.subtitle}
      />

      <div className="mt-11 grid items-stretch gap-5 lg:grid-cols-3">
        {t.pricing.plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.07}>
            <article
              className={`flex h-full flex-col rounded-3xl p-7 sm:p-8 ${
                plan.featured
                  ? "glass-dark text-white shadow-xl"
                  : "glass text-ink"
              }`}
            >
              {plan.featured ? (
                <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white">
                  <Icon name="sparkles" size={12} />
                  {t.pricing.eyebrow}
                </span>
              ) : null}
              <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  plan.featured ? "text-white/80" : "text-muted"
                }`}
              >
                {plan.tagline}
              </p>
              <div className="mt-5 font-display text-3xl font-extrabold">
                {plan.price}
              </div>
              <ul className="mt-5 space-y-0">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-start gap-2.5 border-t py-3 text-sm font-medium ${
                      plan.featured ? "border-white/15" : "border-line/70"
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                        plan.featured
                          ? "bg-white/20 text-white"
                          : "bg-brand/10 text-brand"
                      }`}
                    >
                      <Icon name="check" size={11} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#kontak"
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors ${
                  plan.featured
                    ? "bg-white text-brand-deep hover:bg-white/90"
                    : "border border-brand/30 bg-white/50 text-ink hover:bg-white"
                }`}
              >
                {plan.cta}
                <Icon name="arrow-right" size={16} />
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-muted">
          {t.pricing.note}
        </p>
      </Reveal>
    </section>
  );
}
