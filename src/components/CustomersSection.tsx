import { motion, useScroll, useTransform } from 'framer-motion'
import { AnimatedSection } from '@/components/AnimatedSection'
import { useRef } from 'react'

interface CustomersSectionProps {
  title: string
}

const companies = [
  'GlobalTech',
  'FinanceFirst',
  'DataCorp',
  'SecureNet',
  'CloudWorks',
  'InnovateLab',
  'NextGen AI',
  'Enterprise Plus'
]

export function CustomersSection({ title }: CustomersSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden bg-[#FFF3C9]">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#FFF3C9] via-[#FFF3C9] to-[#FFE4E8]"
      />
      
      <div className="container max-w-7xl px-6 relative z-10">
        <AnimatedSection className="text-center space-y-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-muted-foreground/60">
            {title}
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center"
              >
                <div className="text-2xl font-bold text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors cursor-default">
                  {company}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
