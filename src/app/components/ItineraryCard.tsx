import React, { useState } from "react";

interface ItineraryCardProps {
  variant: "light" | "dark";
}

export function ItineraryCard({ variant }: ItineraryCardProps) {
  const [hovered, setHovered] = useState(false);

  const isLight = variant === "light";

  const cardBg = isLight ? "#FFFFFF" : "#1a1a1a";
  const titleColor = isLight ? "#2A2A2A" : "#FAF8F4";
  const imageGradient = isLight
    ? "linear-gradient(135deg, #EDE8DF 0%, #E2DDD4 50%, #D8D2C9 100%)"
    : "linear-gradient(135deg, #1a1a1a 0%, #222222 50%, #2A2A2A 100%)";

  const defaultShadow = isLight
    ? "0 2px 12px rgba(0,0,0,0.06)"
    : "0 2px 12px rgba(0,0,0,0.3)";
  const hoverShadow = isLight
    ? "0 16px 48px rgba(0,0,0,0.1)"
    : "0 16px 48px rgba(0,0,0,0.5)";

  const goldGradientStyle = {
    background: "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  } as React.CSSProperties;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 320,
        backgroundColor: cardBg,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: hovered ? hoverShadow : defaultShadow,
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
    >
      {/* Image Area */}
      <div
        style={{
          height: 180,
          background: imageGradient,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Mountain silhouette decoration */}
        <svg
          viewBox="0 0 320 60"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: 60,
            opacity: isLight ? 0.08 : 0.15,
          }}
        >
          <polygon
            points="0,60 40,25 80,40 130,10 180,35 220,15 270,30 320,20 320,60"
            fill={isLight ? "#2A2A2A" : "#FAF8F4"}
          />
        </svg>

        {/* Badge — top left */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
          }}
        >
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 700,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderRadius: 9999,
              padding: "5px 12px",
              backgroundColor: "#F7CE46",
              color: "#111111",
            }}
          >
            POPULAR
          </span>
        </div>

        {/* Route label — bottom right */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            right: 12,
          }}
        >
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              color: "#9B9590",
              letterSpacing: "0.04em",
            }}
          >
            8 DAYS · LEMOSHO
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ padding: 20 }}>
        {/* Title */}
        <h4
          style={{
            fontFamily: "'Sora', sans-serif",
            fontWeight: 600,
            fontSize: 18,
            color: titleColor,
            margin: "0 0 8px 0",
            lineHeight: 1.3,
          }}
        >
          Kilimanjaro Lemosho Route
        </h4>

        {/* Description */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            color: "#9B9590",
            lineHeight: 1.55,
            margin: "0 0 20px 0",
          }}
        >
          The most scenic route with highest success rate and gradual
          acclimatization.
        </p>

        {/* Price Row */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          {/* Left — Price */}
          <div>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                color: "#9B9590",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                display: "block",
                marginBottom: 2,
              }}
            >
              FROM
            </span>
            <span
              style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: 700,
                fontSize: 22,
                ...(isLight ? goldGradientStyle : { color: "#F7CE46" }),
                lineHeight: 1,
              }}
            >
              $2,269
            </span>
          </div>

          {/* Right — CTA */}
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: 13,
              ...(isLight ? goldGradientStyle : { color: "#F7CE46" }),
              cursor: "pointer",
              paddingBottom: 2,
            }}
          >
            View Details →
          </span>
        </div>
      </div>
    </div>
  );
}