"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function Pillars() {
  const { t } = useLang();
  const icons = ["code", "sparkles"] as const;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={t.pillars.eyebrow}
        title={t.pillars.title}
        subtitle={t.pillars.subtitle}
        align="left"
      />

      <div className="mt-11 grid gap-5 md:grid-cols-2">
        {t.pillars.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <article className="glass flex h-full flex-col rounded-3xl p-7 sm:p-9">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon name={icons[i]} size={24} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{item.desc}</p>
              <ul className="mt-6 space-y-0">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 border-t border-line/70 py-3.5 text-sm font-semibold text-ink"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon name="check" size={13} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
