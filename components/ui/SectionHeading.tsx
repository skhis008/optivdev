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
      <span className="tm-eyebrow">{eyebrow}</span>
      <h2 className="tm-h2 mt-5 text-ink">{title}</h2>
      {subtitle ? (
        <p className="mt-4 text-[1.02rem] leading-[1.45] text-muted">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
