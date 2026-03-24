import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 px-6 md:px-10 relative cursor-default">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-20 items-center">
        
        <Reveal>
          <div className="text-emerald text-[10px] md:text-xs font-black tracking-[0.3em] uppercase mb-4">About Us</div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black italic tracking-tighter mb-8 leading-tight uppercase">
            A GAMING EXPERIENCE <br className="hidden sm:block" /> <span className="text-emerald uppercase drop-shadow-[0_0_20px_rgba(0,255,133,0.2)]">Like No Other</span>
          </h2>
          <div className="space-y-6 text-slate-600 dark:text-gray-400 text-base md:text-lg leading-relaxed font-medium">
            <p>
              <strong className="text-slate-900 dark:text-white">Rabbit Foot</strong> builds customizable Telegram and Web-based casino applications. By merging encrypted back-end tech with blockchain and social features, we offer a complete white-label stack designed for the next generation of players.
            </p>
            <p className="text-emerald font-bold italic tracking-tight text-sm md:text-base">
              &quot;Launch your casino today. Disrupt the rules. Own the house.&quot;
            </p>
          </div>
        </Reveal>

        <Reveal className="relative">
          <div className="absolute -inset-10 bg-emerald/5 blur-[100px] rounded-full"></div>
          <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] relative z-10 border-emerald/20 transition-all hover:border-emerald/50">
            <h4 className="text-[10px] md:text-xs font-black uppercase tracking-widest mb-10 text-slate-500 dark:text-gray-500">Why Rabbit Foot?</h4>
            <div className="grid gap-8">
              <div className="flex gap-4 md:gap-6 items-start">
                <div className="text-emerald text-xl md:text-2xl font-black">✦</div>
                <div>
                  <h5 className="text-slate-900 dark:text-white font-bold uppercase text-[10px] md:text-xs tracking-widest mb-1">Telegram & Web Based</h5>
                  <p className="text-slate-500 dark:text-gray-500 text-xs md:text-sm">Play anywhere, anytime. Native integration for the world&apos;s fastest growing social platform.</p>
                </div>
              </div>
              <div className="flex gap-4 md:gap-6 items-start">
                <div className="text-emerald text-xl md:text-2xl font-black">✦</div>
                <div>
                  <h5 className="text-slate-900 dark:text-white font-bold uppercase text-[10px] md:text-xs tracking-widest mb-1">Web2 & Web3 Markets</h5>
                  <p className="text-slate-500 dark:text-gray-500 text-xs md:text-sm">Ideal for both fiat & crypto users. Support for custom tokens and automated settlement.</p>
                </div>
              </div>
              <div className="flex gap-4 md:gap-6 items-start">
                <div className="text-emerald text-xl md:text-2xl font-black">✦</div>
                <div>
                  <h5 className="text-slate-900 dark:text-white font-bold uppercase text-[10px] md:text-xs tracking-widest mb-1">Engaging & Social</h5>
                  <p className="text-slate-500 dark:text-gray-500 text-xs md:text-sm">Multiplayer interactions, live tournaments, and real-time social rewards.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
