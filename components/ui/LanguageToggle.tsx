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
      className={`flex items-center rounded-full border border-white/80 bg-white/50 p-1 ${className}`}
    >
      {options.map((opt) => {
        const active = lang === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLang(opt.value)}
            aria-pressed={active}
            className={`min-w-9 rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
              active
                ? "bg-brand text-white shadow-sm"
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
