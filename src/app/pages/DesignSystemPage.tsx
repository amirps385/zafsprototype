import { useState, useEffect, useRef } from "react";
import { ZafsLogo } from "../components/ZafsLogo";

// ─── DATA ────────────────────────────────────────────────────────

const COLORS = {
  primary: { name: "ZAFS Gold", hex: "#F7CE46", usage: "Primary CTAs, accent highlights, active states, pricing callouts", token: "--color-gold" },
  dark: { name: "Volcanic Black", hex: "#111111", usage: "Hero backgrounds, navigation, cinematic sections", token: "--color-black" },
  charcoal: { name: "Kilimanjaro Charcoal", hex: "#2A2A2A", usage: "Body text, card backgrounds (on light), secondary UI", token: "--color-charcoal" },
  warm: { name: "Serengeti Warm White", hex: "#FAF8F4", usage: "Page backgrounds, light sections. Never use pure #FFF", token: "--color-warm-white" },
  dust: { name: "Dust", hex: "#9B9590", usage: "Secondary text, timestamps, metadata, borders", token: "--color-dust" },
  ochre: { name: "Safari Ochre", hex: "#D4722A", usage: "Secondary CTAs, category tags, warmth accents", token: "--color-ochre" },
  green: { name: "Zanzibar Teal", hex: "#1B8C7D", usage: "Zanzibar content, beach/island sections, eco badges. Represents the third pillar.", token: "--color-teal" },
  cream: { name: "Sand Cream", hex: "#EDE8DF", usage: "Card backgrounds, input fields, subtle dividers", token: "--color-cream" },
};

const GRADIENTS = [
  { name: "Hero Overlay", css: "linear-gradient(180deg, rgba(17,17,17,0.85) 0%, rgba(17,17,17,0.3) 50%, rgba(17,17,17,0.9) 100%)", usage: "Video hero gradient overlay" },
  { name: "Gold Fade", css: "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)", usage: "Premium badges, featured elements" },
  { name: "Section Transition", css: "linear-gradient(180deg, #FAF8F4 0%, #EDE8DF 100%)", usage: "Light section blending" },
  { name: "Dark Depth", css: "linear-gradient(180deg, #111111 0%, #1a1a1a 50%, #222222 100%)", usage: "Dark section depth" },
];

const TYPE_SCALE = [
  { name: "Hero Display", font: "Sora", weight: 700, size: "72px", lineHeight: "1.05", letterSpacing: "-0.02em", sample: "Tanzania Is Calling" },
  { name: "Section Heading", font: "Sora", weight: 600, size: "48px", lineHeight: "1.15", letterSpacing: "-0.015em", sample: "Mount Kilimanjaro" },
  { name: "Card Title", font: "Sora", weight: 600, size: "28px", lineHeight: "1.25", letterSpacing: "-0.01em", sample: "8 Days Lemosho Route" },
  { name: "Subtitle", font: "Sora", weight: 500, size: "20px", lineHeight: "1.35", letterSpacing: "0", sample: "Explore the Serengeti" },
  { name: "Body Large", font: "DM Sans", weight: 400, size: "18px", lineHeight: "1.65", letterSpacing: "0", sample: "Every journey is crafted by local experts who understand Tanzania beyond maps and itineraries." },
  { name: "Body", font: "DM Sans", weight: 400, size: "16px", lineHeight: "1.6", letterSpacing: "0", sample: "From thrilling wildlife safaris to conquering Africa's highest peak, discover the adventures that await." },
  { name: "Small", font: "DM Sans", weight: 500, size: "14px", lineHeight: "1.5", letterSpacing: "0", sample: "Starting from $2,500 per person" },
  { name: "Label", font: "IBM Plex Mono", weight: 500, size: "12px", lineHeight: "1.4", letterSpacing: "0.08em", sample: "5,895M · 7 DAYS · 98% SUCCESS", transform: "uppercase" as const },
  { name: "Micro", font: "IBM Plex Mono", weight: 400, size: "11px", lineHeight: "1.4", letterSpacing: "0.06em", sample: "LAST UPDATED · FEB 2026", transform: "uppercase" as const },
];

const SPACING = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160];

