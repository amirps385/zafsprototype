import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Grid, Truck, Mountain, Palmtree, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const bgImage = "https://placehold.co/800x400?text=Background";

type Category = "All Experiences" | "Safari Adventures" | "Kilimanjaro Treks" | "Zanzibar Escapes";

interface CardData {
  id: string;
  category: "Safari" | "Kilimanjaro" | "Zanzibar";
  image: string;
  duration: string;
  tagLabel: string;
  tagColor: string;
  tagBg: string;
  title: string;
  highlights: string[];
  price: string;
  ctaColor: string;
}

const CARDS: CardData[] = [
  {
    id: "card-1",
    category: "Safari",
    image: "https://images.unsplash.com/photo-1771922736717-de7bfd486140?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTZXJlbmdldGklMjBtaWdyYXRpb24lMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzczNjQ4ODE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "9 days / 8 Nights",
    tagLabel: "BESTSELLER",
    tagBg: "#D4722A",
    tagColor: "#FAF8F4",
    title: "Great Migration Safari",
    highlights: ["River Crossings", "Big Five", "Serengeti"],
    price: "$2,649",
    ctaColor: "#D4722A",
  },
  {
    id: "card-2",
    category: "Kilimanjaro",
    image: "https://images.unsplash.com/photo-1569832856136-5f42d6a3ed67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDbGltYmVycyUyMG9uJTIwS2lsaW1hbmphcm8lMjBtb3VudGFpbiUyMHRyYWlsfGVufDF8fHx8MTc3MzY0ODgxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "8 days / 7 Nights",
    tagLabel: "POPULAR",
    tagBg: "#F7CE46",
    tagColor: "#111111",
    title: "Lemosho Route",
    highlights: ["Scenic Route", "High Success", "Gradual Acclimatization"],
    price: "$2,269",
    ctaColor: "#D4722A",
  },
  {
    id: "card-3",
    category: "Safari",
    image: "https://images.unsplash.com/photo-1745885979468-44a855f8a5fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOZ29yb25nb3JvJTIwY3JhdGVyJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3MzY0ODgxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "7 days / 6 Nights",
    tagLabel: "POPULAR",
    tagBg: "#D4722A",
    tagColor: "#FAF8F4",
    title: "Lion Safari Tour",
    highlights: ["Ngorongoro", "Tarangire", "Lake Manyara"],
    price: "$1,591",
    ctaColor: "#D4722A",
  },
  {
    id: "card-4",
    category: "Kilimanjaro",
    image: "https://images.unsplash.com/photo-1663524963924-4d84fd7204b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyYWlsfGVufDF8fHx8MTc3MzU2MDIxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "7 days / 6 Nights",
    tagLabel: "CHALLENGING",
    tagBg: "#F7CE46",
    tagColor: "#111111",
    title: "Machame Route",
    highlights: ["Barranco Wall", "Lava Tower", "Sunrise Summit"],
    price: "$1,959",
    ctaColor: "#D4722A",
  },
  {
    id: "card-5",
    category: "Zanzibar",
    image: "https://images.unsplash.com/photo-1545583477-39bccc07119d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUdXJxdW9pc2UlMjBiZWFjaCUyMHdpdGglMjBkaG93JTIwYm9hdCUyMFphbnppYmFyfGVufDF8fHx8MTc3MzY0ODgxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "5 days / 4 Nights",
    tagLabel: "PERFECT ADD-ON",
    tagBg: "#1B8C7D",
    tagColor: "#FAF8F4",
    title: "Zanzibar Beach & Culture",
    highlights: ["Stone Town", "Spice Tour", "Snorkeling"],
    price: "$1,200",
    ctaColor: "#D4722A",
  },
  {
    id: "card-6",
    category: "Safari",
    image: "https://images.unsplash.com/photo-1464388334095-4e05c18297cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIb3QlMjBhaXIlMjBiYWxsb29uJTIwb3ZlciUyMFNlcmVuZ2V0aXxlbnwxfHx8fDE3NzM2NDg4MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "5 days / 4 Nights",
    tagLabel: "LUXURY",
    tagBg: "#D4722A",
    tagColor: "#FAF8F4",
    title: "Flamingo Safari Tour",
    highlights: ["Balloon Ride", "Flamingos", "Crater Floor"],
    price: "$843",
    ctaColor: "#D4722A",
  },
];

const TABS: { label: Category; count: string; icon: React.FC<any> }[] = [
  { label: "All Experiences", count: "30 tours", icon: Grid },
  { label: "Safari Adventures", count: "16 tours", icon: Truck },
  { label: "Kilimanjaro Treks", count: "10 tours", icon: Mountain },
  { label: "Zanzibar Escapes", count: "5 tours", icon: Palmtree },
];

