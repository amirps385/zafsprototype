import React from "react";
import { motion } from "motion/react";
import { Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const customEasing = [0.16, 1, 0.3, 1] as [number, number, number, number];

const ARTICLES = [
  {
    id: 1,
    category: "Safari Guide",
    dotColor: "#D4722A",
    title: "What a Tanzania Safari Really Costs (And What You Actually Get)",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1563427777009-1c8184be02ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJlbmdldGklMjBsYW5kc2NhcGUlMjBzYWZhcmklMjB2ZWhpY2xlJTIwc3Vuc2V0fGVufDF8fHx8MTc3MzczOTIxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 2,
    category: "Kilimanjaro Insights",
    dotColor: "#F7CE46",
    title: "How Difficult Is Kilimanjaro? An Honest Assessment",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1611961547440-bde7c756990f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmVycyUyMG1vdW50YWluJTIwdHJhaWwlMjBjbG91ZHMlMjBraWxpbWFuamFyb3xlbnwxfHx8fDE3NzM3MzkyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 3,
    category: "Safari Guide",
    dotColor: "#D4722A",
    title: "The Great Migration Explained: When, Where, and What to Expect",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1772175007897-0a4927cf4531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkZWJlZXN0JTIwbWlncmF0aW9uJTIwcml2ZXIlMjBjcm9zc2luZ3xlbnwxfHx8fDE3NzM3MzkyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function BlogSection() {
  return (
    <section className="w-full bg-[#FAF8F4] py-[80px]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-[40px] flex flex-col">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-[40px]">
          
          {/* Left Side */}
          <div className="flex flex-col items-start">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.6, ease: customEasing }}
              className="flex items-center gap-[12px] mb-[12px]"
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
                FROM THE JOURNAL
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.6, delay: 0.1, ease: customEasing }}
              className="font-['Sora'] font-bold text-[clamp(24px,3vw,36px)] leading-[1.2] text-[#2A2A2A]"
            >
              Insights for Your{" "}
              <span style={{ 
                background: "linear-gradient(135deg, #F7CE46 0%, #D4722A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>Next Adventure</span>
            </motion.h2>
          </div>

          {/* Right Side (CTA) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2, ease: customEasing }}
            className="mt-[16px] md:mt-0"
          >
            <a 
              href="#blog"
              className="inline-block font-['DM_Sans'] font-semibold text-[15px] text-[#2A2A2A] border-b-[1.5px] border-[#2A2A2A] pb-[2px] transition-colors duration-300 hover:text-[#F7CE46] hover:border-[#F7CE46]"
            >
              Explore All Articles &rarr;
            </a>
          </motion.div>
        </div>

        {/* Cards Grid / Carousel */}
        <div 
          className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-3 gap-[16px] md:gap-[24px] pb-4 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {ARTICLES.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: customEasing }}
              className="group cursor-pointer bg-white rounded-[16px] overflow-hidden border border-[rgba(237,232,223,0.5)] min-w-[85vw] md:min-w-0 shrink-0 snap-center md:snap-align-none transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[4px] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
            >
              {/* Image Area */}
              <div className="relative h-[180px] md:h-[200px] overflow-hidden rounded-t-[16px]">
                <ImageWithFallback 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Category Badge */}
                <div className="absolute top-[12px] left-[12px] bg-[rgba(255,255,255,0.92)] backdrop-blur-[8px] rounded-full px-[14px] py-[5px] flex items-center gap-[6px]">
                  <div className="w-[4px] h-[4px] rounded-full" style={{ backgroundColor: article.dotColor }} />
                  <span className="font-['DM_Sans'] font-medium text-[12px] text-[#2A2A2A]">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-[20px]">
                <h3 className="font-['Sora'] font-semibold text-[17px] text-[#2A2A2A] leading-[1.35] line-clamp-2 min-h-[46px]">
                  {article.title}
                </h3>
                
                {/* Meta Row */}
                <div className="mt-[12px] flex items-center flex-wrap gap-[8px]">
                  <div className="flex items-center gap-[4px]">
                    <Clock className="w-[12px] h-[12px] text-[#9B9590]" strokeWidth={2} />
                    <span className="font-['IBM_Plex_Mono'] font-normal text-[11px] text-[#9B9590] mt-[1px]">
                      {article.readTime}
                    </span>
                  </div>
                  <span className="text-[#EDE8DF] text-[10px]">&bull;</span>
                  <span className="font-['DM_Sans'] font-medium text-[13px] text-[#D4722A] transition-all group-hover:underline">
                    Read More &rarr;
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}