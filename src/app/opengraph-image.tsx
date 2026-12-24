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
          backgroundColor: "#F5F3EE",
          padding: "72px 84px",
          border: "14px solid #20211F",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: 4,
              color: "#D97745",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            Full-Stack Developer
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#66645F",
              fontFamily: "monospace",
            }}
          >
            GSSoC &apos;26 · Rank 31 / 48K+
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 96,
              color: "#252525",
              lineHeight: 0.98,
              letterSpacing: -2,
            }}
          >
            Neelabh Shukla
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#66645F",
              fontFamily: "sans-serif",
              maxWidth: 820,
            }}
          >
            Turn Ideas into Designable Real-world Products
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #DEDAD1",
            paddingTop: 28,
            fontSize: 22,
            color: "#252525",
            fontFamily: "monospace",
          }}
        >
          <span>github.com/neelabhshukla018</span>
          <span style={{ color: "#D97745" }}>Portfolio.</span>
        </div>
      </div>
    ),
    size
  );
}
