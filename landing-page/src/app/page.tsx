'use client'

import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import Header from '@/components/Header'
import Hero, { TILT_END } from '@/components/Hero'
import Sources from '@/components/Sources'
import HowItWorks from '@/components/HowItWorks'
import Features from '@/components/Features'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  // Smooth scrolling, unless the visitor asked for less motion
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      autoRaf: true,
      anchors: true,
    })
    return () => lenis.destroy()
  }, [])

  // Header background and video tilt. Past TILT_END nothing changes, so the
  // page stops re-rendering on scroll.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      setScrollY(Math.min(window.scrollY, TILT_END))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Header isScrolled={isScrolled} />
        <main>
          <Hero scrollY={scrollY} />
          <Sources />
          <HowItWorks />
          <Features />
          <CTASection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
