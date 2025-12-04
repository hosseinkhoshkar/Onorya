import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ArrowRight } from '@phosphor-icons/react'
import { AnimatedSection } from '@/components/AnimatedSection'
import { toast } from 'sonner'
import { useRef } from 'react'

interface OutputLayerSectionProps {
  title: string
  subtitle: string
  outputs: string[]
}

export function OutputLayerSection({ title, subtitle }: OutputLayerSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      toast.error('Please enter your email')
      return
    }
    toast.success('Demo request submitted!')
    setEmail('')
  }

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden bg-[#E8E4FF]">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#E8E4FF] via-[#E8E4FF] to-[#D3F1FF]"
      />
      
      <div className="container max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <AnimatedSection className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Explore Intelligent HR
              </h3>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                {title}
              </h2>
            </div>
            <p className="text-xl text-foreground/70 leading-relaxed">
              {subtitle}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 border-2 border-border/50 shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Our team is here to help</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  id="demo-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 text-lg border-2 focus:border-accent"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg bg-accent hover:bg-accent/90 text-accent-foreground group"
                >
                  <span className="flex items-center gap-2 justify-center">
                    Book a demo
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} weight="bold" />
                  </span>
                </Button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
