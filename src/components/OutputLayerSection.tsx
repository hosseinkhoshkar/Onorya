import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ArrowRight } from '@phosphor-icons/react'
import { AnimatedSection } from '@/components/AnimatedSection'
import { toast } from 'sonner'
import { Textarea } from '@/components/ui/textarea'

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

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    message: '',
  })

  const handleChange = (field: string, value: string) =>
    setFormData(prev => ({ ...prev, [field]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.company) {
      toast.error('Please fill in the required fields')
      return
    }

    toast.success('Demo request submitted successfully!')
    console.log("Submitted Data:", formData)

    setFormData({
      name: '',
      email: '',
      company: '',
      role: '',
      message: '',
    })
  }

  return (
    <section id="demo-form" ref={ref} className="relative py-24 md:py-32 overflow-hidden bg-[#E8E4FF]">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#E8E4FF] via-[#E8E4FF] to-[#D3F1FF]"
      />

      <div className="container max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* LEFT TEXT SECTION */}
          <AnimatedSection className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Discover Intelligent HR
              </h3>

              {/* NEW TITLE HERE */}
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight bg-gradient-to-r from-black via-black/70 to-blue-500 bg-clip-text text-transparent">
  Smarter HR Decisions Begin With Better Data
</h2>
            </div>

            <p className="text-xl text-foreground/70 leading-relaxed">
              See how ONORYA helps your team detect issues early, improve satisfaction, 
              and create actionable insights for a healthier organization.
            </p>
          </AnimatedSection>

          {/* RIGHT FORM SECTION */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 border-2 border-border/50 shadow-xl">
              
              <h3 className="text-2xl font-bold mb-6">Book your personalized demo</h3>

              <form onSubmit={handleSubmit} className="space-y-4">

                <Input
                  placeholder="Full name *"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="h-14 text-lg border-2"
                  required
                />

                <Input
                  type="email"
                  placeholder="Work email *"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="h-14 text-lg border-2"
                  required
                />

                <Input
                  placeholder="Company *"
                  value={formData.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  className="h-14 text-lg border-2"
                  required
                />

                <Input
                  placeholder="Your role (HR Manager, Founder, etc.)"
                  value={formData.role}
                  onChange={(e) => handleChange("role", e.target.value)}
                  className="h-14 text-lg border-2"
                />

                <Textarea
                  placeholder="Additional message (optional)"
                  className="h-28 text-lg border-2"
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg bg-accent hover:bg-accent/90 text-accent-foreground group"
                >
                  <span className="flex items-center gap-2 justify-center">
                    Submit demo request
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