const NextArrow = (props: any) => {
  const { onClick, className } = props;
  const isDisabled = className?.includes("slick-disabled");
  if (isDisabled) return null;
  return (
    <button
      onClick={onClick}
      className="hidden md:flex absolute top-1/2 -translate-y-1/2 -right-[24px] z-10 w-[48px] h-[48px] rounded-full items-center justify-center transition-all duration-300 group"
      style={{
        backgroundColor: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '1px solid rgba(237,232,223,0.6)',
      }}
      aria-label="Next"
    >
      <div className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.1)]" />
      <ChevronRight className="w-6 h-6 text-[#2A2A2A] relative z-10" strokeWidth={1.5} />
    </button>
  );
};

const PrevArrow = (props: any) => {
  const { onClick, className } = props;
  const isDisabled = className?.includes("slick-disabled");
  if (isDisabled) return null;
  return (
    <button
      onClick={onClick}
      className="hidden md:flex absolute top-1/2 -translate-y-1/2 -left-[24px] z-10 w-[48px] h-[48px] rounded-full items-center justify-center transition-all duration-300 group"
      style={{
        backgroundColor: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '1px solid rgba(237,232,223,0.6)',
      }}
      aria-label="Previous"
    >
      <div className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.1)]" />
      <ChevronLeft className="w-6 h-6 text-[#2A2A2A] relative z-10" strokeWidth={1.5} />
    </button>
  );
};

