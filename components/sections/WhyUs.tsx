"use client";

import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function WhyUs() {
  const { t } = useLang();
  const icons = ["map-pin", "shield", "bolt", "layers"] as const;
  const tileClasses = ["", "tm-tile-ink", "tm-tile-amber", "tm-tile-soft"];

  return (
    <section className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        eyebrow={t.why.eyebrow}
        title={t.why.title}
        subtitle={t.why.subtitle}
      />

      <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.why.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06} className="h-full">
            <div className="tm-card tm-card-hover h-full p-6 sm:p-7">
              <span
                className={`tm-tile inline-flex h-[52px] w-[52px] items-center justify-center rounded-[16px] ${tileClasses[i]}`}
              >
                <Icon name={icons[i]} size={23} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.03em] text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.45] text-muted">
                {item.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
