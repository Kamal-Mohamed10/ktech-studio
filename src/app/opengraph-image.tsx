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
          background:
            "radial-gradient(900px 500px at 10% 0%, rgba(37,99,235,0.45), transparent 70%), #0B1730",
          color: "#EAF1FF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #60A5FA, #2563EB)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            K
          </div>
          <div style={{ fontSize: 38, fontWeight: 700, display: "flex" }}>
            KTech&nbsp;<span style={{ color: "#60A5FA" }}>Studio</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, maxWidth: 960 }}>
            Your business deserves more than just an online presence.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#A9B8D6" }}>
            Websites, AI & automation, and digital support for small businesses.
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#60A5FA", fontWeight: 600 }}>Build smarter. Grow further.</div>
      </div>
    ),
    size,
  );
}
