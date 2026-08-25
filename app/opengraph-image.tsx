import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "#0a0a0a",
          color: "#f2f1ee",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, color: "#7c93ff", letterSpacing: 2 }}>
          PUNE, MAHARASHTRA
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, marginTop: 24 }}>
          Pratik Dhandare
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#a3a29d", marginTop: 12 }}>
          Software Developer
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#6f6e69", marginTop: 40 }}>
          React · Next.js · TypeScript · Node.js · PostgreSQL
        </div>
      </div>
    ),
    { ...size }
  );
}
