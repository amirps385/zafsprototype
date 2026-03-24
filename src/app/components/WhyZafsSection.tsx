import React from "react";
import { motion } from "motion/react";
import { MapPin, Award, FileText, HeartHandshake } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const customEasing = [0.16, 1, 0.3, 1] as [number, number, number, number];

export function WhyZafsSection() {
  const cards = [
    {
      icon: <MapPin className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] text-[#2A2A2A]" strokeWidth={1.5} />,
      title: "Locally Rooted",
      description: "Born in Tanzania. Based at the foot of Kilimanjaro. Every journey designed by people who call this place home."
    },
    {
      icon: <Award className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] text-[#2A2A2A]" strokeWidth={1.5} />,
      title: "Proven by Travelers",
      description: "841+ five-star reviews on TripAdvisor and Google. Our reputation is built by the people we've guided."
    },
    {
      icon: <FileText className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] text-[#2A2A2A]" strokeWidth={1.5} />,
      title: "Transparent & Honest",
      description: "Clear pricing. No hidden fees. Every detail of your itinerary explained upfront — so you always know what to expect."
    },
    {
      icon: <HeartHandshake className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] text-[#2A2A2A]" strokeWidth={1.5} />,
      title: "Community First",
      description: "TATO licensed. ATTA affiliated. Supporting schools, food programs, and women's health initiatives across Tanzania."
    }
  ];

  return (
    <section className="w-full bg-[#FAF8F4] py-20 md:pt-[100px] md:pb-[80px] px-6 md:px-16 overflow-hidden">
      <div className="max-w-[1280px] mx-auto flex flex-col">
        
        {/* TOP ROW: The Statement */}
        <div className="flex flex-col md:flex-row items-center md:items-center gap-10 md:gap-[48px]">
          
          {/* Left Side: Text Content */}
          <div className="w-full md:w-[55%] flex flex-col items-center md:items-start text-center md:text-left">
            {/* Section Label */}
            {/* Removed redundant "Why ZAFS" label — the heading already says it */}

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.7, delay: 0.1, ease: customEasing }}
              className="mb-4"
            >
              <h2 className="font-['Sora'] font-bold text-[clamp(28px,7vw,36px)] md:text-[clamp(28px,3.5vw,44px)] text-[#2A2A2A] leading-[1.15] md:leading-[1.1]">
                Why Travelers<br/>
                <span style={{ 
                  background: "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>Trust ZAFS</span>
              </h2>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.6, delay: 0.2, ease: customEasing }}
              className="font-['DM_Sans'] font-normal text-[17px] text-[#9B9590] leading-[1.6] max-w-[340px] md:max-w-[440px] mb-4"
            >
              It's not just what we do. It's how we do it.
            </motion.p>

            {/* Paragraph */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.6, delay: 0.3, ease: customEasing }}
              className="font-['DM_Sans'] font-normal text-[15px] text-[#9B9590] leading-[1.65] max-w-[340px] md:max-w-[440px] mb-6"
            >
              With deep roots in Tanzania, we create journeys that go beyond sightseeing. Every experience is planned by people who understand the land, the wildlife, and what truly makes a trip unforgettable.
            </motion.p>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              {[
                { text: "★ 5.0 TripAdvisor" },
                { text: "★ 5.0 Google" },
                { text: "TATO Licensed" }
              ].map((badge, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1), ease: customEasing }}
                  className="bg-white border border-[#EDE8DF] rounded-full px-[12px] py-[5px] md:px-[14px] md:py-[6px] shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                >
                  <span className="font-['DM_Sans'] font-medium text-[11px] md:text-[12px] text-[#2A2A2A]">
                    {badge.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Team Photo */}
          <div className="w-full md:w-[45%] flex flex-col items-center mt-6 md:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.2, ease: customEasing }}
              className="w-full max-w-[500px] aspect-[4/5] rounded-[16px] md:rounded-[20px] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.06)]"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1700221721339-087ad22b3908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMHNhZmFyaSUyMGd1aWRlcyUyMHNtaWxpbmclMjB0ZWFtfGVufDF8fHx8MTc3MzY1NTM2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="The ZAFS team"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6, ease: customEasing }}
              className="font-['IBM_Plex_Mono'] font-normal text-[10px] text-[#9B9590] text-center mt-3 tracking-wide"
            >
              The ZAFS team at the foot of Kilimanjaro
            </motion.p>
          </div>
        </div>

        {/* BOTTOM ROW: 4 USP Cards */}
        <div className="mt-[48px] md:mt-[60px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[20px]">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: idx * 0.1, 
                ease: customEasing 
              }}
              className="bg-white rounded-[16px] border border-[rgba(237,232,223,0.5)] p-[24px_20px] md:p-[32px_24px] flex flex-col items-start transition-colors duration-300 hover:border-[rgba(247,206,70,0.4)] md:min-h-[240px]"
            >
              <div className="mb-4">
                {card.icon}
              </div>
              <h3 className="font-['Sora'] font-semibold text-[16px] md:text-[17px] text-[#2A2A2A] mb-[10px] leading-[1.3]">
                {card.title}
              </h3>
              <p className="font-['DM_Sans'] font-normal text-[13px] md:text-[14px] text-[#9B9590] leading-[1.6]">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}