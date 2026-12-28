"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStack() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        eyebrow={t.tech.eyebrow}
        title={t.tech.title}
        subtitle={t.tech.subtitle}
      />

      <div className="tm-marquee mt-11" aria-hidden>
        <div className="tm-marquee-track">
          {[0, 1].map((group) => (
            <div key={group} className="tm-marquee-group">
              {t.tech.items.map((tech) => (
                <span
                  key={`${group}-${tech.name}`}
                  className="tm-logo-tile h-16 w-16 rounded-[18px]"
                >
                  <img
                    src={`/tech/${tech.slug}.svg`}
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8"
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {t.tech.items.map((tech, i) => (
          <Reveal key={tech.name} delay={(i % 4) * 0.04}>
            <div className="tm-card tm-card-hover flex h-full items-center gap-3 rounded-[20px] p-3.5">
              <span
                className="tm-logo-tile h-11 w-11 rounded-[13px]"
                style={{ boxShadow: `0 12px 22px -14px ${tech.color}` }}
              >
                <img
                  src={`/tech/${tech.slug}.svg`}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6"
                  loading="lazy"
                />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-ink">
                  {tech.name}
                </div>
                <div className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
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
