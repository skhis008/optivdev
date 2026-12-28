"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import type { FeatureCard } from "@/lib/content";

function Mock({ kind }: { kind: FeatureCard["mock"] }) {
  if (kind === "chat") {
    return (
      <div className="flex h-full flex-col justify-end gap-2 px-6 pb-6 pt-14">
        <div className="ml-auto max-w-[78%] rounded-[14px] rounded-br-[5px] bg-brand px-3.5 py-2 text-xs font-medium text-white shadow-sm">
          Kak, paket ini masih ada?
        </div>
        <div className="max-w-[82%] rounded-[14px] rounded-bl-[5px] border border-line bg-white px-3.5 py-2 text-xs font-medium text-ink-2 shadow-sm">
          Masih, Kak. Mau dikirim ke kota mana?
        </div>
        <div className="ml-auto max-w-[60%] rounded-[14px] rounded-br-[5px] bg-ink px-3.5 py-2 text-xs font-medium text-white shadow-sm">
          Semarang
        </div>
      </div>
    );
  }

  if (kind === "bars") {
    const bars = [38, 55, 48, 72, 66, 100];
    return (
      <div className="flex h-full items-end px-6 pb-6 pt-14">
        <div className="w-full rounded-[14px] border border-line bg-white p-3.5 shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between text-[11px] font-semibold text-ink">
            Penjualan
            <span className="font-medium text-muted">6 bulan</span>
          </div>
          <div className="mt-2 flex h-[76px] items-end gap-2 border-t border-dashed border-line pt-3">
            {bars.map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-[5px] ${
                  i === bars.length - 1
                    ? "bg-gradient-to-b from-accent to-accent-deep"
                    : "bg-gradient-to-b from-brand/60 to-brand"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === "orders") {
    const rows = [
      { label: "Pesanan baru", status: "Dibayar", tone: "tm-pill-ok" },
      { label: "Invoice", status: "Terkirim", tone: "tm-pill-brand" },
      { label: "Stok", status: "Diperbarui", tone: "tm-pill" },
    ];
    return (
      <div className="flex h-full flex-col justify-end gap-2 px-6 pb-6 pt-14">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-[12px] border border-line bg-white px-3.5 py-2.5 text-xs shadow-[var(--shadow-sm)]"
          >
            <span className="font-semibold text-ink">{row.label}</span>
            <span className={`tm-pill ${row.tone}`}>{row.status}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-end gap-2 px-6 pb-6 pt-14">
      <div className="ml-auto max-w-[82%] rounded-[14px] rounded-br-[5px] bg-ink px-3.5 py-2 text-xs font-medium text-white shadow-sm">
        Berapa hari cuti karyawan baru?
      </div>
      <div className="max-w-[88%] rounded-[14px] rounded-bl-[5px] border border-line bg-white px-3.5 py-2 text-xs font-medium text-ink-2 shadow-sm">
        Tercantum di peraturan perusahaan, bagian Cuti. Berikut ringkasannya.
      </div>
      <div className="flex max-w-[62%] items-center gap-2 rounded-[10px] border border-brand/20 bg-brand-tint px-3 py-1.5 text-[0.65rem] font-semibold text-brand-deep">
        <Icon name="layers" size={12} />
        SOP-Karyawan.pdf
      </div>
    </div>
  );
}

const spans = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4"];
const icons = ["chat", "layers", "bolt", "sparkles"] as const;
const tileClasses = ["", "tm-tile-ink", "tm-tile-amber", ""];

export function Services() {
  const { t } = useLang();

  return (
    <section id="layanan" className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        subtitle={t.services.subtitle}
      />

      <div className="mt-11 grid gap-[18px] md:grid-cols-6">
        {t.services.cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.06} className={spans[i]}>
            <article className="tm-card tm-card-hover group flex h-full flex-col overflow-hidden">
              <div className="tm-viz relative h-56 overflow-hidden border-b border-line-2">
                <span
                  className={`tm-tile absolute left-5 top-5 z-10 h-12 w-12 rounded-[16px] ${tileClasses[i]}`}
                >
                  <Icon name={icons[i]} size={22} />
                </span>
                <Mock kind={card.mock} />
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.45] text-muted">
                  {card.desc}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