const EASING = [
  { name: "Default", value: "cubic-bezier(0.25, 0.1, 0.25, 1)", usage: "General transitions" },
  { name: "Enter", value: "cubic-bezier(0.0, 0.0, 0.2, 1)", usage: "Elements appearing" },
  { name: "Exit", value: "cubic-bezier(0.4, 0.0, 1, 1)", usage: "Elements leaving" },
  { name: "Dramatic", value: "cubic-bezier(0.16, 1, 0.3, 1)", usage: "Scroll-driven reveals, hero animations" },
  { name: "Bounce", value: "cubic-bezier(0.34, 1.56, 0.64, 1)", usage: "Playful micro-interactions, badge pops" },
];

const RADII = [
  { name: "None", value: "0px", usage: "Tables, full-bleed images" },
  { name: "Small", value: "6px", usage: "Buttons, inputs, badges" },
  { name: "Medium", value: "12px", usage: "Cards, panels" },
  { name: "Large", value: "20px", usage: "Featured cards, modals" },
  { name: "XL", value: "32px", usage: "Hero form container" },
  { name: "Full", value: "9999px", usage: "Pills, avatar circles" },
];

// ─── HELPER COMPONENTS ──────────────────────────────────────────

function Section({ id, title, subtitle, children, dark, style: customStyle }: {
  id: string; title?: string; subtitle?: string; children: React.ReactNode; dark?: boolean; style?: React.CSSProperties;
}) {
  return (
    <section id={id} style={{ padding: "80px 48px", background: dark ? "#111111" : "#FAF8F4", color: dark ? "#FAF8F4" : "#2A2A2A", ...customStyle }}>
      {(title || subtitle) && (
        <div style={{ marginBottom: 48 }}>
          {subtitle && <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F7CE46", marginBottom: 12 }}>{subtitle}</div>}
          {title && <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 36, lineHeight: "1.15", letterSpacing: "-0.015em", margin: 0, color: dark ? "#FAF8F4" : "#111111" }}>{title}</h2>}
        </div>
      )}
      {children}
    </section>
  );
}

function SideNav({ active, onNav }: { active: string; onNav: (s: string) => void }) {
  const items = ["Colors", "Typography", "Spacing", "Components", "Navigation", "Cards", "Animation", "Tokens"];
  return (
    <nav style={{ position: "sticky", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", gap: 0, padding: "0 24px", background: "rgba(17,17,17,0.92)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", borderBottom: "1px solid rgba(250,248,244,0.06)", height: 44, overflowX: "auto" }}>
      <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 11, color: "#F7CE46", letterSpacing: "0.04em", marginRight: 24, whiteSpace: "nowrap", flexShrink: 0 }}>ZAFS DS</div>
      <div style={{ display: "flex", gap: 0, alignItems: "center" }}>
        {items.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}
            onClick={(e) => { e.preventDefault(); onNav(item.toLowerCase()); document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}
            style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: active === item.toLowerCase() ? "#F7CE46" : "#9B9590", textDecoration: "none", padding: "12px 14px", borderBottom: active === item.toLowerCase() ? "2px solid #F7CE46" : "2px solid transparent", transition: "all 0.2s ease", cursor: "pointer", whiteSpace: "nowrap", lineHeight: "1" }}>
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}

