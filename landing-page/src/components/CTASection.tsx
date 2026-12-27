'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { APP_LINKS } from '@/constants'

const facts = [
  ['No Sign-Up', 'Needed'],
  ['No Credit Card', 'Required'],
  ['Sample Data', 'Already Loaded'],
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
    },
  },
}

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 via-blue-700/50 to-primary-700/90" />
        <div className="absolute -top-10 -left-10 w-[460px] h-[460px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.12),transparent)]" />
        <div className="absolute -bottom-10 -right-10 w-[540px] h-[540px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.12),transparent)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Main CTA */}
          <motion.div variants={itemVariants} className="text-center space-y-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              You already have ideas. Now let Cortiq make them viral.
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Open a board, ask for a script and see what comes back.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href={APP_LINKS.DEMO}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:bg-blue-50 transition-colors duration-300 shadow-large"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                ✨ Open the Live Demo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.a>
              <motion.a
                href={APP_LINKS.MAKER}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center px-8 py-4 bg-white/20 border border-white/30 text-white rounded-full font-semibold text-lg hover:bg-white/30 transition-colors duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                👋 Meet the Maker
              </motion.a>
            </div>
          </motion.div>

          {/* Demo facts */}
          <motion.div variants={itemVariants} className="text-center space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {facts.map(([fact, detail]) => (
                <div key={fact}>
                  <div className="text-2xl lg:text-3xl font-bold text-white mb-2">{fact}</div>
                  <div className="text-white/80">{detail}</div>
                </div>
              ))}
            </div>

            <p className="text-white/80 text-sm">
              The demo uses prepared answers. In the full product, Claude writes them.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
