import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#ff6b7e,#ffb36b)", color: "#ffffff", fontSize: 92, fontWeight: 700, letterSpacing: -4, textShadow: "6px 6px 0 #0c1a2b" }}>
        KP
      </div>
    ),
    size
  );
}
