import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Star, CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
const tripadvisorLogo = "https://placehold.co/100x100?text=TripAdvisor";
const googleLogo = "https://placehold.co/100x100?text=Google";

const customEasing = [0.16, 1, 0.3, 1] as [number, number, number, number];

// ---- DUMMY DATA ----
const REVIEWS = [
  {
    id: 1,
    type: "featured",
    tripType: "KILIMANJARO",
    tagColor: "#F7CE46",
    photo: "https://images.unsplash.com/photo-1611961547440-bde7c756990f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWxpbWFuamFybyUyMHN1bW1pdCUyMHVodXJ1JTIwcGVhayUyMGNsaW1iZXJzfGVufDF8fHx8MTc3MzczMDgxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stars: 5,
    date: "Sep 2025",
    text: "We had the most incredible trip to Tanzania. The level of organisation was outstanding and the itinerary was well planned with great accommodation and service throughout. The safari guide was knowledgeable and worked hard...",
    name: "T. Huss",
    country: "United Kingdom",
    source: "TripAdvisor",
    avatarBg: "#1B8C7D"
  },
  {
    id: 2,
    type: "text",
    tripType: "SAFARI",
    tagColor: "#D4722A",
    stars: 5,
    date: "Sep 2025",
    text: "Everything was seamlessly arranged by ZAFS. Special shoutout to our guide Said, whose knowledge of the wildlife ensured we caught sightings of all the Big 5 and more. Would definitely recommend!",
    name: "Mingrui C.",
    country: "Singapore",
    source: "Google",
    avatarBg: "#9B9590"
  },
  {
    id: 3,
    type: "highlight",
    tripType: "SAFARI",
    quote: "The best decision we've ever made for a holiday.",
    stars: 5,
    name: "Aarav D.",
    country: "India",
    source: "Google"
  },
  {
    id: 4,
    type: "featured",
    tripType: "SAFARI",
    tagColor: "#D4722A",
    photo: "https://images.unsplash.com/photo-1692096457750-d7cec0f4a86a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB2ZWhpY2xlJTIwZWxlcGhhbnRzJTIwZmFtaWx5fGVufDF8fHx8MTc3MzczMDgwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stars: 5,
    date: "Sep 2025",
    text: "ZAFS took all the headache out of the planning and all we had to do was sit back and enjoy. Our private Safari guide Isa was extremely knowledgeable and his experience shone through as he worked super hard every day...",
    name: "Tanweer K.",
    country: "United Kingdom",
    source: "TripAdvisor",
    avatarBg: "#F7CE46"
  },
  {
    id: 5,
    type: "text",
    tripType: "KILIMANJARO",
    tagColor: "#F7CE46",
    stars: 5,
    date: "Sep 2025",
    text: "Our group recently completed the Mount Kilimanjaro trek and the experience was seamless from start to finish. Logistics, permits, and transfers were well handled, and the guides showed great care in monitoring pace and altitude.",
    name: "Swordfish69",
    country: "Australia",
    source: "TripAdvisor",
    avatarBg: "#2A2A2A"
  },
  {
    id: 6,
    type: "highlight",
    tripType: "SAFARI",
    quote: "ZAFS made our honeymoon absolutely unforgettable.",
    stars: 5,
    name: "Tanweer K.",
    country: "United Kingdom",
    source: "TripAdvisor"
  },
  {
    id: 7,
    type: "text",
    tripType: "SAFARI",
    tagColor: "#D4722A",
    stars: 5,
    date: "Sep 2025",
    text: "Both our guides Nicholas and Abdullah were very knowledgeable and a delight to converse with. We saw every animal we wished to see and more. It was a lovely experience!",
    name: "Prakruthi P.",
    country: "India",
    source: "Google",
    avatarBg: "#1B8C7D"
  },
  {
    id: 8,
    type: "text",
    tripType: "KILIMANJARO",
    tagColor: "#F7CE46",
    stars: 5,
    date: "Sep 2025",
    text: "Zafs Tours gave us wonderful memories for a lifetime. Everyone associated with Zafs including our rangers went an extra mile in enhancing our experience and making our trip worthwhile.",
    name: "Tejal D.",
    country: "India",
    source: "TripAdvisor",
    avatarBg: "#D4722A"
  }
];

