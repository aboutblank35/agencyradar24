import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AgencyRadar24 — Wettbewerbsanalyse für Agenturen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#17141f",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Background gradient */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(99, 102, 241, 0.15), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(139, 92, 246, 0.1), transparent 60%)",
          }}
        />

        {/* Content */}
        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          {/* Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              R
            </div>
            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "24px", fontWeight: 600 }}>
              AgencyRadar24
            </span>
            <div
              style={{
                marginLeft: "16px",
                padding: "4px 12px",
                borderRadius: "6px",
                border: "1px solid rgba(99, 102, 241, 0.3)",
                background: "rgba(99, 102, 241, 0.1)",
                color: "#818cf8",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Private Beta
            </div>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.15,
              color: "white",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Wissen, was die Konkurrenz macht
          </h1>
          <h1
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.15,
              margin: 0,
              letterSpacing: "-0.02em",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            — bevor sie es verkündet.
          </h1>

          {/* Subline */}
          <p
            style={{
              fontSize: "22px",
              color: "rgba(255,255,255,0.5)",
              marginTop: "24px",
              lineHeight: 1.5,
            }}
          >
            Automatisierte Wettbewerbsanalyse für DACH-Agenturen. Jeden Montag per E-Mail.
          </p>
        </div>
      </div>
    ),
    { ...size }
  );
}
