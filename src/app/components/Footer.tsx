import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Instagram, Facebook, Youtube, MessageCircle, Phone, Mail, MapPin, ChevronDown } from "lucide-react";
import { ZafsLogo } from "./ZafsLogo";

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
  { id: "atta", src: attaLogo, title: "African Travel & Tourism Association" },
  { id: "apta", src: aptaLogo, title: "Member of the APTA" },
  { id: "tato", src: tatoLogo, title: "Registered Member of TATO" },
  { id: "tripadvisor", src: tripadvisorLogo, title: "Winner of Travelers Choice Award 2025" },
  { id: "tanapa", src: tanapaLogo, title: "Tanzania National Parks" },
  { id: "bcorp", src: bcorpLogo, title: "B-Corp Certified" },
  { id: "indiahikes", src: indiahikeLogo, title: "Partnership with IndiaHikes" },
  { id: "tcaa", src: tcaaLogo, title: "Tanzania Civil Aviation Authority" },
];

const customEasing = [0.16, 1, 0.3, 1] as [number, number, number, number];

const destinationsLinks = [
  "Kilimanjaro Trekking",
  "Tanzania Safari",
  "Zanzibar Island",
  "Tanzanian Experiences",
  "Kilimanjaro Routes",
  "National Parks"
];

const routesLinks = [
  "Lemosho Route",
  "Machame Route",
  "Marangu Route",
  "Northern Circuit",
  "Rongai Route",
  "Umbwe Route"
];

const companyLinks = [
  "About Us",
  "Contact Us",
  "Reviews & Testimonials",
  "Photo Gallery",
  "Travel Blog",
  "FAQ",
  "Careers"
];

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    <path d="M15 8a4 4 0 1 0 4 4" />
  </svg>
);

