import { ImageResponse } from "next/og";

import { fullName, profileImageAlt, siteUrl } from "@/const/profile";

export const alt = profileImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        color: "#f8fafc",
      }}
    >
      <div style={{ fontSize: 28, color: "#94a3b8", letterSpacing: 4 }}>
        PORTFOLIO
      </div>
      <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24 }}>
        {fullName}
      </div>
      <div style={{ fontSize: 36, color: "#8b5cf6", marginTop: 24 }}>
        Full Stack Developer · AI Engineer
      </div>
      <div style={{ fontSize: 26, color: "#94a3b8", marginTop: 48 }}>
        {`Madagascar · ${new URL(siteUrl).host}`}
      </div>
    </div>,
    size,
  );
}
