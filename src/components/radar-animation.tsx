"use client";

import { motion } from "framer-motion";

export function RadarAnimation() {
  return (
    <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] mx-auto">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border border-white/[0.06]" />

      {/* Middle ring */}
      <div className="absolute inset-[15%] rounded-full border border-white/[0.08]" />

      {/* Inner ring */}
      <div className="absolute inset-[30%] rounded-full border border-white/[0.1]" />

      {/* Center dot */}
      <div className="absolute inset-[46%] rounded-full bg-gradient-accent opacity-80" />

      {/* Pulse rings */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute inset-0 rounded-full border border-accent-blue/30 animate-radar-pulse"
          style={{ animationDelay: `${i * 1}s` }}
        />
      ))}

      {/* Sweeping line */}
      <div className="absolute inset-0 animate-radar-spin origin-center">
        <div
          className="absolute top-1/2 left-1/2 w-1/2 h-[2px] origin-left"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.623 0.214 259.815 / 80%), transparent)",
          }}
        />
        {/* Sweep glow cone */}
        <div
          className="absolute top-1/2 left-1/2 w-1/2 origin-left"
          style={{
            height: "40px",
            marginTop: "-20px",
            background:
              "linear-gradient(90deg, oklch(0.623 0.214 259.815 / 12%), transparent)",
            clipPath: "polygon(0 50%, 100% 0%, 100% 100%)",
          }}
        />
      </div>

      {/* Blips */}
      {[
        { top: "20%", left: "65%", delay: 0.5 },
        { top: "55%", left: "25%", delay: 1.2 },
        { top: "35%", left: "78%", delay: 2.0 },
        { top: "72%", left: "60%", delay: 0.8 },
        { top: "45%", left: "40%", delay: 1.8 },
      ].map((blip, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-accent-blue"
          style={{ top: blip.top, left: blip.left }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1, 1, 0.5],
          }}
          transition={{
            duration: 4,
            delay: blip.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
