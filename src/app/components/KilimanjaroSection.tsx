import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";

import { Button } from "./ui/button";

import skyImg from "../../assets/sky.png";
import kilimanjaroImg from "../../assets/mountain.png";
const combinedImg = "https://placehold.co/800x400?text=Combined";

export function KilimanjaroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Reduced total scroll height further since we removed the final CTA phase
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });

  // --- PHASE 1: PARALLAX (0 to 0.35) ---
  const skyY = useTransform(smoothProgress, [0, 0.35], ["0vh", "15vh"]);
  const textY = useTransform(smoothProgress, [0, 0.35], ["0vh", "50vh"]);
  const mountainY = useTransform(smoothProgress, [0, 0.35], ["15vh", "-10vh"]);

  // --- PHASE 2: CROSSFADE & SHRINK TO RIGHT (0.35 to 0.65) ---
  const bgPhase = useTransform(smoothProgress, [0.35, 0.5], ["#7aaad0", "#FAF8F4"]);
  const singleImageOpacity = useTransform(smoothProgress, [0.3, 0.4], [0, 1]);

  const clipDesktop = useTransform(
    smoothProgress, 
    [0.35, 0.65], 
    ["inset(0vh 0vw 0vh 0vw round 0px)", "inset(20vh 5vw 20vh 50vw round 24px)"]
  );
  const clipMobile = useTransform(
    smoothProgress, 
    [0.35, 0.65], 
    ["inset(0vh 0vw 0vh 0vw round 0px)", "inset(5vh 5vw 55vh 5vw round 24px)"]
  );
  const activeClip = isMobile ? clipMobile : clipDesktop;

  // The final combined image changes its actual width/height instead of being cropped.
  // Shrinking to the RIGHT side on desktop (left: 50vw, width: 45vw)
  const imgLeftDesktop = useTransform(smoothProgress, [0.35, 0.65], ["0vw", "50vw"]);
  const imgTopDesktop = useTransform(smoothProgress, [0.35, 0.65], ["0vh", "20vh"]);
  const imgWidthDesktop = useTransform(smoothProgress, [0.35, 0.65], ["100vw", "45vw"]);
  const imgHeightDesktop = useTransform(smoothProgress, [0.35, 0.65], ["100vh", "60vh"]);
  
  const imgLeftMobile = useTransform(smoothProgress, [0.35, 0.65], ["0vw", "5vw"]);
  const imgTopMobile = useTransform(smoothProgress, [0.35, 0.65], ["0vh", "5vh"]);
  const imgWidthMobile = useTransform(smoothProgress, [0.35, 0.65], ["100vw", "90vw"]);
  const imgHeightMobile = useTransform(smoothProgress, [0.35, 0.65], ["100vh", "40vh"]);

  const imgLeft = isMobile ? imgLeftMobile : imgLeftDesktop;
  const imgTop = isMobile ? imgTopMobile : imgTopDesktop;
  const imgWidth = isMobile ? imgWidthMobile : imgWidthDesktop;
  const imgHeight = isMobile ? imgHeightMobile : imgHeightDesktop;
  const imgRadius = useTransform(smoothProgress, [0.35, 0.65], ["0px", "24px"]);

  // --- PHASE 3: TEXT & STATS ENTRANCE (0.55 to 0.9) ---
  const textOpacity = useTransform(smoothProgress, [0.55, 0.7], [0, 1]);
  const textY2 = useTransform(smoothProgress, [0.55, 0.7], ["40px", "0px"]);

  const stat1Opacity = useTransform(smoothProgress, [0.65, 0.75], [0, 1]);
  const stat1Y = useTransform(smoothProgress, [0.65, 0.75], ["20px", "0px"]);

  const stat2Opacity = useTransform(smoothProgress, [0.7, 0.8], [0, 1]);
  const stat2Y = useTransform(smoothProgress, [0.7, 0.8], ["20px", "0px"]);

  const stat3Opacity = useTransform(smoothProgress, [0.75, 0.85], [0, 1]);
  const stat3Y = useTransform(smoothProgress, [0.75, 0.85], ["20px", "0px"]);

  const btnOpacity = useTransform(smoothProgress, [0.8, 0.9], [0, 1]);
  const btnY = useTransform(smoothProgress, [0.8, 0.9], ["20px", "0px"]);

  // ZAFS Gold color
  const primaryGold = "#F7CE46";
  // Gold Fade from design system — for text on light backgrounds
  const goldGradient = "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)";
  
  const bgImageOpacity = useTransform(smoothProgress, [0.35, 0.5], [0, 0.04]);

  return (
    <motion.section 
      ref={containerRef} 
      className="relative h-[200vh] font-['DM_Sans']"
      style={{ backgroundColor: bgPhase, position: "relative" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Subtle Mountain Background revealed during crossfade */}
        <motion.div 
          className="absolute inset-0 z-0 pointer-events-none mix-blend-multiply"
          style={{ 
            opacity: bgImageOpacity,
            backgroundImage: `url('https://images.unsplash.com/photo-1760464864365-2188cd2afcde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbW91bnRhaW4lMjBsYW5kc2NhcGUlMjBzaWxob3VldHRlfGVufDF8fHx8MTc3MzY0ODM3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center bottom',
            filter: 'grayscale(100%)'
          }}
        />

        {/* ==================================================
            FRAME 2: TEXT CONTENT (Revealed underneath on the LEFT)
            ================================================== */}
        <div className="absolute inset-0 z-10 flex items-center px-6 md:px-16 pointer-events-none">
          <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row">
            
            {/* Left Column (Text & Stats) */}
            <motion.div className="w-full md:w-[45%] md:mr-auto pointer-events-auto pt-[45vh] md:pt-0 flex flex-col justify-center">
              
              <motion.div style={{ opacity: textOpacity, y: textY2 }}>
                <h3 className="font-['Sora'] text-4xl md:text-5xl lg:text-6xl font-bold text-[#2A2A2A] leading-[1.1] mb-6 tracking-tight">
                  The <span style={{ 
                    background: goldGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>Mountain</span> Knows Us By Name.
                </h3>
                
                <p className="text-[#666666] md:text-lg leading-relaxed mb-10">
                  We wake up to Kilimanjaro every morning. Our guides have led thousands to the summit across all six routes — through rainforest, alpine desert, and glaciers. This isn't a tour we sell. It's the mountain we call home.
                </p>
              </motion.div>

              {/* Staggered Stats Boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                <motion.div 
                  style={{ opacity: stat1Opacity, y: stat1Y }} 
                  className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
                >
                  <div className="text-3xl font-bold font-['Sora'] mb-1 tracking-tight" style={{ 
                    background: goldGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>6</div>
                  <div className="text-sm text-[#666666] font-['DM_Sans'] leading-tight">Routes</div>
                </motion.div>
                
                <motion.div 
                  style={{ opacity: stat2Opacity, y: stat2Y }} 
                  className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
                >
                  <div className="text-3xl font-bold font-['Sora'] mb-1 tracking-tight" style={{ 
                    background: goldGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>98%</div>
                  <div className="text-sm text-[#666666] font-['DM_Sans'] leading-tight">Summit<br/>Success</div>
                </motion.div>
                
                <motion.div 
                  style={{ opacity: stat3Opacity, y: stat3Y }} 
                  className="bg-white rounded-xl p-5 shadow-sm border border-black/5 flex flex-col items-center text-center justify-center"
                >
                  <div className="text-3xl font-bold font-['Sora'] mb-1 tracking-tight" style={{ 
                    background: goldGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>3,000+</div>
                  <div className="text-sm text-[#666666] font-['DM_Sans'] leading-tight">Climbers<br/>Guided</div>
                </motion.div>
              </div>

              {/* Primary CTA */}
              <motion.div style={{ opacity: btnOpacity, y: btnY }} className="inline-flex mt-4">
                <Button 
                  size="lg"
                  className="hover:opacity-90 text-[#111111] font-semibold transition-all group"
                  style={{ backgroundColor: primaryGold }}
                >
                  Explore Kilimanjaro
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>

            </motion.div>

          </div>
        </div>

        {/* ==================================================
            FRAME 1: THE SCENIC PARALLAX (Shrinks to the RIGHT)
            ================================================== */}
        <motion.div 
          style={{ clipPath: activeClip }} 
          className="absolute inset-0 z-20 overflow-hidden pointer-events-none"
        >
          {/* Parallax Layer 0: Sky */}
          <motion.div 
            style={{ y: skyY }}
            className="absolute -top-[10vh] left-0 w-full h-[120vh] z-0 pointer-events-none"
          >
            <img 
              src={skyImg}
              alt="Blue sky with light clouds"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Parallax Layer 1: Compact Heading */}
          <motion.div 
            style={{ y: textY }}
            className="absolute top-[8%] md:top-[8%] w-full flex flex-col items-center text-center px-4 z-10 pointer-events-none"
          >
            <h2 
              className="font-['Sora'] text-[11vw] md:text-[8vw] leading-[1.0] font-bold text-white tracking-tight drop-shadow-2xl"
              style={{ textShadow: '0px 10px 40px rgba(0,0,0,0.3)' }}
            >
              Stand On Top<br />
              <span className="text-[#F7CE46]">of Africa</span>
            </h2>
          </motion.div>

          {/* Parallax Layer 2: Separated Mountain */}
          <motion.div 
            style={{ y: mountainY }}
            className="absolute bottom-[-15vh] w-full h-[85vh] z-20 pointer-events-none drop-shadow-2xl"
          >
            <img 
              src={kilimanjaroImg}
              alt="Mount Kilimanjaro Foreground"
              className="absolute bottom-0 w-full h-full object-cover object-bottom"
            />
          </motion.div>
        </motion.div>

        {/* ==================================================
            TRANSITION IMAGE (Shrinks right to form the side-card)
            ================================================== */}
        <motion.div 
          style={{ 
            opacity: singleImageOpacity,
            left: imgLeft,
            top: imgTop,
            width: imgWidth,
            height: imgHeight,
            borderRadius: imgRadius
          }}
          className="absolute z-30 pointer-events-none shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden bg-[#7aaad0]"
        >
          <img 
            src={skyImg}
            alt="Sky Background"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center 40%' }} 
          />
          <img 
            src={kilimanjaroImg}
            alt="Mountain Foreground"
            className="absolute bottom-0 w-full h-[85%] object-cover object-bottom"
          />
        </motion.div>

      </div>
    </motion.section>
  );
}