export function ExperiencesSection() {
  const [activeTab, setActiveTab] = useState<Category>("All Experiences");

  const filteredCards = CARDS.filter((card) => {
    if (activeTab === "All Experiences") return true;
    if (activeTab === "Safari Adventures" && card.category === "Safari") return true;
    if (activeTab === "Kilimanjaro Treks" && card.category === "Kilimanjaro") return true;
    if (activeTab === "Zanzibar Escapes" && card.category === "Zanzibar") return true;
    return false;
  });

  return (
    <section className="w-full py-[80px] font-['DM_Sans'] relative z-20 isolate overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-[-2]">
        <ImageWithFallback src={bgImage} alt="Golden Savannah Grass" className="w-full h-full object-cover" />
      </div>
      <div 
        className="absolute inset-0 z-[-1]"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0) 40%)'
        }}
      />
      
      {/* Bottom Fade to Next Section */}
      <div className="absolute bottom-0 left-0 w-full h-[80px] bg-gradient-to-t from-[#FAF8F4] to-transparent z-[-1]" />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-['Sora'] font-bold text-[clamp(28px,3.5vw,42px)] text-[#FAF8F4] leading-[1.2] tracking-tight"
          >
            Your Tanzania, Your Way
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-[12px] font-['DM_Sans'] font-normal text-[15px] md:text-[16px] text-[#FAF8F4]/80 max-w-[500px]"
          >
            Curated by locals. Refined by 3,000+ travelers before you.
          </motion.p>
        </div>

        {/* FILTER TABS */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-[32px] w-full overflow-x-auto no-scrollbar pb-2"
        >
          <div className="flex flex-row items-center justify-start md:justify-center gap-[12px] min-w-max px-2">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.label;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(tab.label)}
                  style={{
                    backgroundColor: isActive ? 'rgba(42,42,42,0.9)' : 'rgba(250,248,244,0.15)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    borderColor: isActive ? 'transparent' : 'rgba(250,248,244,0.25)',
                    color: isActive ? '#FAF8F4' : 'rgba(250,248,244,0.85)'
                  }}
                  className={`
                    flex items-center gap-[8px] rounded-full transition-all duration-300 border
                    px-[16px] py-[8px] md:px-[20px] md:py-[10px] hover:bg-white/20
                  `}
                >
                  <Icon 
                    className="w-[16px] h-[16px] shrink-0" 
                    strokeWidth={2} 
                    style={{ color: isActive ? '#FAF8F4' : 'rgba(250,248,244,0.7)' }}
                  />
                  <span className="font-['DM_Sans'] font-medium text-[13px] md:text-[14px] whitespace-nowrap">
                    {tab.label}
                  </span>
                  <div 
                    className="hidden md:flex items-center justify-center rounded-[8px] px-[8px] py-[2px] ml-[4px]"
                    style={{
                      backgroundColor: isActive ? 'rgba(250,248,244,0.2)' : 'rgba(250,248,244,0.1)',
                      color: isActive ? '#FAF8F4' : 'rgba(250,248,244,0.7)'
                    }}
                  >
                    <span className="font-['DM_Sans'] font-medium text-[12px] leading-none whitespace-nowrap">
                      {tab.count}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* CARDS SLIDER */}
        <div className="mt-[40px] relative px-0 md:px-[20px]">
          <Slider
            key={activeTab} // Forces remount and re-trigger of animations on tab change
            dots={false}
            infinite={false}
            speed={400}
            cssEase="cubic-bezier(0.16, 1, 0.3, 1)"
            slidesToShow={3}
            slidesToScroll={1}
            nextArrow={<NextArrow />}
            prevArrow={<PrevArrow />}
            className="-mx-[12px] pb-6 md:pb-0 experiences-slider" // Offset the padding on slides
            responsive={[
              {
                breakpoint: 1024,
                settings: { slidesToShow: 2 }
              },
              {
                breakpoint: 768,
                settings: { 
                  slidesToShow: 1.1, // Show a bit of the next card on mobile
                  arrows: false,
                  infinite: false,
                  dots: true,
                  appendDots: (dots: any) => (
                    <div style={{ bottom: '-30px' }}>
                      <ul className="m-0 p-0 flex justify-center gap-2"> {dots} </ul>
                    </div>
                  ),
                  customPaging: () => (
                    <div className="w-[6px] h-[6px] rounded-full bg-[#FAF8F4]/30 transition-all duration-300 hover:bg-[#FAF8F4]/60" />
                  )
                }
              }
            ]}
          >
            {filteredCards.map((card, index) => (
              <div key={card.id} className="px-[12px] py-[16px]">
                <motion.div
                  initial={{ opacity: 0, y: 60, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ 
                    duration: 0.8, 
                    ease: [0.16, 1, 0.3, 1],
                    delay: index * 0.15 
                  }}
                  className="group h-[420px] bg-white rounded-[16px] border border-[#EDE8DF]/60 overflow-hidden transition-all duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[6px] hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] flex flex-col"
                >
                  {/* Image Area */}
                <div className="relative w-full h-[200px] md:h-[220px] rounded-t-[16px] overflow-hidden shrink-0">
                  <motion.div 
                    className="w-full h-full origin-center transition-transform duration-500 ease-out group-hover:scale-105"
                  >
                    <ImageWithFallback 
                      src={card.image} 
                      alt={card.title} 
                      className="w-full h-full object-cover" 
                    />
                  </motion.div>
                  
                  {/* Duration Badge */}
                  <div className="absolute top-[12px] left-[12px] bg-white/92 backdrop-blur-[8px] rounded-full px-[12px] py-[5px] flex items-center gap-[6px] shadow-sm">
                    <Clock className="w-[12px] h-[12px] text-[#2A2A2A] shrink-0" />
                    <span className="font-['DM_Sans'] font-medium text-[12px] text-[#2A2A2A] leading-none tracking-tight pt-[1px]">
                      {card.duration}
                    </span>
                  </div>

                  {/* Category Tag */}
                  <div 
                    className="absolute top-[12px] right-[12px] rounded-full px-[12px] py-[5px] shadow-sm"
                    style={{ backgroundColor: card.tagBg }}
                  >
                    <span 
                      className="font-['DM_Sans'] font-semibold text-[11px] uppercase tracking-[0.04em] leading-none pt-[1px] block"
                      style={{ color: card.tagColor }}
                    >
                      {card.tagLabel}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-[20px] flex flex-col grow">
                  <h3 className="font-['Sora'] font-semibold text-[18px] text-[#2A2A2A] leading-[1.3] line-clamp-2 mb-[12px]">
                    {card.title}
                  </h3>
                  
                  {/* Highlights */}
                  <div className="font-['DM_Sans'] font-normal text-[13px] text-[#9B9590] leading-[1.5] mb-[16px] grow">
                    {card.highlights.join(" · ")}
                  </div>
                  
                  {/* Price & CTA */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between mt-auto pt-[4px]">
                    <div className="flex flex-col items-start mb-3 md:mb-0">
                      <span className="font-['IBM_Plex_Mono'] font-medium text-[10px] text-[#9B9590] uppercase tracking-[0.06em] mb-[2px]">
                        From
                      </span>
                      <div className="flex items-baseline gap-[4px]">
                        <span className="font-['Sora'] font-bold text-[22px] text-[#2A2A2A] leading-none">
                          {card.price}
                        </span>
                        <span className="font-['IBM_Plex_Mono'] font-medium text-[10px] text-[#9B9590] lowercase">
                          per person
                        </span>
                      </div>
                    </div>
                    
                    <a 
                      href="#" 
                      className="inline-flex items-center font-['DM_Sans'] font-semibold text-[13px] group/cta"
                      style={{ color: card.ctaColor }}
                    >
                      <span className="transition-all">
                        View Details
                      </span>
                      <ArrowRight className="w-[14px] h-[14px] ml-[4px] transition-transform group-hover/cta:translate-x-1" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
            ))}
          </Slider>
        </div>

        {/* VIEW ALL CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-[56px] md:mt-[64px] flex justify-center pb-8"
        >
          <button className="w-full md:w-auto bg-[#2A2A2A] rounded-[6px] px-[32px] py-[14px] font-['DM_Sans'] font-semibold text-[15px] text-[#FAF8F4] transition-all duration-300 hover:bg-[#111111] hover:-translate-y-[2px] hover:shadow-[0_6px_24px_rgba(0,0,0,0.15)] flex items-center justify-center gap-2">
            View All Experiences
            <ArrowRight className="w-[16px] h-[16px] text-[#FAF8F4]" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
