import { useState, useEffect } from "react";
import { Search, Mountain } from "lucide-react";
import { ZafsLogo } from "./ZafsLogo";

// ─── ICON COMPONENTS ────────────────────────────────────────────

function GoogleIcon() {
  return (
    <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#FAF8F4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 8, fontWeight: 700, color: "#111111", lineHeight: 1 }}>G</span>
    </div>
  );
}

function TripAdvisorIcon() {
  return (
    <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#1B8C7D", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 7, fontWeight: 700, color: "#FAF8F4", lineHeight: 1 }}>TA</span>
    </div>
  );
}

function WhatsAppIcon({ size = 12 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="#25D366" />
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" fill="none" stroke="#25D366" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#FAF8F4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="#FAF8F4" stroke="none" />
    </svg>
  );
}

function WhatsAppIconOutline() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#FAF8F4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
      <path d="M8.5 10.5c0-1 .5-2 1.5-2s1.5.5 1.5 1.5c0 .5-.5 1-1 1.5s-1 1-1 1.5m1.5 2h.01" />
    </svg>
  );
}

function HamburgerIcon({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", flexDirection: "column", gap: 4 }}>
      <span style={{ width: 20, height: 2, background: "#FAF8F4", display: "block", borderRadius: 1 }} />
      <span style={{ width: 20, height: 2, background: "#FAF8F4", display: "block", borderRadius: 1 }} />
      <span style={{ width: 20, height: 2, background: "#FAF8F4", display: "block", borderRadius: 1 }} />
    </button>
  );
}

// ─── TRUST BADGE ────────────────────────────────────────────────

function TrustBadge({ icon, rating, reviews }: { icon: React.ReactNode; rating: string; reviews: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {icon}
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 11, color: "#FAF8F4" }}>{rating}</span>
      <span style={{ fontSize: 9, color: "#F7CE46", letterSpacing: "0.5px" }}>★★★★★</span>
      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#9B9590" }}>{reviews}</span>
    </div>
  );
}

// ─── DESKTOP HEADER ─────────────────────────────────────────────

function DesktopHeader() {
  return (
    <header style={{ width: "100%", background: "#111111" }}>
      {/* Utility Bar */}
      <div style={{ height: 40, padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Left: Trust badges */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <TrustBadge icon={<GoogleIcon />} rating="5.0" reviews="157 Reviews" />
          <TrustBadge icon={<TripAdvisorIcon />} rating="5.0" reviews="841 Reviews" />
        </div>

        {/* Right: Utility links */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 12, color: "#9B9590", cursor: "pointer" }}>Blogs</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 12, color: "#9B9590", cursor: "pointer" }}>Gallery</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 12, color: "#FAF8F4", cursor: "pointer" }}>Contact Us</span>
          <div style={{ width: 1, height: 16, background: "rgba(250,248,244,0.15)" }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 12, color: "#FAF8F4", cursor: "pointer" }}>USD ▾</span>
        </div>
      </div>

      {/* Divider */}
      <div style={{ width: "100%", height: 1, background: "rgba(250,248,244,0.08)" }} />

      {/* Main Navigation Bar */}
      <div style={{ height: 96, padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Left: Logo */}
        <ZafsLogo width={100} height={26} />

        {/* Center: Navigation Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {[
            { label: "Kilimanjaro", hasDropdown: true },
            { label: "Safaris", hasDropdown: true },
            { label: "Zanzibar", hasDropdown: true },
            { label: "More", hasDropdown: true },
          ].map((item) => (
            <span key={item.label} style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 14, color: "#FAF8F4", opacity: 0.9, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              {item.label}
              {item.hasDropdown && <span style={{ fontSize: 8, opacity: 0.7 }}>▾</span>}
            </span>
          ))}
        </div>

        {/* Right: Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Search size={20} color="#FAF8F4" style={{ opacity: 0.7, cursor: "pointer" }} strokeWidth={1.5} />
          <Mountain size={20} color="#FAF8F4" style={{ opacity: 0.7, cursor: "pointer" }} strokeWidth={1.5} />
          <button style={{
            background: "#25D366",
            border: "none",
            borderRadius: 9999,
            padding: "8px 18px",
            display: "flex",
            alignItems: "center",
            gap: 6,
            cursor: "pointer",
          }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12, color: "#FFFFFF" }}>Chat On WhatsApp</span>
            <WhatsAppIcon size={12} />
          </button>
        </div>
      </div>
    </header>
  );
}

// ─── MOBILE HEADER ──────────────────────────────────────────────

function MobileHeader({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <header style={{ width: "100%", background: "#111111", height: 56, padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      {/* Left: Logo */}
      <ZafsLogo width={72} height={18} />

      {/* Right: Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button style={{
          background: "#F7CE46",
          border: "none",
          borderRadius: 6,
          padding: "8px 16px",
          cursor: "pointer",
        }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12, color: "#111111" }}>Inquire</span>
        </button>
        <HamburgerIcon onClick={onMenuOpen} />
      </div>
    </header>
  );
}

// ─── MOBILE MENU OVERLAY ────────────────────────────────────────

function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const navLinks = [
    { label: "Kilimanjaro", isPrimary: true },
    { label: "Safaris", isPrimary: true },
    { label: "Zanzibar", isPrimary: true },
    { label: "Tanzanian Experiences", isPrimary: true },
    { label: "About Us", isPrimary: true },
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
      {/* Top row: Logo + Close */}
      <div style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <ZafsLogo width={72} height={18} />
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#FAF8F4" strokeWidth={1.5} strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Utility row: Trust badges */}
      <div style={{ padding: "0 24px", marginTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <TrustBadge icon={<GoogleIcon />} rating="5.0" reviews="157 Reviews" />
          <span style={{ color: "#9B9590", fontSize: 10 }}>·</span>
          <TrustBadge icon={<TripAdvisorIcon />} rating="5.0" reviews="841 Reviews" />
        </div>
      </div>

      {/* Currency selector */}
      <div style={{ padding: "16px 24px 0" }}>
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 500,
          fontSize: 13,
          color: "#FAF8F4",
          border: "1px solid rgba(250,248,244,0.1)",
          padding: "8px 16px",
          borderRadius: 6,
          display: "inline-block",
          cursor: "pointer",
        }}>USD ▾</span>
      </div>

      {/* Navigation Links */}
      <div style={{ padding: "32px 24px 0", flex: 1 }}>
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
            {link.isPrimary && (
              <span style={{ fontSize: 16, color: "#9B9590" }}>›</span>
            )}
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div style={{ padding: "32px 24px 0", display: "flex", gap: 12 }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1px solid rgba(250,248,244,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}>
          <InstagramIcon />
        </div>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1px solid rgba(250,248,244,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}>
          <WhatsAppIconOutline />
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ padding: "24px 24px", flexShrink: 0 }}>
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
          Inquire Now
        </button>
      </div>
    </div>
  );
}

// ─── MAIN HEADER EXPORT ─────────────────────────────────────────

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <>
      {isMobile ? (
        <MobileHeader onMenuOpen={() => setMobileMenuOpen(true)} />
      ) : (
        <DesktopHeader />
      )}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}