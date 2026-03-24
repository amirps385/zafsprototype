import { HeroSection } from "../components/HeroSection";
import { LeadCaptureStrip } from "../components/LeadCaptureStrip";
import { KilimanjaroSection } from "../components/KilimanjaroSection";
import { SafariSection } from "../components/SafariSection";
import { ExperiencesSection } from "../components/ExperiencesSection";
import { WhyZafsSection } from "../components/WhyZafsSection";
import { MeetYourGuidesSection } from "../components/MeetYourGuidesSection";
import { TravelerStoriesSection } from "../components/TravelerStoriesSection";
import { CommunityImpactSection } from "../components/CommunityImpactSection";
import { ZanzibarSection } from "../components/ZanzibarSection";
import { TrustStripSection } from "../components/TrustStripSection";
import { BlogSection } from "../components/BlogSection";
import { FinalCtaSection } from "../components/FinalCtaSection";
import { Footer } from "../components/Footer";
import { StickyNav } from "../components/StickyNav";
const tripadvisorLogo = "https://placehold.co/100x100?text=TripAdvisor";
const googleLogo = "https://placehold.co/100x100?text=Google";

export default function HomePage() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#111111", minHeight: "100vh" }}>
      {/* Desktop Utility Bar */}
      <UtilityBar />

      {/* Sticky Navigation (State 2) */}
      <StickyNav />

      {/* Hero Section with integrated transparent nav */}
      <HeroSection />

      {/* Lead Capture Strip — seamless below hero */}
      <LeadCaptureStrip />

      {/* Section 2 — Kilimanjaro "The Ascent" */}
      <KilimanjaroSection />

      {/* Section 3 — Safaris Horizontal Scroll */}
      <SafariSection />
      
      {/* Section 4 — Experiences Filter Showcase */}
      <ExperiencesSection />

      {/* Section 5 — Why ZAFS */}
      <WhyZafsSection />

      {/* Section 6 — Meet Your Guides */}
      <MeetYourGuidesSection />

      {/* Section 7 — Traveler Stories (Reviews) */}
      <TravelerStoriesSection />

      {/* Section 8 — Community Impact */}
      <CommunityImpactSection />

      {/* Section 9 — Zanzibar Escape */}
      <ZanzibarSection />

      {/* Section 10 — Trust Strip */}
      <TrustStripSection />

      {/* Section 11 — Blog / Travel Guides */}
      <BlogSection />

      {/* Section 12 — Final CTA */}
      <FinalCtaSection />

      {/* Section 13 — Footer */}
      <Footer />
    </div>
  );
}

// ─── UTILITY BAR (desktop-only top strip) ───────────────────────

function UtilityBar() {
  return (
    <>
      <div className="hidden md:flex" style={{
        width: "100%",
        height: 40,
        padding: "0 48px",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#111111",
      }}>
        {/* Left: Trust badges */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <TrustBadgeMini
            icon={<img src={googleLogo} alt="Google" style={{ height: 16, width: 16, objectFit: "contain" }} />}
            rating="5.0"
            reviews="157 Reviews"
          />
          <TrustBadgeMini
            icon={<img src={tripadvisorLogo} alt="TripAdvisor" style={{ height: 16, width: 16, objectFit: "contain" }} />}
            rating="5.0"
            reviews="841 Reviews"
          />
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
      <div className="hidden md:block" style={{ width: "100%", height: 1, background: "rgba(250,248,244,0.08)" }} />
    </>
  );
}

function TrustBadgeMini({ icon, rating, reviews }: { icon: React.ReactNode; rating: string; reviews: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {icon}
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 11, color: "#FAF8F4" }}>{rating}</span>
      <span style={{ fontSize: 9, color: "#F7CE46", letterSpacing: "0.5px" }}>★★★★★</span>
      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#9B9590" }}>{reviews}</span>
    </div>
  );
}