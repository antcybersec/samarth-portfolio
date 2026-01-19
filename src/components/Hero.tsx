"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-between pt-32 pb-20 overflow-hidden bg-black">
      {/* Exact Unicorn Studio Embed from PD */}
      <div className="absolute inset-0 z-0">
        <iframe 
          src="https://unicorn.studio/embed/Rj77cbewZzmp8emYU8Bm" 
          width="100%" 
          height="100%" 
          className="w-full h-full border-none opacity-80"
          title="PD Animation"
        />
      </div>

      <div className="container mx-auto px-6 z-10 text-center relative flex-grow flex flex-col justify-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl lg:text-[7.5rem] font-bold tracking-tight mb-8 pd-text-gradient leading-[1.1]"
        >
          Security at <br className="hidden md:block" />
          engineering speed
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed px-4 font-medium"
        >
          Samarth Siddh is a security researcher built for a world where software is continuously generated, changed, and shipped - applying reasoning, memory, and real execution across the delivery lifecycle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <button className="pd-button-white px-12 py-5 text-base">
            Book a call
          </button>
        </motion.div>
      </div>

      {/* Exposure Section - Positioned exactly like PD bottom marquee */}
      <div className="w-full z-10 pt-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-zinc-500 text-[11px] font-black mb-10 tracking-[0.4em] uppercase opacity-60">
            I HAD EXPOSURE FROM:
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 lg:gap-24 opacity-40 hover:opacity-100 transition-opacity duration-700 pb-10">
            {["BIT MESRA", "IIT GUWAHATI", "IIT PATNA", "TEACHNOOK", "DRISHTI NGO"].map((brand) => (
              <span key={brand} className="text-xl md:text-2xl lg:text-3xl font-black tracking-tighter text-white whitespace-nowrap">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
