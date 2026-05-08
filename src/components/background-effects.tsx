import { motion } from "framer-motion";

const particles = [
  { left: "8%", top: "12%", size: 10, delay: 0.2, duration: 7 },
  { left: "78%", top: "18%", size: 8, delay: 0.8, duration: 9 },
  { left: "15%", top: "62%", size: 7, delay: 0.5, duration: 8 },
  { left: "84%", top: "68%", size: 12, delay: 1.1, duration: 10 },
  { left: "50%", top: "38%", size: 6, delay: 1.5, duration: 6 },
];

export function BackgroundEffects() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-amber-300/10 blur-[140px]" />
      <div className="absolute right-[-8rem] top-28 h-[22rem] w-[22rem] rounded-full bg-blue-400/10 blur-[120px]" />
      <div className="absolute left-[-6rem] top-[32rem] h-[20rem] w-[20rem] rounded-full bg-amber-200/10 blur-[130px]" />

      {particles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          className="absolute rounded-full bg-gradient-to-r from-amber-200/90 to-white/20"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.2, 0.9, 0.2],
            scale: [1, 1.15, 1],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: particle.duration,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
