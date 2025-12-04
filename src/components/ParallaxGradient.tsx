import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

interface ParallaxGradientProps {
  children: React.ReactNode
  className?: string
  gradientColors?: {
    start: string
    middle?: string
    end: string
  }
  speed?: number
}

export function ParallaxGradient({
  children,
  className = '',
  gradientColors = {
    start: 'from-accent/10',
    middle: 'via-primary/10',
    end: 'to-background'
  },
  speed = 50
}: ParallaxGradientProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, opacity, scale }}
        className={`absolute inset-0 bg-gradient-to-b ${gradientColors.start} ${gradientColors.middle || ''} ${gradientColors.end}`}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

interface FloatingGradientOrbProps {
  size?: number
  color: string
  duration?: number
  delay?: number
  className?: string
}

export function FloatingGradientOrb({
  size = 400,
  color,
  duration = 8,
  delay = 0,
  className = ''
}: FloatingGradientOrbProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: [0.3, 0.6, 0.3],
        scale: [1, 1.2, 1],
        x: [0, 50, 0],
        y: [0, -30, 0]
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut'
      }}
      className={`absolute rounded-full blur-3xl ${color} ${className}`}
      style={{
        width: size,
        height: size
      }}
    />
  )
}

interface ScrollColorShiftProps {
  children: React.ReactNode
  startColor: string
  endColor: string
}

export function ScrollColorShift({ children, startColor, endColor }: ScrollColorShiftProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const background = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [startColor, endColor, startColor]
  )

  return (
    <motion.div ref={ref} style={{ background }}>
      {children}
    </motion.div>
  )
}
