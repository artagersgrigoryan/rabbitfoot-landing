"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const faqs = [
  {
    question: "How long does a white-label deployment take?",
    answer: "A standard deployment with your custom branding can be live in under 24 hours. Enterprise solutions requiring custom integrations typically take 2-4 weeks."
  },
  {
    question: "Do you support custom crypto tokens?",
    answer: "Yes. Our architecture supports major networks (EVM, Solana, TON) out of the box, and we can integrate custom project tokens for deposits, wagers, and withdrawals."
  },
  {
    question: "How does the Telegram Mini-App work?",
    answer: "We deploy an HTML5 wrapper that runs natively inside Telegram. Users can connect their wallets, deposit funds, and play games without ever leaving the messenger."
  },
  {
    question: "Do you provide provably fair verification?",
    answer: "Absolutely. All our in-house originals utilize industry-standard cryptographic hashing arrays, allowing players to independently verify the randomness of every outcome."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-32 px-6 md:px-10 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <Reveal className="text-center mb-16 md:mb-20">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald mb-4 block italic">Knowledge Base</span>
          <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-slate-900 dark:text-white uppercase leading-none">
            Common <span className="text-slate-900 dark:text-white/20">Questions.</span>
          </h2>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div 
                className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-emerald/40 bg-slate-900/5 dark:bg-white/5' : ''}`}
              >
                <div 
                  className="p-6 md:p-8 flex justify-between items-center cursor-pointer group"
                  onClick={() => toggleFaq(index)}
                >
                  <h4 className="text-sm md:text-base font-bold uppercase tracking-widest text-slate-900 dark:text-white pr-8 group-hover:text-emerald transition-colors">{faq.question}</h4>
                  <div className={`w-8 h-8 rounded-full border border-slate-900/20 dark:border-white/20 flex items-center justify-center text-emerald font-black transition-all group-hover:bg-emerald/10 ${openIndex === index ? 'rotate-45' : ''}`}>
                    +
                  </div>
                </div>
                <div 
                  className={`px-6 md:px-8 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-40 pb-8 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
