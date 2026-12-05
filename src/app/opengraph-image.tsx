import { ImageResponse } from "next/og";

export const alt = "KTech Studio — Build smarter. Grow further.";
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
          padding: "72px 80px",
          background: "radial-gradient(900px 520px at 85% 0%, rgba(243,242,238,0.10), transparent 70%), #0A0A0A",
          color: "#F3F2EE",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#F3F2EE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 700,
              color: "#0A0A0A",
            }}
          >
            K
          </div>
          <div style={{ fontSize: 38, fontWeight: 700, display: "flex" }}>
            KTech&nbsp;<span style={{ fontStyle: "italic", fontWeight: 400 }}>Studio</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 500, lineHeight: 1.02, letterSpacing: -2, maxWidth: 1000 }}>
            Your business deserves more than just an online presence.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#A3A3A0" }}>
            Websites, AI & automation, and digital support for small businesses.
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#A3A3A0", letterSpacing: 6, textTransform: "uppercase" }}>Build smarter. Grow further.</div>
      </div>
    ),
    size,
  );
}
