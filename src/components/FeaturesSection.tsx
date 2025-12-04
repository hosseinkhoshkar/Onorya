import { motion, useScroll, useTransform } from 'framer-motion'
import { Brain, Lightning, Shield, TrendUp, Users, Bell } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import { AnimatedSection, StaggerChildren, fadeInUpVariant } from '@/components/AnimatedSection'
import { useRef } from 'react'

interface Feature {
  title: string
  description: string
}

interface FeaturesSectionProps {
  title: string
  subtitle: string
  items: Feature[]
}

const iconMap = [Lightning, Brain, Shield, TrendUp, Bell, Users]

export function FeaturesSection({ title, subtitle, items }: FeaturesSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  return (
    <section ref={ref} id="features" className="relative py-24 md:py-32 overflow-hidden bg-[#F5E2D1]">
      <motion.div
        style={{
          backgroundPosition: `50% ${backgroundY}`,
          opacity
        }}
        className="absolute inset-0 bg-gradient-to-b from-[#F5E2D1] via-[#F5E2D1] to-[#D6ECFF]"
      />
      
      <div className="container max-w-7xl px-6 relative z-10">
        <AnimatedSection className="text-center space-y-6 mb-16">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight">{title}</h2>
          <p className="text-2xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">{subtitle}</p>
        </AnimatedSection>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {items.map((feature, index) => {
            const Icon = iconMap[index]
            return (
              <motion.div key={index} variants={fadeInUpVariant}>
                <Card className="group relative p-8 h-full hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 hover:-translate-y-1 border-2 hover:border-accent/20 bg-card/50 backdrop-blur-sm">
                  <div className="space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-accent" size={28} weight="duotone" />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
                </Card>
              </motion.div>
            )
          })}
        </StaggerChildren>
      </div>
    </section>
  )
}
