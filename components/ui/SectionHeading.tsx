import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-tight text-ink text-balance">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
