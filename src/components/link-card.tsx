import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { LinkItem } from "@/lib/links";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";

type LinkCardProps = {
  item: LinkItem;
  index: number;
};

export function LinkCard({ item, index }: LinkCardProps) {
  const magneticRef = useMagnetic<HTMLAnchorElement>();
  const Icon = item.icon;

  return (
    <motion.a
      ref={magneticRef}
      href={item.url}
      target="_blank"
      rel="noreferrer"
      aria-label={item.ariaLabel}
      className={cn(
        "group glass-panel relative flex w-full items-center gap-4 overflow-hidden rounded-[2rem] border border-white/10 p-4 shadow-glow transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-5",
      )}
      initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: 0.62,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.08,
      }}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-r opacity-0 transition-opacity duration-500 group-hover:opacity-100", item.accent)} />
      <div className="absolute inset-[1px] rounded-[calc(2rem-1px)] bg-[linear-gradient(180deg,rgba(10,10,12,0.86),rgba(14,14,18,0.92))]" />

      <div className="relative flex w-full items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-accent/35 bg-accent/10 text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_30px_rgba(214,165,93,0.15)] sm:h-20 sm:w-20">
          <Icon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-extrabold uppercase tracking-[0.05em] text-white sm:text-xl">{item.title}</h2>
            {item.badge ? (
              <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-soft">
                {item.badge}
              </span>
            ) : null}
          </div>
          <p className="mt-1 line-clamp-2 pr-2 text-sm leading-6 text-white/68 sm:text-base">{item.description}</p>
        </div>

        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-background shadow-glow-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-105 sm:h-14 sm:w-14">
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </motion.a>
  );
}
