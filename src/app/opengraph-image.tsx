import { ImageResponse } from "next/og";

// Use the Node.js runtime so the generated image is not constrained by
// Vercel's 1 MB Edge Function bundle limit.
export const runtime = "nodejs";
export const alt = "Lightspeed Analyzer — free website SEO, performance and security audit";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Dependency-free branded social preview, generated on demand by next/og. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0A0818 0%, #0B1A3A 55%, #662E3E 100%)",
          padding: "72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#C0392B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            L
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>
              LIGHTSPEED ANALYZER
            </div>
            <div style={{ fontSize: 18, color: "#d8dde8" }}>
              by Lightspeed Technologies
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5 }}>
              Analyze Your Website.
            </div>
            <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5 }}>
              Find What Needs Fixing.
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#e6e9f0", maxWidth: 900, lineHeight: 1.4 }}>
            SEO · Performance · Security · Technical health — checked in minutes, with
            actionable recommendations.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["SEO", "Performance", "Security", "Mobile", "Technical"].map((label) => (
            <div
              key={label}
              style={{
                fontSize: 22,
                fontWeight: 700,
                padding: "12px 22px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.10)",
                border: "1px solid rgba(255,255,255,0.22)",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