const FooterAccordion = ({ title, links }: { title: string, links: string[] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col w-full md:flex-1 border-b border-[rgba(250,248,244,0.08)] md:border-none">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-[16px] md:py-0 md:mb-[20px] group"
      >
        <h4 className="font-['Sora'] font-semibold text-[14px] text-[#FAF8F4]">{title}</h4>
        <ChevronDown 
          className={`w-[16px] h-[16px] text-[#FAF8F4] md:hidden transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      
      <div className="md:block hidden">
        <ul className="flex flex-col gap-[14px]">
          {links.map((link) => (
            <li key={link}>
              <a href="#" className="font-['DM_Sans'] text-[14px] text-[#9B9590] hover:text-[#F7CE46] transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: customEasing }}
            className="overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-[14px] pb-[16px]">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="font-['DM_Sans'] text-[14px] text-[#9B9590] hover:text-[#F7CE46] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function Footer() {
  return (
    <footer className="w-full bg-[#111111] border-t border-[rgba(250,248,244,0.08)] overflow-hidden">
      
      {/* ZONE 1: NEWSLETTER STRIP */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: customEasing }}
        className="bg-[rgba(250,248,244,0.04)] py-[40px] border-b border-[rgba(250,248,244,0.08)]"
      >
        <div className="max-w-[1280px] mx-auto px-[24px] md:px-[40px] flex flex-col md:flex-row md:items-center justify-between gap-[24px]">
          <div className="flex flex-col text-center md:text-left">
            <h3 className="font-['Sora'] font-semibold text-[20px] text-[#FAF8F4] mb-[4px] md:mb-0">Stay in the loop.</h3>
            <p className="font-['DM_Sans'] text-[14px] text-[#9B9590]">Travel tips, new routes, and departure alerts — straight to your inbox.</p>
          </div>
          <div className="flex flex-col w-full md:w-auto">
            <div className="flex flex-col md:flex-row w-full md:w-auto gap-[8px] md:gap-0">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full md:w-[300px] h-[48px] rounded-[8px] md:rounded-r-none bg-[rgba(250,248,244,0.06)] border border-[rgba(250,248,244,0.12)] px-[16px] py-[14px] font-['DM_Sans'] text-[14px] text-[#FAF8F4] placeholder:text-[#9B9590] focus:outline-none focus:border-[#F7CE46] focus:ring-[3px] focus:ring-[rgba(247,206,70,0.1)] transition-all"
              />
              <button className="w-full md:w-auto h-[48px] px-[24px] bg-[#F7CE46] hover:bg-[#e5bd35] text-[#111111] font-['DM_Sans'] font-semibold text-[14px] rounded-[8px] md:rounded-l-none transition-colors shrink-0">
                Subscribe
              </button>
            </div>
            <span className="font-['IBM_Plex_Mono'] text-[9px] text-[rgba(250,248,244,0.3)] mt-[8px] text-center md:text-left">
              No spam. Unsubscribe anytime.
            </span>
          </div>
        </div>
      </motion.div>

      {/* ZONE 2: MAIN CONTENT */}
      <div className="max-w-[1280px] mx-auto px-[24px] md:px-[40px] pt-[40px] md:pt-[60px] pb-[40px] md:pb-[48px]">
        <div className="flex flex-col md:flex-row gap-[32px] md:gap-[24px] lg:gap-[40px]">
          
          {/* Column 1 - Brand */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0, ease: customEasing }}
            className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-[30%] shrink-0"
          >
            <div className="text-white">
              <ZafsLogo width={100} height={28} />
            </div>
            <p className="font-['DM_Sans'] text-[13px] text-[#9B9590] leading-[1.65] max-w-[300px] md:max-w-[280px] mt-[16px]">
              ZAFS Tours is your trusted local Tanzania operator for Kilimanjaro climbs, safari adventures, and Zanzibar beach holidays. Based in Arusha with years of on-ground expertise.
            </p>
            <div className="flex items-center gap-[12px] mt-[20px]">
              <Instagram className="w-[20px] h-[20px] text-[#9B9590] hover:text-[#FAF8F4] transition-colors cursor-pointer" strokeWidth={1.5}/>
              <MessageCircle className="w-[20px] h-[20px] text-[#9B9590] hover:text-[#25D366] transition-colors cursor-pointer" strokeWidth={1.5}/>
              <Facebook className="w-[20px] h-[20px] text-[#9B9590] hover:text-[#FAF8F4] transition-colors cursor-pointer" strokeWidth={1.5}/>
              <Youtube className="w-[20px] h-[20px] text-[#9B9590] hover:text-[#FAF8F4] transition-colors cursor-pointer" strokeWidth={1.5}/>
              <TikTokIcon className="w-[20px] h-[20px] text-[#9B9590] hover:text-[#FAF8F4] transition-colors cursor-pointer" />
            </div>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-[0px] md:gap-[24px] lg:gap-[40px] w-full">
            {/* Columns 2-4 Accordions/Lists */}
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.08, ease: customEasing }} className="w-full md:flex-1">
              <FooterAccordion title="Destinations" links={destinationsLinks} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.16, ease: customEasing }} className="w-full md:flex-1">
              <FooterAccordion title="Popular Routes" links={routesLinks} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.24, ease: customEasing }} className="w-full md:flex-1 border-b border-[rgba(250,248,244,0.08)] md:border-none mb-[32px] md:mb-0">
              <FooterAccordion title="Company" links={companyLinks} />
            </motion.div>

            {/* Column 5 - Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.32, ease: customEasing }}
              className="flex flex-col items-center md:items-start text-center md:text-left w-full md:flex-1"
            >
              <h4 className="font-['Sora'] font-semibold text-[14px] text-[#FAF8F4] mb-[16px] md:mb-[20px]">Get in Touch</h4>
              
              <div className="mb-[20px] flex flex-col items-center md:items-start">
                <div className="flex items-center gap-[6px] mb-[4px]">
                  <Phone className="w-[14px] h-[14px] text-[#F7CE46]" />
                  <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#9B9590] uppercase tracking-[0.06em]">Call / WhatsApp</span>
                </div>
                <a href="tel:+255620285462" className="font-['DM_Sans'] font-medium text-[15px] text-[#FAF8F4] hover:text-[#F7CE46] transition-colors">+255 620 285 462</a>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#9B9590] mt-[2px]">24/7 Support</span>
              </div>

              <div className="mb-[20px] flex flex-col items-center md:items-start">
                <div className="flex items-center gap-[6px] mb-[4px]">
                  <Mail className="w-[14px] h-[14px] text-[#F7CE46]" />
                  <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#9B9590] uppercase tracking-[0.06em]">Email Us</span>
                </div>
                <a href="mailto:info@zafstours.com" className="font-['DM_Sans'] font-medium text-[14px] text-[#FAF8F4] hover:text-[#F7CE46] transition-colors">info@zafstours.com</a>
                <span className="font-['DM_Sans'] text-[13px] text-[#9B9590] mt-[2px]">bookings@zafstours.com</span>
              </div>

              <div className="flex flex-col items-center md:items-start">
                <div className="flex items-center gap-[6px] mb-[4px]">
                  <MapPin className="w-[14px] h-[14px] text-[#F7CE46]" />
                  <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#9B9590] uppercase tracking-[0.06em]">Our Location</span>
                </div>
                <span className="font-['DM_Sans'] font-medium text-[14px] text-[#FAF8F4]">Arusha, Tanzania</span>
                <span className="font-['DM_Sans'] text-[13px] text-[#9B9590] mt-[2px]">Kilimanjaro Region</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ZONE 3: ACCREDITATION LOGOS */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: customEasing }}
        className="border-t border-b border-[rgba(250,248,244,0.08)] py-[24px] md:py-[28px]"
      >
        <div className="max-w-[1280px] mx-auto px-[24px] md:px-[40px]">
          <div className="grid grid-cols-4 md:flex md:flex-wrap md:flex-nowrap justify-items-center justify-center gap-y-[12px] md:gap-[32px]">
            {logos.map((logo, index) => (
              <img 
                key={logo.id} 
                src={logo.src} 
                alt={logo.title} 
                className={`h-[24px] md:h-[30px] w-auto object-contain brightness-0 invert opacity-40 hover:opacity-70 transition-opacity ${index >= 8 ? 'hidden' : ''}`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ZONE 4: BOTTOM BAR */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, ease: customEasing }}
        className="py-[24px] max-w-[1280px] mx-auto px-[24px] md:px-[40px] flex flex-col md:flex-row items-center justify-between gap-[16px] md:gap-0"
      >
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-['DM_Sans'] text-[12px] text-[rgba(250,248,244,0.4)]">© 2026 ZAFS Tours. All rights reserved.</span>
          <span className="font-['IBM_Plex_Mono'] text-[9px] text-[rgba(250,248,244,0.3)] mt-[4px]">Registered with Tanzania Tourist Board · Member of TATO</span>
        </div>

        <div className="flex items-center gap-[8px]">
          <a href="#" className="font-['DM_Sans'] text-[12px] text-[rgba(250,248,244,0.4)] hover:text-[#9B9590] transition-colors">Privacy Policy</a>
          <span className="text-[rgba(250,248,244,0.4)] text-[12px]">·</span>
          <a href="#" className="font-['DM_Sans'] text-[12px] text-[rgba(250,248,244,0.4)] hover:text-[#9B9590] transition-colors">Terms of Service</a>
          <span className="text-[rgba(250,248,244,0.4)] text-[12px]">·</span>
          <a href="#" className="font-['DM_Sans'] text-[12px] text-[rgba(250,248,244,0.4)] hover:text-[#9B9590] transition-colors">Cookie Policy</a>
        </div>

        <div className="flex flex-col items-center md:items-end mt-[4px] md:mt-0">
          <span className="font-['IBM_Plex_Mono'] text-[9px] text-[rgba(250,248,244,0.3)] mb-[6px]">Secure payments via</span>
          <div className="flex items-center gap-[12px]">
            {["VISA", "MC", "AMEX", "STRIPE"].map(brand => (
              <div key={brand} className="w-[32px] h-[20px] rounded-[2px] bg-white/10 flex items-center justify-center text-white/40 font-['DM_Sans'] text-[8px] font-bold tracking-[0.02em]">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

    </footer>
  );
}
