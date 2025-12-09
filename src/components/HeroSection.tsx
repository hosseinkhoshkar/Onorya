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
       
        className="container max-w-7xl px-6 relative z-20"
      >
        <div className="flex flex-col items-center text-center space-y-8 max-w-[900px] mx-auto pt-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl  md:text-7xl font-bold tracking-tight leading-tight"
          >
        <span className="text-5xl md:text-6xl mt-16 bg-gradient-to-r from-black to-blue-500 bg-clip-text text-transparent block">
  ONORYA
</span>

<span className="text-4xl md:text-6xl bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent block">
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
              <div className="aspect-video w-full max-w-3xl mx-auto overflow-hidden">
  <iframe
    src="https://www.youtube.com/embed/xNUx-rMGvvw"
    title="ONORYA Demo Video"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    className="w-full h-full"
  />
</div>
            </div>
          </motion.div>

          <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.8 }}
  className="mt-6"
>
 <Button
  size="lg"
  onClick={() => {
    const target = document.getElementById("demo-form");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }}
  className="group bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-10 py-6 rounded-xl shadow-lg shadow-accent/20 hover:shadow-xl transition-all"
>
  <span className="relative z-10 flex items-center gap-2">
    Book a Demo
    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
  </span>
</Button>

</motion.div>

        </div>
      </motion.div>

    </section>
  );
}
