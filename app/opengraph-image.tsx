import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Aryandi Sulaksana | IT Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0f2e22 0%, #143d2d 100%)",
          padding: "72px 80px",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "rgba(250, 204, 21, 0.14)",
            border: "1px solid rgba(250, 204, 21, 0.4)",
            borderRadius: "999px",
            padding: "10px 22px",
            width: "fit-content",
            fontSize: "20px",
            fontWeight: 800,
            color: "#facc15",
            letterSpacing: "0.06em",
          }}
        >
          IT ENGINEER
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "72px", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
            Aryandi Sulaksana
          </div>
          <div style={{ fontSize: "28px", fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>
            Infrastructure &amp; Internal Applications | Automotive Manufacturing
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "28px",
            fontSize: "24px",
            fontWeight: 700,
            color: "#facc15",
          }}
        >
          12 years | 10 production apps | 2 plants from scratch
        </div>
      </div>
    ),
    { ...size }
  );
}
