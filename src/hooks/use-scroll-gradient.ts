import { useEffect, useState } from 'react'

export function useScrollGradient() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrolled = window.scrollY
      const progress = Math.min(scrolled / documentHeight, 1)
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollProgress
}

export function useSectionScroll(sectionRef: React.RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const sectionHeight = rect.height

      const sectionTop = rect.top
      const sectionBottom = rect.bottom

      if (sectionBottom < 0 || sectionTop > windowHeight) {
        return
      }

      const visibleHeight = Math.min(sectionBottom, windowHeight) - Math.max(sectionTop, 0)
      const scrollProgress = Math.max(0, Math.min(1, visibleHeight / sectionHeight))
      
      setProgress(scrollProgress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionRef])

  return progress
}
