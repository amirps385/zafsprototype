import React, { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const customEasing = [0.16, 1, 0.3, 1] as [number, number, number, number];

const guides = [
  {
    name: "Ibrahim Hassan",
    role: "Senior Mountain Guide",
    badge: "HEAD GUIDE",
    badgeBg: "#2A2A2A",
    badgeColor: "#FAF8F4",
    photo: "https://images.unsplash.com/photo-1600210892129-e0c4e45aaff5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMG1hbGUlMjBvdXRkb29ycyUyMGhpa2luZyUyMGd1aWRlfGVufDF8fHx8MTc3MzY3NjQyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    years: "15+",
    yearsLabel: "YEARS GUIDING",
    summits: "1,200+",
    summitsLabel: "SUMMITS LED",
    languages: "Swahili, English, German",
    languagesLabel: "SPEAKS",
    quote: '"The mountain teaches patience."'
  },
  {
    name: "Said Abdullah",
    role: "Lead Safari Guide",
    badge: "SAFARI EXPERT",
    badgeBg: "#D4722A",
    badgeColor: "#FAF8F4",
    photo: "https://images.unsplash.com/photo-1535757596010-06fbdd41fd42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFsZSUyMHNhZmFyaSUyMGd1aWRlJTIwdmVoaWNsZXxlbnwxfHx8fDE3NzM2NzY0MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    years: "10+",
    yearsLabel: "YEARS GUIDING",
    summits: "600+",
    summitsLabel: "SAFARIS LED",
    languages: "Swahili, English, French",
    languagesLabel: "SPEAKS",
    quote: '"I know where the leopard sleeps."'
  },
  {
    name: "Neema Joseph",
    role: "Mountain Guide & Medic",
    badge: "KILI SPECIALIST",
    badgeBg: "#F7CE46",
    badgeColor: "#111111",
    photo: "https://images.unsplash.com/photo-1559154352-06e29e1e11aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmVtYWxlJTIwZ3VpZGUlMjBzbWlsaW5nJTIwb3V0ZG9vcnN8ZW58MXx8fHwxNzczNjc2NDE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    years: "8+",
    yearsLabel: "YEARS GUIDING",
    summits: "500+",
    summitsLabel: "SUMMITS LED",
    languages: "Swahili, English",
    languagesLabel: "SPEAKS",
    quote: '"Pole pole — slowly, slowly."'
  },
  {
    name: "Benni Mollel",
    role: "Safari & Cultural Guide",
    badge: "SENIOR GUIDE",
    badgeBg: "#2A2A2A",
    badgeColor: "#FAF8F4",
    photo: "https://images.unsplash.com/photo-1588693494618-81b24eb36be5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFsZSUyMGd1aWRlJTIwYmlub2N1bGFycyUyMHNhdmFubmFofGVufDF8fHx8MTc3MzY3NjQxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    years: "12+",
    yearsLabel: "YEARS GUIDING",
    summits: "900+",
    summitsLabel: "SAFARIS LED",
    languages: "Swahili, English, Italian",
    languagesLabel: "SPEAKS",
    quote: '"Every animal has a story."'
  },
  {
    name: "Goodluck Kimaro",
    role: "Mountain Guide",
    badge: "KILI SPECIALIST",
    badgeBg: "#F7CE46",
    badgeColor: "#111111",
    photo: "https://images.unsplash.com/photo-1768410318549-426cf3dee766?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFsZSUyMGhpZ2glMjBhbHRpdHVkZSUyMG1vdW50YWluJTIwZ3VpZGV8ZW58MXx8fHwxNzczNjc2NDIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    years: "6+",
    yearsLabel: "YEARS GUIDING",
    summits: "350+",
    summitsLabel: "SUMMITS LED",
    languages: "Swahili, English",
    languagesLabel: "SPEAKS",
    quote: '"Your summit is my summit."'
  }
];

export function MeetYourGuidesSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft } = scrollContainerRef.current;
    
    // Calculate which card is most visible
    // Mobile card width = 280, gap = 24
    const cardWidth = 280 + 24; 
    const index = Math.round(scrollLeft / cardWidth);
    
    if (index !== activeDot && index >= 0 && index < guides.length) {
      setActiveDot(index);
    }
  };

  const scrollBy = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      // Desktop card width = 300, gap = 24
      const scrollAmount = 300 + 24;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="w-full bg-[#F5F1EA] py-[80px] overflow-hidden">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center w-full">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center px-6 md:px-0 w-full mb-12">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: customEasing }}
            className="flex flex-col items-center gap-[8px] mb-[14px]"
          >
            <div className="w-[24px] h-[1px]" style={{ background: "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)" }} />
            <span 
              className="font-['IBM_Plex_Mono'] font-medium text-[10px] tracking-[0.12em] uppercase"
              style={{ 
                background: "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              The People Behind Your Journey
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: customEasing }}
            className="font-['Sora'] font-bold text-[clamp(28px,3.5vw,42px)] text-[#2A2A2A] mb-[12px] leading-[1.15]"
          >
            Meet Your <span style={{ 
              background: "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>Guides</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: customEasing }}
            className="font-['DM_Sans'] font-normal text-[16px] text-[#9B9590]"
          >
            The faces you'll remember long after the summit selfie.
          </motion.p>
        </div>

        {/* GUIDES HORIZONTAL SCROLL ROW */}
        <div className="relative w-full">
          <div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex gap-[24px] overflow-x-auto snap-x snap-mandatory px-[20px] md:px-[48px] hide-scrollbar pb-8 pt-4 -mt-4 w-full"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {/* Injecting CSS to hide scrollbar in Webkit browsers inline */}
            <style dangerouslySetInnerHTML={{__html: `
              .hide-scrollbar::-webkit-scrollbar { display: none; }
            `}} />

            {guides.map((guide, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 0.7, 
                  delay: idx * 0.1, 
                  ease: customEasing 
                }}
                className="bg-white rounded-[16px] md:rounded-[20px] border border-[rgba(237,232,223,0.5)] overflow-hidden flex-shrink-0 w-[280px] md:w-[300px] snap-start shadow-[0_4px_24px_rgba(0,0,0,0.02)]"
              >
                {/* Top: Photo */}
                <div className="relative h-[280px] md:h-[320px] w-full bg-[#EDE8DF]">
                  <ImageWithFallback
                    src={guide.photo}
                    alt={guide.name}
                    className="w-full h-full object-cover rounded-t-[16px] md:rounded-t-[20px]"
                  />
                  {/* Specialty Badge */}
                  <div className="absolute bottom-0 right-[16px] md:right-[20px] translate-y-1/2">
                    <span 
                      className="inline-block rounded-full px-[14px] py-[5px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] font-['DM_Sans'] font-semibold text-[11px] uppercase tracking-[0.04em] whitespace-nowrap"
                      style={{ backgroundColor: guide.badgeBg, color: guide.badgeColor }}
                    >
                      {guide.badge}
                    </span>
                  </div>
                </div>

                {/* Bottom: Info */}
                <div className="p-[20px] md:p-[24px] pt-[24px] md:pt-[28px] flex flex-col">
                  <h3 className="font-['Sora'] font-semibold text-[18px] md:text-[20px] text-[#2A2A2A] leading-tight">
                    {guide.name}
                  </h3>
                  <p className="font-['DM_Sans'] font-normal text-[13px] text-[#9B9590] mt-[6px]">
                    {guide.role}
                  </p>

                  <div className="w-full h-[1px] bg-[#EDE8DF] my-[16px]" />

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-x-[12px] gap-y-[14px]">
                    {/* Stat 1: Years */}
                    <div className="flex flex-col">
                      <span className="font-['Sora'] font-semibold text-[15px] md:text-[16px] text-[#2A2A2A]">
                        {guide.years}
                      </span>
                      <span className="font-['IBM_Plex_Mono'] text-[8px] md:text-[9px] text-[#9B9590] tracking-[0.06em] uppercase mt-[2px]">
                        {guide.yearsLabel}
                      </span>
                    </div>

                    {/* Stat 2: Summits/Safaris */}
                    <div className="flex flex-col">
                      <span className="font-['Sora'] font-semibold text-[15px] md:text-[16px] text-[#2A2A2A]">
                        {guide.summits}
                      </span>
                      <span className="font-['IBM_Plex_Mono'] text-[8px] md:text-[9px] text-[#9B9590] tracking-[0.06em] uppercase mt-[2px]">
                        {guide.summitsLabel}
                      </span>
                    </div>

                    {/* Stat 3: Languages */}
                    <div className="flex flex-col pr-2">
                      <span className="font-['Sora'] font-semibold text-[14px] md:text-[15px] text-[#2A2A2A] leading-tight truncate md:whitespace-normal">
                        {guide.languages}
                      </span>
                      <span className="font-['IBM_Plex_Mono'] text-[8px] md:text-[9px] text-[#9B9590] tracking-[0.06em] uppercase mt-[2px]">
                        {guide.languagesLabel}
                      </span>
                    </div>

                    {/* Stat 4: Quote */}
                    <div className="flex flex-col justify-center">
                      <span className="font-['DM_Sans'] italic text-[12px] md:text-[13px] text-[#9B9590] leading-snug">
                        {guide.quote}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Extra padding element to ensure last card can scroll into full view and leave a gap on the right */}
            <div className="flex-shrink-0 w-[1px] md:w-[24px]" />
          </div>

          {/* Desktop Left/Right Arrows */}
          <button 
            onClick={() => scrollBy('left')}
            className="hidden md:flex absolute top-[40%] -left-[16px] xl:-left-[24px] -translate-y-1/2 w-[48px] h-[48px] rounded-full bg-white/90 backdrop-blur-sm border border-black/5 shadow-[0_4px_16px_rgba(0,0,0,0.06)] items-center justify-center hover:bg-white hover:scale-105 transition-all z-10"
            aria-label="Previous guide"
          >
            <ChevronLeft className="w-6 h-6 text-[#2A2A2A]" strokeWidth={1.5} />
          </button>
          
          <button 
            onClick={() => scrollBy('right')}
            className="hidden md:flex absolute top-[40%] -right-[16px] xl:-right-[24px] -translate-y-1/2 w-[48px] h-[48px] rounded-full bg-white/90 backdrop-blur-sm border border-black/5 shadow-[0_4px_16px_rgba(0,0,0,0.06)] items-center justify-center hover:bg-white hover:scale-105 transition-all z-10"
            aria-label="Next guide"
          >
            <ChevronRight className="w-6 h-6 text-[#2A2A2A]" strokeWidth={1.5} />
          </button>
        </div>

        {/* Mobile Dot Indicators */}
        <div className="flex md:hidden justify-center items-center gap-[8px] mt-[4px]">
          {guides.map((_, idx) => (
            <div 
              key={idx}
              className={`w-[8px] h-[8px] rounded-full transition-colors duration-300 ${activeDot === idx ? 'bg-[#F7CE46]' : 'bg-[#EDE8DF]'}`}
            />
          ))}
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.9 }} // 0.4s (last card delay) + 0.5s = 0.9s
          className="mt-[48px] flex justify-center w-full"
        >
          <button 
            className="font-['DM_Sans'] font-semibold text-[14px] md:text-[15px] transition-all cursor-pointer border-[1.5px] rounded-[6px] px-[24px] py-[10px] hover:-translate-y-[1px]"
            style={{
              color: "#2A2A2A",
              borderColor: "#2A2A2A",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#2A2A2A";
              e.currentTarget.style.color = "#FAF8F4";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#2A2A2A";
            }}
          >
            Meet the Full Team →
          </button>
        </motion.div>
        
      </div>
    </section>
  );
}