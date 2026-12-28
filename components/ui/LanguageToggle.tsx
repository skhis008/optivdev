"use client";

import { useLang } from "@/lib/i18n";
import type { Lang } from "@/lib/content";

const options: { value: Lang; label: string }[] = [
  { value: "id", label: "ID" },
  { value: "en", label: "EN" },
];

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.langLabel}
      className={`flex items-center rounded-[11px] border border-line bg-mist p-0.5 ${className}`}
    >
      {options.map((opt) => {
        const active = lang === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLang(opt.value)}
            aria-pressed={active}
            className={`min-w-8 rounded-[8px] px-2 py-1 text-[11px] font-bold leading-none transition-colors ${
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
