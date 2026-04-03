import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "MN Consulting Partners — Policy, Strategy & Governance Consulting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#1B2A4A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#B8860B",
            letterSpacing: "4px",
            textTransform: "uppercase",
            marginBottom: "24px",
          }}
        >
          MN Consulting Partners
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#FAFAF8",
            lineHeight: 1.2,
            maxWidth: "800px",
          }}
        >
          Policy. Strategy. Governance.
        </div>
        <div
          style={{
            width: "60px",
            height: "2px",
            background: "#B8860B",
            marginTop: "32px",
            marginBottom: "32px",
          }}
        />
        <div
          style={{
            fontSize: 22,
            color: "#FAFAF8",
            opacity: 0.7,
            maxWidth: "700px",
            lineHeight: 1.5,
          }}
        >
          Management consulting for municipalities, cultural institutions, and
          nonprofits across Canada.
        </div>
      </div>
    ),
    { ...size }
  );
}
