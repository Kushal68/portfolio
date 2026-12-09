import { ImageResponse } from "next/og";

export const alt = "Kushal Pariyar – Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px", background: "linear-gradient(180deg,#b4c9dc 0%,#d6e1ea 55%,#e9d9d5 100%)", color: "#0c1a2b" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#4b5a6b" }}>pariyarkushal.com.np</div>
        <div style={{ display: "flex", fontSize: 132, fontWeight: 700, lineHeight: 1, marginTop: 20 }}>Kushal Pariyar</div>
        <div style={{ display: "flex", fontSize: 46, marginTop: 24, color: "#4b5a6b" }}>Software Engineer</div>
        <div style={{ position: "absolute", right: 110, bottom: 120, width: 96, height: 96, borderRadius: 48, background: "#b8283c", display: "flex" }} />
      </div>
    ),
    size
  );
}
