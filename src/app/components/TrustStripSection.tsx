import React from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

// Logo imports
const attaLogo = "https://placehold.co/100x100?text=Atta";
const aptaLogo = "https://placehold.co/100x100?text=Apta";
const tatoLogo = "https://placehold.co/100x100?text=Tato";
const tripadvisorLogo = "https://placehold.co/100x100?text=TripAdvisor";
const tanapaLogo = "https://placehold.co/100x100?text=Tanapa";
const bcorpLogo = "https://placehold.co/100x100?text=BCorp";
const indiahikeLogo = "https://placehold.co/100x100?text=IndiaHike";
const tcaaLogo = "https://placehold.co/100x100?text=TCAA";

const logos = [
  { id: "atta", src: attaLogo, title: "African Travel &\nTourism Association" },
  { id: "apta", src: aptaLogo, title: "Member of the APTA" },
  { id: "tato", src: tatoLogo, title: "Registered Member of\nTATO" },
  { id: "tripadvisor", src: tripadvisorLogo, title: "Winner of Travelers\nChoice Award 2025" },
  { id: "tanapa", src: tanapaLogo, title: "Tanzania National\nParks" },
  { id: "bcorp", src: bcorpLogo, title: "B-Corp Certified" },
  { id: "indiahikes", src: indiahikeLogo, title: "Partnership with\nIndiaHikes" },
  { id: "tcaa", src: tcaaLogo, title: "Tanzania Civil Aviation\nAuthority" },
];

export function TrustStripSection() {
  // Duplicate logos for seamless infinite scrolling
  const scrollLogos = [...logos, ...logos, ...logos];

  return (
    <section className="relative w-full bg-[#FAF8F4] py-[20px] md:py-[30px] flex justify-center items-center overflow-hidden">
      <div className="w-full flex flex-col items-center">
        
        {/* Section Heading & Description */}
        <div className="flex flex-col items-center mb-10 md:mb-14 px-5 w-full">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="font-['Sora'] font-bold text-[clamp(28px,7vw,36px)] md:text-[clamp(28px,3.5vw,44px)] leading-[1.2] md:leading-[1.1] text-[#2A2A2A] text-center mb-4"
          >
            Recognised By <span style={{ 
              background: "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>Institutions</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-['DM_Sans'] font-normal text-[15px] md:text-[17px] text-[#9B9590] leading-[1.6] text-center max-w-[500px]"
          >
            Our credentials reflect how seriously we take safety, responsibility, and on-ground operations in Africa.
          </motion.p>
        </div>

        {/* Rotating Marquee Container */}
        <div className="relative w-full overflow-hidden flex" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
          <motion.div
            className="flex w-max shrink-0 items-stretch gap-4 md:gap-[20px] px-2 md:px-3"
            animate={{ x: ["0%", "-33.333333%"] }}
            transition={{
              ease: "linear",
              duration: 35,
              repeat: Infinity,
            }}
          >
            {scrollLogos.map((logo, index) => (
              <div
                key={`${logo.id}-${index}`}
                className="w-[200px] md:w-[260px] shrink-0"
              >
                {/* Styled like "Why ZAFS" cards */}
                <div className="bg-white rounded-[16px] border border-[rgba(237,232,223,0.5)] p-[24px_20px] md:p-[32px_24px] flex flex-col items-center transition-colors duration-300 hover:border-[rgba(247,206,70,0.4)] h-full min-h-[200px] md:min-h-[220px]">
                  
                  {/* Logo Area */}
                  <div className="flex-1 flex flex-col justify-center items-center w-full mb-[24px]">
                    <ImageWithFallback
                      src={logo.src}
                      alt={logo.title.replace("\n", " ")}
                      className="max-h-[65px] md:max-h-[75px] max-w-[130px] w-auto h-auto object-contain"
                    />
                  </div>

                  {/* Title Area */}
                  <h3 className="font-['Sora'] font-semibold text-[14px] md:text-[15px] text-[#2A2A2A] text-center leading-[1.3] whitespace-pre-line mt-auto">
                    {logo.title}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}