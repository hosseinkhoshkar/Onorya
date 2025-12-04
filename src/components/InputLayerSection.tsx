import { motion, useScroll, useTransform } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { ArrowRight } from '@phosphor-icons/react'
import { AnimatedSection, StaggerChildren, fadeInUpVariant } from '@/components/AnimatedSection'
import { useRef } from 'react'

interface InputLayerSectionProps {
  title: string
  subtitle: string
  sources: string[]
}

export function InputLayerSection({ title, subtitle, sources }: InputLayerSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden bg-[#FFE4E8]">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#FFE4E8] via-[#FFE4E8] to-[#E8E4FF]"
      />
      
      <div className="container max-w-7xl px-6 relative z-10">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sources.map((source, index) => (
                <motion.div key={index} variants={fadeInUpVariant}>
                  <Card className="p-6 border-2 hover:border-accent/30 transition-all hover:shadow-lg hover:shadow-accent/5 group">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-accent group-hover:scale-125 transition-transform" />
                      <span className="font-medium">{source}</span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </StaggerChildren>

            <AnimatedSection delay={0.6} className="flex justify-center mt-12">
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight className="text-accent rotate-90" size={32} weight="bold" />
                </motion.div>
                <div className="px-6 py-3 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 border-2 border-accent/30">
                  <span className="font-semibold text-accent">AI Processing Engine</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
