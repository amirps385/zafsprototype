import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const customEasing = [0.16, 1, 0.3, 1] as [number, number, number, number];

export function ZanzibarSection() {
  const videoRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["start 95%", "center center"]
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [0.75, 1]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <section className="relative w-full py-[100px] bg-[#FAF8F4] overflow-hidden">
      {/* Subtle Teal Tint Overlay */}
      <div className="absolute inset-0 bg-[#1B8C7D]/[0.02] pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-[40px] flex flex-col items-center">
        
        {/* TOP — LARGE ZANZIBAR PHOTOGRAPH */}
        <motion.div
          ref={videoRef}
          style={{ scale: videoScale, opacity: videoOpacity }}
          className="relative w-full h-[240px] md:h-[500px] rounded-[16px] md:rounded-[20px] overflow-hidden shadow-[0_12px_48px_rgba(27,140,125,0.1)] mb-[40px] origin-center"
        >
          {/* YouTube Video Background */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-[#1B8C7D]/10">
            <iframe 
              src="https://www.youtube.com/embed/lnUGUClhQKA?autoplay=1&mute=1&controls=0&loop=1&playlist=lnUGUClhQKA&playsinline=1&rel=0&modestbranding=1"
              allow="autoplay; encrypted-media"
              title="Zanzibar Video"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] md:w-[150%] aspect-video max-w-none"
            />
          </div>

          {/* Bottom Third Overlay */}
          <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
          
          {/* Floating Pill Tag */}
          <div className="absolute top-[16px] right-[16px] bg-[#1B8C7D]/90 text-[#FAF8F4] font-['DM_Sans'] font-semibold text-[11px] uppercase tracking-[0.04em] px-[16px] py-[6px] rounded-full shadow-sm backdrop-blur-sm">
            ZANZIBAR ISLAND
          </div>
        </motion.div>

        {/* BOTTOM — CONTENT AREA */}
        <div className="flex flex-col items-center text-center w-full">
          
          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: customEasing }}
            className="font-['Sora'] font-bold text-[clamp(28px,7vw,36px)] md:text-[clamp(28px,3.5vw,44px)] leading-[1.2] text-[#2A2A2A] mb-[14px]"
          >
            <span className="block md:inline">And Then, There's</span>{" "}
            <span className="text-[#1B8C7D]">Zanzibar.</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25, ease: customEasing }}
            className="font-['DM_Sans'] font-normal text-[15px] md:text-[16px] text-[#9B9590] leading-[1.6] max-w-[320px] md:max-w-[500px]"
          >
            Crystal waters. Spice markets. Dhow sunsets. The perfect finale to your Tanzania story.
          </motion.p>

          {/* Experience Tags */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
              hidden: {}
            }}
            className="flex flex-wrap justify-center gap-[12px] mt-[24px] max-w-[280px] md:max-w-none mx-auto"
          >
            {[
              "Stone Town Heritage",
              "Spice Plantations",
              "Indian Ocean Beaches"
            ].map((tag, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: customEasing } }
                }}
                className="bg-[#1B8C7D]/[0.08] border border-[#1B8C7D]/20 rounded-full px-[14px] md:px-[18px] py-[6px] md:py-[8px] font-['DM_Sans'] font-medium text-[12px] md:text-[13px] text-[#1B8C7D] whitespace-nowrap"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* Optional Secondary Visual Element (Option A - Three Thumbnails) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } },
              hidden: {}
            }}
            className="flex overflow-x-auto md:overflow-visible w-[100vw] md:w-auto snap-x snap-mandatory gap-[16px] mt-[32px] px-5 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
          >
            {[
              "https://images.unsplash.com/photo-1760300838260-e9ea288bf715?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxaYW56aWJhciUyMFN0b25lJTIwVG93biUyMGNhcnZlZCUyMGRvb3J8ZW58MXx8fHwxNzczNzM0NzExfDA&ixlib=rb-4.1.0&q=80&w=1080",
              "https://images.unsplash.com/photo-1769034283546-96ab6352ba45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHNwaWNlJTIwbWFya2V0JTIwc3RhbGx8ZW58MXx8fHwxNzczNzM0NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
              "https://images.unsplash.com/photo-1666778439853-540bae64fa9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaG93JTIwYm9hdCUyMHN1bnNldHxlbnwxfHx8fDE3NzM3MzQ3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
            ].map((imgUrl, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: customEasing } }
                }}
                className="group relative w-[160px] h-[160px] md:w-[180px] md:h-[180px] shrink-0 rounded-[12px] overflow-hidden snap-center cursor-pointer"
              >
                <ImageWithFallback 
                  src={imgUrl} 
                  alt={`Zanzibar highlight ${i + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" 
                />
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button & Micro Line */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5, ease: customEasing }}
            className="flex flex-col items-center mt-[32px] w-full"
          >
            <button className="group w-full md:w-auto flex items-center justify-center gap-[8px] bg-[#1B8C7D] hover:bg-[#167a6c] text-[#FAF8F4] font-['DM_Sans'] font-semibold text-[15px] px-[32px] py-[14px] rounded-[6px] shadow-[0_6px_24px_rgba(27,140,125,0.25)] hover:shadow-[0_8px_32px_rgba(27,140,125,0.35)] hover:-translate-y-[2px] transition-all duration-300">
              Explore Zanzibar 
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
            <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#9B9590] tracking-[0.04em] mt-[12px] uppercase">
              The perfect add-on after Kilimanjaro or Safari
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
