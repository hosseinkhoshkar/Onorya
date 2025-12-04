import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ScrollGradientBackgroundProps {
  gradientFrom: string
  gradientVia?: string
  gradientTo: string
  children: React.ReactNode
  className?: string
  animated?: boolean
}

export function ScrollGradientBackground({
  gradientFrom,
  gradientVia,
  gradientTo,
  children,
  className = '',
  animated = true
}: ScrollGradientBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{
          opacity: animated ? opacity : 1,
          scale: animated ? scale : 1
        }}
        className={`absolute inset-0 bg-gradient-to-b ${gradientFrom} ${gradientVia ? gradientVia : ''} ${gradientTo} pointer-events-none`}
      />
      {children}
    </div>
  )
}

interface AnimatedGradientOrbProps {
  color: string
  size?: number
  top?: string
  left?: string
  delay?: number
}

export function AnimatedGradientOrb({
  color,
  size = 600,
  top = '50%',
  left = '50%',
  delay = 0
}: AnimatedGradientOrbProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const x = useTransform(scrollYProgress, [0, 1], [-100, 100])
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.6, 0.6, 0])

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        style={{
          x,
          y,
          opacity,
          top,
          left,
          width: size,
          height: size
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{
          duration: 3,
          delay,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut'
        }}
        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${color}`}
      />
    </div>
  )
}

export function ScrollRevealGradient() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const yPosition = 50 + Math.sin(scrollY / 500) * 20

  return (
    <div
      className="fixed inset-0 pointer-events-none opacity-10 transition-opacity duration-1000"
      style={{
        background: `radial-gradient(circle at 50% ${yPosition}%, var(--accent), var(--primary), transparent 70%)`
      }}
    />
  )
}
