"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Seo() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {t.seo.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-tight text-ink text-balance">
            {t.seo.title}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{t.seo.lead}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t.seo.note}</p>
        </Reveal>

        <div className="space-y-3">
          {t.seo.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.06}>
              <div className="glass flex items-start gap-4 rounded-2xl p-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon name="shield" size={20} />
                </span>
                <div>
                  <h3 className="font-bold text-ink">{point.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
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
