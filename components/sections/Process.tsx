"use client";

import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  const { t } = useLang();

  return (
    <section id="proses" className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        eyebrow={t.process.eyebrow}
        title={t.process.title}
        subtitle={t.process.subtitle}
      />

      <ol className="mt-11 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, i) => (
          <li key={step.title} className="h-full">
            <Reveal delay={i * 0.07} className="h-full">
              <article className="tm-card tm-card-hover flex h-full flex-col p-6 sm:p-7">
                <span
                  className={`tm-tile inline-flex h-12 w-12 items-center justify-center rounded-[15px] font-display text-base font-bold ${
                    i === t.process.steps.length - 1 ? "tm-tile-amber" : ""
                  }`}
                >
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.03em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.45] text-muted">
                  {step.desc}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
