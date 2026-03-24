"use client";

import { Reveal } from "@/components/ui/Reveal";

export function PricingSection() {
  return (
    <section id="pricing" className="py-32 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <Reveal>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald mb-4 block">Partnership Models</span>
            <h2 className="text-6xl font-black italic tracking-tighter text-slate-900 dark:text-white uppercase leading-none">
              Select Your <span className="text-slate-900 dark:text-white/20">Tier.</span>
            </h2>
          </Reveal>
        </div>

        <div className="flex flex-nowrap lg:flex-wrap gap-8 items-stretch justify-start lg:justify-center overflow-x-auto lg:overflow-x-visible pb-12 -mx-10 px-10 hide-scrollbar scroll-smooth">
          <Reveal delay={0.1} className="flex-1 min-w-[320px] max-w-[400px]">
            <div className="glass p-10 rounded-3xl h-full flex flex-col group transition-all">
              <div className="mb-8">
                <span className="text-[9px] font-black text-slate-400 dark:text-gray-600 uppercase tracking-widest block mb-2 italic">Standard</span>
                <h4 className="text-3xl font-black italic text-slate-900 dark:text-white uppercase tracking-tighter">Launchpad</h4>
              </div>
              <div className="mb-8 pb-8 border-b border-slate-900/5 dark:border-white/5">
                <div className="text-4xl font-black italic text-slate-900 dark:text-white mb-1">$0</div>
                <p className="text-[10px] font-bold text-emerald uppercase tracking-widest">Revenue Share Model</p>
              </div>
              <ul className="space-y-4 mb-auto">
                <li className="flex items-center gap-3 text-[11px] font-bold text-slate-600 dark:text-gray-400 uppercase tracking-tight">
                  <span className="text-emerald text-lg">✓</span> Core Casino Suite
                </li>
                <li className="flex items-center gap-3 text-[11px] font-bold text-slate-600 dark:text-gray-400 uppercase tracking-tight">
                  <span className="text-emerald text-lg">✓</span> Standard Telegram UI
                </li>
              </ul>
              <div className="mt-10 pt-10">
                <button className="w-full h-14 rounded-xl border border-slate-900/20 dark:border-white/20 text-slate-600 dark:text-gray-400 font-black uppercase text-[11px] tracking-[0.2em] italic transition-all hover:bg-emerald/5 hover:border-emerald hover:text-white">
                  Join Waitlist
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="flex-1 min-w-[320px] max-w-[400px]">
            <div className="glass p-10 rounded-3xl h-full flex flex-col items-center bg-emerald/[0.03] border-emerald/40 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] -translate-y-2 relative">
              <div className="absolute -top-4 bg-emerald text-black text-[9px] font-black px-6 py-2 rounded-full uppercase tracking-widest shadow-xl">
                Recommended
              </div>
              <div className="mb-8 w-full">
                <span className="text-[9px] font-black text-emerald uppercase tracking-widest block mb-2 italic">Premium</span>
                <h4 className="text-4xl font-black italic text-slate-900 dark:text-white uppercase tracking-tighter">Pro Studio</h4>
              </div>
              <div className="mb-8 pb-8 border-b border-slate-900/10 dark:border-white/10 w-full">
                <div className="text-4xl font-black italic text-emerald mb-1">Custom</div>
                <p className="text-[10px] font-bold text-slate-900 dark:text-white/40 uppercase tracking-widest">Tiered Integration</p>
              </div>
              <ul className="space-y-5 mb-auto w-full">
                <li className="flex items-center gap-3 text-[12px] font-black text-slate-900 dark:text-white uppercase tracking-tight">
                  <span className="bg-emerald text-black w-5 h-5 flex items-center justify-center rounded-full text-[9px]">✓</span> 1,000+ Premium Games
                </li>
                <li className="flex items-center gap-3 text-[12px] font-black text-slate-900 dark:text-white uppercase tracking-tight">
                  <span className="bg-emerald text-black w-5 h-5 flex items-center justify-center rounded-full text-[9px]">✓</span> Custom Token Utility
                </li>
                <li className="flex items-center gap-3 text-[12px] font-black text-slate-900 dark:text-white uppercase tracking-tight">
                  <span className="bg-emerald text-black w-5 h-5 flex items-center justify-center rounded-full text-[9px]">✓</span> Full Brand White-label
                </li>
              </ul>
              <div className="mt-10 pt-10 w-full">
                <button className="btn-primary w-full h-14 rounded-xl font-black uppercase text-[11px] tracking-[0.2em] italic shadow-[0_4px_0_#008f4a] hover:shadow-[0_8px_20px_rgba(0,255,133,0.3)] hover:-translate-y-0.5">
                  Request Pricing
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3} className="flex-1 min-w-[320px] max-w-[400px]">
            <div className="glass p-10 rounded-3xl h-full flex flex-col group transition-all">
              <div className="mb-8">
                <span className="text-[9px] font-black text-slate-400 dark:text-gray-600 uppercase tracking-widest block mb-2 italic">Operator</span>
                <h4 className="text-3xl font-black italic text-slate-900 dark:text-white uppercase tracking-tighter">Enterprise</h4>
              </div>
              <div className="mb-8 pb-8 border-b border-slate-900/5 dark:border-white/5">
                <div className="text-4xl font-black italic text-slate-900 dark:text-white mb-1">Quote</div>
                <p className="text-[10px] font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest">Global Scaling Support</p>
              </div>
              <ul className="space-y-4 mb-auto">
                <li className="flex items-center gap-3 text-[11px] font-bold text-slate-600 dark:text-gray-400 uppercase tracking-tight">
                  <span className="text-emerald text-lg">✓</span> Source Code Access
                </li>
                <li className="flex items-center gap-3 text-[11px] font-bold text-slate-600 dark:text-gray-400 uppercase tracking-tight">
                  <span className="text-emerald text-lg">✓</span> Dedicated Tech Lead
                </li>
              </ul>
              <div className="mt-10 pt-10">
                <button className="w-full h-14 rounded-xl border border-slate-900/20 dark:border-white/20 text-slate-600 dark:text-gray-400 font-black uppercase text-[11px] tracking-[0.2em] italic transition-all hover:bg-emerald/5 hover:border-emerald hover:text-white">
                  Contact Us
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
