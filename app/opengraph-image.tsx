import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F6F2",
          padding: "72px",
          color: "#171717",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#171717",
                color: "#F7F6F2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              F/
            </div>
            <span style={{ fontSize: "28px", fontWeight: 700 }}>
              {siteConfig.brandName}
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "#66645F",
            }}
          >
            INDEPENDENT DIGITAL STUDIO · INDIA
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
              gap: "14px",
            }}
          >
            <span>Your next website should</span>
            <span style={{ color: "#FB4616" }}>do more</span>
            <span>than look good.</span>
          </div>
          <div style={{ fontSize: "26px", color: "#66645F", maxWidth: "840px" }}>
            {siteConfig.shortPositioning}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            borderTop: "2px solid #E5E2DC",
            paddingTop: "24px",
            fontSize: "18px",
            fontWeight: 600,
            letterSpacing: "0.12em",
            color: "#171717",
          }}
        >
          <span>STRATEGY</span>
          <span style={{ color: "#FB4616" }}>/</span>
          <span>UI &amp; UX DESIGN</span>
          <span style={{ color: "#FB4616" }}>/</span>
          <span>WEB DEVELOPMENT</span>
          <span style={{ color: "#FB4616" }}>/</span>
          <span>RESPONSIVE BUILDS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
