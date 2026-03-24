import React, { useState, useEffect } from "react";
import { Calendar } from "lucide-react";

import tripadvisorIcon from "../../assets/tripadvisorlogo.png";
import googleLogo from "../../assets/googlelogo.png";
import tripadvisorAwardLogo from "../../assets/tripadvisorgreenawardchoice.png";

// ─── SHARED STYLES ──────────────────────────────────────────────

const FONT = {
  sora: "'Sora', sans-serif",
  dm: "'DM Sans', sans-serif",
  mono: "'IBM Plex Mono', monospace",
};

const COLOR = {
  white: "#FAF8F4",
  gold: "#F7CE46",
  dark: "#111111",
  muted: "#9B9590",
};

// ─── FORM FIELD ─────────────────────────────────────────────────

function FormField({
  label,
  value,
  placeholder,
  width,
  height = 52,
  icon,
  compact,
}: {
  label: string;
  value?: string;
  placeholder?: string;
  width?: number | string;
  height?: number;
  icon?: React.ReactNode;
  compact?: boolean;
}) {
  const isPlaceholder = !value;
  return (
    <div
      style={{
        width: width ?? "auto",
        flex: width ? undefined : 1,
        height,
        borderRadius: 8,
        background: "rgba(250,248,244,0.06)",
        border: "1px solid rgba(250,248,244,0.1)",
        position: "relative",
        padding: compact ? "8px 14px" : "10px 16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        cursor: "pointer",
        transition: "border-color 0.2s ease, background 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(250,248,244,0.2)";
        e.currentTarget.style.background = "rgba(250,248,244,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(250,248,244,0.1)";
        e.currentTarget.style.background = "rgba(250,248,244,0.06)";
      }}
    >
      <span
        style={{
          fontFamily: FONT.mono,
          fontWeight: 500,
          fontSize: compact ? 8 : 9,
          color: COLOR.muted,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          lineHeight: 1,
          marginBottom: compact ? 3 : 4,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: FONT.dm,
          fontWeight: isPlaceholder ? 400 : 500,
          fontSize: compact ? 15 : 16,
          color: isPlaceholder ? COLOR.muted : COLOR.white,
          lineHeight: 1,
        }}
      >
        {value || placeholder}
      </span>
      {icon && (
        <div
          style={{
            position: "absolute",
            right: compact ? 12 : 16,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            alignItems: "center",
            color: COLOR.muted,
          }}
        >
          {icon}
        </div>
      )}
    </div>
  );
}

// ─── TRUST STARS INLINE ─────────────────────────────────────────

