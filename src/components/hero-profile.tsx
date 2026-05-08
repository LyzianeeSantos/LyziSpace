import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { previewPills } from "@/lib/links";
import { mediaAssets } from "@/lib/media";
import { siteConfig } from "@/lib/site";

export function HeroProfile() {
  return (
    <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <motion.div
          className="absolute inset-[-1.25rem] rounded-full bg-amber-300/20 blur-2xl"
          animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 4.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="relative overflow-hidden rounded-full border border-accent/50 p-1.5 shadow-glow animate-glow"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          <img
            src={mediaAssets.profileImage}
            alt="Retrato principal de Lyziane Santos"
            className="h-40 w-40 rounded-full object-cover sm:h-52 sm:w-52"
            fetchPriority="high"
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="mt-7 max-w-2xl"
        initial={{ opacity: 0, y: 16, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/65">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          branding pessoal
        </div>

        <h1 className="font-display text-5xl tracking-[0.14em] text-white sm:text-6xl lg:text-7xl">
          {siteConfig.name}
        </h1>
        <p className="mt-4 text-sm uppercase tracking-[0.38em] text-accent sm:text-base">
          {siteConfig.subtitle}
        </p>
        {/* <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/68 sm:text-base">
          Conteudo pensado para transformar planejamento em movimento: financiamento imobiliario, rotina com
          intencao, tecnologia e desenvolvimento pessoal com uma presenca de marca sofisticada.
        </p> */}
      </motion.div>

      <motion.div
        className="mt-8 flex flex-wrap items-center justify-center gap-3 px-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
      >
        {previewPills.map((pill, index) => (
          <motion.div
            key={pill.text}
            className="glass-panel flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/74"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.44 + index * 0.08, duration: 0.6 }}
          >
            <pill.icon className="h-4 w-4 text-accent" />
            {pill.text}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
