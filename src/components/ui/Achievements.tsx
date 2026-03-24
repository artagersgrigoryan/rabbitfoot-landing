"use client";

import { Reveal } from "@/components/ui/Reveal";

export function Achievements() {
  return (
    <section id="achievement" className="py-20 md:py-32 px-6 md:px-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-20">
          <Reveal>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 dark:text-gray-600 mb-4 block italic">Platform Performance</span>
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-slate-900 dark:text-white uppercase leading-[0.9]">
              PROVEN <br/><span className="text-slate-900 dark:text-white/20">CAPABILITIES.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Reveal delay={0.1} className="w-full h-full">
            <div className="glass p-8 md:p-10 rounded-2xl md:rounded-3xl h-full flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald mb-4 md:mb-6 block">Deployment</span>
                <div className="text-4xl md:text-[3.5rem] font-black italic leading-[1] text-slate-900 dark:text-white group-hover:text-emerald transition-colors mb-2">24H</div>
                <p className="text-xs text-slate-500 dark:text-gray-500 font-medium leading-relaxed italic">From brand assets to live production. We deploy at the speed of the market.</p>
              </div>
              <div className="w-full h-0.5 bg-slate-900/5 dark:bg-white/5 mt-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-emerald shadow-[0_0_10px_rgba(0,255,133,0.5)] w-full"></div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="w-full h-full">
            <div className="glass p-10 rounded-3xl h-full flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald mb-6 block">Game Suite</span>
                <div className="text-[3.5rem] font-black italic leading-[1] text-slate-900 dark:text-white group-hover:text-emerald transition-colors mb-2">1K+</div>
                <p className="text-xs text-slate-500 dark:text-gray-500 font-medium leading-relaxed italic">Instant access to a massive library of slots, crash games, and social originals.</p>
              </div>
              <div className="w-full h-0.5 bg-slate-900/5 dark:bg-white/5 mt-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-emerald shadow-[0_0_10px_rgba(0,255,133,0.5)] w-[85%]"></div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3} className="w-full h-full">
            <div className="glass p-10 rounded-3xl h-full flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald mb-6 block">Infrastructure</span>
                <div className="text-[3.5rem] font-black italic leading-[1] text-slate-900 dark:text-white group-hover:text-emerald transition-colors mb-2">99.9%</div>
                <p className="text-xs text-slate-500 dark:text-gray-500 font-medium leading-relaxed italic">Enterprise-grade uptime ensures your house is always open for business.</p>
              </div>
              <div className="w-full h-0.5 bg-slate-900/5 dark:bg-white/5 mt-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-emerald shadow-[0_0_10px_rgba(0,255,133,0.5)] w-[99%]"></div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.4} className="w-full h-full">
            <div className="glass p-10 rounded-3xl h-full flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald mb-6 block">Audience</span>
                <div className="text-[3.5rem] font-black italic leading-[1] text-slate-900 dark:text-white group-hover:text-emerald transition-colors mb-2">800M</div>
                <p className="text-xs text-slate-500 dark:text-gray-500 font-medium leading-relaxed italic">Seamlessly tap into the global Telegram ecosystem with native social tech.</p>
              </div>
              <div className="w-full h-0.5 bg-slate-900/5 dark:bg-white/5 mt-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-emerald shadow-[0_0_10px_rgba(0,255,133,0.5)] w-[70%]"></div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
