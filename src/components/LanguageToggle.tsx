import { motion } from 'framer-motion'
import { Globe } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import type { Language } from '@/lib/i18n'

interface LanguageToggleProps {
  language: Language
  onToggle: (lang: Language) => void
}

export function LanguageToggle({ language, onToggle }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-2 bg-muted/50 rounded-full p-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onToggle('en')}
        className={`rounded-full px-4 relative ${
          language === 'en' ? 'text-primary-foreground' : 'text-muted-foreground'
        }`}
      >
        {language === 'en' && (
          <motion.div
            layoutId="language-indicator"
            className="absolute inset-0 bg-accent rounded-full"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
          />
        )}
        <span className="relative z-10 font-semibold">EN</span>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onToggle('de')}
        className={`rounded-full px-4 relative ${
          language === 'de' ? 'text-primary-foreground' : 'text-muted-foreground'
        }`}
      >
        {language === 'de' && (
          <motion.div
            layoutId="language-indicator"
            className="absolute inset-0 bg-accent rounded-full"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
          />
        )}
        <span className="relative z-10 font-semibold">DE</span>
      </Button>
      <Globe className="ml-1 text-muted-foreground" size={16} weight="duotone" />
    </div>
  )
}
