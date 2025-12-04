import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { NeuronBackground } from "@/components/NeuronBackground";
import { useRef } from "react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  ctaSecondary: string;
}

export function HeroSection({
  title,
  subtitle,
  description,
  cta,
  ctaSecondary,
}: HeroSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#E6D5F5]"
    >
      <NeuronBackground />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-gradient-to-b from-[#E6D5F5] via-[#E6D5F5] to-[#F5E2D1] z-0"
      />

      <motion.div
        style={{ opacity, scale }}
        className="container max-w-7xl px-6 relative z-20"
      >
        <div className="flex flex-col items-center text-center space-y-8 max-w-[900px] mx-auto pt-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl  md:text-7xl font-bold tracking-tight leading-tight"
          >
            <span className="bg-gradient-to-r pt-5 from-foreground via-foreground to-accent bg-clip-text text-transparent block">
              ONORYA
            </span>
            <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent block">
              {title}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full max-w-2xl rounded-2xl border-2 border-muted overflow-hidden bg-muted/20 backdrop-blur-sm shadow-2xl"
          >
            <div className="aspect-video bg-gradient-to-br from-muted/40 to-muted/10 flex items-center justify-center">
              <div className="text-muted-foreground/40 text-lg font-medium">
                Product Demo Video
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mt-4"
          >
            <Button
              size="lg"
              className="group relative overflow-hidden bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 transition-all"
            >
              <span className="relative z-10 flex items-center gap-2">
                {cta}
                <ArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-2 hover:bg-accent/5"
            >
              {ctaSecondary}
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-3 bg-muted-foreground/30 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
