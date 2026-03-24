import { Reveal } from "@/components/ui/Reveal";

export function CTASection() {
  return (
    <section className="py-20 md:py-32 px-6 relative flex justify-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -mt-[300px] -ml-[300px] w-[600px] h-[600px] bg-emerald/10 blur-[100px] rounded-full z-0 pointer-events-none mix-blend-screen"></div>

      <div className="max-w-5xl w-full glass p-10 md:p-20 rounded-[2.5rem] md:rounded-[3rem] text-center relative z-10 border-emerald/20 shadow-[0_30px_60px_rgba(0,0,0,0.1)]">
        <Reveal>
          <span className="text-[10px] font-black tracking-[0.5em] text-emerald mb-6 block uppercase italic">Start Building</span>
          <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter mb-8 leading-[0.9] uppercase">
            OWN THE <br className="sm:hidden" /><span className="text-emerald">HOUSE.</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed italic text-sm md:text-base">
            Don&apos;t let the platforms take the edge. Deploy your own proprietary gaming ecosystem in days, not months. Secure your spot in the next era of social casinos.
          </p>
          <button className="btn-glow-pulse px-14 py-6 rounded-xl font-black text-lg italic uppercase tracking-[0.2em] shadow-[0_4px_0_#008f4a] active:translate-y-1 active:shadow-none hover:-translate-y-1">
            INITIALIZE DEPLOYMENT
          </button>
        </Reveal>
      </div>
    </section>
  );
}
