import { Reveal } from "@/components/ui/Reveal";

export function TechStack() {
  return (
    <section id="services" className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-20">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-black italic mb-4 uppercase tracking-tighter">The Tech Stack</h2>
            <div className="h-1 w-16 md:w-20 bg-emerald"></div>
          </Reveal>
        </div>
        <div className="grid lg:grid-cols-3 gap-10">
          <Reveal delay={0.2}>
            <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] h-full cursor-pointer hover:border-emerald/30 transition-all">
              <div className="text-gold font-black text-4xl md:text-5xl mb-6">01</div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 uppercase tracking-tighter">White-Label Solutions</h3>
              <p className="text-slate-500 dark:text-gray-500 leading-relaxed text-sm">Your brand. Our proprietary engine. Deploy a fully functional casino in under 24 hours.</p>
            </div>
          </Reveal>
          
          <Reveal delay={0.4}>
            <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border-emerald/30 h-full cursor-pointer relative overflow-hidden group">
              <div className="absolute inset-0 bg-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-emerald font-black text-4xl md:text-5xl mb-6 relative z-10">02</div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-10 uppercase tracking-tighter">Telegram Mini-Apps</h3>
              <p className="text-slate-500 dark:text-gray-500 leading-relaxed relative z-10 text-sm">Social-first architecture designed specifically for the 800M+ Telegram userbase.</p>
            </div>
          </Reveal>
          
          <Reveal delay={0.6}>
            <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] h-full cursor-pointer hover:border-emerald/30 transition-all">
              <div className="text-gold font-black text-4xl md:text-5xl mb-6">03</div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 uppercase tracking-tighter">Web3 & Crypto</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed text-sm">Native support for all major chains. Bet, win, and settle in any custom project token.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
