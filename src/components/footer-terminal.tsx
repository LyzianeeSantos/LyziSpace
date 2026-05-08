import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useTypingLines } from "@/hooks/use-typing-lines";
import { terminalLines } from "@/lib/links";
import { Card } from "@/components/ui/card";

export function FooterTerminal() {
  const lines = useTypingLines(terminalLines);

  return (
    <motion.footer
      className="relative z-10 mx-auto w-full max-w-5xl pb-16"
      initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="overflow-hidden rounded-[2.25rem] p-0">
        <div className="grid gap-0 md:grid-cols-[1.2fr_1fr]">
          <div className="surface-noise border-b border-white/10 p-6 md:border-b-0 md:border-r md:p-8">
            <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.32em] text-accent-soft">
              <span className="h-2 w-2 rounded-full bg-accent shadow-glow-soft" />
              terminal mindset
            </div>
            <div
              className="rounded-[1.5rem] border border-white/10 bg-black/35 p-5 font-mono text-sm leading-8 text-white/82 sm:text-base"
              aria-label="Terminal com mensagem inspiracional"
            >
              {terminalLines.map((_, index) => (
                <p key={index}>
                  <span className="text-accent">const</span>{" "}
                  <span>{lines[index]?.replace(/^const\s/, "") ?? ""}</span>
                  {index === lines.length - 1 ? <span className="ml-1 inline-block h-5 w-[2px] animate-blink bg-accent" /> : null}
                </p>
              ))}
              {lines.length === 0 ? <span className="inline-block h-5 w-[2px] animate-blink bg-accent" /> : null}
            </div>
          </div>

          <div className="flex flex-col justify-center p-6 md:p-8">
            <Quote className="h-10 w-10 text-accent/80" aria-hidden="true" />
            <p className="mt-5 text-2xl leading-relaxed text-white/90">
              Sonhos + planejamento + ação.
              <br />
              E assim que tudo se torna real.
            </p>
            <p className="mt-5 text-lg text-accent-soft">Você também consegue.</p>
          </div>
        </div>
      </Card>
    </motion.footer>
  );
}
