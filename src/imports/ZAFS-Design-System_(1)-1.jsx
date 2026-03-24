import { useState, useEffect, useRef } from "react";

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
  { name: "Label", font: "IBM Plex Mono", weight: 500, size: "12px", lineHeight: "1.4", letterSpacing: "0.08em", sample: "5,895M · 7 DAYS · 98% SUCCESS", transform: "uppercase" },
  { name: "Micro", font: "IBM Plex Mono", weight: 400, size: "11px", lineHeight: "1.4", letterSpacing: "0.06em", sample: "LAST UPDATED · FEB 2026", transform: "uppercase" },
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

function ColorSwatch({ color, isSelected, onClick }) {
  const [copied, setCopied] = useState(false);
  const isDark = ["#111111", "#2A2A2A", "#3D6B4F", "#D4722A"].includes(color.hex);
  return (
    <div onClick={() => { onClick(); navigator.clipboard?.writeText(color.hex); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      style={{ cursor: "pointer", transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease", transform: isSelected ? "scale(1.03)" : "scale(1)", boxShadow: isSelected ? "0 8px 32px rgba(0,0,0,0.15)" : "0 2px 8px rgba(0,0,0,0.06)", borderRadius: "16px", overflow: "hidden", background: "#fff", border: isSelected ? "2px solid #F7CE46" : "2px solid transparent" }}>
      <div style={{ background: color.hex, height: "120px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        {copied && <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "11px", letterSpacing: "0.08em", color: isDark ? "#FAF8F4" : "#111111", background: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.08)", padding: "4px 12px", borderRadius: "9999px", textTransform: "uppercase" }}>Copied</span>}
      </div>
      <div style={{ padding: "16px" }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "14px", color: "#2A2A2A", marginBottom: "2px" }}>{color.name}</div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#9B9590", letterSpacing: "0.04em", marginBottom: "8px" }}>{color.hex}</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#9B9590", lineHeight: "1.5" }}>{color.usage}</div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#C8C3BD", marginTop: "8px", letterSpacing: "0.04em" }}>{color.token}</div>
      </div>
    </div>
  );
}

function ButtonDemo({ variant, children, size = "default" }) {
  const [hovered, setHovered] = useState(false);
  const styles = {
    primary: {
      background: hovered ? "#e5bd35" : "#F7CE46",
      color: "#111111",
      border: "none",
      boxShadow: hovered ? "0 6px 24px rgba(247,206,70,0.35)" : "0 2px 8px rgba(247,206,70,0.2)",
    },
    secondary: {
      background: hovered ? "rgba(247,206,70,0.08)" : "transparent",
      color: hovered ? "#F7CE46" : "#FAF8F4",
      border: "1.5px solid " + (hovered ? "#F7CE46" : "rgba(250,248,244,0.3)"),
    },
    dark: {
      background: hovered ? "#2A2A2A" : "#111111",
      color: "#FAF8F4",
      border: "none",
      boxShadow: hovered ? "0 6px 24px rgba(0,0,0,0.25)" : "0 2px 8px rgba(0,0,0,0.15)",
    },
    ghost: {
      background: hovered ? "rgba(155,149,144,0.08)" : "transparent",
      color: "#2A2A2A",
      border: "none",
    },
    ochre: {
      background: hovered ? "#c5671f" : "#D4722A",
      color: "#FAF8F4",
      border: "none",
      boxShadow: hovered ? "0 6px 24px rgba(212,114,42,0.3)" : "0 2px 8px rgba(212,114,42,0.15)",
    },
  };
  const sizeStyles = {
    small: { padding: "8px 20px", fontSize: "13px" },
    default: { padding: "12px 28px", fontSize: "15px" },
    large: { padding: "16px 36px", fontSize: "16px" },
  };
  return (
    <button onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ ...styles[variant], ...sizeStyles[size], fontFamily: "'DM Sans', sans-serif", fontWeight: 600, borderRadius: "6px", cursor: "pointer", transition: "all 0.25s cubic-bezier(0.25, 0.1, 0.25, 1)", display: "inline-flex", alignItems: "center", gap: "8px", letterSpacing: "0.01em", transform: hovered ? "translateY(-1px)" : "translateY(0)" }}>
      {children}
    </button>
  );
}

function CardDemo({ dark }) {
  const [hovered, setHovered] = useState(false);
  const bg = dark ? "#1a1a1a" : "#fff";
  const textColor = dark ? "#FAF8F4" : "#2A2A2A";
  const subColor = dark ? "#9B9590" : "#9B9590";
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: bg, borderRadius: "12px", overflow: "hidden", transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease", transform: hovered ? "translateY(-4px)" : "translateY(0)", boxShadow: hovered ? (dark ? "0 16px 48px rgba(0,0,0,0.4)" : "0 16px 48px rgba(0,0,0,0.1)") : (dark ? "0 4px 16px rgba(0,0,0,0.3)" : "0 2px 12px rgba(0,0,0,0.06)"), cursor: "pointer", maxWidth: "320px" }}>
      <div style={{ height: "180px", background: `linear-gradient(135deg, ${dark ? '#1a1a1a' : '#EDE8DF'} 0%, ${dark ? '#2A2A2A' : '#FAF8F4'} 100%)`, display: "flex", alignItems: "flex-end", padding: "16px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "12px", left: "12px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#111111", background: "#F7CE46", padding: "4px 10px", borderRadius: "9999px", fontWeight: 600 }}>POPULAR</div>
        <div style={{ position: "absolute", bottom: "12px", right: "12px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase", color: dark ? "#9B9590" : "#9B9590" }}>8 DAYS · LEMOSHO</div>
      </div>
      <div style={{ padding: "20px" }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "18px", color: textColor, marginBottom: "8px", lineHeight: "1.3" }}>Kilimanjaro Lemosho Route</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: subColor, lineHeight: "1.5", marginBottom: "16px" }}>The most scenic route with highest success rate and gradual acclimatization.</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: dark ? subColor : "#D4722A", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "2px" }}>FROM</div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "22px", color: dark ? "#F7CE46" : "#2A2A2A" }}>$2,269</div>
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: dark ? "#F7CE46" : "#D4722A", display: "flex", alignItems: "center", gap: "4px" }}>
            View Details →
          </div>
        </div>
      </div>
    </div>
  );
}

