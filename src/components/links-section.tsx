import { motion } from "framer-motion";
import { LinkCard } from "@/components/link-card";
import { links } from "@/lib/links";

export function LinksSection() {
  return (
    <section aria-labelledby="links-heading" className="relative z-10 mx-auto w-full max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="mb-6 px-1"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-accent/80">acesso rapido</p>
        <h2 id="links-heading" className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
          Escolha seu proximo passo.
        </h2>
      </motion.div>

      <div className="space-y-4">
        {links.map((item, index) => (
          <LinkCard key={item.title} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
