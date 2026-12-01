import { ImageResponse } from "next/og";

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
          padding: "64px",
          backgroundColor: "#15130F",
          color: "#F5F1EA",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 700, display: "flex" }}>
            Ram Palla<span style={{ color: "#FF5A1F" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "#FF8A5C",
              textTransform: "uppercase",
            }}
          >
            SEO · AEO · GEO · LLMO · ASO · PAID ADS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            <span>Digital Marketing Executive</span>
            <span style={{ color: "#FF5A1F", marginLeft: 16 }}>(5+ Years)</span>
          </div>
          <div style={{ fontSize: 28, color: "#C9C2B6" }}>
            20-day Google blog rankings · +150% app installs · 40–50% lower CPI · +35% ROAS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #36312A",
            paddingTop: 24,
            fontSize: 20,
            color: "#A39C90",
          }}
        >
          <span>rampalla234@gmail.com · +91 9724482836</span>
          <span>Kurnool, Andhra Pradesh</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