function BadgeDemo({ variant, children }) {
  const styles = {
    gold: { background: "#F7CE46", color: "#111111" },
    ochre: { background: "rgba(212,114,42,0.12)", color: "#D4722A" },
    green: { background: "rgba(27,140,125,0.12)", color: "#1B8C7D" },
    dark: { background: "rgba(250,248,244,0.1)", color: "#FAF8F4" },
    outline: { background: "transparent", color: "#9B9590", border: "1px solid #9B9590" },
  };
  return (
    <span style={{ ...styles[variant], fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "5px 12px", borderRadius: "9999px", display: "inline-block", border: styles[variant].border || "none" }}>
      {children}
    </span>
  );
}

function NavDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Transparent State — shown over a simulated hero image */}
      <div style={{ position: "relative" }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "9px", color: "#F7CE46", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>STATE 1 · TRANSPARENT — OVER HERO VIDEO / IMAGE</div>
        <div style={{ borderRadius: "12px", overflow: "hidden", position: "relative", height: "160px", background: "linear-gradient(135deg, #3D6B4F 0%, #2a4a38 30%, #D4722A 70%, #F7CE46 100%)" }}>
          {/* Simulated hero image texture */}
          <div style={{ position: "absolute", inset: 0, background: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><rect fill=\"rgba(0,0,0,0.15)\" width=\"200\" height=\"200\"/><circle cx=\"60\" cy=\"80\" r=\"40\" fill=\"rgba(0,0,0,0.08)\"/><circle cx=\"150\" cy=\"120\" r=\"60\" fill=\"rgba(0,0,0,0.06)\"/></svg>')", opacity: 0.5 }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.15)" }} />
          {/* The actual nav bar */}
          <div style={{ position: "relative", background: "transparent", borderBottom: "1px solid rgba(250,248,244,0.15)", padding: "0 32px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <svg width="80" height="20" viewBox="0 0 196 50" fill="none"><path d="M3.45383 0V6.92056H30.7358L0 47.253H1.6929H43.4167V40.333H14.3394L44.4155 0H3.45383Z" fill="#FAF8F4"/><path d="M101.204 44.1689C101.204 43.7893 101.115 43.3933 100.93 43.0206L81.4722 3.85039C80.8375 2.57129 79.8984 1.60345 78.8132 0.962645C77.7271 0.319688 76.496 0 75.2638 0C74.0218 0 72.7782 0.324883 71.6854 0.97877C70.5935 1.62997 69.6522 2.61286 69.0232 3.90953L50.0512 43.043C49.8732 43.4116 49.7885 43.8008 49.7885 44.1766C49.7895 44.8632 50.0621 45.5087 50.5245 45.9879C50.9805 46.4635 51.6386 46.7769 52.3892 46.7769H53.9709L54.1794 46.7649H88.4552L85.0263 39.9187H58.9774L73.7356 9.96063C73.9054 9.6155 74.1585 9.35567 74.4414 9.1883C74.7309 9.01662 75.0586 8.93043 75.3912 8.93043C75.7219 8.93043 76.0491 9.01663 76.3369 9.18615C76.6217 9.35351 76.874 9.61192 77.0424 9.95436L91.0187 38.0783L95.3697 46.7643H96.7566L96.9654 46.7764H98.6048C99.3529 46.7764 100.012 46.4629 100.468 45.9874C100.93 45.5082 101.204 44.8627 101.204 44.1771V44.1689Z" fill="#F7CE46"/><path d="M106.577 47.253H107.415H113.905V25.5387H132.142V18.6181H113.905V6.92056H144.064V0H106.577V47.253Z" fill="#FAF8F4"/><path d="M190.944 24.2845C188.091 21.691 184.244 20.1494 179.502 19.6134C177.904 19.4186 175.679 19.2387 172.812 19.0735C169.737 18.8832 167.209 18.5656 165.251 18.1316C163.296 17.7039 161.914 17.143 161.144 16.5604C160.475 16.0381 160.01 15.5043 159.722 14.9701C159.433 14.4341 159.288 13.8556 159.287 13.1815C159.29 12.3323 159.513 11.5947 159.982 10.8867C160.451 10.181 161.185 9.50637 162.222 8.88617C164.283 7.65025 166.956 7.00318 170.289 7.00318C173.463 7.00318 176.545 7.55618 179.55 8.66433C182.554 9.77302 185.423 11.4238 188.165 13.6295L188.861 14.1898L193.147 8.07961L192.488 7.59363C189.094 5.09671 185.501 3.20332 181.719 1.92206C177.937 0.642957 174.096 0 170.208 0C164.859 0 160.416 1.21459 156.968 3.70847C155.248 4.9512 153.927 6.39033 153.04 8.02406C152.152 9.65546 151.71 11.4752 151.711 13.4295C151.708 15.5912 152.312 17.5879 153.507 19.3312C154.702 21.0823 156.442 22.4904 158.663 23.5563C160.151 24.2309 162.16 24.7675 164.753 25.2165C167.343 25.6629 170.514 26.0163 174.275 26.2793C175.792 26.3619 176.939 26.4445 177.713 26.5246C180.954 26.7929 183.397 27.6219 185.107 28.9363C185.967 29.5959 186.583 30.3198 186.992 31.1146C187.398 31.9104 187.604 32.7845 187.606 33.781C187.604 35.0544 187.312 36.1724 186.73 37.1936C186.146 38.2129 185.261 39.1438 184.033 39.9816C181.581 41.6512 178.345 42.5186 174.252 42.519C170.949 42.519 167.608 41.8803 164.214 40.5923C160.818 39.3033 157.544 37.4354 154.386 34.9754L153.676 34.4234L149.437 40.7342L150.057 41.215C153.643 43.9911 157.434 46.0612 161.42 47.4141C165.405 48.767 169.715 49.4396 174.334 49.4396C180.453 49.4412 185.5 48.0316 189.377 45.1455C191.309 43.7092 192.789 42.0483 193.781 40.1687C194.773 38.2898 195.266 36.1995 195.266 33.9457C195.266 32.0518 194.906 30.2804 194.18 28.6598C193.453 27.0397 192.366 25.5767 190.944 24.2845Z" fill="#FAF8F4"/></svg>
            <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
              {["Kilimanjaro", "Safari", "Zanzibar", "About"].map((item) => (
                <span key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#FAF8F4", opacity: 0.85, cursor: "pointer" }}>{item}</span>
              ))}
              <button style={{ background: "#F7CE46", color: "#111111", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, padding: "10px 22px", borderRadius: "6px", cursor: "pointer" }}>Plan Your Trip</button>
            </div>
          </div>
          {/* Simulated hero text below nav */}
          <div style={{ position: "relative", padding: "24px 32px" }}>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "28px", color: "#FAF8F4", opacity: 0.9 }}>Tanzania Is Calling</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "rgba(250,248,244,0.6)", marginTop: "4px" }}>Hero video plays behind the transparent navigation</div>
          </div>
        </div>
      </div>

      {/* Scrolled State — solid dark with blur */}
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "9px", color: "#F7CE46", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>STATE 2 · SCROLLED — DARK BACKDROP BLUR (AFTER USER SCROLLS)</div>
        <div style={{ background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)", borderRadius: "12px", padding: "0 32px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid rgba(250,248,244,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }}>
          <svg width="80" height="20" viewBox="0 0 196 50" fill="none"><path d="M3.45383 0V6.92056H30.7358L0 47.253H1.6929H43.4167V40.333H14.3394L44.4155 0H3.45383Z" fill="#FAF8F4"/><path d="M101.204 44.1689C101.204 43.7893 101.115 43.3933 100.93 43.0206L81.4722 3.85039C80.8375 2.57129 79.8984 1.60345 78.8132 0.962645C77.7271 0.319688 76.496 0 75.2638 0C74.0218 0 72.7782 0.324883 71.6854 0.97877C70.5935 1.62997 69.6522 2.61286 69.0232 3.90953L50.0512 43.043C49.8732 43.4116 49.7885 43.8008 49.7885 44.1766C49.7895 44.8632 50.0621 45.5087 50.5245 45.9879C50.9805 46.4635 51.6386 46.7769 52.3892 46.7769H53.9709L54.1794 46.7649H88.4552L85.0263 39.9187H58.9774L73.7356 9.96063C73.9054 9.6155 74.1585 9.35567 74.4414 9.1883C74.7309 9.01662 75.0586 8.93043 75.3912 8.93043C75.7219 8.93043 76.0491 9.01663 76.3369 9.18615C76.6217 9.35351 76.874 9.61192 77.0424 9.95436L91.0187 38.0783L95.3697 46.7643H96.7566L96.9654 46.7764H98.6048C99.3529 46.7764 100.012 46.4629 100.468 45.9874C100.93 45.5082 101.204 44.8627 101.204 44.1771V44.1689Z" fill="#F7CE46"/><path d="M106.577 47.253H107.415H113.905V25.5387H132.142V18.6181H113.905V6.92056H144.064V0H106.577V47.253Z" fill="#FAF8F4"/><path d="M190.944 24.2845C188.091 21.691 184.244 20.1494 179.502 19.6134C177.904 19.4186 175.679 19.2387 172.812 19.0735C169.737 18.8832 167.209 18.5656 165.251 18.1316C163.296 17.7039 161.914 17.143 161.144 16.5604C160.475 16.0381 160.01 15.5043 159.722 14.9701C159.433 14.4341 159.288 13.8556 159.287 13.1815C159.29 12.3323 159.513 11.5947 159.982 10.8867C160.451 10.181 161.185 9.50637 162.222 8.88617C164.283 7.65025 166.956 7.00318 170.289 7.00318C173.463 7.00318 176.545 7.55618 179.55 8.66433C182.554 9.77302 185.423 11.4238 188.165 13.6295L188.861 14.1898L193.147 8.07961L192.488 7.59363C189.094 5.09671 185.501 3.20332 181.719 1.92206C177.937 0.642957 174.096 0 170.208 0C164.859 0 160.416 1.21459 156.968 3.70847C155.248 4.9512 153.927 6.39033 153.04 8.02406C152.152 9.65546 151.71 11.4752 151.711 13.4295C151.708 15.5912 152.312 17.5879 153.507 19.3312C154.702 21.0823 156.442 22.4904 158.663 23.5563C160.151 24.2309 162.16 24.7675 164.753 25.2165C167.343 25.6629 170.514 26.0163 174.275 26.2793C175.792 26.3619 176.939 26.4445 177.713 26.5246C180.954 26.7929 183.397 27.6219 185.107 28.9363C185.967 29.5959 186.583 30.3198 186.992 31.1146C187.398 31.9104 187.604 32.7845 187.606 33.781C187.604 35.0544 187.312 36.1724 186.73 37.1936C186.146 38.2129 185.261 39.1438 184.033 39.9816C181.581 41.6512 178.345 42.5186 174.252 42.519C170.949 42.519 167.608 41.8803 164.214 40.5923C160.818 39.3033 157.544 37.4354 154.386 34.9754L153.676 34.4234L149.437 40.7342L150.057 41.215C153.643 43.9911 157.434 46.0612 161.42 47.4141C165.405 48.767 169.715 49.4396 174.334 49.4396C180.453 49.4412 185.5 48.0316 189.377 45.1455C191.309 43.7092 192.789 42.0483 193.781 40.1687C194.773 38.2898 195.266 36.1995 195.266 33.9457C195.266 32.0518 194.906 30.2804 194.18 28.6598C193.453 27.0397 192.366 25.5767 190.944 24.2845Z" fill="#FAF8F4"/></svg>
          <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            {["Kilimanjaro", "Safari", "Zanzibar", "About"].map((item) => (
              <span key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#FAF8F4", opacity: 0.85, cursor: "pointer" }}>{item}</span>
            ))}
            <button style={{ background: "#F7CE46", color: "#111111", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, padding: "10px 22px", borderRadius: "6px", cursor: "pointer" }}>Plan Your Trip</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputDemo() {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 500, color: "#2A2A2A", display: "block", marginBottom: "6px" }}>Travel Date</label>
      <input placeholder="Select your arrival date" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#2A2A2A", background: "#FAF8F4", border: focused ? "1.5px solid #F7CE46" : "1.5px solid #EDE8DF", borderRadius: "8px", outline: "none", transition: "border-color 0.2s ease, box-shadow 0.2s ease", boxShadow: focused ? "0 0 0 3px rgba(247,206,70,0.12)" : "none" }} />
    </div>
  );
}

