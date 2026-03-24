"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useState } from "react";

export function ContactSection() {
  const [inquiryType, setInquiryType] = useState('deployment');

  return (
    <section id="contact" className="py-20 md:py-32 px-6 md:px-10 relative bg-slate-100 dark:bg-black/60 border-t border-slate-900/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 md:gap-20">
        
        <div className="flex-1">
          <Reveal>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald mb-4 block italic">Secure Comms</span>
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-slate-900 dark:text-white uppercase mb-8 leading-none pb-2">
              INITIATE <br className="hidden md:block"/> <span className="text-slate-900 dark:text-white/20">CONTACT.</span>
            </h2>
            <p className="text-slate-600 dark:text-gray-400 max-w-md text-sm leading-relaxed mb-12 font-medium">
              Direct line to our integration specialists. Submit your project requirements and we&apos;ll scope a deployment plan within 24 hours.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <div className="flex items-center gap-4 text-sm font-bold tracking-widest uppercase">
                <div className="w-12 h-12 rounded-full border border-slate-900/10 dark:border-white/10 flex items-center justify-center text-emerald bg-white dark:bg-transparent">✉</div>
                <div>
                   <span className="block text-[9px] text-slate-400 dark:text-gray-600 mb-1">Direct Email</span>
                   <span className="text-slate-900 dark:text-white">partners@rabbitfoot.tech</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm font-bold tracking-widest uppercase">
                <div className="w-12 h-12 rounded-full border border-slate-900/10 dark:border-white/10 flex items-center justify-center text-emerald bg-white dark:bg-transparent">T</div>
                <div>
                   <span className="block text-[9px] text-slate-400 dark:text-gray-600 mb-1">Telegram Priority</span>
                   <span className="text-slate-900 dark:text-white">@rabbitfoot_admin</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="flex-1">
          <Reveal delay={0.2} className="glass p-8 md:p-12 rounded-3xl h-full border-slate-900/10 dark:border-white/10 shadow-sm">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex gap-3 mb-2 overflow-x-auto pb-4 hide-scrollbar">
                <button 
                  type="button"
                  onClick={() => setInquiryType('deployment')}
                  className={`cursor-pointer px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all whitespace-nowrap active:scale-95 ${inquiryType === 'deployment' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-slate-900/20 dark:border-white/20 text-slate-600 dark:text-gray-400 hover:border-emerald/50'}`}
                >
                  New Deployment
                </button>
                <button 
                  type="button"
                  onClick={() => setInquiryType('enterprise')}
                  className={`cursor-pointer px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all whitespace-nowrap active:scale-95 ${inquiryType === 'enterprise' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-slate-900/20 dark:border-white/20 text-slate-600 dark:text-gray-400 hover:border-emerald/50'}`}
                >
                  Enterprise Integration
                </button>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                 <div className="flex-1">
                    <input type="text" placeholder="NAME" className="w-full bg-slate-50 dark:bg-black/50 border border-slate-900/10 dark:border-white/10 rounded-xl px-6 py-4 text-sm text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-600 focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/20 font-bold tracking-widest transition-all uppercase" />
                 </div>
                 <div className="flex-1">
                    <input type="text" placeholder="@TELEGRAM" className="w-full bg-slate-50 dark:bg-black/50 border border-slate-900/10 dark:border-white/10 rounded-xl px-6 py-4 text-sm text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-600 focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/20 font-bold tracking-widest transition-all uppercase" />
                 </div>
              </div>

              <textarea placeholder="PROJECT DETAILS & TIMELINE" rows={4} className="w-full bg-slate-50 dark:bg-black/50 border border-slate-900/10 dark:border-white/10 rounded-xl px-6 py-4 text-sm text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-600 focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/20 font-bold tracking-widest transition-all uppercase resize-none min-h-[120px]"></textarea>

              <button className="btn-primary w-full py-5 rounded-xl font-black text-[11px] italic uppercase tracking-[0.2em] mt-2 shadow-[0_4px_0_#008f4a] active:translate-y-1 active:shadow-none transition-all hover:-translate-y-0.5">
                 TRANSMIT ENCRYPTED REQUEST
              </button>
            </form>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
