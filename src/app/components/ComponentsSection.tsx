import React, { useState } from "react";

interface ButtonVariant {
  name: string;
  label: string;
  default: React.CSSProperties;
  hover: React.CSSProperties;
}

const buttonBase: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600,
  fontSize: 15,
  borderRadius: 6,
  padding: "12px 28px",
  cursor: "pointer",
  border: "none",
  transition: "all 0.2s ease",
  outline: "none",
};

const variants: ButtonVariant[] = [
  {
    name: "Primary",
    label: "Plan Your Trip",
    default: {
      backgroundColor: "#F7CE46",
      color: "#111111",
      boxShadow: "0 2px 8px rgba(247,206,70,0.2)",
      border: "none",
    },
    hover: {
      backgroundColor: "#e5bd35",
      color: "#111111",
      boxShadow: "0 6px 24px rgba(247,206,70,0.35)",
      transform: "translateY(-1px)",
      border: "none",
    },
  },
  {
    name: "Secondary (Outline)",
    label: "View Details →",
    default: {
      backgroundColor: "transparent",
      color: "#FAF8F4",
      border: "1.5px solid rgba(250,248,244,0.3)",
      boxShadow: "none",
    },
    hover: {
      backgroundColor: "rgba(247,206,70,0.08)",
      color: "#F7CE46",
      border: "1.5px solid #F7CE46",
      boxShadow: "none",
    },
  },
  {
    name: "Ochre",
    label: "Book Safari",
    default: {
      backgroundColor: "#D4722A",
      color: "#FAF8F4",
      boxShadow: "0 2px 8px rgba(212,114,42,0.15)",
      border: "none",
    },
    hover: {
      backgroundColor: "#c5671f",
      color: "#FAF8F4",
      boxShadow: "0 6px 24px rgba(212,114,42,0.3)",
      border: "none",
    },
  },
  {
    name: "Dark",
    label: "Learn More",
    default: {
      backgroundColor: "#111111",
      color: "#FAF8F4",
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      border: "1px solid rgba(255,255,255,0.08)",
    },
    hover: {
      backgroundColor: "#2A2A2A",
      color: "#FAF8F4",
      boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
      border: "1px solid rgba(255,255,255,0.08)",
    },
  },
  {
    name: "Ghost",
    label: "Cancel",
    default: {
      backgroundColor: "transparent",
      color: "#9B9590",
      boxShadow: "none",
      border: "none",
    },
    hover: {
      backgroundColor: "rgba(155,149,144,0.08)",
      color: "#9B9590",
      boxShadow: "none",
      border: "none",
    },
  },
];

