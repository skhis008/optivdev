"use client";

import { useLang } from "@/lib/i18n";
import type { Lang } from "@/lib/content";

const options: { value: Lang; label: string }[] = [
  { value: "id", label: "ID" },
  { value: "en", label: "EN" },
];

export function LanguageToggle({
  className = "",
  fill = false,
}: {
  className?: string;
  fill?: boolean;
}) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.langLabel}
      className={`flex items-center rounded-[11px] border border-line bg-mist ${
        fill ? "w-full gap-1 p-1" : "p-0.5"
      } ${className}`}
    >
      {options.map((opt) => {
        const active = lang === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLang(opt.value)}
            aria-pressed={active}
            className={`rounded-[8px] font-bold leading-none transition-colors ${
              fill
                ? "min-h-10 flex-1 px-3 py-2.5 text-xs"
                : "min-w-8 px-2 py-1 text-[11px]"
            } ${
              active
                ? "bg-ink text-white shadow-sm"
                : "text-muted hover:text-ink"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
