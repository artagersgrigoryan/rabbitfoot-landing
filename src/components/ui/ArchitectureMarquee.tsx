export function ArchitectureMarquee() {
  const NodeSequence = () => (
    <div className="flex items-center min-w-max">
      <div className="flex items-center mx-[90px] opacity-80 transition-all duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:scale-125 hover:rotate-6 hover:drop-shadow-[0_0_30px_rgba(0,255,133,0.7)] cursor-default">
        <div className="w-[52px] h-[52px] border-[3px] border-emerald rounded-full"></div>
      </div>
      <div className="flex items-center mx-[90px] opacity-80 transition-all duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:scale-125 hover:rotate-6 hover:drop-shadow-[0_0_30px_rgba(0,255,133,0.7)] cursor-default">
        <div className="w-[52px] h-[52px] border-[6px] border-emerald border-double"></div>
      </div>
      <div className="flex items-center mx-[90px] opacity-80 transition-all duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:scale-125 hover:rotate-6 hover:drop-shadow-[0_0_30px_rgba(0,255,133,0.7)] cursor-default">
        <div className="w-[52px] h-[52px] border-[2px] border-emerald rotate-45"></div>
      </div>
      <div className="flex items-center mx-[90px] opacity-80 transition-all duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:scale-125 hover:rotate-6 hover:drop-shadow-[0_0_30px_rgba(0,255,133,0.7)] cursor-default">
        <div className="w-[52px] h-[52px] bg-emerald" style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}></div>
      </div>
      <div className="flex items-center mx-[90px] opacity-80 transition-all duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:scale-125 hover:rotate-6 hover:drop-shadow-[0_0_30px_rgba(0,255,133,0.7)] cursor-default">
        <div className="w-[52px] h-[52px] border border-emerald border-dashed rounded-full"></div>
      </div>
      <div className="flex items-center mx-[90px] opacity-80 transition-all duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:scale-125 hover:rotate-6 hover:drop-shadow-[0_0_30px_rgba(0,255,133,0.7)] cursor-default">
        <div className="w-[52px] h-[52px] bg-white opacity-80"></div>
      </div>
      <div className="flex items-center mx-[90px] opacity-80 transition-all duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:scale-125 hover:rotate-6 hover:drop-shadow-[0_0_30px_rgba(0,255,133,0.7)] cursor-default">
        <div className="w-[52px] h-[52px] border-[2px] border-slate-900/20 dark:border-white/20 rotate-45"></div>
      </div>
    </div>
  );

  return (
    <section id="architecture" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-10 mb-10 text-center">
        <span className="text-[24px] font-black uppercase tracking-[0.5em] text-slate-400 dark:text-gray-600 italic">Powering the Industry Leaders</span>
      </div>

      <div className="relative w-full py-[100px] bg-slate-100 dark:bg-black/40 border-y border-black/[0.05] dark:border-white/[0.02] overflow-hidden group">
        {/* Edge Fades */}
        <div className="absolute top-0 left-0 w-[35%] h-full bg-gradient-to-r from-slate-50 dark:from-obsidian to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[35%] h-full bg-gradient-to-l from-slate-50 dark:from-obsidian to-transparent z-10 pointer-events-none"></div>

        {/* Marquee Track using custom tailwind animation definition node-scroll containing 6 iterations for seamless looping */}
        <div className="flex w-max animate-node-scroll group-hover:[animation-play-state:paused]">
          <NodeSequence />
          <NodeSequence />
          <NodeSequence />
          <NodeSequence />
          <NodeSequence />
          <NodeSequence />
        </div>
      </div>
    </section>
  );
}
