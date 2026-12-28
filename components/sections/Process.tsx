"use client";

import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  const { t } = useLang();

  return (
    <section id="proses" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={t.process.eyebrow}
        title={t.process.title}
        subtitle={t.process.subtitle}
        align="left"
      />

      <ol className="mt-11 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.07}>
            <li className="border-t-[3px] border-brand pt-5">
              <div className="font-display text-sm font-extrabold text-brand">
                0{i + 1}
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.desc}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
