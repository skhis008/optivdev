"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function About() {
  const { t } = useLang();

  return (
    <section id="tentang" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {t.about.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-tight text-ink text-balance">
            {t.about.title}
          </h2>
          {t.about.body.map((p) => (
            <p key={p} className="mt-4 leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </Reveal>

        <div>
          {t.about.values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.06}>
              <div className="flex items-start gap-4 border-t border-line/70 py-5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon name="check" size={18} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {value.desc}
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
