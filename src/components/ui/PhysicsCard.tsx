"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

interface PhysicsCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const PhysicsCard = ({ title, description, icon }: PhysicsCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    
    // Calculate rotation mapping: limit max rotation
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const transform = useMotionTemplate`rotateX(${mouseYSpring.get() * -20}deg) rotateY(${mouseXSpring.get() * 20}deg)`;

  return (
    <div style={{ perspective: 1200 }} className="w-full h-full relative group">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        // Force the transform string only if we actually hovered to prevent weird initial snaps
        style={{ transform: isHovered ? transform : "rotateX(0deg) rotateY(0deg)", transformStyle: "preserve-3d" }}
        className="glass-card p-10 h-full min-h-[300px] flex flex-col justify-between cursor-pointer group-hover:border-isotope/30 group-hover:bg-white/10 transition-colors duration-500 relative overflow-hidden"
      >
        <div style={{ transform: "translateZ(50px)" }} className="mb-6 flex items-center justify-center w-12 h-12 rounded-full border border-isotope/20 bg-isotope/5 text-isotope">
           {icon || <div className="w-2 h-2 rounded-full bg-isotope shadow-[0_0_10px_#00FF85] animate-pulse" />}
        </div>
        <div style={{ transform: "translateZ(40px)" }}>
           <h3 className="text-xl font-bold mb-3 tracking-wide text-slate-900 dark:text-white">{title}</h3>
           <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed font-medium">{description}</p>
        </div>
        
        {/* Isotopic Glow effect on hover */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-isotope/10 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      </motion.div>
    </div>
  );
};
