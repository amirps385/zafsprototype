import React from "react";
import { ItineraryCard } from "./ItineraryCard";

export function CardShowcase() {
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
        05 — CARDS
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
        Itinerary Card
      </h2>

      {/* Cards Row */}
      <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
        {/* Light Variant */}
        <div>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 9,
              color: "#6B6560",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              display: "block",
              marginBottom: 16,
            }}
          >
            Light Background
          </span>
          <div
            style={{
              backgroundColor: "#FAF8F4",
              borderRadius: 16,
              padding: 40,
              display: "inline-block",
            }}
          >
            <ItineraryCard variant="light" />
          </div>
        </div>

        {/* Dark Variant */}
        <div>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 9,
              color: "#6B6560",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              display: "block",
              marginBottom: 16,
            }}
          >
            Dark Background
          </span>
          <div
            style={{
              backgroundColor: "#111111",
              borderRadius: 16,
              padding: 40,
              display: "inline-block",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <ItineraryCard variant="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