function StatCounter({ number, label, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const dur = 1800;
    const step = (ts) => { if (!start) start = ts; const p = Math.min((ts - start) / dur, 1); const ease = 1 - Math.pow(1 - p, 3); setCount(Math.floor(ease * number)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, [visible, number]);
  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "42px", color: "#F7CE46", lineHeight: "1" }}>{count}{suffix}</div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "11px", color: "#9B9590", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "8px" }}>{label}</div>
    </div>
  );
}

function Section({ id, title, subtitle, children, dark, style: customStyle }) {
  return (
    <section id={id} style={{ padding: "80px 48px", background: dark ? "#111111" : "#FAF8F4", color: dark ? "#FAF8F4" : "#2A2A2A", ...customStyle }}>
      {(title || subtitle) && (
        <div style={{ marginBottom: "48px" }}>
          {subtitle && <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "11px", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F7CE46", marginBottom: "12px" }}>{subtitle}</div>}
          {title && <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "36px", lineHeight: "1.15", letterSpacing: "-0.015em", margin: 0, color: dark ? "#FAF8F4" : "#111111" }}>{title}</h2>}
        </div>
      )}
      {children}
    </section>
  );
}

function EasingCard({ easing }) {
  const [playing, setPlaying] = useState(false);
  const [key, setKey] = useState(0);
  const isDramatic = easing.name === "Dramatic";

  const handleClick = () => {
    setPlaying(false);
    setKey((k) => k + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPlaying(true);
      });
    });
  };

  return (
    <div onClick={handleClick}
      style={{ background: "rgba(250,248,244,0.04)", borderRadius: "12px", padding: "24px", border: isDramatic ? "1px solid rgba(247,206,70,0.25)" : "1px solid rgba(250,248,244,0.06)", cursor: "pointer", position: "relative", overflow: "hidden" }}>
      {isDramatic && <div style={{ position: "absolute", top: "10px", right: "10px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "8px", color: "#111111", background: "#F7CE46", padding: "2px 8px", borderRadius: "9999px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>SIGNATURE</div>}
      <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "14px", color: "#FAF8F4", marginBottom: "4px" }}>{easing.name}</div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#9B9590", marginBottom: "16px" }}>{easing.usage}</div>
      <div style={{ height: "40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: "100%", height: "1px", background: "rgba(250,248,244,0.08)" }} />
        <div style={{ position: "absolute", left: 0, top: "50%", width: "100%", height: "1px", transform: "translateY(-50%)", background: playing ? "linear-gradient(90deg, rgba(247,206,70,0.15), transparent)" : "none", transition: playing ? `all 1s ${easing.value}` : "none" }} />
        <div key={key} style={{ position: "absolute", top: "50%", left: playing ? "calc(100% - 16px)" : "0px", transform: "translateY(-50%)", width: "16px", height: "16px", borderRadius: "50%", background: "#F7CE46", boxShadow: playing ? "0 0 12px rgba(247,206,70,0.4)" : "none", transition: playing ? `left 1s ${easing.value}` : "none" }} />
      </div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "9px", color: "#6B6560", marginTop: "12px", letterSpacing: "0.02em", wordBreak: "break-all" }}>{easing.value}</div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "9px", color: "#F7CE46", marginTop: "6px", letterSpacing: "0.08em", textTransform: "uppercase" }}>↑ CLICK TO PREVIEW</div>
    </div>
  );
}