function DemoButton({
  styles,
  label,
  forceHover,
  sizeOverride,
}: {
  styles: React.CSSProperties;
  label: string;
  forceHover?: boolean;
  sizeOverride?: React.CSSProperties;
}) {
  const [hovered, setHovered] = useState(false);
  const isHover = forceHover || hovered;

  return (
    <button
      style={{
        ...buttonBase,
        ...styles,
        ...(sizeOverride || {}),
        ...(isHover && !forceHover ? {} : {}),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </button>
  );
}

export function ComponentsSection() {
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
        04 — UI ELEMENTS
      </p>

      {/* Section Title */}
      <h2
        style={{
          fontFamily: "'Sora', sans-serif",
          fontSize: 36,
          fontWeight: 700,
          color: "#FFFFFF",
          margin: "0 0 40px 0",
        }}
      >
        Components
      </h2>

      {/* Subtitle */}
      <h3
        style={{
          fontFamily: "'Sora', sans-serif",
          fontSize: 20,
          fontWeight: 600,
          color: "#FFFFFF",
          margin: "0 0 40px 0",
        }}
      >
        Buttons
      </h3>

      {/* Button Variants */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {variants.map((v) => (
          <div key={v.name}>
            {/* Separator */}
            <div
              style={{
                height: 1,
                backgroundColor: "rgba(255,255,255,0.06)",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "36px 0",
                gap: 48,
              }}
            >
              {/* Variant name */}
              <div style={{ width: 200, minWidth: 200 }}>
                <div
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10,
                    color: "#F7CE46",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: 4,
                  }}
                >
                  {v.name}
                </div>
              </div>

              {/* Default + Hover buttons */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 32,
                }}
              >
                {/* Default state */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <DemoButton styles={v.default} label={v.label} />
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 9,
                      color: "#6B6560",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Default
                  </span>
                </div>

                {/* Hover state */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <DemoButton
                    styles={v.hover}
                    label={v.label}
                    forceHover
                  />
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 9,
                      color: "#6B6560",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Hover
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Final separator */}
        <div
          style={{
            height: 1,
            backgroundColor: "rgba(255,255,255,0.06)",
          }}
        />
      </div>

      {/* Sizes */}
      <div style={{ marginTop: 64 }}>
        <h3
          style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: 20,
            fontWeight: 600,
            color: "#FFFFFF",
            margin: "0 0 32px 0",
          }}
        >
          Sizes
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          {/* Small */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <button
              style={{
                ...buttonBase,
                backgroundColor: "#F7CE46",
                color: "#111111",
                boxShadow: "0 2px 8px rgba(247,206,70,0.2)",
                padding: "8px 20px",
                fontSize: 13,
              }}
            >
              Small
            </button>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9,
                color: "#6B6560",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              8 / 20 · 13px
            </span>
          </div>

          {/* Default */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <button
              style={{
                ...buttonBase,
                backgroundColor: "#F7CE46",
                color: "#111111",
                boxShadow: "0 2px 8px rgba(247,206,70,0.2)",
                padding: "12px 28px",
                fontSize: 15,
              }}
            >
              Default
            </button>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9,
                color: "#6B6560",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              12 / 28 · 15px
            </span>
          </div>

          {/* Large */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <button
              style={{
                ...buttonBase,
                backgroundColor: "#F7CE46",
                color: "#111111",
                boxShadow: "0 2px 8px rgba(247,206,70,0.2)",
                padding: "16px 36px",
                fontSize: 16,
              }}
            >
              Large
            </button>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9,
                color: "#6B6560",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              16 / 36 · 16px
            </span>
          </div>
        </div>
      </div>

      {/* Badges & Tags */}
      <div style={{ marginTop: 80 }}>
        <h3
          style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: 20,
            fontWeight: 600,
            color: "#FFFFFF",
            margin: "0 0 32px 0",
          }}
        >
          Badges & Tags
        </h3>

        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          {/* POPULAR */}
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 600,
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

          {/* 8 DAYS */}
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 600,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderRadius: 9999,
              padding: "5px 12px",
              backgroundColor: "rgba(212,114,42,0.12)",
              color: "#D4722A",
            }}
          >
            8 DAYS
          </span>

          {/* ECO CERTIFIED */}
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 600,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderRadius: 9999,
              padding: "5px 12px",
              backgroundColor: "rgba(61,107,79,0.12)",
              color: "#3D6B4F",
            }}
          >
            ECO CERTIFIED
          </span>

          {/* KILIMANJARO */}
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 600,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderRadius: 9999,
              padding: "5px 12px",
              backgroundColor: "rgba(42,42,42,0.1)",
              color: "#2A2A2A",
            }}
          >
            KILIMANJARO
          </span>

          {/* 4 SPOTS LEFT */}
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 600,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderRadius: 9999,
              padding: "5px 12px",
              backgroundColor: "transparent",
              color: "#9B9590",
              border: "1px solid #9B9590",
            }}
          >
            4 SPOTS LEFT
          </span>
        </div>
      </div>

      {/* Form Inputs */}
      <div style={{ marginTop: 80 }}>
        <h3
          style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: 20,
            fontWeight: 600,
            color: "#FFFFFF",
            margin: "0 0 32px 0",
          }}
        >
          Form Inputs
        </h3>

        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          {/* Default State Card */}
          <div>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9,
                color: "#6B6560",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                display: "block",
                marginBottom: 12,
              }}
            >
              Default
            </span>
            <div
              style={{
                width: 400,
                padding: 32,
                backgroundColor: "#FAF8F4",
                borderRadius: 16,
              }}
            >
              {/* Text Input */}
              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    fontSize: 13,
                    color: "#2A2A2A",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Travel Date
                </label>
                <input
                  type="text"
                  placeholder="Select your arrival date"
                  readOnly
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "14px 16px",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 15,
                    color: "#9B9590",
                    backgroundColor: "#FAF8F4",
                    border: "1.5px solid #EDE8DF",
                    borderRadius: 8,
                    outline: "none",
                  }}
                />
              </div>

              {/* Select */}
              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    fontSize: 13,
                    color: "#2A2A2A",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Number of Travelers
                </label>
                <select
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "14px 16px",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 15,
                    color: "#2A2A2A",
                    backgroundColor: "#FAF8F4",
                    border: "1.5px solid #EDE8DF",
                    borderRadius: 8,
                    outline: "none",
                    appearance: "none",
                    WebkitAppearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%239B9590' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 16px center",
                  }}
                  defaultValue="2"
                >
                  <option value="1">1 Adult</option>
                  <option value="2">2 Adults</option>
                  <option value="3">3 Adults</option>
                  <option value="4">4 Adults</option>
                </select>
              </div>

              {/* Submit */}
              <button
                style={{
                  width: "100%",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "#111111",
                  backgroundColor: "#F7CE46",
                  border: "none",
                  borderRadius: 8,
                  padding: "14px 28px",
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                Get My Personalized Plan
              </button>
            </div>
          </div>

          {/* Focused State Card */}
          <div>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9,
                color: "#6B6560",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                display: "block",
                marginBottom: 12,
              }}
            >
              Focused
            </span>
            <div
              style={{
                width: 400,
                padding: 32,
                backgroundColor: "#FAF8F4",
                borderRadius: 16,
              }}
            >
              {/* Text Input — Focused */}
              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    fontSize: 13,
                    color: "#2A2A2A",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Travel Date
                </label>
                <input
                  type="text"
                  placeholder="Select your arrival date"
                  readOnly
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "14px 16px",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 15,
                    color: "#2A2A2A",
                    backgroundColor: "#FAF8F4",
                    border: "1.5px solid #F7CE46",
                    borderRadius: 8,
                    outline: "none",
                    boxShadow: "0 0 0 3px rgba(247,206,70,0.12)",
                  }}
                />
              </div>

              {/* Select */}
              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    fontSize: 13,
                    color: "#2A2A2A",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Number of Travelers
                </label>
                <select
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "14px 16px",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 15,
                    color: "#2A2A2A",
                    backgroundColor: "#FAF8F4",
                    border: "1.5px solid #EDE8DF",
                    borderRadius: 8,
                    outline: "none",
                    appearance: "none",
                    WebkitAppearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%239B9590' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 16px center",
                  }}
                  defaultValue="2"
                >
                  <option value="1">1 Adult</option>
                  <option value="2">2 Adults</option>
                  <option value="3">3 Adults</option>
                  <option value="4">4 Adults</option>
                </select>
              </div>

              {/* Submit */}
              <button
                style={{
                  width: "100%",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "#111111",
                  backgroundColor: "#F7CE46",
                  border: "none",
                  borderRadius: 8,
                  padding: "14px 28px",
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                Get My Personalized Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}