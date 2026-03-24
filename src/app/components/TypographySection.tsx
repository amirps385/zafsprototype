import React from "react";

interface TypeLevel {
  styleName: string;
  fontName: string;
  weight: string;
  weightValue: number;
  size: number;
  lineHeight: number;
  letterSpacing: string;
  fontFamily: string;
  sample: string;
  uppercase?: boolean;
}

const typeLevels: TypeLevel[] = [
  {
    styleName: "Hero Display",
    fontName: "Sora",
    weight: "Bold",
    weightValue: 700,
    size: 72,
    lineHeight: 1.05,
    letterSpacing: "-0.02em",
    fontFamily: "'Sora', sans-serif",
    sample: "Tanzania Is Calling",
  },
  {
    styleName: "Section Heading",
    fontName: "Sora",
    weight: "SemiBold",
    weightValue: 600,
    size: 48,
    lineHeight: 1.15,
    letterSpacing: "-0.015em",
    fontFamily: "'Sora', sans-serif",
    sample: "Mount Kilimanjaro",
  },
  {
    styleName: "Card Title",
    fontName: "Sora",
    weight: "SemiBold",
    weightValue: 600,
    size: 28,
    lineHeight: 1.25,
    letterSpacing: "-0.01em",
    fontFamily: "'Sora', sans-serif",
    sample: "8 Days Lemosho Route",
  },
  {
    styleName: "Subtitle",
    fontName: "Sora",
    weight: "Medium",
    weightValue: 500,
    size: 20,
    lineHeight: 1.35,
    letterSpacing: "0",
    fontFamily: "'Sora', sans-serif",
    sample: "Explore the Serengeti",
  },
  {
    styleName: "Body Large",
    fontName: "DM Sans",
    weight: "Regular",
    weightValue: 400,
    size: 18,
    lineHeight: 1.65,
    letterSpacing: "0",
    fontFamily: "'DM Sans', sans-serif",
    sample:
      "Every journey is crafted by local experts who understand Tanzania beyond maps and itineraries.",
  },
  {
    styleName: "Body",
    fontName: "DM Sans",
    weight: "Regular",
    weightValue: 400,
    size: 16,
    lineHeight: 1.6,
    letterSpacing: "0",
    fontFamily: "'DM Sans', sans-serif",
    sample:
      "From thrilling wildlife safaris to conquering Africa's highest peak, discover the adventures that await.",
  },
  {
    styleName: "Small",
    fontName: "DM Sans",
    weight: "Medium",
    weightValue: 500,
    size: 14,
    lineHeight: 1.5,
    letterSpacing: "0",
    fontFamily: "'DM Sans', sans-serif",
    sample: "Starting from $2,500 per person",
  },
  {
    styleName: "Label",
    fontName: "IBM Plex Mono",
    weight: "Medium",
    weightValue: 500,
    size: 12,
    lineHeight: 1.4,
    letterSpacing: "0.08em",
    fontFamily: "'IBM Plex Mono', monospace",
    sample: "5,895M · 7 DAYS · 98% SUCCESS",
    uppercase: true,
  },
  {
    styleName: "Micro",
    fontName: "IBM Plex Mono",
    weight: "Regular",
    weightValue: 400,
    size: 11,
    lineHeight: 1.4,
    letterSpacing: "0.06em",
    fontFamily: "'IBM Plex Mono', monospace",
    sample: "LAST UPDATED · FEB 2026",
    uppercase: true,
  },
];

export function TypographySection() {
  return (
    <section style={{ marginTop: 140 }}>
      {/* Section Label */}
      <p
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          color: "#F7CE46",
          textTransform: "uppercase",
          letterSpacing: "0.25em",
          marginBottom: 16,
        }}
      >
        02 — TYPE SCALE
      </p>

      {/* Section Title */}
      <h2
        style={{
          fontFamily: "'Sora', sans-serif",
          fontSize: 36,
          fontWeight: 700,
          color: "#FFFFFF",
          margin: "0 0 20px 0",
        }}
      >
        Typography
      </h2>

      {/* Description */}
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 16,
          color: "#9B9590",
          lineHeight: 1.6,
          maxWidth: 600,
          margin: "0 0 56px 0",
        }}
      >
        Three-tier system: Sora for headlines, DM Sans for body, IBM Plex Mono
        for data. Zero calligraphy. Zero African handwriting fonts.
      </p>

      {/* Type Scale Rows */}
      <div>
        {typeLevels.map((level, index) => (
          <div key={level.styleName}>
            {/* Separator line */}
            <div
              style={{
                height: 1,
                backgroundColor: "rgba(255, 255, 255, 0.06)",
              }}
            />

            {/* Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "32px 0",
                gap: 48,
              }}
            >
              {/* Left Column - Meta */}
              <div
                style={{
                  width: 200,
                  minWidth: 200,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10,
                    color: "#F7CE46",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  {level.styleName}
                </div>
                <div
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10,
                    color: "#9B9590",
                    lineHeight: 1.6,
                  }}
                >
                  {level.fontName} {level.weight} {level.size}px
                </div>
                <div
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10,
                    color: "#6B6560",
                    lineHeight: 1.6,
                  }}
                >
                  LH {level.lineHeight} / LS {level.letterSpacing}
                </div>
              </div>

              {/* Right Column - Sample */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    fontFamily: level.fontFamily,
                    fontWeight: level.weightValue,
                    fontSize: level.size,
                    lineHeight: level.lineHeight,
                    letterSpacing: level.letterSpacing,
                    color: "#FAF8F4",
                    textTransform: level.uppercase ? "uppercase" : "none",
                  }}
                >
                  {level.sample}
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Final separator */}
        <div
          style={{
            height: 1,
            backgroundColor: "rgba(255, 255, 255, 0.06)",
          }}
        />
      </div>

      {/* Code Block */}
      <div
        style={{
          marginTop: 56,
          backgroundColor: "#1a1a1a",
          borderRadius: 16,
          padding: 32,
        }}
      >
        <code
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 13,
            color: "#9B9590",
            lineHeight: 1.6,
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
          }}
        >
          {`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');`}
        </code>
      </div>
    </section>
  );
}
