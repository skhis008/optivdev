"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Seo() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <span className="tm-eyebrow">{t.seo.eyebrow}</span>
          <h2 className="mt-5 font-display text-[clamp(32px,3.6vw,48px)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink text-balance">
            {t.seo.title}
          </h2>
          <p className="mt-5 text-[17px] leading-[1.5] text-ink-2">{t.seo.lead}</p>
          <p className="mt-3 text-sm leading-[1.55] text-muted">{t.seo.note}</p>
        </Reveal>

        <div className="space-y-3">
          {t.seo.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.06}>
              <div className="tm-card tm-card-hover flex items-start gap-4 p-5 sm:p-6">
                <span className="tm-tile tm-tile-soft inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px]">
                  <Icon name="shield" size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.5] text-muted">
                    {point.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
