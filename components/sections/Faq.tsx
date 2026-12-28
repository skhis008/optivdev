"use client";

import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Faq() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />

      <div className="mt-9 space-y-3">
        {t.faq.items.map((item, i) => (
          <Reveal key={item.q} delay={i * 0.04}>
            <details className="group glass rounded-2xl px-5 py-4 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <Icon
                  name="chevron-down"
                  size={18}
                  className="shrink-0 text-brand transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
