"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FeatureCard } from "@/lib/content";

function Mock({ kind }: { kind: FeatureCard["mock"] }) {
  if (kind === "chat") {
    return (
      <div className="flex h-full flex-col justify-center gap-2.5 p-6">
        <div className="ml-auto max-w-[78%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2 text-xs font-medium text-white">
          Kak, paket ini masih ada?
        </div>
        <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2 text-xs font-medium text-ink shadow-sm">
          Masih, Kak. Mau dikirim ke kota mana?
        </div>
        <div className="ml-auto max-w-[60%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2 text-xs font-medium text-white">
          Semarang
        </div>
      </div>
    );
  }

  if (kind === "bars") {
    const bars = [38, 55, 48, 72, 66, 100];
    return (
      <div className="flex h-full items-end gap-2.5 p-6">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-lg ${
              i === bars.length - 1 ? "bg-brand" : "bg-brand/35"
            }`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    );
  }

  if (kind === "orders") {
    const rows = [
      { label: "Pesanan baru", status: "Dibayar" },
      { label: "Invoice", status: "Terkirim" },
      { label: "Stok", status: "Diperbarui" },
    ];
    return (
      <div className="flex h-full flex-col justify-center gap-2.5 p-6">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs shadow-sm"
          >
            <span className="font-medium text-ink">{row.label}</span>
            <span className="rounded-full bg-brand/10 px-2 py-0.5 font-bold text-brand">
              {row.status}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center gap-2.5 p-6">
      <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2 text-xs font-medium text-white">
        Berapa hari cuti karyawan baru?
      </div>
      <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2 text-xs font-medium text-ink shadow-sm">
        Tercantum di peraturan perusahaan, bagian Cuti. Berikut ringkasannya.
      </div>
      <div className="max-w-[50%] rounded-lg border border-brand/20 bg-brand/5 px-3 py-1.5 text-[0.65rem] font-semibold text-brand">
        SOP-Karyawan.pdf
      </div>
    </div>
  );
}

export function Services() {
  const { t } = useLang();
  const spans = [
    "md:col-span-4",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-4",
  ];

  return (
    <section id="layanan" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        subtitle={t.services.subtitle}
      />

      <div className="mt-11 grid gap-5 md:grid-cols-6">
        {t.services.cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.06} className={spans[i]}>
            <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-500 hover:-translate-y-1.5">
              <div className="h-52 bg-gradient-to-br from-brand-soft/60 via-white/30 to-accent-soft/40">
                <Mock kind={card.mock} />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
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
