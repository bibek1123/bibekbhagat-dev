import { ImageResponse } from "next/og";

export const alt =
  "The Great Christmas Game Night — 50 Christmas Party Games Printable Bundle ($5.00)";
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
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #09271D 0%, #0E3B2C 55%, #164C3A 100%)",
          color: "#FCF8F0",
          position: "relative",
        }}
      >
        {/* Top gold hairline accent */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(230, 200, 122, 0.45)",
              background: "rgba(230, 200, 122, 0.12)",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#E6C87A",
            }}
          >
            INSTANT DIGITAL DOWNLOAD
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 24px",
              borderRadius: "999px",
              background: "#9E1B24",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              fontSize: "24px",
              fontWeight: 800,
              color: "#FFFDF9",
            }}
          >
            ONLY $5.00 USD
          </div>
        </div>

        {/* Main Center Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "26px",
              fontWeight: 600,
              color: "#E6C87A",
              letterSpacing: "0.04em",
            }}
          >
            THE GREAT CHRISTMAS GAME NIGHT
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#FFFDF9",
              letterSpacing: "-0.02em",
            }}
          >
            50 Printable Christmas Party Games Bundle
          </div>
          <div
            style={{
              fontSize: "27px",
              lineHeight: 1.4,
              color: "rgba(252, 248, 240, 0.88)",
            }}
          >
            Trivia, Word Puzzles, Charades, Pictionary, Bingo, Scavenger Hunts &
            Separate Host Answer Guides.
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(230, 200, 122, 0.28)",
            paddingTop: "24px",
            fontSize: "21px",
            color: "#F3DFB1",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span>US Letter PDF</span>
            <span>•</span>
            <span>A4 PDF</span>
            <span>•</span>
            <span>Host Answer Keys</span>
            <span>•</span>
            <span>Print at Home</span>
          </div>
          <div style={{ fontWeight: 700, color: "#E6C87A" }}>
            bibekbhagat.dev
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
