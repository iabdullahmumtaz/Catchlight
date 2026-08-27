import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#F5F7FC",
          padding: 72,
          color: "#101218",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 20,
            width: 320,
            height: 320,
            borderRadius: 999,
            background: "rgba(47,91,255,0.28)",
          }}
        />
        <div style={{ fontSize: 22, letterSpacing: 6, color: "#2F5BFF" }}>
          CATCHLIGHT STUDIO
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, maxWidth: 920 }}>
            Get found. Get leads. Get booked.
          </div>
          <div style={{ fontSize: 26, color: "#5C6578" }}>
            SEO · Ads · Lead generation · Priced in your currency
          </div>
        </div>
      </div>
    ),
    size,
  );
}