function ColorSwatch({ color, isSelected, onClick }: {
  color: { name: string; hex: string; usage: string; token: string }; isSelected: boolean; onClick: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const isDark = ["#111111", "#2A2A2A", "#1B8C7D", "#D4722A"].includes(color.hex);
  return (
    <div onClick={() => { onClick(); navigator.clipboard?.writeText(color.hex); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      style={{ cursor: "pointer", transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease", transform: isSelected ? "scale(1.03)" : "scale(1)", boxShadow: isSelected ? "0 8px 32px rgba(0,0,0,0.15)" : "0 2px 8px rgba(0,0,0,0.06)", borderRadius: 16, overflow: "hidden", background: "#fff", border: isSelected ? "2px solid #F7CE46" : "2px solid transparent" }}>
      <div style={{ background: color.hex, height: 120, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        {copied && <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.08em", color: isDark ? "#FAF8F4" : "#111111", background: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.08)", padding: "4px 12px", borderRadius: 9999, textTransform: "uppercase" }}>Copied</span>}
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 14, color: "#2A2A2A", marginBottom: 2 }}>{color.name}</div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#9B9590", letterSpacing: "0.04em", marginBottom: 8 }}>{color.hex}</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#9B9590", lineHeight: "1.5" }}>{color.usage}</div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#C8C3BD", marginTop: 8, letterSpacing: "0.04em" }}>{color.token}</div>
      </div>
    </div>
  );
}

function ButtonDemo({ variant, children, size = "default" }: { variant: string; children: React.ReactNode; size?: string }) {
  const [hovered, setHovered] = useState(false);
  const styles: Record<string, React.CSSProperties> = {
    primary: { background: hovered ? "#e5bd35" : "#F7CE46", color: "#111111", border: "none", boxShadow: hovered ? "0 6px 24px rgba(247,206,70,0.35)" : "0 2px 8px rgba(247,206,70,0.2)" },
    secondary: { background: hovered ? "rgba(247,206,70,0.08)" : "transparent", color: hovered ? "#F7CE46" : "#FAF8F4", border: `1.5px solid ${hovered ? "#F7CE46" : "rgba(250,248,244,0.3)"}` },
    dark: { background: hovered ? "#2A2A2A" : "#111111", color: "#FAF8F4", border: "none", boxShadow: hovered ? "0 6px 24px rgba(0,0,0,0.25)" : "0 2px 8px rgba(0,0,0,0.15)" },
    ghost: { background: hovered ? "rgba(155,149,144,0.08)" : "transparent", color: "#2A2A2A", border: "none" },
    ochre: { background: hovered ? "#c5671f" : "#D4722A", color: "#FAF8F4", border: "none", boxShadow: hovered ? "0 6px 24px rgba(212,114,42,0.3)" : "0 2px 8px rgba(212,114,42,0.15)" },
  };
  const sizeStyles: Record<string, React.CSSProperties> = {
    small: { padding: "8px 20px", fontSize: 13 },
    default: { padding: "12px 28px", fontSize: 15 },
    large: { padding: "16px 36px", fontSize: 16 },
  };
  return (
    <button onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ ...styles[variant], ...sizeStyles[size], fontFamily: "'DM Sans', sans-serif", fontWeight: 600, borderRadius: 6, cursor: "pointer", transition: "all 0.25s cubic-bezier(0.25, 0.1, 0.25, 1)", display: "inline-flex", alignItems: "center", gap: 8, letterSpacing: "0.01em", transform: hovered ? "translateY(-1px)" : "translateY(0)", outline: "none" }}>
      {children}
    </button>
  );
}

function BadgeDemo({ variant, children }: { variant: string; children: React.ReactNode }) {
  const styles: Record<string, React.CSSProperties> = {
    gold: { background: "#F7CE46", color: "#111111" },
    ochre: { background: "rgba(212,114,42,0.12)", color: "#D4722A" },
    green: { background: "rgba(27,140,125,0.12)", color: "#1B8C7D" },
    dark: { background: "rgba(250,248,244,0.1)", color: "#FAF8F4" },
    outline: { background: "transparent", color: "#9B9590", border: "1px solid #9B9590" },
  };
  return (
    <span style={{ ...styles[variant], fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "5px 12px", borderRadius: 9999, display: "inline-block", border: styles[variant].border || "none" }}>
      {children}
    </span>
  );
}

function CardDemo({ dark }: { dark: boolean }) {
  const [hovered, setHovered] = useState(false);
  const bg = dark ? "#1a1a1a" : "#fff";
  const textColor = dark ? "#FAF8F4" : "#2A2A2A";
  const subColor = "#9B9590";
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: bg, borderRadius: 12, overflow: "hidden", transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease", transform: hovered ? "translateY(-4px)" : "translateY(0)", boxShadow: hovered ? (dark ? "0 16px 48px rgba(0,0,0,0.4)" : "0 16px 48px rgba(0,0,0,0.1)") : (dark ? "0 4px 16px rgba(0,0,0,0.3)" : "0 2px 12px rgba(0,0,0,0.06)"), cursor: "pointer", maxWidth: 320 }}>
      <div style={{ height: 180, background: `linear-gradient(135deg, ${dark ? "#1a1a1a" : "#EDE8DF"} 0%, ${dark ? "#2A2A2A" : "#FAF8F4"} 100%)`, display: "flex", alignItems: "flex-end", padding: 16, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 12, left: 12, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "#111111", background: "#F7CE46", padding: "4px 10px", borderRadius: 9999, fontWeight: 600 }}>POPULAR</div>
        <div style={{ position: "absolute", bottom: 12, right: 12, fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: subColor }}>8 DAYS · LEMOSHO</div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 18, color: textColor, marginBottom: 8, lineHeight: "1.3" }}>Kilimanjaro Lemosho Route</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: subColor, lineHeight: "1.5", marginBottom: 16 }}>The most scenic route with highest success rate and gradual acclimatization.</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: dark ? subColor : "#D4722A", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>FROM</div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 22, color: dark ? "#F7CE46" : "#2A2A2A" }}>$2,269</div>
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: dark ? "#F7CE46" : "#D4722A", display: "flex", alignItems: "center", gap: 4 }}>View Details →</div>
        </div>
      </div>
    </div>
  );
}

