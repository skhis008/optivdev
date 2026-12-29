"use client";

import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Pricing() {
  const { lang, t } = useLang();
  const featuredLabel = lang === "id" ? "Paling dipilih" : "Most picked";

  return (
    <section id="paket" className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        eyebrow={t.pricing.eyebrow}
        title={t.pricing.title}
        subtitle={t.pricing.subtitle}
      />

      <div className="mt-11 grid items-stretch gap-5 lg:grid-cols-3">
        {t.pricing.plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.07} className="h-full">
            <article
              className={`flex h-full flex-col rounded-[28px] p-7 sm:p-8 ${
                plan.featured ? "tm-card tm-plan-featured" : "tm-card tm-card-hover"
              }`}
            >
              {plan.featured ? (
                <span className="tm-pill tm-pill-brand mb-3 w-fit">
                  <Icon name="sparkles" size={12} />
                  {featuredLabel}
                </span>
              ) : null}
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                {plan.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{plan.tagline}</p>
              <div className="mt-5 font-display text-[clamp(26px,2.6vw,34px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
                {plan.price}
              </div>
              <ul className="mb-6 mt-6 space-y-0">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 border-t border-line-2 py-3 text-sm font-medium text-ink-2"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon name="check" size={12} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#kontak"
                className={`tm-btn tm-btn-block mt-auto ${
                  plan.featured ? "tm-btn-dark" : "tm-btn-ghost"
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
        <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] leading-relaxed text-muted">
          {t.pricing.note}
        </p>
      </Reveal>
    </section>
  );
}
