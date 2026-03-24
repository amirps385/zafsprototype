import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { ZafsLogo } from "./ZafsLogo";

export function StickyNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky nav after scrolling past the hero area (~500px)
      setVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="hidden md:flex"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 64,
        zIndex: 999,
        background: "rgba(17,17,17,0.95)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(250,248,244,0.08)",
        padding: "0 48px",
        alignItems: "center",
        justifyContent: "space-between",
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      {/* Left: Logo */}
      <ZafsLogo width={86} height={22} />

      {/* Center: Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {["Kilimanjaro", "Safaris", "Zanzibar", "Experiences", "About"].map((item) => (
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

      {/* Right: Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Search size={18} color="#FAF8F4" style={{ opacity: 0.7, cursor: "pointer" }} strokeWidth={1.5} />
        <button
          style={{
            background: "#F7CE46",
            color: "#111111",
            border: "none",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 13,
            padding: "9px 22px",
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
      </div>
    </nav>
  );
}
