import { useState } from 'react'
import { Toaster } from '@/components/ui/sonner'
import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { ScreenshotsSection } from '@/components/ScreenshotsSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { ProductLinesSection } from '@/components/ProductLinesSection'
import { CustomersSection } from '@/components/CustomersSection'
import { InputLayerSection } from '@/components/InputLayerSection'
import { OutputLayerSection } from '@/components/OutputLayerSection'
import { FAQSection } from '@/components/FAQSection'
import { ScrollRevealGradient } from '@/components/ScrollGradientBackground'
import { useKV } from '@github/spark/hooks'
import { translations, type Language } from '@/lib/i18n'

function App() {
  const [language, setLanguage] = useKV<Language>('language', 'en')
  const currentLanguage = language || 'en'
  const t = translations[currentLanguage]

  return (
    <div className="min-h-screen bg-background text-foreground font-['Inter']">
      <ScrollRevealGradient />
      <Header 
        language={currentLanguage} 
        onLanguageChange={setLanguage}
        nav={t.nav}
      />
      
      <HeroSection
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        description={t.hero.description}
        cta={t.hero.cta}
        ctaSecondary={t.hero.ctaSecondary}
      />
      
      <FeaturesSection
        title={t.features.title}
        subtitle={t.features.subtitle}
        items={t.features.items}
      />
      
      <ScreenshotsSection
        title={t.screenshots.title}
        subtitle={t.screenshots.subtitle}
      />
      
      <TestimonialsSection
        title={t.testimonials.title}
        subtitle={t.testimonials.subtitle}
        items={t.testimonials.items}
      />
      
      <ProductLinesSection
        title={t.products.title}
        subtitle={t.products.subtitle}
        items={t.products.items}
      />
      
      <CustomersSection
        title={t.customers.title}
      />
      
      <InputLayerSection
        title={t.inputLayer.title}
        subtitle={t.inputLayer.subtitle}
        sources={t.inputLayer.sources}
      />
      
      <OutputLayerSection
        title={t.outputLayer.title}
        subtitle={t.outputLayer.subtitle}
        outputs={t.outputLayer.outputs}
      />
      
      <FAQSection
        title={t.faq.title}
        subtitle={t.faq.subtitle}
        items={t.faq.items}
      />
      
      <footer className="py-6 bg-black text-white">
        <div className="container max-w-7xl px-6 text-center">
          <p className="text-sm opacity-70">
            © 2024 ONORYA. All rights reserved.
          </p>
        </div>
      </footer>
      
      <Toaster />
    </div>
  )
}

export default App