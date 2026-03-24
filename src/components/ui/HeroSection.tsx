"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function HeroSection() {
  const { scrollY } = useScroll();
  
  // High performance hardware accelerated parallax maps
  const orbY = useTransform(scrollY, [0, 600], ["-50%", "10%"]);
  const orbScale = useTransform(scrollY, [0, 600], [1, 1.2]);
  const contentOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const contentY = useTransform(scrollY, [0, 600], [0, 60]);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 md:px-6 relative overflow-hidden bg-slate-50 dark:bg-obsidian">
      {/* Monitor OS Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-[5]"
        style={{
          background: "linear-gradient(to bottom, transparent 50%, rgba(0, 255, 133, 0.02) 50%)",
          backgroundSize: "100% 4px"
        }}
      />
      
      {/* Background Deep Glow - Performance Optimized Orb */}
      <motion.div 
        className="absolute w-[800px] h-[800px] rounded-full top-1/2 left-1/2 z-0 blur-[80px] mix-blend-screen pointer-events-none"
        style={{
          marginLeft: "-400px",
          // The initial translate handles centering natively, framer's `y` overwrites it cleanly 
          y: orbY,
          scale: orbScale,
          background: "radial-gradient(circle, rgba(0, 255, 133, 0.12) 0%, transparent 70%)",
        }}
      />

      <motion.div 
        className="text-center z-10 px-4"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <h1 className="text-4xl sm:text-6xl md:text-[110px] font-black tracking-tighter leading-[0.82] mb-10 text-slate-900 dark:text-white italic uppercase overflow-hidden">
          <motion.span 
            className="block" 
            initial={{ y: "110%" }} 
            animate={{ y: 0 }} 
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            A GAMING EXPERIENCE
          </motion.span>
          <motion.span 
            className="block text-emerald drop-shadow-[0_0_30px_rgba(0,255,133,0.3)]"
            initial={{ y: "110%" }} 
            animate={{ y: 0 }} 
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            LIKE NO OTHER
          </motion.span>
        </h1>

        <motion.p 
          className="text-slate-600 dark:text-gray-400 max-w-xl mx-auto text-xs sm:text-sm md:text-base mb-12 font-bold uppercase tracking-[0.2em] leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          RabbitFoot is a gaming studio building the next generation of social casino applications. 
          <span className="block text-slate-900 dark:text-white/40 mt-2 text-[10px] sm:text-xs">Web-based. Telegram-native. Provably fair.</span>
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-5 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: "easeOut" }}
        >
          <button className="btn-glow-pulse px-12 py-5 rounded-xl font-black text-lg italic uppercase tracking-widest">
            LAUNCH NOW
          </button>
          
          <button className="btn-glass-hover px-12 py-5 rounded-xl font-black text-lg italic uppercase tracking-widest cursor-pointer">
            EXPLORE GAMES
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
