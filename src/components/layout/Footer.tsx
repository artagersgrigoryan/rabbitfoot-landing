import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="pt-20 pb-12 px-6 md:px-10 border-t border-slate-900/5 dark:border-white/5 bg-[#09090b]">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 max-w-7xl mx-auto">
        
        <Reveal className="cursor-pointer">
          <div>
            <Image 
              src="https://rabbitfoot.tech/images/logo.svg" 
              alt="logo" 
              width={120} 
              height={30} 
            />
          </div>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          <a href="#services" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-gray-600 hover:text-emerald transition-colors cursor-pointer footer-link">Technology</a>
          <a href="#about" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-gray-600 hover:text-emerald transition-colors cursor-pointer footer-link">Studio</a>
          <a href="#achievement" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-gray-600 hover:text-emerald transition-colors cursor-pointer footer-link">Achievements</a>
          <a href="#pricing" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-gray-600 hover:text-emerald transition-colors cursor-pointer footer-link">Pricing</a>
          <a href="#faq" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-gray-600 hover:text-emerald transition-colors cursor-pointer footer-link">FAQ</a>
          <a href="https://t.me/yourhandle" className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald transition-colors cursor-pointer footer-link">Telegram</a>
        </Reveal>

        <Reveal delay={0.4} className="text-center md:text-right">
          <p className="text-[9px] font-black text-slate-300 dark:text-gray-700 uppercase tracking-widest">
              © 2026 RabbitFoot Tech <br />
              <span className="opacity-50 italic">All Rules Disrupted.</span>
          </p>
        </Reveal>

      </div>

      <div className="max-w-7xl mx-auto mt-20 h-[1px] bg-gradient-to-r from-transparent via-slate-900/10 dark:via-white/10 to-transparent"></div>
    </footer>
  );
}
