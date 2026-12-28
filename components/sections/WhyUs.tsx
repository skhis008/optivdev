"use client";

import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function WhyUs() {
  const { t } = useLang();
  const icons = ["map-pin", "shield", "bolt", "layers"] as const;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={t.why.eyebrow}
        title={t.why.title}
        subtitle={t.why.subtitle}
      />

      <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.why.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <div className="glass h-full rounded-3xl p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon name={icons[i]} size={22} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