function InputDemo() {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: "#2A2A2A", display: "block", marginBottom: 6 }}>Travel Date</label>
      <input placeholder="Select your arrival date" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#2A2A2A", background: "#FAF8F4", border: focused ? "1.5px solid #F7CE46" : "1.5px solid #EDE8DF", borderRadius: 8, outline: "none", transition: "border-color 0.2s ease, box-shadow 0.2s ease", boxShadow: focused ? "0 0 0 3px rgba(247,206,70,0.12)" : "none" }} />
    </div>
  );
}

function StatCounter({ number, label, suffix = "" }: { number: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const dur = 1800;
    const step = (ts: number) => { if (!start) start = ts; const p = Math.min((ts - start) / dur, 1); const ease = 1 - Math.pow(1 - p, 3); setCount(Math.floor(ease * number)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, [visible, number]);
  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 42, color: "#F7CE46", lineHeight: "1" }}>{count}{suffix}</div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#9B9590", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 8 }}>{label}</div>
    </div>
  );
}

function EasingCard({ e }: { e: typeof EASING[0] }) {
  const [playing, setPlaying] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const isDramatic = e.name === "Dramatic";

  const handleClick = () => {
    setPlaying(false);
    setAnimKey((k) => k + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPlaying(true);
      });
    });
  };

  return (
    <div onClick={handleClick}
      style={{ background: "rgba(250,248,244,0.04)", borderRadius: 12, padding: 24, border: isDramatic ? "1px solid rgba(247,206,70,0.25)" : "1px solid rgba(250,248,244,0.06)", cursor: "pointer", position: "relative", overflow: "hidden" }}>
      {isDramatic && <div style={{ position: "absolute", top: 10, right: 10, fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, color: "#111111", background: "#F7CE46", padding: "2px 8px", borderRadius: 9999, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>SIGNATURE</div>}
      <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 14, color: "#FAF8F4", marginBottom: 4 }}>{e.name}</div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#9B9590", marginBottom: 16 }}>{e.usage}</div>
      <div style={{ height: 40, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: "100%", height: 1, background: "rgba(250,248,244,0.08)" }} />
        <div style={{ position: "absolute", left: 0, top: "50%", width: "100%", height: 1, transform: "translateY(-50%)", background: playing ? "linear-gradient(90deg, rgba(247,206,70,0.15), transparent)" : "none", transition: playing ? `all 1s ${e.value}` : "none" }} />
        <div key={animKey} style={{ position: "absolute", top: "50%", left: playing ? "calc(100% - 16px)" : "0px", transform: "translateY(-50%)", width: 16, height: 16, borderRadius: "50%", background: "#F7CE46", boxShadow: playing ? "0 0 12px rgba(247,206,70,0.4)" : "none", transition: playing ? `left 1s ${e.value}` : "none" }} />
      </div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "#6B6560", marginTop: 12, letterSpacing: "0.02em", wordBreak: "break-all" as const }}>{e.value}</div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "#F7CE46", marginTop: 6, letterSpacing: "0.08em", textTransform: "uppercase" }}>↑ CLICK TO PREVIEW</div>
    </div>
  );
}

function NavDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Transparent State — shown over a simulated hero image */}
      <div style={{ position: "relative" }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "#F7CE46", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>STATE 1 · TRANSPARENT — OVER HERO VIDEO / IMAGE</div>
        <div style={{ borderRadius: 12, overflow: "hidden", position: "relative", height: 160, background: "linear-gradient(135deg, #3D6B4F 0%, #2a4a38 30%, #D4722A 70%, #F7CE46 100%)" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.15)" }} />
          <div style={{ position: "relative", background: "transparent", borderBottom: "1px solid rgba(250,248,244,0.15)", padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <ZafsLogo />
            <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
              {["Kilimanjaro", "Safari", "Zanzibar", "About"].map((item) => (
                <span key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, color: "#FAF8F4", opacity: 0.85, cursor: "pointer" }}>{item}</span>
              ))}
              <button style={{ background: "#F7CE46", color: "#111111", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, padding: "10px 22px", borderRadius: 6, cursor: "pointer" }}>Plan Your Trip</button>
            </div>
          </div>
          <div style={{ position: "relative", padding: "24px 32px" }}>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 28, color: "#FAF8F4", opacity: 0.9 }}>Tanzania Is Calling</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(250,248,244,0.6)", marginTop: 4 }}>Hero video plays behind the transparent navigation</div>
          </div>
        </div>
      </div>

      {/* Scrolled State — solid dark with blur */}
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "#F7CE46", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>STATE 2 · SCROLLED — DARK BACKDROP BLUR (AFTER USER SCROLLS)</div>
        <div style={{ background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)", borderRadius: 12, padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid rgba(250,248,244,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }}>
          <ZafsLogo />
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {["Kilimanjaro", "Safari", "Zanzibar", "About"].map((item) => (
              <span key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, color: "#FAF8F4", opacity: 0.85, cursor: "pointer" }}>{item}</span>
            ))}
            <button style={{ background: "#F7CE46", color: "#111111", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, padding: "10px 22px", borderRadius: 6, cursor: "pointer" }}>Plan Your Trip</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN PAGE ──────────────────────────────────────────────────