function SideNav({ active, onNav }) {
  const items = ["Colors", "Typography", "Spacing", "Components", "Navigation", "Cards", "Animation", "Tokens"];
  return (
    <nav style={{ position: "fixed", left: "0", top: "50%", transform: "translateY(-50%)", zIndex: 100, display: "flex", flexDirection: "column", gap: "2px", padding: "12px 0" }}>
      {items.map((item) => (
        <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => { e.preventDefault(); onNav(item.toLowerCase()); document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}
          style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "9px", letterSpacing: "0.1em", textTransform: "uppercase", color: active === item.toLowerCase() ? "#F7CE46" : "#9B9590", textDecoration: "none", padding: "8px 16px", borderLeft: active === item.toLowerCase() ? "2px solid #F7CE46" : "2px solid transparent", transition: "all 0.2s ease", cursor: "pointer" }}>
          {item}
        </a>
      ))}
    </nav>
  );
}

export default function ZAFSDesignSystem() {
  const [activeSection, setActiveSection] = useState("colors");
  const [selectedColor, setSelectedColor] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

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

      {/* Header */}
      <div style={{ background: "#111111", padding: "64px 48px 48px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 70% 20%, rgba(247,206,70,0.06) 0%, transparent 60%)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ marginBottom: "24px" }}>
            <svg width="120" height="30" viewBox="0 0 196 50" fill="none"><path d="M3.45383 0V6.92056H30.7358L0 47.253H1.6929H43.4167V40.333H14.3394L44.4155 0H3.45383Z" fill="#FAF8F4"/><path d="M101.204 44.1689C101.204 43.7893 101.115 43.3933 100.93 43.0206L81.4722 3.85039C80.8375 2.57129 79.8984 1.60345 78.8132 0.962645C77.7271 0.319688 76.496 0 75.2638 0C74.0218 0 72.7782 0.324883 71.6854 0.97877C70.5935 1.62997 69.6522 2.61286 69.0232 3.90953L50.0512 43.043C49.8732 43.4116 49.7885 43.8008 49.7885 44.1766C49.7895 44.8632 50.0621 45.5087 50.5245 45.9879C50.9805 46.4635 51.6386 46.7769 52.3892 46.7769H53.9709L54.1794 46.7649H88.4552L85.0263 39.9187H58.9774L73.7356 9.96063C73.9054 9.6155 74.1585 9.35567 74.4414 9.1883C74.7309 9.01662 75.0586 8.93043 75.3912 8.93043C75.7219 8.93043 76.0491 9.01663 76.3369 9.18615C76.6217 9.35351 76.874 9.61192 77.0424 9.95436L91.0187 38.0783L95.3697 46.7643H96.7566L96.9654 46.7764H98.6048C99.3529 46.7764 100.012 46.4629 100.468 45.9874C100.93 45.5082 101.204 44.8627 101.204 44.1771V44.1689Z" fill="#F7CE46"/><path d="M106.577 47.253H107.415H113.905V25.5387H132.142V18.6181H113.905V6.92056H144.064V0H106.577V47.253Z" fill="#FAF8F4"/><path d="M190.944 24.2845C188.091 21.691 184.244 20.1494 179.502 19.6134C177.904 19.4186 175.679 19.2387 172.812 19.0735C169.737 18.8832 167.209 18.5656 165.251 18.1316C163.296 17.7039 161.914 17.143 161.144 16.5604C160.475 16.0381 160.01 15.5043 159.722 14.9701C159.433 14.4341 159.288 13.8556 159.287 13.1815C159.29 12.3323 159.513 11.5947 159.982 10.8867C160.451 10.181 161.185 9.50637 162.222 8.88617C164.283 7.65025 166.956 7.00318 170.289 7.00318C173.463 7.00318 176.545 7.55618 179.55 8.66433C182.554 9.77302 185.423 11.4238 188.165 13.6295L188.861 14.1898L193.147 8.07961L192.488 7.59363C189.094 5.09671 185.501 3.20332 181.719 1.92206C177.937 0.642957 174.096 0 170.208 0C164.859 0 160.416 1.21459 156.968 3.70847C155.248 4.9512 153.927 6.39033 153.04 8.02406C152.152 9.65546 151.71 11.4752 151.711 13.4295C151.708 15.5912 152.312 17.5879 153.507 19.3312C154.702 21.0823 156.442 22.4904 158.663 23.5563C160.151 24.2309 162.16 24.7675 164.753 25.2165C167.343 25.6629 170.514 26.0163 174.275 26.2793C175.792 26.3619 176.939 26.4445 177.713 26.5246C180.954 26.7929 183.397 27.6219 185.107 28.9363C185.967 29.5959 186.583 30.3198 186.992 31.1146C187.398 31.9104 187.604 32.7845 187.606 33.781C187.604 35.0544 187.312 36.1724 186.73 37.1936C186.146 38.2129 185.261 39.1438 184.033 39.9816C181.581 41.6512 178.345 42.5186 174.252 42.519C170.949 42.519 167.608 41.8803 164.214 40.5923C160.818 39.3033 157.544 37.4354 154.386 34.9754L153.676 34.4234L149.437 40.7342L150.057 41.215C153.643 43.9911 157.434 46.0612 161.42 47.4141C165.405 48.767 169.715 49.4396 174.334 49.4396C180.453 49.4412 185.5 48.0316 189.377 45.1455C191.309 43.7092 192.789 42.0483 193.781 40.1687C194.773 38.2898 195.266 36.1995 195.266 33.9457C195.266 32.0518 194.906 30.2804 194.18 28.6598C193.453 27.0397 192.366 25.5767 190.944 24.2845Z" fill="#FAF8F4"/></svg>
          </div>
          <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "48px", color: "#FAF8F4", margin: "0 0 12px", letterSpacing: "-0.02em", lineHeight: "1.1" }}>Design System</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", color: "#9B9590", margin: "0 0 24px", maxWidth: "600px", lineHeight: "1.6" }}>The visual language for ZAFS Tours — colors, typography, components, spacing, and motion tokens. Every element derived from the golden triangle.</p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <BadgeDemo variant="gold">V2.0 — FEBRUARY 2026</BadgeDemo>
            <BadgeDemo variant="outline">NUXT · TAILWIND · GSAP</BadgeDemo>
          </div>
        </div>
      </div>

      {/* Colors */}
      <Section id="colors" title="Color Palette" subtitle="01 — COLORS">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#9B9590", maxWidth: "600px", lineHeight: "1.6", marginTop: "-32px", marginBottom: "40px" }}>Built from the golden triangle in the ZAFS logo. Each accent maps to a business pillar — Gold for Kilimanjaro, Ochre for Safari, Teal for Zanzibar. Dark foundations make them all sing.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px", marginBottom: "48px" }}>
          {Object.entries(COLORS).map(([key, color]) => (
            <ColorSwatch key={key} color={color} isSelected={selectedColor === key} onClick={() => setSelectedColor(key)} />
          ))}
        </div>
        <div>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "20px", color: "#111111", marginBottom: "20px" }}>Gradients</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
            {GRADIENTS.map((g) => (
              <div key={g.name} style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <div style={{ height: "80px", background: g.css }} />
                <div style={{ background: "#fff", padding: "14px 16px" }}>
                  <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "13px", color: "#2A2A2A" }}>{g.name}</div>
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#9B9590", marginTop: "4px" }}>{g.usage}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Typography */}
      <Section id="typography" title="Typography" subtitle="02 — TYPE SCALE" dark>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#9B9590", maxWidth: "600px", lineHeight: "1.6", marginTop: "-32px", marginBottom: "48px" }}>Three-tier system: Sora for headlines (geometric, modern, matches logo DNA), DM Sans for body (clean, readable), IBM Plex Mono for data and labels (precision, credibility). Zero calligraphy. Zero "African handwriting" fonts.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {TYPE_SCALE.map((t, i) => (
            <div key={t.name} style={{ padding: "28px 0", borderBottom: "1px solid rgba(250,248,244,0.06)", display: "grid", gridTemplateColumns: "200px 1fr", gap: "32px", alignItems: "baseline" }}>
              <div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#F7CE46", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>{t.name}</div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#9B9590", letterSpacing: "0.04em" }}>{t.font} · {t.weight} · {t.size}</div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#6B6560", letterSpacing: "0.04em", marginTop: "2px" }}>LH: {t.lineHeight} · LS: {t.letterSpacing}</div>
              </div>
              <div style={{ fontFamily: `'${t.font}', sans-serif`, fontWeight: t.weight, fontSize: t.size, lineHeight: t.lineHeight, letterSpacing: t.letterSpacing, color: "#FAF8F4", textTransform: t.transform || "none", overflow: "hidden", textOverflow: "ellipsis" }}>
                {t.sample}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "48px", padding: "32px", background: "rgba(250,248,244,0.04)", borderRadius: "16px", border: "1px solid rgba(250,248,244,0.06)" }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#F7CE46", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px" }}>FONT LOADING</div>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#9B9590", lineHeight: "1.8" }}>
            @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
          </div>
        </div>
      </Section>

      {/* Spacing */}
      <Section id="spacing" title="Spacing & Radii" subtitle="03 — SPATIAL SYSTEM">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-end", marginBottom: "48px" }}>
          {SPACING.map((s) => (
            <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: `${Math.min(s, 60)}px`, height: `${s}px`, background: "linear-gradient(135deg, #F7CE46, #D4722A)", borderRadius: "4px", opacity: 0.8 }} />
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#9B9590" }}>{s}</span>
            </div>
          ))}
        </div>
        <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "20px", color: "#111111", marginBottom: "20px" }}>Border Radii</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {RADII.map((r) => (
            <div key={r.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "72px", height: "72px", background: "#EDE8DF", border: "2px solid #D4722A", borderRadius: r.value }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "12px", color: "#2A2A2A" }}>{r.name}</div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#9B9590" }}>{r.value}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Components */}
      <Section id="components" title="Components" subtitle="04 — UI ELEMENTS" dark>
        <div style={{ marginBottom: "48px" }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "20px", color: "#FAF8F4", marginBottom: "20px" }}>Buttons</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", marginBottom: "24px" }}>
            <ButtonDemo variant="primary">Plan Your Trip</ButtonDemo>
            <ButtonDemo variant="secondary">View Details →</ButtonDemo>
            <ButtonDemo variant="ochre">Book Safari</ButtonDemo>
            <ButtonDemo variant="dark">Learn More</ButtonDemo>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", marginBottom: "24px" }}>
            <ButtonDemo variant="primary" size="small">Small</ButtonDemo>
            <ButtonDemo variant="primary" size="default">Default</ButtonDemo>
            <ButtonDemo variant="primary" size="large">Large</ButtonDemo>
          </div>
        </div>

        <div style={{ marginBottom: "48px" }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "20px", color: "#FAF8F4", marginBottom: "20px" }}>Badges & Tags</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <BadgeDemo variant="gold">POPULAR</BadgeDemo>
            <BadgeDemo variant="ochre">SAFARI</BadgeDemo>
            <BadgeDemo variant="green">ZANZIBAR</BadgeDemo>
            <BadgeDemo variant="dark">KILIMANJARO</BadgeDemo>
            <BadgeDemo variant="outline">4 SPOTS LEFT</BadgeDemo>
          </div>
        </div>

        <div style={{ marginBottom: "48px" }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "20px", color: "#FAF8F4", marginBottom: "20px" }}>Form Inputs</h3>
          <div style={{ maxWidth: "400px", display: "flex", flexDirection: "column", gap: "16px", background: "#FAF8F4", padding: "32px", borderRadius: "16px" }}>
            <InputDemo />
            <div>
              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 500, color: "#2A2A2A", display: "block", marginBottom: "6px" }}>Number of Travelers</label>
              <select style={{ width: "100%", padding: "14px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#2A2A2A", background: "#FAF8F4", border: "1.5px solid #EDE8DF", borderRadius: "8px", outline: "none", appearance: "auto" }}>
                <option>2 Adults</option>
                <option>3 Adults</option>
                <option>4 Adults</option>
              </select>
            </div>
            <button style={{ width: "100%", background: "#F7CE46", color: "#111111", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600, padding: "14px", borderRadius: "8px", cursor: "pointer" }}>Get My Personalized Plan</button>
          </div>
        </div>

        <div>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "20px", color: "#FAF8F4", marginBottom: "20px" }}>Stat Counters (Scroll to trigger)</h3>
          <div style={{ display: "flex", gap: "48px", flexWrap: "wrap", padding: "32px", background: "rgba(250,248,244,0.04)", borderRadius: "16px" }}>
            <StatCounter number={98} suffix="%" label="Summit Success Rate" />
            <StatCounter number={575} suffix="+" label="5-Star Reviews" />
            <StatCounter number={3000} suffix="+" label="Happy Travelers" />
            <StatCounter number={8} suffix="+" label="Years in Tanzania" />
          </div>
        </div>
      </Section>

      {/* Navigation */}
      <Section id="navigation" title="Navigation" subtitle="05 — NAV STATES" dark style={{ position: "relative" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#9B9590", maxWidth: "600px", lineHeight: "1.6", marginTop: "-32px", marginBottom: "40px" }}>Transparent on hero, blurred dark on scroll. ZAFS logo with white letterforms + gold triangle. Kilimanjaro comes first in nav order (core revenue driver).</p>
        <NavDemo />
      </Section>

      {/* Cards */}
      <Section id="cards" title="Card System" subtitle="06 — CONTENT CARDS">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#9B9590", maxWidth: "600px", lineHeight: "1.6", marginTop: "-32px", marginBottom: "40px" }}>Cards lift on hover with a smooth 0.4s dramatic ease. Price always in ZAFS Gold. Badges use IBM Plex Mono uppercase. Works on both light and dark backgrounds.</p>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          <CardDemo dark={false} />
          <div style={{ background: "#111111", padding: "24px", borderRadius: "16px" }}>
            <CardDemo dark={true} />
          </div>
        </div>
      </Section>

      {/* Animation */}
      <Section id="animation" title="Motion & Easing" subtitle="07 — ANIMATION" dark>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#9B9590", maxWidth: "600px", lineHeight: "1.6", marginTop: "-32px", marginBottom: "40px" }}>Five easing curves for different contexts. "Dramatic" is the signature ZAFS easing — used for all scroll-driven reveals and hero animations. Click each card to preview the curve.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
          {EASING.map((e) => (
            <EasingCard key={e.name} easing={e} />
          ))}
        </div>
      </Section>

      {/* Tokens */}
      <Section id="tokens" title="Design Tokens" subtitle="08 — CSS VARIABLES">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#9B9590", maxWidth: "600px", lineHeight: "1.6", marginTop: "-32px", marginBottom: "40px" }}>Copy-paste ready CSS custom properties for the Nuxt + Tailwind implementation. These become the single source of truth across website, CRM templates, and printable documents.</p>
        <div style={{ background: "#111111", borderRadius: "16px", padding: "32px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", lineHeight: "2", color: "#9B9590", overflow: "auto" }}>
          <div style={{ color: "#6B6560" }}>/* ZAFS Design Tokens — v2.0 */</div>
          <div style={{ color: "#6B6560" }}>:root {"{"}</div>
          <div style={{ color: "#6B6560", marginTop: "8px" }}>&nbsp;&nbsp;/* Colors */</div>
          {Object.entries(COLORS).map(([key, c]) => (
            <div key={key}>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>{c.token}</span>: <span style={{ color: "#FAF8F4" }}>{c.hex}</span>;</div>
          ))}
          <div style={{ color: "#6B6560", marginTop: "16px" }}>&nbsp;&nbsp;/* Typography */</div>
          <div>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--font-display</span>: <span style={{ color: "#FAF8F4" }}>'Sora', sans-serif</span>;</div>
          <div>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--font-body</span>: <span style={{ color: "#FAF8F4" }}>'DM Sans', sans-serif</span>;</div>
          <div>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--font-mono</span>: <span style={{ color: "#FAF8F4" }}>'IBM Plex Mono', monospace</span>;</div>
          <div style={{ color: "#6B6560", marginTop: "16px" }}>&nbsp;&nbsp;/* Easing */</div>
          {EASING.map((e) => (
            <div key={e.name}>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--ease-{e.name.toLowerCase()}</span>: <span style={{ color: "#FAF8F4" }}>{e.value}</span>;</div>
          ))}
          <div style={{ color: "#6B6560", marginTop: "16px" }}>&nbsp;&nbsp;/* Radii */</div>
          {RADII.map((r) => (
            <div key={r.name}>&nbsp;&nbsp;<span style={{ color: "#F7CE46" }}>--radius-{r.name.toLowerCase()}</span>: <span style={{ color: "#FAF8F4" }}>{r.value}</span>;</div>
          ))}
          <div style={{ color: "#6B6560" }}>{"}"}</div>
        </div>
      </Section>

      {/* Footer */}
      <div style={{ background: "#111111", padding: "48px", textAlign: "center", borderTop: "1px solid rgba(250,248,244,0.06)" }}>
        <svg width="80" height="20" viewBox="0 0 196 50" fill="none" style={{ marginBottom: "16px", opacity: 0.3 }}><path d="M3.45383 0V6.92056H30.7358L0 47.253H1.6929H43.4167V40.333H14.3394L44.4155 0H3.45383Z" fill="#FAF8F4"/><path d="M101.204 44.1689C101.204 43.7893 101.115 43.3933 100.93 43.0206L81.4722 3.85039C80.8375 2.57129 79.8984 1.60345 78.8132 0.962645C77.7271 0.319688 76.496 0 75.2638 0C74.0218 0 72.7782 0.324883 71.6854 0.97877C70.5935 1.62997 69.6522 2.61286 69.0232 3.90953L50.0512 43.043C49.8732 43.4116 49.7885 43.8008 49.7885 44.1766C49.7895 44.8632 50.0621 45.5087 50.5245 45.9879C50.9805 46.4635 51.6386 46.7769 52.3892 46.7769H53.9709L54.1794 46.7649H88.4552L85.0263 39.9187H58.9774L73.7356 9.96063C73.9054 9.6155 74.1585 9.35567 74.4414 9.1883C74.7309 9.01662 75.0586 8.93043 75.3912 8.93043C75.7219 8.93043 76.0491 9.01663 76.3369 9.18615C76.6217 9.35351 76.874 9.61192 77.0424 9.95436L91.0187 38.0783L95.3697 46.7643H96.7566L96.9654 46.7764H98.6048C99.3529 46.7764 100.012 46.4629 100.468 45.9874C100.93 45.5082 101.204 44.8627 101.204 44.1771V44.1689Z" fill="#F7CE46"/><path d="M106.577 47.253H107.415H113.905V25.5387H132.142V18.6181H113.905V6.92056H144.064V0H106.577V47.253Z" fill="#FAF8F4"/><path d="M190.944 24.2845C188.091 21.691 184.244 20.1494 179.502 19.6134C177.904 19.4186 175.679 19.2387 172.812 19.0735C169.737 18.8832 167.209 18.5656 165.251 18.1316C163.296 17.7039 161.914 17.143 161.144 16.5604C160.475 16.0381 160.01 15.5043 159.722 14.9701C159.433 14.4341 159.288 13.8556 159.287 13.1815C159.29 12.3323 159.513 11.5947 159.982 10.8867C160.451 10.181 161.185 9.50637 162.222 8.88617C164.283 7.65025 166.956 7.00318 170.289 7.00318C173.463 7.00318 176.545 7.55618 179.55 8.66433C182.554 9.77302 185.423 11.4238 188.165 13.6295L188.861 14.1898L193.147 8.07961L192.488 7.59363C189.094 5.09671 185.501 3.20332 181.719 1.92206C177.937 0.642957 174.096 0 170.208 0C164.859 0 160.416 1.21459 156.968 3.70847C155.248 4.9512 153.927 6.39033 153.04 8.02406C152.152 9.65546 151.71 11.4752 151.711 13.4295C151.708 15.5912 152.312 17.5879 153.507 19.3312C154.702 21.0823 156.442 22.4904 158.663 23.5563C160.151 24.2309 162.16 24.7675 164.753 25.2165C167.343 25.6629 170.514 26.0163 174.275 26.2793C175.792 26.3619 176.939 26.4445 177.713 26.5246C180.954 26.7929 183.397 27.6219 185.107 28.9363C185.967 29.5959 186.583 30.3198 186.992 31.1146C187.398 31.9104 187.604 32.7845 187.606 33.781C187.604 35.0544 187.312 36.1724 186.73 37.1936C186.146 38.2129 185.261 39.1438 184.033 39.9816C181.581 41.6512 178.345 42.5186 174.252 42.519C170.949 42.519 167.608 41.8803 164.214 40.5923C160.818 39.3033 157.544 37.4354 154.386 34.9754L153.676 34.4234L149.437 40.7342L150.057 41.215C153.643 43.9911 157.434 46.0612 161.42 47.4141C165.405 48.767 169.715 49.4396 174.334 49.4396C180.453 49.4412 185.5 48.0316 189.377 45.1455C191.309 43.7092 192.789 42.0483 193.781 40.1687C194.773 38.2898 195.266 36.1995 195.266 33.9457C195.266 32.0518 194.906 30.2804 194.18 28.6598C193.453 27.0397 192.366 25.5767 190.944 24.2845Z" fill="#FAF8F4"/></svg>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#6B6560", letterSpacing: "0.08em", textTransform: "uppercase" }}>ZAFS TOURS DESIGN SYSTEM · V2.0 · CONFIDENTIAL</div>
      </div>
    </div>
  );
}
