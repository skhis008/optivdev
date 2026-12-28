"use client";

import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Faq() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />

      <div className="tm-faq">
        {t.faq.items.map((item, i) => (
          <Reveal key={item.q} delay={i * 0.04}>
            <details>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