export default function DesignSystemPage() {
  const [activeSection, setActiveSection] = useState("colors");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["colors", "typography", "spacing", "components", "navigation", "cards", "animation", "tokens"];
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight / 2 && rect.bottom > 0) {
            setActiveSection(s);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#FAF8F4", minHeight: "100vh" }}>
      <SideNav active={activeSection} onNav={setActiveSection} />

      {/* ── Header ── */}
      <div style={{ background: "#111111", padding: "64px 48px 48px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 70% 20%, rgba(247,206,70,0.06) 0%, transparent 60%)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ marginBottom: 24 }}>
            <ZafsLogo width={120} height={30} />
          </div>
          <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 48, color: "#FAF8F4", margin: "0 0 12px", letterSpacing: "-0.02em", lineHeight: "1.1" }}>Design System</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#9B9590", margin: "0 0 24px", maxWidth: 600, lineHeight: "1.6" }}>
            The visual language for ZAFS Tours — colors, typography, components, spacing, and motion tokens. Every element derived from the golden triangle.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <BadgeDemo variant="gold">V2.0 — FEBRUARY 2026</BadgeDemo>
            <BadgeDemo variant="outline">NUXT · TAILWIND · GSAP</BadgeDemo>
          </div>
        </div>
      </div>

      {/* ── 01 Colors ── */}
      <Section id="colors" title="Color Palette" subtitle="01 — COLORS">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#9B9590", maxWidth: 600, lineHeight: "1.6", marginTop: -32, marginBottom: 40 }}>
          Built from the golden triangle in the ZAFS logo. Each accent maps to a business pillar — Gold for Kilimanjaro, Ochre for Safari, Teal for Zanzibar. Dark foundations make them all sing.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20, marginBottom: 48 }}>
          {Object.entries(COLORS).map(([key, color]) => (
            <ColorSwatch key={key} color={color} isSelected={selectedColor === key} onClick={() => setSelectedColor(key)} />
          ))}
        </div>
        <div>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 20, color: "#111111", marginBottom: 20 }}>Gradients</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {GRADIENTS.map((g) => (
              <div key={g.name} style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <div style={{ height: 80, background: g.css }} />
                <div style={{ background: "#fff", padding: "14px 16px" }}>
                  <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 13, color: "#2A2A2A" }}>{g.name}</div>
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#9B9590", marginTop: 4 }}>{g.usage}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Accessibility Principle */}
        <div style={{ marginTop: 48, padding: 32, background: "#111111", borderRadius: 16, border: "1px solid rgba(250,248,244,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#F7CE46", letterSpacing: "0.1em", textTransform: "uppercase" }}>ACCESSIBILITY PRINCIPLE</div>
            <BadgeDemo variant="gold">WCAG 2.1</BadgeDemo>
          </div>
          <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 18, color: "#FAF8F4", marginBottom: 12, lineHeight: "1.3" }}>
            ZAFS Gold is a dark-background-only text color
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#9B9590", lineHeight: "1.6", marginBottom: 20 }}>
            Gold (#F7CE46) on white scores just 1.51:1 — failing every WCAG level. On dark (#1a1a1a) it scores 11.50:1, which is excellent. On light backgrounds, use Charcoal for primary text and Ochre for accent text. Gold on light should only appear as fills (buttons, badges, backgrounds), never as text.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { label: "Gold on Dark", fg: "#F7CE46", bg: "#1a1a1a", ratio: "11.50:1", pass: "AAA" },
              { label: "Charcoal on Light", fg: "#2A2A2A", bg: "#FFFFFF", ratio: "14.35:1", pass: "AAA" },
              { label: "Ochre on Light", fg: "#D4722A", bg: "#FFFFFF", ratio: "3.37:1", pass: "AA LG" },
              { label: "Gold on Light", fg: "#F7CE46", bg: "#FFFFFF", ratio: "1.51:1", pass: "FAIL" },
            ].map((item) => (
              <div key={item.label} style={{ padding: 16, borderRadius: 8, background: item.bg, border: item.bg === "#FFFFFF" ? "1px solid #EDE8DF" : "1px solid rgba(250,248,244,0.08)" }}>
                <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 16, color: item.fg, marginBottom: 8 }}>Aa</div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#9B9590", letterSpacing: "0.04em", marginBottom: 4 }}>{item.label}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: item.bg === "#FFFFFF" ? "#2A2A2A" : "#FAF8F4", fontWeight: 600 }}>{item.ratio}</span>
                  <span style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, padding: "2px 6px", borderRadius: 9999,
                    background: item.pass === "FAIL" ? "rgba(220,38,38,0.12)" : item.pass === "AA LG" ? "rgba(212,114,42,0.12)" : "rgba(27,140,125,0.12)",
                    color: item.pass === "FAIL" ? "#DC2626" : item.pass === "AA LG" ? "#D4722A" : "#1B8C7D",
                  }}>{item.pass}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── 02 Typography ── */}
      <Section id="typography" title="Typography" subtitle="02 — TYPE SCALE" dark>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#9B9590", maxWidth: 600, lineHeight: "1.6", marginTop: -32, marginBottom: 48 }}>
          Three-tier system: Sora for headlines (geometric, modern, matches logo DNA), DM Sans for body (clean, readable), IBM Plex Mono for data and labels (precision, credibility). Zero calligraphy. Zero "African handwriting" fonts.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {TYPE_SCALE.map((t) => (
            <div key={t.name} style={{ padding: "28px 0", borderBottom: "1px solid rgba(250,248,244,0.06)", display: "grid", gridTemplateColumns: "200px 1fr", gap: 32, alignItems: "baseline" }}>
              <div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#F7CE46", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{t.name}</div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#9B9590", letterSpacing: "0.04em" }}>{t.font} · {t.weight} · {t.size}</div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#6B6560", letterSpacing: "0.04em", marginTop: 2 }}>LH: {t.lineHeight} · LS: {t.letterSpacing}</div>
              </div>
              <div style={{ fontFamily: `'${t.font}', sans-serif`, fontWeight: t.weight, fontSize: t.size, lineHeight: t.lineHeight, letterSpacing: t.letterSpacing, color: "#FAF8F4", textTransform: t.transform || "none" as any, overflow: "hidden", textOverflow: "ellipsis" }}>
                {t.sample}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48, padding: 32, background: "rgba(250,248,244,0.04)", borderRadius: 16, border: "1px solid rgba(250,248,244,0.06)" }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#F7CE46", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>FONT LOADING</div>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "#9B9590", lineHeight: "1.8" }}>
            @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
          </div>
        </div>
      </Section>

      {/* ── 03 Spacing & Radii ── */}
      <Section id="spacing" title="Spacing & Radii" subtitle="03 — SPATIAL SYSTEM">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-end", marginBottom: 48 }}>
          {SPACING.map((s) => (
            <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ width: Math.min(s, 60), height: s, background: "linear-gradient(135deg, #F7CE46, #D4722A)", borderRadius: 4, opacity: 0.8 }} />
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#9B9590" }}>{s}</span>
            </div>
          ))}
        </div>
        <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 20, color: "#111111", marginBottom: 20 }}>Border Radii</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {RADII.map((r) => (
            <div key={r.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ width: 72, height: 72, background: "#EDE8DF", border: "2px solid #D4722A", borderRadius: r.value }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 12, color: "#2A2A2A" }}>{r.name}</div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#9B9590" }}>{r.value}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 04 Components ── */}
      <Section id="components" title="Components" subtitle="04 — UI ELEMENTS" dark>
        <div style={{ marginBottom: 48 }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 20, color: "#FAF8F4", marginBottom: 20 }}>Buttons</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", marginBottom: 24 }}>
            <ButtonDemo variant="primary">Plan Your Trip</ButtonDemo>
            <ButtonDemo variant="secondary">View Details →</ButtonDemo>
            <ButtonDemo variant="ochre">Book Safari</ButtonDemo>
            <ButtonDemo variant="dark">Learn More</ButtonDemo>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
            <ButtonDemo variant="primary" size="small">Small</ButtonDemo>
            <ButtonDemo variant="primary" size="default">Default</ButtonDemo>
            <ButtonDemo variant="primary" size="large">Large</ButtonDemo>
          </div>
        </div>

        <div style={{ marginBottom: 48 }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 20, color: "#FAF8F4", marginBottom: 20 }}>Badges & Tags</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <BadgeDemo variant="gold">POPULAR</BadgeDemo>
            <BadgeDemo variant="ochre">8 DAYS</BadgeDemo>
            <BadgeDemo variant="green">ECO CERTIFIED</BadgeDemo>
            <BadgeDemo variant="dark">KILIMANJARO</BadgeDemo>
            <BadgeDemo variant="outline">4 SPOTS LEFT</BadgeDemo>
          </div>
        </div>

        <div style={{ marginBottom: 48 }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 20, color: "#FAF8F4", marginBottom: 20 }}>Form Inputs</h3>
          <div style={{ maxWidth: 400, display: "flex", flexDirection: "column", gap: 16, background: "#FAF8F4", padding: 32, borderRadius: 16 }}>
            <InputDemo />
            <div>
              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: "#2A2A2A", display: "block", marginBottom: 6 }}>Number of Travelers</label>
              <select style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#2A2A2A", background: "#FAF8F4", border: "1.5px solid #EDE8DF", borderRadius: 8, outline: "none" }}>
                <option>2 Adults</option>
                <option>3 Adults</option>
                <option>4 Adults</option>
              </select>
            </div>
            <button style={{ width: "100%", background: "#F7CE46", color: "#111111", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, padding: 14, borderRadius: 8, cursor: "pointer" }}>Get My Personalized Plan</button>
          </div>
        </div>

        <div>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 20, color: "#FAF8F4", marginBottom: 20 }}>Stat Counters (Scroll to trigger)</h3>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap", padding: 32, background: "rgba(250,248,244,0.04)", borderRadius: 16 }}>
            <StatCounter number={98} suffix="%" label="Summit Success Rate" />
            <StatCounter number={841} suffix="+" label="5-Star Reviews" />
            <StatCounter number={3000} suffix="+" label="Happy Travelers" />
            <StatCounter number={8} suffix="+" label="Years in Tanzania" />
          </div>
        </div>
      </Section>

      {/* ── 05 Navigation ── */}
      <Section id="navigation" title="Navigation" subtitle="05 — NAV STATES" dark style={{ position: "relative" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#9B9590", maxWidth: 600, lineHeight: "1.6", marginTop: -32, marginBottom: 40 }}>
          Transparent on hero, blurred dark on scroll. ZAFS logo with white letterforms + gold triangle. Kilimanjaro comes first in nav order (core revenue driver).
        </p>
        <NavDemo />
      </Section>

      {/* ── 06 Cards ── */}
      <Section id="cards" title="Card System" subtitle="06 — CONTENT CARDS">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#9B9590", maxWidth: 600, lineHeight: "1.6", marginTop: -32, marginBottom: 40 }}>
          Cards lift on hover with a smooth 0.4s dramatic ease. Price uses context-aware colors — Charcoal on light (14.35:1 AAA), Gold on dark (11.50:1 AAA). Badges use IBM Plex Mono uppercase. Works on both light and dark backgrounds.
        </p>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <CardDemo dark={false} />
          <div style={{ background: "#111111", padding: 24, borderRadius: 16 }}>
            <CardDemo dark={true} />
          </div>
        </div>
      </Section>

      {/* ── 07 Animation ── */}
      <Section id="animation" title="Motion & Easing" subtitle="07 — ANIMATION" dark>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#9B9590", maxWidth: 600, lineHeight: "1.6", marginTop: -32, marginBottom: 40 }}>
          Five easing curves for different contexts. "Dramatic" is the signature ZAFS easing — used for all scroll-driven reveals and hero animations. Click each card to preview the curve.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
          {EASING.map((e) => (
            <EasingCard key={e.name} e={e} />
          ))}
        </div>
      </Section>

      {/* ── 08 Design Tokens ── */}
      <Section id="tokens" title="Design Tokens" subtitle="08 — CSS VARIABLES">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#9B9590", maxWidth: 600, lineHeight: "1.6", marginTop: -32, marginBottom: 40 }}>
          Copy-paste ready CSS custom properties for the Nuxt + Tailwind implementation. These become the single source of truth across website, CRM templates, and printable documents.
        </p>
        <div style={{ background: "#111111", borderRadius: 16, padding: 32, fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, lineHeight: "2", color: "#9B9590", overflow: "auto" }}>
          <div style={{ color: "#6B6560" }}>{"/* ZAFS Design Tokens — v2.0 */"}</div>
          <div style={{ color: "#6B6560" }}>{":root {"}</div>
          <div style={{ color: "#6B6560", marginTop: 8 }}>&nbsp;&nbsp;{"/* Colors */"}</div>
          {Object.entries(COLORS).map(([key, c]) => (
            <div key={key}>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>{c.token}</span>: <span style={{ color: "#FAF8F4" }}>{c.hex}</span>;</div>
          ))}
          <div style={{ color: "#6B6560", marginTop: 16 }}>&nbsp;&nbsp;{"/* Typography */"}</div>
          <div>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--font-display</span>: <span style={{ color: "#FAF8F4" }}>'Sora', sans-serif</span>;</div>
          <div>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--font-body</span>: <span style={{ color: "#FAF8F4" }}>'DM Sans', sans-serif</span>;</div>
          <div>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--font-mono</span>: <span style={{ color: "#FAF8F4" }}>'IBM Plex Mono', monospace</span>;</div>
          <div style={{ color: "#6B6560", marginTop: 16 }}>&nbsp;&nbsp;{"/* Easing */"}</div>
          {EASING.map((e) => (
            <div key={e.name}>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--ease-{e.name.toLowerCase()}</span>: <span style={{ color: "#FAF8F4" }}>{e.value}</span>;</div>
          ))}
          <div style={{ color: "#6B6560", marginTop: 16 }}>&nbsp;&nbsp;{"/* Radii */"}</div>
          {RADII.map((r) => (
            <div key={r.name}>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--radius-{r.name.toLowerCase()}</span>: <span style={{ color: "#FAF8F4" }}>{r.value}</span>;</div>
          ))}
          <div style={{ color: "#6B6560" }}>{"}"}</div>
        </div>
      </Section>

      {/* ── Footer ── */}
      <div style={{ background: "#111111", padding: 48, textAlign: "center", borderTop: "1px solid rgba(250,248,244,0.06)" }}>
        <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
          <ZafsLogo opacity={0.3} />
        </div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#6B6560", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          ZAFS TOURS DESIGN SYSTEM · V2.0 · CONFIDENTIAL
        </div>
      </div>
    </div>
  );
}