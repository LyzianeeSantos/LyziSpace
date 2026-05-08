import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Sparkles } from "lucide-react";
import { floatingStats } from "@/lib/links";
import { mediaAssets } from "@/lib/media";
import { Card } from "@/components/ui/card";

export function FloatingShowcase() {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute left-[-9rem] top-10 hidden w-[17rem] rotate-[-15deg] xl:block"
        initial={{ opacity: 0, x: -40, y: 30 }}
        animate={{ opacity: 1, x: 0, y: [0, -12, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.4 },
          x: { duration: 0.8, delay: 0.4 },
          y: { duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
      >
        <img
          src={mediaAssets.deviceMockup}
          alt=""
          className="w-full drop-shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
          loading="lazy"
        />
      </motion.div>

      <motion.div
        className="absolute right-0 top-8 hidden w-[18rem] xl:block"
        initial={{ opacity: 0, x: 45, y: 24 }}
        animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.55 },
          x: { duration: 0.8, delay: 0.55 },
          y: { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
      >
        <Card className="surface-noise p-5">
          <div className="mb-4 flex items-center gap-4">
            <img
              src={mediaAssets.profileImage}
              alt=""
              className="h-16 w-16 rounded-full border border-accent/30 object-cover"
              loading="lazy"
            />
            <div>
              <p className="text-lg font-semibold text-white">lyziane_lyzi</p>
              <p className="text-sm text-white/60">Lyziane Domingues</p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-white/72">
            {floatingStats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span className="capitalize">{stat.label}</span>
                <span className="font-semibold text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div
        className="absolute bottom-[18%] right-4 hidden w-[17rem] lg:block xl:right-[-4rem]"
        initial={{ opacity: 0, x: 45, y: 24 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.85, delay: 0.7 },
          x: { duration: 0.85, delay: 0.7 },
          y: { duration: 7.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
      >
        <Card className="overflow-hidden p-4">
          <div className="mb-3 flex items-center justify-between text-sm text-white/80">
            <div className="flex items-center gap-2">
              <Instagram className="h-4 w-4 text-accent" />
              <span>Obra + lifestyle</span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-accent-soft" />
          </div>
          <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/30">
            <img src={mediaAssets.showcaseImage} alt="" className="w-full object-cover" loading="lazy" />
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-white/60">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span>Ambicao com calma, estetica e estrategia.</span>
          </div>
        </Card>
      </motion.div>
    </>
  );
}
