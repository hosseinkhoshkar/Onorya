import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { PaperPlaneTilt } from '@phosphor-icons/react'
import { AnimatedSection } from '@/components/AnimatedSection'
import { toast } from 'sonner'

interface ContactForm {
  name: string
  email: string
  company: string
  message: string
  submit: string
  success: string
  error: string
}

interface ContactSectionProps {
  title: string
  subtitle: string
  form: ContactForm
}

export function ContactSection({ title, subtitle, form }: ContactSectionProps) {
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
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error(form.error)
      return
    }

    toast.success(form.success)
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  return (
    <section ref={ref} id="contact" className="relative py-24 md:py-32 overflow-hidden bg-[#EAF7E1]">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#EAF7E1] via-[#EAF7E1] to-[#FFF7E9]"
      />
      
      <div className="container max-w-7xl px-6 relative z-10">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        </AnimatedSection>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="p-8 md:p-12 border-2 bg-gradient-to-br from-card to-muted/30">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">{form.name}</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border-2 focus:border-accent"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{form.email}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border-2 focus:border-accent"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">{form.company}</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="border-2 focus:border-accent"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{form.message}</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="border-2 focus:border-accent min-h-32"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground group"
              >
                <span className="flex items-center gap-2">
                  {form.submit}
                  <PaperPlaneTilt className="group-hover:translate-x-1 transition-transform" size={20} />
                </span>
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
