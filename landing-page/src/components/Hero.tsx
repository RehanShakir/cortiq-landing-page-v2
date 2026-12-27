'use client'

import { APP_LINKS } from '@/constants'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Star } from 'lucide-react'

interface HeroProps {
  scrollY?: number
}

/** Scroll distance, in pixels, after which the launch video lies flat. */
export const TILT_END = 400

const builtWith = [
  ['Gemini', 'transcribes the video'],
  ['Claude', 'writes the script'],
  ['Next.js', 'interface'],
  ['Node.js', 'backend'],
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

const floatingVariants = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
    },
  },
}

export default function Hero({ scrollY = 0 }: HeroProps) {
  const tilt = 1 - Math.min(scrollY, TILT_END) / TILT_END

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0e17] pt-20 lg:pt-24"
    >
      {/* Floating glows. Gradients, because blurring large moving shapes is slow. */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-10 -left-24 w-[480px] h-[480px] bg-[radial-gradient(closest-side,rgba(42,131,233,0.22),transparent)]"
          variants={floatingVariants}
          animate="animate"
        />
        <motion.div
          className="absolute bottom-0 -right-24 w-[600px] h-[600px] bg-[radial-gradient(closest-side,rgba(173,70,255,0.2),transparent)]"
          variants={floatingVariants}
          animate="animate"
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[radial-gradient(closest-side,rgba(88,80,236,0.2),transparent)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center px-4 py-2 bg-white/10 border border-white/20 rounded-full shadow-soft">
              <Star className="w-4 h-4 text-yellow-400 mr-2" />
              <span className="text-sm font-medium text-white">
                AI scriptwriting for short-form video
              </span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-display-2xl font-bold leading-tight">
              <span className="text-white">Turn Ideas Into</span>
              <br />
              <motion.span
                className="bg-gradient-to-r from-primary-1000 via-blue-400 to-primary-1000 bg-clip-text text-transparent"
                style={{
                  backgroundSize: '200% 200%',
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                Viral Scripts in Seconds
              </motion.span>{' '}
              🚀
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Stop wasting hours brainstorming hooks and storylines. Cortiq reads
            the videos, web pages and files you give it, then writes scripts for
            YouTube Shorts, TikToks, and Reels.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href={APP_LINKS.DEMO}
              className="group inline-flex items-center px-8 py-4 bg-white/10 border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-colors duration-300 shadow-soft"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              target="_blank"
              rel="noopener"
            >
              👉 Try the Live Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.a>

            <motion.a
              href="#launch-video"
              className="group inline-flex items-center px-8 py-4 bg-white/10 border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-colors duration-300 shadow-soft"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              Watch It Write a Script
            </motion.a>
          </motion.div>

          {/* Built With Row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-2 pt-8 text-sm text-white"
          >
            {builtWith.map(([name, role]) => (
              <div key={name}>
                <span className="font-semibold">{name}</span> {role}
              </div>
            ))}
          </motion.div>

          {/* Launch Video. The top padding keeps it clear of the header when linked to. */}
          <motion.div
            variants={itemVariants}
            id="launch-video"
            className="pt-20 lg:pt-24 mb-16 flex justify-center w-full"
          >
            <div
              className="w-[90vw] max-w-[1200px] px-4 transition-transform duration-100 ease-out"
              style={{
                transform: `perspective(1000px) rotateX(${8 * tilt}deg) rotateY(${4 * tilt}deg)`,
              }}
            >
              <div className="bg-white rounded-3xl p-1 border border-gray-200 shadow-[0_0_120px_20px_rgba(43,127,255,0.35)]">
                <video
                  src="/launch.mp4"
                  poster="/launch-poster.jpg"
                  className="block w-full aspect-video rounded-[1.25rem] object-cover"
                  aria-label="Cortiq launch video: a YouTube video is added to a board, connected to a chat and turned into a script"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
