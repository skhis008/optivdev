"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function Pillars() {
  const { t } = useLang();
  const icons = ["code", "sparkles"] as const;
  const tones = ["tm-way-teal", "tm-way-amber"];

  return (
    <section className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        eyebrow={t.pillars.eyebrow}
        title={t.pillars.title}
        subtitle={t.pillars.subtitle}
      />

      <div className="mt-11 grid gap-5 lg:grid-cols-2">
        {t.pillars.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <article className={`tm-way ${tones[i]} h-full p-7 sm:p-9`}>
              <span
                className={`tm-tile inline-flex h-[60px] w-[60px] items-center justify-center rounded-[18px] ${
                  i === 1 ? "tm-tile-amber" : ""
                }`}
              >
                <Icon name={icons[i]} size={26} />
              </span>
              <h3 className="mt-5 font-display text-[clamp(24px,2.4vw,32px)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-base leading-[1.45] text-ink-2">
                {item.desc}
              </p>
              <ul className="tm-check-list mt-6">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
