import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const customEasing = [0.16, 1, 0.3, 1] as [number, number, number, number];

// ---- COUNTER COMPONENT ----
const AnimatedCounter = ({ 
  end, 
  duration = 2, 
  suffix = "",
  prefix = ""
}: { 
  end: number, 
  duration?: number,
  suffix?: string,
  prefix?: string
}) => {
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

  // format with commas
  const displayCount = count.toLocaleString('en-US');

  return <span ref={ref}>{prefix}{displayCount}{suffix}</span>;
};

export function CommunityImpactSection() {
  return (
    <section className="relative w-full h-auto min-h-[600px] flex items-center justify-center overflow-hidden bg-[#111111] pt-[80px] md:pt-[120px] pb-[60px] md:pb-[80px]">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1612373886932-59c0494aefa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYW56YW5pYSUyMGNvbW11bml0eSUyMHNjaG9vbCUyMGNoaWxkcmVufGVufDF8fHx8MTc3MzczMzE5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Tanzanian community children in school"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-black/20 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-[60px] lg:gap-[40px]">
        
        {/* Left Content: Text */}
        <div className="flex-1 w-full max-w-[600px] text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: customEasing }}
            className="font-['Sora'] font-bold text-[40px] md:text-[56px] text-[#FAF8F4] leading-[1.1] mb-[24px]"
          >
            Travel That <br/>
            <span className="text-[#F7CE46]">Gives Back</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: customEasing }}
            className="font-['DM_Sans'] font-normal text-[16px] md:text-[18px] text-[rgba(250,248,244,0.85)] leading-[1.6] mb-[32px] max-w-[500px]"
          >
            Your journey powers real change. We believe responsible travel isn't just an option—it's the only way forward.
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: customEasing }}
            className="inline-flex items-center justify-center bg-[#F7CE46] text-[#111111] hover:bg-white font-['DM_Sans'] font-bold text-[14px] uppercase tracking-[0.05em] px-[32px] py-[16px] rounded-full transition-all duration-300 shadow-[0_8px_24px_rgba(247,206,70,0.25)] hover:shadow-[0_8px_32px_rgba(255,255,255,0.3)]"
          >
            Discover Our Impact
          </motion.button>
        </div>

        {/* Right Content: Stats Grid */}
        <div className="w-full lg:w-auto grid grid-cols-1 sm:grid-cols-2 gap-x-[40px] md:gap-x-[80px] gap-y-[48px]">
          {/* Stat 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: customEasing }}
            className="flex flex-col border-l-2 border-[#F7CE46]/30 pl-6"
          >
            <div className="font-['Sora'] font-bold text-[48px] md:text-[64px] text-[#F7CE46] leading-none mb-[12px] drop-shadow-md">
              <AnimatedCounter end={1000} suffix="+" />
            </div>
            <div className="font-['DM_Sans'] font-medium text-[14px] md:text-[15px] text-[#FAF8F4] leading-[1.4] max-w-[180px]">
              Meals & food supplies donated annually
            </div>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: customEasing }}
            className="flex flex-col border-l-2 border-[#F7CE46]/30 pl-6"
          >
            <div className="font-['Sora'] font-bold text-[48px] md:text-[64px] text-[#F7CE46] leading-none mb-[12px] drop-shadow-md">
              <AnimatedCounter end={300} suffix="+" />
            </div>
            <div className="font-['DM_Sans'] font-medium text-[14px] md:text-[15px] text-[#FAF8F4] leading-[1.4] max-w-[180px]">
              Women reached through hygiene awareness
            </div>
          </motion.div>

          {/* Stat 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: customEasing }}
            className="flex flex-col border-l-2 border-[#F7CE46]/30 pl-6"
          >
            <div className="font-['Sora'] font-bold text-[48px] md:text-[64px] text-[#F7CE46] leading-none mb-[12px] drop-shadow-md">
              <AnimatedCounter end={10} suffix="+" />
            </div>
            <div className="font-['DM_Sans'] font-medium text-[14px] md:text-[15px] text-[#FAF8F4] leading-[1.4] max-w-[180px]">
              Schools & community centers assisted
            </div>
          </motion.div>

          {/* Stat 4 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: customEasing }}
            className="flex flex-col border-l-2 border-[#F7CE46]/30 pl-6"
          >
            <div className="font-['Sora'] font-bold text-[48px] md:text-[64px] text-[#F7CE46] leading-none mb-[12px] drop-shadow-md">
              <AnimatedCounter end={50} suffix="+" />
            </div>
            <div className="font-['DM_Sans'] font-medium text-[14px] md:text-[15px] text-[#FAF8F4] leading-[1.4] max-w-[180px]">
              Direct jobs created within the local community
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
