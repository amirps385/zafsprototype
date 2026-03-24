import { useState, useEffect } from "react";
import { ZafsLogo } from "./ZafsLogo";

// ─── HERO NAV (transparent, sits inside hero) ───────────────────

function HeroNav() {
  return (
    <nav style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 48px",
      background: "transparent",
      borderBottom: "1px solid rgba(250,248,244,0.10)",
      zIndex: 10,
    }}>
      <ZafsLogo width={86} height={22} />

      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {["Kilimanjaro", "Safari", "Zanzibar", "Experiences", "About"].map((item) => (
          <span
            key={item}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: 14,
              color: "rgba(250,248,244,0.80)",
              cursor: "pointer",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#FAF8F4")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,248,244,0.80)")}
          >
            {item}
          </span>
        ))}
      </div>

      <button
        style={{
          background: "#F7CE46",
          color: "#111111",
          border: "none",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 600,
          fontSize: 13,
          padding: "10px 24px",
          borderRadius: 6,
          cursor: "pointer",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-1px)";
          e.currentTarget.style.boxShadow = "0 4px 16px rgba(247,206,70,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        Plan Your Trip
      </button>
    </nav>
  );
}

// ─── MOBILE HERO NAV ────────────────────────────────────────────

function MobileHeroNav({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <nav style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 56,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px",
      background: "transparent",
      borderBottom: "1px solid rgba(250,248,244,0.10)",
      zIndex: 10,
    }}>
      <ZafsLogo width={72} height={18} />
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button style={{
          background: "#F7CE46",
          border: "none",
          borderRadius: 6,
          padding: "8px 16px",
          cursor: "pointer",
        }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12, color: "#111111" }}>Inquire</span>
        </button>
        <button onClick={onMenuOpen} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", flexDirection: "column", gap: 4 }}>
          <span style={{ width: 20, height: 2, background: "#FAF8F4", display: "block", borderRadius: 1 }} />
          <span style={{ width: 20, height: 2, background: "#FAF8F4", display: "block", borderRadius: 1 }} />
          <span style={{ width: 20, height: 2, background: "#FAF8F4", display: "block", borderRadius: 1 }} />
        </button>
      </div>
    </nav>
  );
}

// ─── TRUST BADGE PILL ───────────────────────────────────────────

function HeroTrustBadge({
  icon,
  rating,
  stars,
  label,
  small,
}: {
  icon: React.ReactNode;
  rating: string;
  stars: string;
  label: string;
  small?: boolean;
}) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 8,
      background: "rgba(250,248,244,0.07)",
      borderRadius: 9999,
      padding: small ? "7px 16px" : "8px 18px",
    }}>
      {icon}
      <span style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 600,
        fontSize: small ? 11 : 12,
        color: "#F7CE46",
      }}>
        {rating}
      </span>
      <span style={{
        fontSize: small ? 9 : 10,
        color: "#F7CE46",
        letterSpacing: "0.5px",
        lineHeight: 1,
      }}>
        {stars}
      </span>
      <span style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: small ? 10 : 11,
        color: "#9B9590",
      }}>
        {label}
      </span>
    </div>
  );
}

// ─── SCROLL INDICATOR ───────────────────────────────────────────

function ScrollIndicator({ small }: { small?: boolean }) {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    let frame: number;
    let start: number | null = null;
    const animate = (ts: number) => {
      if (!start) start = ts;
      const elapsed = (ts - start) % 3000;
      const t = elapsed / 3000;
      const val = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * Math.PI * 2 - Math.PI / 2));
      setOpacity(val);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div style={{
      position: "absolute",
      bottom: small ? 32 : 40,
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8,
      opacity,
    }}>
      <span style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: small ? 8 : 9,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "#9B9590",
      }}>
        Scroll to explore
      </span>
      <div style={{
        width: 1,
        height: small ? 24 : 28,
        background: "linear-gradient(180deg, #F7CE46 0%, transparent 100%)",
      }} />
    </div>
  );
}

// ─── MOBILE MENU OVERLAY ────────────────────────────────────────

function MobileMenuOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const navLinks = [
    { label: "Kilimanjaro", isPrimary: true },
    { label: "Safaris", isPrimary: true },
    { label: "Zanzibar", isPrimary: true },
    { label: "Experiences", isPrimary: true },
    { label: "About", isPrimary: true },
    { label: "Gallery", isPrimary: false },
    { label: "Blog", isPrimary: false },
  ];

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: 1000,
      background: "#111111",
      display: "flex",
      flexDirection: "column",
      overflow: "auto",
    }}>
      <div style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <ZafsLogo width={72} height={18} />
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#FAF8F4" strokeWidth={1.5} strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div style={{ padding: "24px 24px 0", flex: 1 }}>
        {navLinks.map((link) => (
          <div key={link.label} style={{
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(250,248,244,0.06)",
            cursor: "pointer",
          }}>
            <span style={{
              fontFamily: link.isPrimary ? "'Sora', sans-serif" : "'DM Sans', sans-serif",
              fontWeight: link.isPrimary ? 600 : 500,
              fontSize: link.isPrimary ? 18 : 16,
              color: link.isPrimary ? "#FAF8F4" : "#9B9590",
            }}>
              {link.label}
            </span>
            {link.isPrimary && <span style={{ fontSize: 16, color: "#9B9590" }}>›</span>}
          </div>
        ))}
      </div>
      <div style={{ padding: "24px", flexShrink: 0 }}>
        <button style={{
          width: "100%",
          height: 52,
          background: "#F7CE46",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 600,
          fontSize: 15,
          color: "#111111",
        }}>
          Plan Your Trip
        </button>
      </div>
    </div>
  );
}

