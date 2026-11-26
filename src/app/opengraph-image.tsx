import { ImageResponse } from "next/og";

import { siteConfig } from "@/config";

export const alt = `${siteConfig.name} — websites for Nigerian businesses`;
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "#f7f9fc",
          padding: "64px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-140px",
            top: "-180px",
            width: "520px",
            height: "520px",
            borderRadius: "999px",
            border: "64px solid #d6e6fd",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "-120px",
            bottom: "-160px",
            width: "420px",
            height: "420px",
            borderRadius: "999px",
            background: "#eaf2fe",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background: "#0f2a4a",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            FD
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: "28px",
                fontWeight: 700,
                color: "#0f2a4a",
              }}
            >
              {siteConfig.shortName}
            </div>
            <div
              style={{
                fontSize: "16px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#5b6b80",
                marginTop: "4px",
              }}
            >
              Web design for business
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#d45c08",
            }}
          >
            Anambra, Nigeria
          </div>
          <div
            style={{
              marginTop: "18px",
              fontSize: "64px",
              lineHeight: 1.04,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              color: "#0f2a4a",
            }}
          >
            Websites that work on a real phone.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #dbe3ee",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#41546b",
          }}
        >
          <span>Built for a phone. Easy to reach you.</span>
          <span>{siteConfig.phone} · WhatsApp</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
