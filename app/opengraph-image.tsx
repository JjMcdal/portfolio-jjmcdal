import { ImageResponse } from "next/og";

export const alt = "Jj Mcdal Nabong | Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#000", color: "#fff" }}>
        <div style={{ fontSize: 30, color: "#a1a1aa" }}>Portfolio</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16 }}>Jj Mcdal Nabong</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#d4d4d8" }}>Full-Stack Engineer · Metro Manila</div>
      </div>
    ),
    size
  );
}