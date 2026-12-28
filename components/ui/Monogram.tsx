export function Monogram({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Klinik IT Udinus"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="mono-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0E7490" />
          <stop offset="1" stopColor="#0B5A70" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#mono-grad)" />
      <circle cx="32" cy="32" r="14" fill="none" stroke="#FFFFFF" strokeWidth="7" />
      <circle cx="46" cy="18" r="5" fill="#F59E0B" />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Monogram size={compact ? 30 : 36} />
      <span className="flex items-baseline gap-2">
        <span className="font-display text-[1.3rem] font-extrabold leading-none tracking-[-0.04em] text-ink">
          Klinik IT
        </span>
        <span className="rounded-full bg-brand/10 px-2 py-1 text-[0.55rem] font-bold uppercase leading-none tracking-[0.18em] text-brand">
          Udinus
        </span>
      </span>
    </span>
  );
}
