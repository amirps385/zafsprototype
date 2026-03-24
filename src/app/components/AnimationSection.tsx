import React from "react";

interface EasingCard {
  name: string;
  value: string;
  usage: string;
  bezier: [number, number, number, number];
  signature?: boolean;
}

const easings: EasingCard[] = [
  {
    name: "Default",
    value: "cubic-bezier(0.25, 0.1, 0.25, 1)",
    usage: "General transitions",
    bezier: [0.25, 0.1, 0.25, 1],
  },
  {
    name: "Enter",
    value: "cubic-bezier(0.0, 0.0, 0.2, 1)",
    usage: "Elements appearing",
    bezier: [0.0, 0.0, 0.2, 1],
  },
  {
    name: "Exit",
    value: "cubic-bezier(0.4, 0.0, 1, 1)",
    usage: "Elements leaving",
    bezier: [0.4, 0.0, 1, 1],
  },
  {
    name: "Dramatic",
    value: "cubic-bezier(0.16, 1, 0.3, 1)",
    usage: "Scroll-driven reveals, hero animations",
    bezier: [0.16, 1, 0.3, 1],
    signature: true,
  },
  {
    name: "Bounce",
    value: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    usage: "Playful micro-interactions, badge pops",
    bezier: [0.34, 1.56, 0.64, 1],
  },
];

function BezierGraph({
  bezier,
  gold,
}: {
  bezier: [number, number, number, number];
  gold?: boolean;
}) {
  const [x1, y1, x2, y2] = bezier;
  const size = 60;
  const pad = 4;
  const inner = size - pad * 2;

  // Map bezier control points to SVG coords (y is inverted, and allow overshoot)
  // We need to handle y values > 1 (bounce) — scale the graph to fit
  const maxY = Math.max(1, y1, y2);
  const minY = Math.min(0, y1, y2);
  const yRange = maxY - minY;
  const scale = inner / yRange;

  const toX = (t: number) => pad + t * inner;
  const toY = (v: number) => pad + (maxY - v) * scale;

  // Sample the cubic bezier curve
  const points: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    // Cubic bezier formula
    const cx = 3 * x1;
    const bx = 3 * (x2 - x1) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * y1;
    const by = 3 * (y2 - y1) - cy;
    const ay = 1 - cy - by;

    const x = ((ax * t + bx) * t + cx) * t;
    const y = ((ay * t + by) * t + cy) * t;

    points.push(`${toX(x)},${toY(y)}`);
  }

  const strokeColor = gold ? "#F7CE46" : "#F7CE46";
  const gridColor = "rgba(250,248,244,0.06)";

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: "block" }}
    >
      {/* Grid lines */}
      {[0.25, 0.5, 0.75].map((v) => (
        <React.Fragment key={`grid-${v}`}>
          <line
            x1={toX(v)}
            y1={pad}
            x2={toX(v)}
            y2={size - pad}
            stroke={gridColor}
            strokeWidth={0.5}
          />
          <line
            x1={pad}
            y1={toY(v * (yRange) + minY)}
            x2={size - pad}
            y2={toY(v * (yRange) + minY)}
            stroke={gridColor}
            strokeWidth={0.5}
          />
        </React.Fragment>
      ))}

      {/* Baseline diagonal (linear) */}
      <line
        x1={toX(0)}
        y1={toY(0)}
        x2={toX(1)}
        y2={toY(1)}
        stroke="rgba(250,248,244,0.08)"
        strokeWidth={0.75}
        strokeDasharray="2 2"
      />

      {/* Control point handles */}
      <line
        x1={toX(0)}
        y1={toY(0)}
        x2={toX(x1)}
        y2={toY(y1)}
        stroke="rgba(247,206,70,0.25)"
        strokeWidth={0.75}
      />
      <line
        x1={toX(1)}
        y1={toY(1)}
        x2={toX(x2)}
        y2={toY(y2)}
        stroke="rgba(247,206,70,0.25)"
        strokeWidth={0.75}
      />

      {/* Control point dots */}
      <circle
        cx={toX(x1)}
        cy={toY(y1)}
        r={2}
        fill="#F7CE46"
        opacity={0.5}
      />
      <circle
        cx={toX(x2)}
        cy={toY(y2)}
        r={2}
        fill="#F7CE46"
        opacity={0.5}
      />

      {/* Curve */}
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={strokeColor}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Start and end dots */}
      <circle cx={toX(0)} cy={toY(0)} r={2} fill="#9B9590" />
      <circle cx={toX(1)} cy={toY(1)} r={2} fill="#9B9590" />
    </svg>
  );
}

export function AnimationSection() {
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
        07 — ANIMATION
      </p>

      {/* Section Title */}
      <h2
        style={{
          fontFamily: "'Sora', sans-serif",
          fontSize: 36,
          fontWeight: 700,
          color: "#FFFFFF",
          margin: "0 0 48px 0",
        }}
      >
        Motion & Easing
      </h2>

      {/* Easing Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 220px)",
          gap: 16,
        }}
      >
        {easings.map((easing) => (
          <div
            key={easing.name}
            style={{
              width: 220,
              borderRadius: 12,
              backgroundColor: "rgba(250,248,244,0.04)",
              border: easing.signature
                ? "1px solid #F7CE46"
                : "1px solid rgba(250,248,244,0.06)",
              padding: 24,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: 0,
              position: "relative",
            }}
          >
            {/* Signature indicator */}
            {easing.signature && (
              <div
                style={{
                  position: "absolute",
                  top: -1,
                  left: 16,
                  right: 16,
                  height: 2,
                  backgroundColor: "#F7CE46",
                  borderRadius: "0 0 2px 2px",
                }}
              />
            )}

            {/* Name */}
            <div
              style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: 600,
                fontSize: 14,
                color: "#FFFFFF",
                marginBottom: 4,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              {easing.name}
              {easing.signature && (
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontWeight: 600,
                    fontSize: 8,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#111111",
                    backgroundColor: "#F7CE46",
                    borderRadius: 9999,
                    padding: "2px 6px",
                  }}
                >
                  SIG
                </span>
              )}
            </div>

            {/* Usage */}
            <div
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                color: "#9B9590",
                lineHeight: 1.5,
                marginBottom: 16,
                minHeight: 30,
              }}
            >
              {easing.usage}
            </div>

            {/* Bezier curve graph */}
            <div
              style={{
                marginBottom: 16,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <BezierGraph
                bezier={easing.bezier}
                gold={easing.signature}
              />
            </div>

            {/* Bezier value */}
            <div
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9,
                color: "#6B6560",
                lineHeight: 1.4,
                wordBreak: "break-all",
              }}
            >
              {easing.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
