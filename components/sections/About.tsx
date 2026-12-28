"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function About() {
  const { t } = useLang();

  return (
    <section id="tentang" className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <Reveal>
          <span className="tm-eyebrow">{t.about.eyebrow}</span>
          <h2 className="mt-5 font-display text-[clamp(32px,3.6vw,48px)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink text-balance">
            {t.about.title}
          </h2>
          {t.about.body.map((p, i) => (
            <p
              key={p}
              className={`mt-4 leading-[1.6] ${
                i === 0 ? "text-[16.5px] text-ink-2" : "text-[15px] text-muted"
              }`}
            >
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.08}>
          <div className="tm-card p-2 sm:p-3">
            {t.about.values.map((value, i) => (
              <div
                key={value.title}
                className={`flex items-start gap-4 p-4 sm:p-5 ${
                  i > 0 ? "border-t border-line-2" : ""
                }`}
              >
                <span className="tm-tile tm-tile-soft inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px]">
                  <Icon name="check" size={18} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm leading-[1.5] text-muted">
                    {value.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
