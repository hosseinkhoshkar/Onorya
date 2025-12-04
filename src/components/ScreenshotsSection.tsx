import { motion, useScroll, useTransform } from 'framer-motion'
import { AnimatedSection } from '@/components/AnimatedSection'
import { useRef } from 'react'

interface ScreenshotsSectionProps {
  title: string
  subtitle: string
}

export function ScreenshotsSection({ title, subtitle }: ScreenshotsSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  return (
    <section ref={ref} id="screenshots" className="relative py-24 md:py-32 overflow-hidden bg-[#D6ECFF]">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#D6ECFF] via-[#D6ECFF] to-[#CFF7F4]"
      />
      
      <div className="container max-w-7xl px-6 relative z-10">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2 md:row-span-2 rounded-2xl bg-gradient-to-br from-accent/10 to-primary/10 p-8 flex items-center justify-center border-2 border-border overflow-hidden group hover:border-accent/30 transition-all"
          >
            <div className="text-center space-y-2 group-hover:scale-105 transition-transform duration-300">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-accent/20 flex items-center justify-center mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent/40" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">Dashboard Overview</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 p-8 flex items-center justify-center border-2 border-border overflow-hidden group hover:border-accent/30 transition-all"
          >
            <div className="text-center space-y-2 group-hover:scale-105 transition-transform duration-300">
              <div className="flex gap-2 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20" />
                <div className="w-12 h-12 rounded-xl bg-accent/20" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">Pattern Analysis</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-1 rounded-2xl bg-gradient-to-br from-accent/5 to-primary/5 p-6 flex items-center justify-center border-2 border-border overflow-hidden group hover:border-accent/30 transition-all"
          >
            <div className="text-center space-y-2 group-hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto rounded-xl bg-primary/20 mb-2" />
              <p className="text-xs font-medium text-muted-foreground">Alerts</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-1 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/5 p-6 flex items-center justify-center border-2 border-border overflow-hidden group hover:border-accent/30 transition-all"
          >
            <div className="text-center space-y-2 group-hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto rounded-xl bg-accent/20 mb-2" />
              <p className="text-xs font-medium text-muted-foreground">Reports</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="md:col-span-2 rounded-2xl bg-gradient-to-br from-accent/10 to-primary/5 p-8 flex items-center justify-center border-2 border-border overflow-hidden group hover:border-accent/30 transition-all"
          >
            <div className="text-center space-y-2 group-hover:scale-105 transition-transform duration-300">
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20" />
                <div className="w-10 h-10 rounded-lg bg-accent/20" />
                <div className="w-10 h-10 rounded-lg bg-primary/15" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">Team Insights</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="md:col-span-2 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/10 p-8 flex items-center justify-center border-2 border-border overflow-hidden group hover:border-accent/30 transition-all"
          >
            <div className="text-center space-y-2 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-16 rounded-xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 mb-2" />
              <p className="text-sm font-medium text-muted-foreground">Trend Visualization</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
