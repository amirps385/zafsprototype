import React from "react";

interface ColorSwatchProps {
  name: string;
  hex: string;
  usage: string;
  cssVar: string;
}

export function ColorSwatch({ name, hex, usage, cssVar }: ColorSwatchProps) {
  return (
    <div
      className="overflow-hidden"
      style={{ width: 220, borderRadius: 16 }}
    >
      <div style={{ height: 120, backgroundColor: hex }} />
      <div
        style={{
          backgroundColor: "#FFFFFF",
          padding: "14px 16px 16px",
        }}
      >
        <div
          style={{
            fontFamily: "'Sora', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            color: "#2A2A2A",
            marginBottom: 4,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 12,
            color: "#9B9590",
            marginBottom: 6,
          }}
        >
          {hex}
        </div>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            color: "#9B9590",
            lineHeight: 1.5,
            marginBottom: 8,
          }}
        >
          {usage}
        </div>
        <div
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            color: "#C8C3BD",
          }}
        >
          {cssVar}
        </div>
      </div>
    </div>
  );
}
