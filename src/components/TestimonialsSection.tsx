import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { AnimatedSection } from '@/components/AnimatedSection'

interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
}

interface TestimonialsSectionProps {
  title: string
  subtitle: string
  items: Testimonial[]
}

export function TestimonialsSection({ title, subtitle, items }: TestimonialsSectionProps) {
  const [current, setCurrent] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [items.length])

  const next = () => setCurrent((prev) => (prev + 1) % items.length)
  const prev = () => setCurrent((prev) => (prev - 1 + items.length) % items.length)

  return (
    <section ref={ref} id="testimonials" className="relative py-24 md:py-32 overflow-hidden bg-[#CFF7F4]">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#CFF7F4] via-[#CFF7F4] to-[#DDF8D3]"
      />
      
      <div className="container max-w-7xl px-6 relative z-10">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-8 md:p-12 border-2 bg-gradient-to-br from-card to-muted/30">
                <div className="space-y-6">
                  <div className="text-4xl text-accent/30">"</div>
                  <p className="text-xl md:text-2xl leading-relaxed text-foreground/90">
                    {items[current].quote}
                  </p>
                  <div className="flex items-center gap-4 pt-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                      <span className="font-bold text-accent">
                        {items[current].author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold">{items[current].author}</p>
                      <p className="text-sm text-muted-foreground">
                        {items[current].role}, {items[current].company}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full hover:bg-accent/10 hover:border-accent/30"
            >
              <CaretLeft size={20} />
            </Button>
            
            <div className="flex gap-2">
              {items.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === current
                      ? 'bg-accent w-8'
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full hover:bg-accent/10 hover:border-accent/30"
            >
              <CaretRight size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