// ─── DESKTOP HERO CONTENT ───────────────────────────────────────

function DesktopHeroContent() {
  return (
    <div style={{
      position: "relative",
      zIndex: 5,
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "0 48px",
    }}>
      {/* Main headline */}
      <h1 style={{
        fontFamily: "'Sora', sans-serif",
        fontWeight: 700,
        fontSize: 80,
        lineHeight: 1.05,
        letterSpacing: "-0.025em",
        color: "#FAF8F4",
        margin: 0,
        maxWidth: 1000,
        whiteSpace: "nowrap",
      }}>
        Tanzania Is Calling
      </h1>

      {/* Subtitle */}
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 500,
        fontSize: 22,
        color: "rgba(250,248,244,0.85)",
        maxWidth: 1000,
        lineHeight: 1.6,
        margin: 0,
        marginTop: 16,
        letterSpacing: "0.35em",
        width: "100%",
      }}>
        Kilimanjaro &bull; Serengeti &bull; Zanzibar
      </p>

      {/* Trust badges removed - no rating on hero */}
    </div>
  );
}

// ─── MOBILE HERO CONTENT ────────────────────────────────────────

function MobileHeroContent() {
  return (
    <div style={{
      position: "relative",
      zIndex: 5,
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "0 24px",
      textAlign: "center",
    }}>
      {/* Main headline */}
      <h1 style={{
        fontFamily: "'Sora', sans-serif",
        fontWeight: 700,
        fontSize: "clamp(32px, 9vw, 48px)",
        lineHeight: 1.08,
        letterSpacing: "-0.02em",
        color: "#FAF8F4",
        margin: 0,
        whiteSpace: "nowrap",
      }}>
        Tanzania Is Calling
      </h1>

      {/* Subtitle */}
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 500,
        fontSize: 16,
        color: "rgba(250,248,244,0.85)",
        maxWidth: 320,
        lineHeight: 1.6,
        margin: 0,
        marginTop: 16,
        letterSpacing: "0.3em",
      }}>
        Kilimanjaro &bull; Serengeti &bull; Zanzibar
      </p>

      {/* Trust badges removed */}
    </div>
  );
}

// ─── MAIN HERO EXPORT ───────────────────────────────────────────

export function HeroSection() {
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: isMobile ? 780 : 900,
      overflow: "hidden",
      background: "#111111",
    }}>
      {/* ── Layer 1: Background Video ── */}
      <div style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        backgroundColor: "#111111",
      }}>
        <iframe
          src="https://www.youtube.com/embed/TvQEaiXzkTU?autoplay=1&mute=1&loop=1&playlist=TvQEaiXzkTU&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&disablekb=1&playsinline=1"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "100vw",
            height: "56.25vw", /* 16:9 ratio */
            minWidth: isMobile ? "1386px" : "1600px", /* 780*1.777 and 900*1.777 */
            minHeight: isMobile ? "780px" : "900px",
            transform: "translate(-50%, -50%)",
            border: "none",
          }}
          allow="autoplay; encrypted-media"
          title="Tanzania Background Video"
        />
      </div>

      {/* ── Layer 2: Gradient overlay ── */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 50%, rgba(17,17,17,0.88) 100%)",
      }} />

      {/* ── Layer 3: Golden radial glow ── */}
      <div style={{
        position: "absolute",
        top: isMobile ? -5 : -50,
        left: isMobile ? "40%" : "55%",
        width: isMobile ? 300 : 800,
        height: isMobile ? 250 : 600,
        borderRadius: "50%",
        background: "rgba(247,206,70,0.03)",
        filter: isMobile ? "blur(120px)" : "blur(200px)",
        pointerEvents: "none",
      }} />

      {/* ── Navigation ── */}
      {isMobile ? (
        <MobileHeroNav onMenuOpen={() => setMobileMenuOpen(true)} />
      ) : (
        <HeroNav />
      )}

      {/* ── Mobile Menu ── */}
      {mobileMenuOpen && (
        <MobileMenuOverlay onClose={() => setMobileMenuOpen(false)} />
      )}

      {/* ── Hero Content ── */}
      {isMobile ? <MobileHeroContent /> : <DesktopHeroContent />}

      {/* ── Scroll Indicator ── */}
      <ScrollIndicator small={isMobile} />
    </section>
  );
}