// ---- ICONS ----
const GoogleIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={`text-white bg-blue-500 rounded-full p-[2px] ${className}`}>
    <path fill="currentColor" d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
  </svg>
);

const TripAdvisorIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={`text-[#00aa6c] bg-white rounded-full p-[1px] border border-gray-100 ${className}`}>
    <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.4 5.2l-1.3 3.5 3.6-1.3C7.2 20.3 9.5 21 12 21c5.5 21 10-4.5 10-10S17.5 2 12 2zm-4 13c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm8 0c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z" />
    <circle cx="8" cy="12" r="1.5" fill="#00aa6c" />
    <circle cx="16" cy="12" r="1.5" fill="#00aa6c" />
  </svg>
);

// ---- COUNTER COMPONENT ----
const AnimatedCounter = ({ end, duration = 1.5 }: { end: number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      let startTime: number | null = null;
      const animate = (time: number) => {
        if (!startTime) startTime = time;
        const progress = (time - startTime) / (duration * 1000);
        
        if (progress < 1) {
          const easeOutQuart = 1 - Math.pow(1 - progress, 4);
          setCount(Math.floor(end * easeOutQuart));
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count}+</span>;
};

// ---- MAIN SECTION COMPONENT ----
export function TravelerStoriesSection() {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = [
    { label: "All Reviews", value: "All", activeColor: "#FAF8F4" },
    { label: "Kilimanjaro", value: "KILIMANJARO", activeColor: "#F7CE46" },
    { label: "Safari", value: "SAFARI", activeColor: "#D4722A" },
    { label: "Zanzibar", value: "ZANZIBAR", activeColor: "#1B8C7D" }
  ];

  const filteredReviews = activeTab === "All" 
    ? REVIEWS 
    : REVIEWS.filter(r => r.tripType === activeTab);

  return (
    <section className="w-full bg-[#111111] py-[80px] md:py-[100px] overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 w-full">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center w-full mb-[24px]">
          {/* Live Review Counter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: customEasing }}
            className="flex flex-col md:flex-row items-center justify-center gap-x-3 gap-y-1 mb-[12px]"
          >
            <span className="font-['Sora'] font-bold text-[36px] md:text-[48px] text-[#F7CE46] leading-none">
              <AnimatedCounter end={841} />
            </span>
            <span className="font-['Sora'] font-semibold text-[32px] md:text-[48px] text-[#FAF8F4] leading-none tracking-tight">
              Verified Reviews
            </span>
          </motion.div>

          {/* Star Rating Row */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: customEasing }}
            className="flex items-center gap-3 mb-[24px]"
          >
            <div className="flex text-[#F7CE46] text-[16px] md:text-[20px] tracking-widest">
              ★★★★★
            </div>
            <span className="font-['DM_Sans'] font-medium text-[13px] md:text-[14px] text-[#9B9590]">
              5.0 Average Rating
            </span>
          </motion.div>

          {/* Source Badges / Cards */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: customEasing }}
            className="flex flex-col sm:flex-row items-center justify-center gap-[16px] md:gap-[24px] mb-[32px]"
          >
            {/* TripAdvisor Card */}
            <div className="flex flex-col items-center justify-center bg-[rgba(250,248,244,0.06)] border border-[rgba(250,248,244,0.1)] rounded-[16px] p-[20px] min-w-[240px] hover:border-[rgba(250,248,244,0.2)] transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-[12px]">
                <img src={tripadvisorLogo} alt="Tripadvisor" className="w-[32px] h-[32px] object-contain group-hover:scale-110 transition-transform duration-300" />
                <span className="font-['Sora'] font-semibold text-[18px] text-[#FAF8F4]">Tripadvisor</span>
              </div>
              <div className="flex items-center gap-[6px] mb-[4px]">
                <div className="text-[#F7CE46] text-[16px] tracking-widest">★★★★★</div>
                <span className="font-['DM_Sans'] font-semibold text-[15px] text-[#FAF8F4]">5.0</span>
              </div>
              <span className="font-['IBM_Plex_Mono'] text-[12px] text-[#9B9590] mb-[16px]">
                Based on 666+ reviews
              </span>
              <a href="#" className="font-['DM_Sans'] font-semibold text-[14px] text-[#F7CE46] hover:text-[#D4722A] transition-colors underline underline-offset-4 decoration-2 decoration-[#F7CE46]/30 hover:decoration-[#D4722A]">
                Read all reviews →
              </a>
            </div>

            {/* Google Card */}
            <div className="flex flex-col items-center justify-center bg-[rgba(250,248,244,0.06)] border border-[rgba(250,248,244,0.1)] rounded-[16px] p-[20px] min-w-[240px] hover:border-[rgba(250,248,244,0.2)] transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-[12px]">
                <img src={googleLogo} alt="Google" className="w-[32px] h-[32px] object-contain group-hover:scale-110 transition-transform duration-300" />
                <span className="font-['Sora'] font-semibold text-[18px] text-[#FAF8F4]">Google</span>
              </div>
              <div className="flex items-center gap-[6px] mb-[4px]">
                <div className="text-[#F7CE46] text-[16px] tracking-widest">★★★★★</div>
                <span className="font-['DM_Sans'] font-semibold text-[15px] text-[#FAF8F4]">5.0</span>
              </div>
              <span className="font-['IBM_Plex_Mono'] text-[12px] text-[#9B9590] mb-[16px]">
                Based on 175+ reviews
              </span>
              <a href="#" className="font-['DM_Sans'] font-semibold text-[14px] text-[#F7CE46] hover:text-[#D4722A] transition-colors underline underline-offset-4 decoration-2 decoration-[#F7CE46]/30 hover:decoration-[#D4722A]">
                Read all reviews →
              </a>
            </div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: customEasing }}
            className="font-['DM_Sans'] font-normal text-[14px] md:text-[15px] text-[rgba(250,248,244,0.6)] max-w-[320px] md:max-w-none mx-auto"
          >
            Don't take our word for it. Here's what our travelers say.
          </motion.p>
        </div>

        {/* FILTER TABS */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: customEasing }}
          className="flex justify-start md:justify-center overflow-x-auto hide-scrollbar gap-[10px] pb-4 mb-[24px] md:mb-[40px] -mx-6 px-6 md:mx-0 md:px-0"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`flex-shrink-0 rounded-full px-[18px] py-[7px] font-['DM_Sans'] font-medium text-[13px] transition-all duration-300 border
                  ${isActive 
                    ? `bg-[rgba(250,248,244,0.12)] border-transparent text-[#FAF8F4]` 
                    : `bg-transparent border-[rgba(250,248,244,0.1)] text-[#9B9590] hover:border-[rgba(250,248,244,0.3)] hover:text-[#FAF8F4]`
                  }
                `}
                style={isActive && tab.value !== "All" ? { borderColor: tab.activeColor, color: tab.activeColor, backgroundColor: 'transparent' } : {}}
              >
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* MASONRY GRID */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-[16px] md:gap-[20px] w-full space-y-[16px] md:space-y-[20px]">
          {filteredReviews.map((review, idx) => {
            
            // Re-usable Reviewer Info component
            const ReviewerInfo = ({ color = "#FAF8F4", small = false }) => (
              <div className="flex items-center gap-3 mt-4">
                {review.type !== "highlight" && (
                  <div 
                    className="w-[32px] h-[32px] md:w-[36px] md:h-[36px] rounded-full flex items-center justify-center text-[#FAF8F4] font-['Sora'] font-semibold text-[14px]"
                    style={{ backgroundColor: review.avatarBg || '#2A2A2A' }}
                  >
                    {review.name.charAt(0)}
                  </div>
                )}
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span 
                      className={`font-['DM_Sans'] text-[13px] md:text-[14px] ${small ? "text-[#9B9590] font-normal" : "text-[#FAF8F4] font-semibold"}`}
                      style={{ color }}
                    >
                      {review.type === "highlight" ? `— ${review.name}, ${review.country}` : review.name}
                    </span>
                    <div className="flex items-center justify-center">
                      {review.source === "Google" ? <GoogleIcon /> : <TripAdvisorIcon />}
                      <CheckCircle2 className="w-[10px] h-[10px] text-[#1B8C7D] -ml-1.5 -mb-2 bg-white rounded-full z-10" />
                    </div>
                  </div>
                  {review.type !== "highlight" && (
                    <span className="font-['DM_Sans'] font-normal text-[12px] text-[#9B9590]">
                      {review.country}
                    </span>
                  )}
                </div>
              </div>
            );

            return (
              <motion.div
                key={`${activeTab}-${review.id}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1, ease: customEasing }}
                className="break-inside-avoid w-full"
              >
                {/* CARD TYPE 1: FEATURED */}
                {review.type === "featured" && (
                  <div className="bg-[rgba(250,248,244,0.05)] border border-[rgba(250,248,244,0.08)] rounded-[16px] overflow-hidden flex flex-col w-full">
                    <div className="relative h-[160px] md:h-[200px] w-full">
                      <ImageWithFallback
                        src={review.photo || ""}
                        alt={`${review.tripType} photo`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-[12px] left-[12px]">
                        <span 
                          className="inline-block rounded-full px-[10px] py-[4px] font-['DM_Sans'] font-semibold text-[10px] uppercase text-[#111111] tracking-[0.04em]"
                          style={{ backgroundColor: review.tagColor }}
                        >
                          {review.tripType}
                        </span>
                      </div>
                    </div>
                    <div className="p-[20px] md:p-[24px]">
                      <div className="flex justify-between items-center mb-[10px]">
                        <div className="flex text-[#F7CE46] text-[12px] md:text-[14px]">★★★★★</div>
                        <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#9B9590]">{review.date}</span>
                      </div>
                      <p className="font-['DM_Sans'] font-normal text-[13px] md:text-[14px] text-[rgba(250,248,244,0.8)] leading-[1.65]">
                        {review.text} <a href="#" className="font-medium text-[#F7CE46] hover:underline whitespace-nowrap">Read more</a>
                      </p>
                      <ReviewerInfo />
                    </div>
                  </div>
                )}

                {/* CARD TYPE 2: TEXT ONLY */}
                {review.type === "text" && (
                  <div className="bg-[rgba(250,248,244,0.05)] border border-[rgba(250,248,244,0.08)] rounded-[16px] p-[20px] md:p-[24px] flex flex-col relative w-full">
                    <div className="font-['Sora'] font-bold text-[32px] md:text-[40px] text-[#F7CE46] opacity-30 absolute top-[16px] left-[20px] leading-none pointer-events-none">
                      "
                    </div>
                    <div className="flex items-center gap-[8px] mt-[16px] mb-[12px]">
                      <div className="flex text-[#F7CE46] text-[12px] md:text-[14px]">★★★★★</div>
                      <span 
                        className="inline-block rounded-full px-[8px] py-[2px] font-['DM_Sans'] font-semibold text-[9px] uppercase tracking-[0.04em] text-[#111111]"
                        style={{ backgroundColor: review.tagColor }}
                      >
                        {review.tripType}
                      </span>
                    </div>
                    <p className="font-['DM_Sans'] font-normal text-[13px] md:text-[14px] text-[rgba(250,248,244,0.8)] leading-[1.65]">
                      {review.text}
                    </p>
                    <div className="flex justify-between items-end w-full">
                      <ReviewerInfo />
                      <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#9B9590] mb-1">{review.date}</span>
                    </div>
                  </div>
                )}

                {/* CARD TYPE 3: HIGHLIGHT QUOTE */}
                {review.type === "highlight" && (
                  <div className="bg-[rgba(247,206,70,0.06)] border border-[rgba(247,206,70,0.15)] rounded-[16px] p-[20px] md:p-[24px] flex flex-col w-full">
                    <h4 className="font-['DM_Sans'] font-semibold text-[15px] md:text-[16px] text-[#FAF8F4] leading-[1.5] mb-[12px]">
                      "{review.quote}"
                    </h4>
                    <div className="flex text-[#F7CE46] text-[12px] mb-[4px]">★★★★★</div>
                    <ReviewerInfo color="#9B9590" small />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}