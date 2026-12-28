import { ImageResponse } from "next/og";

export const alt = "Klinik IT Udinus — Layanan Web & AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(150deg, #EEF6F5 0%, #E2EFEC 55%, #CFE9EC 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "linear-gradient(140deg, #0E7490, #0B5A70)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 46,
              fontWeight: 800,
            }}
          >
            K
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <span style={{ fontSize: 44, fontWeight: 800, color: "#0C2B30" }}>
              Klinik IT
            </span>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 6,
                color: "#0E7490",
              }}
            >
              UDINUS
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2,
              color: "#0C2B30",
              maxWidth: 900,
            }}
          >
            <span>Website yang bekerja,</span>
            <span style={{ color: "#0E7490" }}>dengan AI di dalamnya.</span>
          </div>
          <span style={{ fontSize: 28, color: "#4B6470" }}>
            Layanan web &amp; AI dari Udinus, Semarang · Fullstack · Integrasi AI
          </span>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Fullstack", "Integrasi AI", "SEO", "Udinus · Semarang"].map((tag) => (
            <span
              key={tag}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.7)",
                border: "1px solid #fff",
                color: "#0C2B30",
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
