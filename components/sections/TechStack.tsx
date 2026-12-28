"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStack() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={t.tech.eyebrow}
        title={t.tech.title}
        subtitle={t.tech.subtitle}
      />

      <div className="mt-11 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {t.tech.items.map((tech, i) => (
          <Reveal key={tech.name} delay={(i % 4) * 0.04}>
            <div className="glass group flex items-center gap-3 rounded-2xl px-4 py-4 transition-transform duration-300 hover:-translate-y-1">
              <span
                className="h-8 w-8 shrink-0 rounded-xl"
                style={{
                  backgroundColor: tech.color,
                  boxShadow: `0 8px 18px -10px ${tech.color}`,
                }}
                aria-hidden
              />
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-ink">
                  {tech.name}
                </div>
                <div className="text-[0.7rem] font-medium uppercase tracking-wide text-muted">
                  {tech.category}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
