import { motion, useScroll, useTransform } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { ArrowRight, Lightning, Brain, Shield } from '@phosphor-icons/react'
import { AnimatedSection, StaggerChildren, fadeInUpVariant } from '@/components/AnimatedSection'
import { useRef } from 'react'

interface Product {
  name: string
  description: string
  features: string[]
}

interface ProductLinesSectionProps {
  title: string
  subtitle: string
  items: Product[]
}

const iconMap = [Lightning, Brain, Shield]

export function ProductLinesSection({ title, subtitle, items }: ProductLinesSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  return (
    <section ref={ref} id="products" className="relative py-24 md:py-32 overflow-hidden bg-[#DDF8D3]">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#DDF8D3] via-[#DDF8D3] to-[#FFF3C9]"
      />
      
      <div className="container max-w-7xl px-6 relative z-10">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">{subtitle}</p>
        </AnimatedSection>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {items.map((product, index) => {
            const Icon = iconMap[index % iconMap.length]
            return (
              <motion.div key={index} variants={fadeInUpVariant}>
                <Card className="group p-10 h-full flex flex-col border-2 border-border/50 hover:border-foreground/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl bg-white/70 backdrop-blur-sm">
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-accent" size={32} weight="duotone" />
                    </div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Product Line
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
                    <p className="text-foreground/70 leading-relaxed mb-6">{product.description}</p>
                  </div>
                  
                  <div className="mt-auto">
                    <button className="group/link inline-flex items-center gap-2 text-sm font-semibold text-accent hover:gap-3 transition-all">
                      Take a look
                      <ArrowRight className="transition-transform group-hover/link:translate-x-1" size={16} weight="bold" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </StaggerChildren>
      </div>
    </section>
  )
}
