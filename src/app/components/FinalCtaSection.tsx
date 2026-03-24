import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Check, Calendar, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import tripAdvisorLogo from "../../assets/tripadvisorgreenawardchoice.png";
const ctaBgImage = "https://placehold.co/800x400?text=CTA+Bg";

const customEasing = [0.16, 1, 0.3, 1] as [number, number, number, number];

const BG_IMAGE = ctaBgImage;
const AVATAR_IMAGE = "https://images.unsplash.com/photo-1559154352-06e29e1e11aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzbWlsaW5nJTIwcHJvZmVzc2lvbmFsJTIwaGVhZHNob3R8ZW58MXx8fHwxNzczNzQwMDU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const TRUST_CHECKMARKS = [
  "Free consultation — no commitment required",
  "Custom itinerary delivered within 24 hours",
  "Direct line to a Tanzania specialist"
];

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Creates a subtle scale effect on the background image while the user is pinned in the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });
  
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full bg-[#FAF8F4] lg:h-[150vh] flex flex-col"
    >
      {/* 
        STICKY CONTAINER: 
        On desktop, this container locks to the screen for 50vh of scrolling, 
        creating a deliberate "pause" effect that forces the user to focus on the CTA.
      */}
      <div className="w-full lg:sticky lg:top-0 lg:h-screen flex items-center justify-center overflow-hidden py-[100px] lg:py-0">
        
        {/* Warm Golden Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div style={{ scale: bgScale }} className="w-full h-full">
            <ImageWithFallback
              src={BG_IMAGE}
              alt="Tanzania landscape"
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Golden overlay */}
          <div className="absolute inset-0 bg-[#F7CE46]/15 backdrop-blur-[3px]" />
          {/* Vignette gradients to blend seamlessly */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4] via-[#F7CE46]/20 to-[#FAF8F4]" />
        </div>

        {/* Main Content Box */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-[24px] md:px-[40px] flex flex-col lg:flex-row gap-[60px] lg:gap-[80px] items-center lg:items-start w-full">
          
          {/* LEFT COLUMN: Narrative & Secondary Actions */}
          <div className="w-full lg:w-[50%] flex flex-col lg:pt-[40px]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: customEasing }}
              className="mb-[16px]"
            >
              <span className="font-['IBM_Plex_Mono'] font-medium text-[11px] text-[#D4722A] tracking-[0.12em] uppercase">
                Your Next Step
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: customEasing }}
              className="font-['Sora'] font-bold text-[clamp(32px,4vw,48px)] leading-[1.15] text-[#111111] mb-[20px]"
            >
              Your Tanzania Story <span className="text-[#D4722A]">Starts Here.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: customEasing }}
              className="font-['DM_Sans'] font-medium text-[16px] lg:text-[18px] text-[#2A2A2A] leading-[1.6] max-w-[480px] mb-[32px]"
            >
              Tell us when you want to travel and who's coming. We'll craft a personalized itinerary within 24 hours. No obligation, just a trip designed around you.
            </motion.p>

            <div className="flex flex-col gap-[12px] mb-[48px]">
              {TRUST_CHECKMARKS.map((text, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1), ease: customEasing }}
                  className="flex items-center gap-[12px]"
                >
                  <div className="w-[18px] h-[18px] rounded-full bg-[#111111] flex items-center justify-center shrink-0">
                    <Check className="w-[12px] h-[12px] text-[#F7CE46]" strokeWidth={3} />
                  </div>
                  <span className="font-['DM_Sans'] font-semibold text-[15px] text-[#111111]">
                    {text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* SECONDARY CTA: Specialist Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5, ease: customEasing }}
              className="border-t border-[#111111]/10 pt-[32px] max-w-[480px]"
            >
              <p className="font-['IBM_Plex_Mono'] font-bold text-[10px] text-[#111111]/60 uppercase tracking-[0.06em] mb-[16px]">
                Need help deciding?
              </p>
              
              <div className="flex items-start gap-[16px]">
                <div className="relative shrink-0">
                  <ImageWithFallback
                    src={AVATAR_IMAGE}
                    alt="Sarah - Travel Specialist"
                    className="w-[56px] h-[56px] rounded-full object-cover border-[2px] border-[#F7CE46] shadow-sm"
                  />
                  <div className="absolute bottom-0 right-0 w-[14px] h-[14px] bg-[#22C55E] rounded-full border-[2px] border-white" />
                </div>

                <div className="flex flex-col">
                  <h4 className="font-['DM_Sans'] font-bold text-[16px] text-[#111111] leading-[1.2]">
                    Sarah
                  </h4>
                  <p className="font-['DM_Sans'] font-semibold text-[13px] text-[#2A2A2A] mb-[12px]">
                    Senior Tanzania Specialist
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-[12px] lg:gap-[16px]">
                    <Button variant="secondary" className="group rounded-full h-[44px] px-[20px] bg-white border border-[#EDE8DF] hover:border-[#D4722A] hover:bg-white transition-all shadow-sm flex items-center gap-[8px]">
                      <MessageCircle className="w-[16px] h-[16px] text-[#25D366] transition-transform group-hover:scale-110" />
                      <span className="font-['DM_Sans'] font-bold text-[14px] text-[#111111]">
                        Chat on WhatsApp
                      </span>
                    </Button>

                    <Button variant="secondary" className="group rounded-full h-[44px] px-[20px] bg-white border border-[#EDE8DF] hover:border-[#D4722A] hover:bg-white transition-all shadow-sm flex items-center gap-[8px]">
                      <Phone className="w-[15px] h-[15px] text-[#D4722A] transition-transform group-hover:scale-110" />
                      <span className="font-['DM_Sans'] font-bold text-[14px] text-[#111111]">
                        Book a 30-min call
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Primary Lead Capture Form (High Contrast Popup) */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.3 }}
            className="w-full lg:w-[50%] max-w-[540px] relative"
          >
            {/* Dark Mode Glow Effect around the form */}
            <div className="absolute -inset-[2px] bg-gradient-to-br from-[#F7CE46]/30 to-transparent rounded-[26px] blur-xl opacity-50 pointer-events-none" />

            <div className="bg-white rounded-[24px] p-[32px] sm:p-[40px] lg:p-[48px] shadow-[0_20px_60px_rgba(0,0,0,0.4)] relative z-10">
              <div className="mb-[32px]">
                <img 
                  src={tripAdvisorLogo}
                  alt="Tripadvisor Travelers' Choice 2025"
                  className="w-[120px] h-[120px] object-contain mb-[24px]"
                />
                <h3 className="font-['Sora'] font-semibold text-[24px] lg:text-[28px] leading-[1.2] text-[#2A2A2A] mb-[12px]">
                  Plan Your Dream Trip in 30 Seconds
                </h3>
                <p className="font-['DM_Sans'] text-[15px] text-[#9B9590] leading-[1.5]">
                  Tell us who’s traveling and when you’re arriving — and unlock a personalized plan crafted just for you.
                </p>
              </div>

              <form className="flex flex-col gap-[20px]" onSubmit={e => e.preventDefault()}>
                
                {/* Row 1: Adults & Children */}
                <div className="grid grid-cols-2 gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <label className="font-['IBM_Plex_Mono'] font-medium text-[11px] text-[#2A2A2A] uppercase tracking-[0.06em]">
                      Adults
                    </label>
                    <input 
                      type="number" min="1" defaultValue="2"
                      className="w-full h-[56px] rounded-[12px] bg-[#FAF8F4] border border-[#EDE8DF] px-[20px] font-['DM_Sans'] font-medium text-[16px] text-[#2A2A2A] outline-none transition-all focus:border-[#F7CE46] focus:bg-white hover:border-[#d4cdc4]"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px]">
                    <label className="font-['IBM_Plex_Mono'] font-medium text-[11px] text-[#2A2A2A] uppercase tracking-[0.06em]">
                      Children
                    </label>
                    <input 
                      type="number" min="0" defaultValue="0"
                      className="w-full h-[56px] rounded-[12px] bg-[#FAF8F4] border border-[#EDE8DF] px-[20px] font-['DM_Sans'] font-medium text-[16px] text-[#2A2A2A] outline-none transition-all focus:border-[#F7CE46] focus:bg-white hover:border-[#d4cdc4]"
                    />
                  </div>
                </div>

                {/* Row 2: Arrival Date */}
                <div className="flex flex-col gap-[8px]">
                  <label className="font-['IBM_Plex_Mono'] font-medium text-[11px] text-[#2A2A2A] uppercase tracking-[0.06em]">
                    Travel Dates
                  </label>
                  <div className="relative group/input">
                    <input 
                      type="text" placeholder="Select your travel dates" readOnly
                      className="w-full h-[56px] rounded-[12px] bg-[#FAF8F4] border border-[#EDE8DF] pl-[20px] pr-[48px] font-['DM_Sans'] font-medium text-[16px] text-[#2A2A2A] placeholder:text-[#9B9590] outline-none transition-all focus:border-[#F7CE46] focus:bg-white hover:border-[#d4cdc4] cursor-pointer"
                    />
                    <Calendar className="absolute right-[20px] top-1/2 -translate-y-1/2 w-[20px] h-[20px] text-[#9B9590] group-hover/input:text-[#D4722A] transition-colors pointer-events-none" />
                  </div>
                </div>

                {/* Submit Button */}
                <button className="w-full h-[64px] mt-[16px] bg-[#F7CE46] text-[#111111] font-['DM_Sans'] font-bold text-[16px] lg:text-[18px] rounded-[12px] flex items-center justify-center gap-[12px] transition-all duration-300 hover:bg-[#e5bd35] hover:shadow-[0_8px_24px_rgba(247,206,70,0.3)] group/btn hover:-translate-y-[2px]">
                  Get My Custom Itinerary
                  <ArrowRight className="w-[20px] h-[20px] group-hover/btn:translate-x-[4px] transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
