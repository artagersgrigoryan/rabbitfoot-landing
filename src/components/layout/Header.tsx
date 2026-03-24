"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Technology", href: "#services" },
    { name: "Studio", href: "#about" },
    { name: "Achievements", href: "#achievement" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-[1000] flex items-center px-6 md:px-10 transition-all duration-400 ease-[cubic-bezier(0.165,0.84,0.44,1)] border-b border-transparent ${scrolled || isOpen ? 'h-[70px] bg-slate-50 dark:bg-obsidian/80 backdrop-blur-[20px] border-slate-900/5 dark:border-white/5' : 'h-[90px]'}`}>
        <div className="flex items-center gap-6 group">
          <a href="#" className="flex items-center gap-3 no-underline cursor-pointer">
            <div>
              <Image 
                src="https://rabbitfoot.tech/images/logo.svg" 
                alt="logo" 
                width={180} 
                height={40} 
                className={`transition-all duration-500 w-[180px] md:w-auto ${mounted && theme === 'light' ? 'invert' : ''}`} 
                priority
              />
            </div>
          </a>

          {mounted && (
            <button
              onClick={toggleTheme}
              className={`w-8 h-8 flex items-center justify-center rounded-full border transition-all cursor-pointer shadow-sm active:scale-95 ${theme === 'dark' ? 'border-slate-900/10 dark:border-white/10 bg-slate-900/5 dark:bg-white/5 hover:bg-white/10 text-slate-900 dark:text-white' : 'border-black/20 bg-black/5 hover:bg-black/10 text-black'}`}
              aria-label="Toggle Theme"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {theme === 'dark' ? (
                  <>
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </>
                ) : (
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                )}
              </svg>
            </button>
          )}
        </div>

        <nav className="hidden lg:flex gap-10 mx-auto">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-6 ml-auto lg:ml-0">
          <a href="#contact" className="hidden sm:flex text-[10px] font-black uppercase tracking-widest text-emerald hover:text-white transition-colors border-b border-emerald/30 pb-1 cursor-pointer">
            Secure Demo
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden cursor-pointer p-2 relative z-[1001]"
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between relative overflow-hidden">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                className={`w-full h-0.5 ${mounted && theme === 'light' ? 'bg-black' : 'bg-white'} block transition-colors`}
              />
              <motion.span
                animate={isOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
                className={`w-full h-0.5 ${mounted && theme === 'light' ? 'bg-black' : 'bg-white'} block transition-colors`}
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
                className={`w-full h-0.5 ${mounted && theme === 'light' ? 'bg-black' : 'bg-white'} block transition-colors`}
              />
            </div>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[999] bg-slate-50 dark:bg-obsidian pt-32 px-10 flex flex-col items-center text-center lg:hidden"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white hover:text-emerald transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-16 pt-16 border-t border-slate-900/10 dark:border-white/10 w-full max-w-xs"
            >
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="btn-primary inline-block px-10 py-5 rounded-xl font-black uppercase text-xs italic tracking-[0.2em]"
              >
                Launch Now
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
