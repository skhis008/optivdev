import type { CSSProperties } from "react";

const nodes = [
  {
    slug: "tailwindcss",
    label: "Tailwind CSS",
    x: "8%",
    y: "20%",
    size: "clamp(42px, 3.6vw, 58px)",
    delay: "0.35s",
  },
  {
    slug: "react",
    label: "React",
    x: "4%",
    y: "58%",
    size: "clamp(48px, 4.2vw, 68px)",
    delay: "0.5s",
  },
  {
    slug: "typescript",
    label: "TypeScript",
    x: "13%",
    y: "86%",
    size: "clamp(42px, 3.6vw, 56px)",
    delay: "0.65s",
  },
  {
    slug: "nextdotjs",
    label: "Next.js",
    x: "91%",
    y: "16%",
    size: "clamp(46px, 4vw, 64px)",
    delay: "0.4s",
  },
  {
    slug: "svelte",
    label: "SvelteKit",
    x: "96%",
    y: "48%",
    size: "clamp(42px, 3.6vw, 56px)",
    delay: "0.55s",
  },
  {
    slug: "nuxt",
    label: "Nuxt.js",
    x: "89%",
    y: "82%",
    size: "clamp(44px, 3.8vw, 60px)",
    delay: "0.7s",
  },
];

const paths = [
  "M550 180 C 420 180, 360 78, 133 72",
  "M550 180 C 400 180, 300 208, 44 209",
  "M550 180 C 430 186, 340 292, 143 310",
  "M550 180 C 680 180, 750 68, 967 58",
  "M550 180 C 700 180, 800 172, 1056 173",
  "M550 180 C 670 186, 760 284, 979 295",
];

const dots = [
  [238, 108],
  [194, 206],
  [252, 276],
  [868, 102],
  [908, 176],
  [850, 272],
];

export function HeroGraph() {
  return (
    <div aria-hidden className="tm-hero-graph">
      <svg className="tm-graph-lines" viewBox="0 0 1100 360" fill="none">
        {paths.map((d) => (
          <path key={d} className="tm-line" d={d} pathLength={1} />
        ))}
        {dots.map(([cx, cy], i) => (
          <g key={`${cx}-${cy}`}>
            <circle className="tm-pulse" cx={cx} cy={cy} r={11} />
            <circle
              className="tm-dot"
              cx={cx}
              cy={cy}
              r={4}
              style={{ animationDelay: `${1.2 + i * 0.08}s` } as CSSProperties}
            />
          </g>
        ))}
      </svg>

      {nodes.map((node) => (
        <span
          key={node.slug}
          className="tm-node"
          style={
            {
              "--d": node.delay,
              left: node.x,
              top: node.y,
              width: node.size,
              height: node.size,
            } as CSSProperties
          }
        >
          <span className="tm-tile tm-tile-logo rounded-[26%]">
            <img src={`/tech/${node.slug}.svg`} alt="" loading="eager" />
          </span>
        </span>
      ))}
    </div>
  );
}