function InlineTrust({ size = "default" }: { size?: "default" | "small" }) {
  const starSize = size === "small" ? 10 : 12;
  const textSize = size === "small" ? 11 : 13;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: size === "small" ? 6 : 10,
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <span style={{ fontFamily: FONT.dm, fontWeight: 500, fontSize: textSize, color: COLOR.white, whiteSpace: "nowrap" }}>
        841+ Verified Reviews
      </span>

      <span style={{ color: "rgba(250,248,244,0.2)", fontSize: textSize, margin: "0 2px" }}>|</span>

      {/* Google */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <img src={googleLogo} alt="Google" style={{ height: size === "small" ? 14 : 16, objectFit: "contain" }} />
        <span style={{ fontSize: starSize, color: COLOR.gold, letterSpacing: "1px" }}>★★★★★</span>
        <span style={{ fontFamily: FONT.dm, fontWeight: 600, fontSize: textSize, color: COLOR.white }}>5.0</span>
      </div>

      <span style={{ color: "rgba(250,248,244,0.2)", fontSize: textSize, margin: "0 2px" }}>|</span>

      {/* TripAdvisor */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <img src={tripadvisorIcon} alt="TripAdvisor" style={{ height: size === "small" ? 16 : 18, objectFit: "contain" }} />
        <span style={{ fontSize: starSize, color: COLOR.gold, letterSpacing: "1px" }}>★★★★★</span>
        <span style={{ fontFamily: FONT.dm, fontWeight: 600, fontSize: textSize, color: COLOR.white }}>5.0</span>
      </div>
    </div>
  );
}

// ─── DESKTOP LAYOUT ─────────────────────────────────────────────

function DesktopLeadCapture() {
  return (
    <div style={{ padding: "36px 48px 28px", maxWidth: 1000, margin: "0 auto" }}>
      {/* Row 1: Headline + Trust */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          marginBottom: 32,
          textAlign: "center",
        }}
      >
        <img 
          src={tripadvisorAwardLogo} 
          alt="Tripadvisor Choice Awards 2025" 
          style={{ height: 72, opacity: 0.95 }} 
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
          <h2
            style={{
              fontFamily: FONT.sora,
              fontWeight: 600,
              fontSize: 28,
              color: COLOR.white,
              margin: 0,
            }}
          >
            Plan Your Dream Trip in 30 Seconds
          </h2>
          <p style={{ fontFamily: FONT.dm, fontSize: "clamp(15px, 3vw, 16px)", color: COLOR.white, opacity: 0.85, textAlign: "center", maxWidth: 480, margin: "0 0 16px 0" }}>
            Tell us who’s traveling and when you’re arriving — and unlock a personalized plan crafted just for you.
          </p>
          <InlineTrust />
        </div>
      </div>

      {/* Row 2: Form Fields */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <FormField label="Adults" value="2" width={160} />
        <FormField label="Children" value="0" width={160} />
        <FormField
          label="Arrival Date"
          placeholder="Select date"
          width={280}
          icon={<Calendar size={14} strokeWidth={1.5} />}
        />
        <button
          style={{
            width: 260,
            height: 52,
            borderRadius: 8,
            background: COLOR.gold,
            border: "none",
            cursor: "pointer",
            fontFamily: FONT.dm,
            fontWeight: 600,
            fontSize: 15,
            color: COLOR.dark,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            flexShrink: 0,
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 4px 20px rgba(247,206,70,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Get My Custom Itinerary <span style={{ fontSize: 16 }}>→</span>
        </button>
      </div>

      {/* Row 3: Micro trust line */}
      <div
        style={{
          textAlign: "center",
          marginTop: 14,
        }}
      >
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 10,
            color: COLOR.muted,
            letterSpacing: "0.04em",
          }}
        >
          Trusted by 1,000+ travelers · Free custom itinerary · No obligation
        </span>
      </div>
    </div>
  );
}

// ─── MOBILE LAYOUT ──────────────────────────────────────────────

function MobileLeadCapture() {
  return (
    <div style={{ padding: "28px 20px 24px" }}>
      {/* Award + Headline */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <img 
          src={tripadvisorAwardLogo} 
          alt="Tripadvisor Choice Awards 2025" 
          style={{ height: 64, opacity: 0.95 }} 
        />
        <h2
          style={{
            fontFamily: FONT.sora,
            fontWeight: 600,
            fontSize: 20,
            color: COLOR.white,
            margin: 0,
            textAlign: "center",
          }}
        >
          Plan Your Dream Trip in 30 Seconds
        </h2>
        <p style={{ fontFamily: FONT.dm, fontSize: 14, color: COLOR.white, opacity: 0.85, textAlign: "center", margin: 0, marginTop: 8 }}>
          Tell us who’s traveling and when you’re arriving — and unlock a personalized plan crafted just for you.
        </p>
      </div>

      {/* Trust line */}
      <div style={{ textAlign: "center" }}>
        <InlineTrust size="small" />
      </div>

      {/* Form card */}
      <div
        style={{
          marginTop: 20,
          background: "rgba(250,248,244,0.04)",
          border: "1px solid rgba(250,248,244,0.06)",
          borderRadius: 16,
          padding: 20,
        }}
      >
        {/* Adults + Children row */}
        <div style={{ display: "flex", gap: 10 }}>
          <FormField label="Adults" value="2" height={48} compact />
          <FormField label="Children" value="0" height={48} compact />
        </div>

        {/* Arrival Date */}
        <div style={{ marginTop: 12 }}>
          <FormField
            label="Arrival Date"
            placeholder="Select date"
            height={48}
            compact
            icon={<Calendar size={14} strokeWidth={1.5} />}
          />
        </div>

        {/* CTA */}
        <button
          style={{
            width: "100%",
            height: 52,
            marginTop: 16,
            borderRadius: 8,
            background: COLOR.gold,
            border: "none",
            cursor: "pointer",
            fontFamily: FONT.dm,
            fontWeight: 600,
            fontSize: 15,
            color: COLOR.dark,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          Get My Custom Itinerary <span style={{ fontSize: 16 }}>→</span>
        </button>
      </div>

      {/* Micro trust */}
      <div style={{ marginTop: 16, textAlign: "center" }}>
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 9,
            color: COLOR.muted,
            letterSpacing: "0.04em",
          }}
        >
          Trusted by 1,000+ travelers · No obligation
        </span>
      </div>
    </div>
  );
}

// ─── MAIN EXPORT ────────────────────────────────────────────────

export function LeadCaptureStrip() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        background: COLOR.dark,
      }}
    >
      {/* Top blend gradient — seamless transition from hero */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 40,
          background: "linear-gradient(180deg, rgba(17,17,17,0.0) 0%, #111111 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      {isMobile ? <MobileLeadCapture /> : <DesktopLeadCapture />}

      {/* Bottom separator line */}
      <div
        style={{
          width: "100%",
          height: 1,
          background: "rgba(250,248,244,0.06)",
        }}
      />
    </section>
  );
}