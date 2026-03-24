import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
const panel1ImgAsset = "https://placehold.co/400x300?text=Panel+1";
const panel2ImgAsset = "https://placehold.co/400x300?text=Panel+2";
const panel3ImgAsset = "https://placehold.co/400x300?text=Panel+3";
const tatoLogoAsset = "https://placehold.co/100x100?text=Tato";

const panel1Img = panel1ImgAsset;
const panel2Img = panel2ImgAsset;
const panel3Img = panel3ImgAsset;
const tatoLogo = tatoLogoAsset;

export function SafariSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 60, 
    damping: 20, 
    restDelta: 0.001 
  });

  // -----------------------------------------------------------------
  // HORIZONTAL SCROLL TIMING (DESKTOP)
  // -----------------------------------------------------------------
  // 0-5%: Dark transition, Panel 1 starts appearing
  // 5-8%: Panel 1 appears
  // 8-15%: Panel 1 fully visible, headline fades in
  // 15-35%: translateX(0) to translateX(-80vw)
  // 35-40%: translateX(-80vw) to translateX(-100vw)
  // 40-55%: translateX(-100vw) (Panel 2 holds)
  // 55-70%: translateX(-100vw) to translateX(-200vw)
  // 70-90%: translateX(-200vw) (Panel 3 holds)
  // 90-100%: translateX(-200vw) (Section unpins)

  const xOffset = useTransform(
    smoothProgress,
    [0, 0.15, 0.35, 0.40, 0.55, 0.70, 0.90, 1],
    ["0vw", "0vw", "-80vw", "-100vw", "-100vw", "-200vw", "-200vw", "-200vw"]
  );

  // Panel 1 Opacity (0 to 1% dark, 1 to 3% fades in)
  const panel1Opacity = useTransform(smoothProgress, [0.01, 0.03], [0, 1]);
  
  // Panel 1 Headline animations
  const p1HeadlineOpacity = useTransform(smoothProgress, [0.03, 0.10], [0, 1]);
  const p1HeadlineX = useTransform(smoothProgress, [0.03, 0.10], [-30, 0]);
  const p1SubtitleOpacity = useTransform(smoothProgress, [0.05, 0.12], [0, 1]);

  // Panel 2 Numbers animations (40% to 55%)
  const num1Opacity = useTransform(smoothProgress, [0.40, 0.45], [0, 1]);
  const num1Y = useTransform(smoothProgress, [0.40, 0.45], [20, 0]);
  const num1Raw = useTransform(smoothProgress, [0.40, 0.45], [0, 2]);
  const num1 = useTransform(num1Raw, (v) => `${Math.round(v)}M+`);

  const num2Opacity = useTransform(smoothProgress, [0.42, 0.47], [0, 1]);
  const num2Y = useTransform(smoothProgress, [0.42, 0.47], [20, 0]);
  const num2Raw = useTransform(smoothProgress, [0.42, 0.47], [0, 7]);
  const num2 = useTransform(num2Raw, (v) => Math.round(v));

  const num3Opacity = useTransform(smoothProgress, [0.44, 0.49], [0, 1]);
  const num3Y = useTransform(smoothProgress, [0.44, 0.49], [20, 0]);

  // Panel 3 Text and Stats animations (70% to 80%)
  const p3TextOpacity = useTransform(smoothProgress, [0.68, 0.73], [0, 1]);
  const p3TextY = useTransform(smoothProgress, [0.68, 0.73], ["30px", "0px"]);

  const p3Stat1Opacity = useTransform(smoothProgress, [0.71, 0.76], [0, 1]);
  const p3Stat1Y = useTransform(smoothProgress, [0.71, 0.76], ["20px", "0px"]);

  const p3Stat2Opacity = useTransform(smoothProgress, [0.73, 0.78], [0, 1]);
  const p3Stat2Y = useTransform(smoothProgress, [0.73, 0.78], ["20px", "0px"]);

  const p3Stat3Opacity = useTransform(smoothProgress, [0.75, 0.80], [0, 1]);
  const p3Stat3Y = useTransform(smoothProgress, [0.75, 0.80], ["20px", "0px"]);

  const p3BtnOpacity = useTransform(smoothProgress, [0.78, 0.83], [0, 1]);
  const p3BtnY = useTransform(smoothProgress, [0.78, 0.83], ["20px", "0px"]);

  // If Mobile, render stacked view without horizontal scroll
  if (isMobile) {
    return (
      <section className="bg-[#111111] font-['DM_Sans'] relative">
        {/* Mobile Panel 1 */}
        <div className="relative w-full h-[70vh] overflow-hidden">
          <ImageWithFallback 
            src={panel1Img} 
            alt="Serengeti landscape" 
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(0,0,0,0.6)] via-[rgba(0,0,0,0.3)] to-transparent" />
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex flex-col justify-center px-6"
          >
            <h2 className="font-['Sora'] font-bold text-4xl text-[#FAF8F4] leading-[1.1]">
              Two Million Animals.
            </h2>
            <h2 className="font-['Sora'] font-bold text-4xl text-[#FAF8F4] leading-[1.1] mb-4">
              One Serengeti.
            </h2>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-3 py-1.5 bg-[#222222] border border-white/10 rounded-full font-['IBM_Plex_Mono'] font-semibold text-[10px] text-[#FAF8F4] tracking-[0.1em] uppercase">
                The Great Migration
              </span>
              <span className="px-3 py-1.5 bg-[#222222] border border-white/10 rounded-full font-['IBM_Plex_Mono'] font-semibold text-[10px] text-[#FAF8F4] tracking-[0.1em] uppercase">
                The Big Five
              </span>
              <span className="px-3 py-1.5 bg-[#222222] border border-white/10 rounded-full font-['IBM_Plex_Mono'] font-semibold text-[10px] text-[#FAF8F4] tracking-[0.1em] uppercase">
                7 National Parks
              </span>
            </div>
          </motion.div>
        </div>

        {/* Mobile Panel 2 */}
        <div className="w-full bg-[#111111] py-16 px-6">
          <div className="flex flex-col gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col"
            >
              <div className="font-['Sora'] font-bold text-[80px] text-[#D4722A] leading-none">2M+</div>
              <div className="font-['IBM_Plex_Mono'] font-medium text-[12px] text-[#9B9590] tracking-[0.1em] uppercase mt-2">Migration Animals</div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col"
            >
              <div className="font-['Sora'] font-bold text-[60px] text-[#FAF8F4] leading-none">7</div>
              <div className="font-['IBM_Plex_Mono'] font-medium text-[12px] text-[#9B9590] tracking-[0.1em] uppercase mt-2">National Parks</div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col"
            >
              <div className="font-['Sora'] font-bold text-[48px] text-[#FAF8F4] leading-none">Big 5</div>
              <div className="font-['IBM_Plex_Mono'] font-medium text-[12px] text-[#9B9590] tracking-[0.1em] uppercase mt-2">Guaranteed</div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-full h-[50vh] mt-12 rounded-xl overflow-hidden"
          >
            <ImageWithFallback 
              src={panel2Img} 
              alt="Wildlife close-up" 
              className="w-full h-full object-cover" 
            />
          </motion.div>
        </div>

        {/* Mobile Panel 3 */}
        <div className="w-full bg-[#FAF8F4] py-16 px-6 relative overflow-hidden">
          <div 
            className="absolute inset-0 z-0 pointer-events-none opacity-[0.06] mix-blend-multiply"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1760715871767-81e34449aa3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc2FmYXJpJTIwYWNhY2lhJTIwdHJlZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzM2NDgzODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'grayscale(100%)'
            }}
          />
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h3 className="font-['Sora'] font-bold text-3xl text-[#2A2A2A] leading-[1.1]">
              Every Safari. Built
            </h3>
            <h3 className="font-['Sora'] font-bold text-3xl text-[#D4722A] leading-[1.1] mb-4">
              Around You.
            </h3>
            
            <p className="text-[#666666] text-[16px] leading-[1.65] mb-8">
              Three days or nine. Crater floor or open savannah. First light game drives or sunset balloon rides. Tell us how you want to experience the wild — we'll design every detail around it.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
              >
                <div className="text-3xl font-bold font-['Sora'] mb-1 tracking-tight text-[#D4722A]">575+</div>
                <div className="text-sm text-[#666666] font-['DM_Sans'] leading-tight">Five-Star<br/>Reviews</div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
              >
                <div className="text-3xl font-bold font-['Sora'] mb-1 tracking-tight text-[#D4722A]">8+</div>
                <div className="text-sm text-[#666666] font-['DM_Sans'] leading-tight">Years in<br/>Tanzania</div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
              >
                <ImageWithFallback src={tatoLogo} alt="TATO Logo" className="h-[60px] w-auto object-contain mx-auto" />
              </motion.div>
            </div>
            
            <div className="flex flex-col items-start mb-10">
              <Button 
                size="lg"
                className="bg-[#D4722A] hover:bg-[#c5671f] text-[#FAF8F4] font-semibold transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(212,114,42,0.3)] mb-3"
              >
                Plan Your Safari
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full h-[40vh] rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.08)]"
          >
            <ImageWithFallback 
              src={panel3Img} 
              alt="Safari experience" 
              className="w-full h-full object-cover" 
            />
          </motion.div>
        </div>
      </section>
    );
  }

  // DESKTOP: Horizontal Scroll Container
  return (
    <section 
      ref={containerRef} 
      className="relative h-[400vh] bg-[#111111] font-['DM_Sans']"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* The horizontal strip */}
        <motion.div 
          className="absolute top-0 left-0 h-full flex"
          style={{ width: "300vw", x: xOffset }}
        >
          {/* =======================================
              PANEL 1: THE HOOK (0vw to 100vw)
              ======================================= */}
          <motion.div 
            style={{ opacity: panel1Opacity }}
            className="w-[100vw] h-full relative"
          >
            <ImageWithFallback 
              src={panel1Img} 
              alt="Serengeti landscape" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            {/* Gradient Overlay */}
            <div 
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.05) 100%)"
              }}
            />
            
            {/* Content */}
            <div className="absolute inset-y-0 left-[80px] flex flex-col justify-center">
              <motion.div 
                style={{ opacity: p1HeadlineOpacity, x: p1HeadlineX }}
              >
                <h2 className="font-['Sora'] font-bold text-[clamp(40px,5.5vw,72px)] text-[#FAF8F4] leading-[1.1]">
                  Two Million Animals.
                </h2>
                <h2 className="font-['Sora'] font-bold text-[clamp(40px,5.5vw,72px)] text-[#FAF8F4] leading-[1.1]">
                  One Serengeti.
                </h2>
              </motion.div>
              
              <motion.div 
                style={{ opacity: p1SubtitleOpacity }}
                className="mt-6 flex flex-wrap gap-3"
              >
                <span className="px-4 py-2 bg-[#222222] border border-white/10 rounded-full font-['IBM_Plex_Mono'] font-semibold text-[11px] text-[#FAF8F4] tracking-[0.1em] uppercase shadow-sm">
                  The Great Migration
                </span>
                <span className="px-4 py-2 bg-[#222222] border border-white/10 rounded-full font-['IBM_Plex_Mono'] font-semibold text-[11px] text-[#FAF8F4] tracking-[0.1em] uppercase shadow-sm">
                  The Big Five
                </span>
                <span className="px-4 py-2 bg-[#222222] border border-white/10 rounded-full font-['IBM_Plex_Mono'] font-semibold text-[11px] text-[#FAF8F4] tracking-[0.1em] uppercase shadow-sm">
                  7 National Parks
                </span>
              </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div 
              style={{ opacity: p1SubtitleOpacity }}
              className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-2"
            >
              <div className="w-10 h-[1px] bg-[rgba(250,248,244,0.3)]" />
              <ArrowRight className="w-4 h-4 text-[rgba(250,248,244,0.5)] animate-pulse" />
            </motion.div>
          </motion.div>


          {/* =======================================
              PANEL 2: THE GLIMPSE (100vw to 200vw)
              ======================================= */}
          <div className="w-[100vw] h-full flex relative">
            {/* Left Dark Content */}
            <div className="w-[40%] h-full bg-[#111111] flex flex-col justify-center pl-[80px]">
              
              <motion.div style={{ opacity: num1Opacity, y: num1Y }} className="flex flex-col mb-8">
                <div className="font-['Sora'] font-bold text-[120px] text-[#D4722A] leading-[1]">
                  <motion.span>{num1}</motion.span>
                </div>
                <div className="font-['IBM_Plex_Mono'] font-medium text-[12px] text-[#9B9590] tracking-[0.1em] uppercase">
                  Migration Animals
                </div>
              </motion.div>
              
              <motion.div style={{ opacity: num2Opacity, y: num2Y }} className="flex flex-col mb-8">
                <div className="font-['Sora'] font-bold text-[80px] text-[#FAF8F4] leading-[1]">
                  <motion.span>{num2}</motion.span>
                </div>
                <div className="font-['IBM_Plex_Mono'] font-medium text-[12px] text-[#9B9590] tracking-[0.1em] uppercase">
                  National Parks
                </div>
              </motion.div>
              
              <motion.div style={{ opacity: num3Opacity, y: num3Y }} className="flex flex-col">
                <div className="font-['Sora'] font-bold text-[60px] text-[#FAF8F4] leading-[1]">
                  Big 5
                </div>
                <div className="font-['IBM_Plex_Mono'] font-medium text-[12px] text-[#9B9590] tracking-[0.1em] uppercase">
                  Guaranteed
                </div>
              </motion.div>

            </div>
            
            {/* Right Image */}
            <div className="w-[60%] h-full relative">
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#111111] to-transparent z-10" />
              <ImageWithFallback 
                src={panel2Img} 
                alt="Wildlife close-up" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>


          {/* =======================================
              PANEL 3: THE STORY + CTA (200vw to 300vw)
              ======================================= */}
          <div 
            className="w-[100vw] h-full flex items-center relative bg-[#FAF8F4] overflow-hidden"
          >
            {/* Subtle Safari Background */}
            <div 
              className="absolute inset-0 z-0 pointer-events-none opacity-[0.06] mix-blend-multiply"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1760715871767-81e34449aa3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc2FmYXJpJTIwYWNhY2lhJTIwdHJlZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzM2NDgzODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'grayscale(100%)'
              }}
            />

            {/* Left Content */}
            <motion.div className="w-[45%] pl-[80px] pr-8 pt-20 flex flex-col justify-center relative z-20">
              <motion.div style={{ opacity: p3TextOpacity, y: p3TextY }}>
                <h3 className="font-['Sora'] font-bold text-[clamp(32px,4vw,52px)] text-[#2A2A2A] leading-[1.1]">
                  Every Safari. Built
                </h3>
                <h3 className="font-['Sora'] font-bold text-[clamp(32px,4vw,52px)] text-[#D4722A] leading-[1.1]">
                  Around You.
                </h3>
                
                <p className="mt-5 font-['DM_Sans'] text-[#666666] md:text-lg leading-relaxed max-w-[480px] mb-10">
                  Three days or nine. Crater floor or open savannah. First light game drives or sunset balloon rides. Tell us how you want to experience the wild — we'll design every detail around it.
                </p>
              </motion.div>
              
              {/* Staggered Stats Boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-[480px]">
                <motion.div 
                  style={{ opacity: p3Stat1Opacity, y: p3Stat1Y }}
                  className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
                >
                  <div className="text-3xl font-bold font-['Sora'] mb-1 tracking-tight text-[#D4722A]">841+</div>
                  <div className="text-sm text-[#666666] font-['DM_Sans'] leading-tight">Five-Star<br/>Reviews</div>
                </motion.div>
                
                <motion.div 
                  style={{ opacity: p3Stat2Opacity, y: p3Stat2Y }}
                  className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
                >
                  <div className="text-3xl font-bold font-['Sora'] mb-1 tracking-tight text-[#D4722A]">8+</div>
                  <div className="text-sm text-[#666666] font-['DM_Sans'] leading-tight">Years in<br/>Tanzania</div>
                </motion.div>
                
                <motion.div 
                  style={{ opacity: p3Stat3Opacity, y: p3Stat3Y }}
                  className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
                >
                  <ImageWithFallback src={tatoLogo} alt="TATO Logo" className="h-[60px] w-auto object-contain mx-auto" />
                </motion.div>
              </div>

              {/* CTA Area */}
              <motion.div style={{ opacity: p3BtnOpacity, y: p3BtnY }} className="inline-flex">
                <Button 
                  size="lg"
                  className="bg-[#D4722A] hover:bg-[#c5671f] text-[#FAF8F4] font-semibold transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(212,114,42,0.3)] rounded-md px-8 py-6 text-[15px] group"
                >
                  Plan Your Safari
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Image */}
            <div className="w-[55%] pr-[48px] h-full flex items-center">
              <div className="w-full h-[70%] rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.08)] relative z-10">
                <ImageWithFallback 
                  src={panel3Img} 
                  alt="Safari experience" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
          </div>
          
        </motion.div>

      </div>
    </section>
  );
}