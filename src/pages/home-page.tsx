import { useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackgroundEffects } from "@/components/background-effects";
import { FloatingShowcase } from "@/components/floating-showcase";
import { FooterTerminal } from "@/components/footer-terminal";
import { HeroProfile } from "@/components/hero-profile";
import { LinksSection } from "@/components/links-section";
import { useLenis } from "@/hooks/use-lenis";
import { siteConfig } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  useLenis();

  useEffect(() => {
    document.title = `${siteConfig.name} | Links Premium`;

    const hero = document.querySelector("[data-hero-shell]");
    const decorative = document.querySelectorAll("[data-parallax]");

    if (!hero) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        hero,
        { opacity: 0.5, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.15,
          ease: "power3.out",
        },
      );

      if (!window.matchMedia("(max-width: 1023px)").matches) {
        decorative.forEach((element, index) => {
          gsap.to(element, {
            yPercent: index % 2 === 0 ? -10 : 8,
            ease: "none",
            scrollTrigger: {
              trigger: document.body,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.2,
            },
          });
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative isolate overflow-hidden">
      <BackgroundEffects />

      <div className="absolute inset-0 surface-noise opacity-50" aria-hidden="true" />

      <div className="relative mx-auto min-h-screen max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <section
          data-hero-shell
          className="relative mx-auto overflow-hidden rounded-[2.5rem] border border-white/10 px-4 pb-10 pt-10 sm:px-6 lg:px-12"
        >
          <div className="absolute inset-0 glass-panel" aria-hidden="true" />
          <div className="absolute inset-x-[18%] top-0 h-px gold-line" aria-hidden="true" />

          <div data-parallax className="relative">
            <FloatingShowcase />
          </div>

          <div className="relative z-10 pb-10 pt-4 sm:pb-14 sm:pt-8 lg:pb-20">
            <HeroProfile />
          </div>
        </section>

        <motion.div
          className="relative z-10 mx-auto my-6 h-px w-full max-w-xl gold-line"
          initial={{ opacity: 0, scaleX: 0.4 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-10 pb-8 lg:space-y-14">
          <LinksSection />
          <FooterTerminal />
        </div>
      </div>
    </main>
  );
}
