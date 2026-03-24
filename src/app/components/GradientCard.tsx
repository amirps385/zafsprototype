import React from "react";

interface GradientCardProps {
  name: string;
  gradient: string;
  usage: string;
}

export function GradientCard({ name, gradient, usage }: GradientCardProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          width: 280,
          height: 80,
          borderRadius: 12,
          background: gradient,
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      />
      <div
        style={{
          fontFamily: "'Sora', sans-serif",
          fontWeight: 600,
          fontSize: 13,
          color: "#FFFFFF",
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          color: "#9B9590",
          maxWidth: 280,
          lineHeight: 1.5,
        }}
      >
        {usage}
      </div>
    </div>
  );
}
