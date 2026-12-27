'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { APP_LINKS } from '@/constants'

const steps = [
  {
    title: 'Add a source',
    description: 'Paste a link or upload a file. It becomes a card on your board.',
  },
  {
    title: 'Connect it to a chat',
    description: 'Draw a line from the card to the chat. That tells the AI what to read.',
  },
  {
    title: 'Ask for the script',
    description: 'Get a summary, opening hooks or a timed script, then ask for changes.',
  },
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

export default function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="how-it-works" className="py-24 bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-blue-300 rounded-full text-sm font-medium">
              🎥 See Cortiq in Action
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              From a link to a finished script in three steps
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The live demo is Cortiq&apos;s real interface with sample data and
              prepared answers, so you can click around without an account.
            </p>
          </motion.div>

          {/* The board, as a door into the demo */}
          <motion.div variants={itemVariants} className="max-w-5xl mx-auto">
            <motion.a
              href={APP_LINKS.DEMO}
              target="_blank"
              rel="noopener"
              className="group block bg-white rounded-3xl p-1 border border-gray-200 shadow-[0_0_120px_20px_rgba(43,127,255,0.3)]"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="relative block aspect-video rounded-[1.25rem] overflow-hidden">
                <Image
                  src="/board.jpg"
                  alt="A Cortiq board: a YouTube video, a web page and a PDF, each joined by a line to a chat that has written a timed script."
                  fill
                  sizes="(min-width: 1088px) 1014px, 94vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 flex items-end justify-center pb-4 sm:pb-8 bg-gradient-to-t from-black/80 via-black/10 to-transparent">
                  <span className="inline-flex items-center px-5 py-2.5 sm:px-8 sm:py-4 bg-blue-600 group-hover:bg-blue-500 text-white rounded-full font-semibold text-sm sm:text-lg shadow-large transition-colors duration-300">
                    Open the Live Demo
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </span>
              </span>
            </motion.a>
          </motion.div>

          {/* Steps */}
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.li key={step.title} variants={itemVariants} className="text-center">
                <span
                  aria-hidden="true"
                  className="inline-flex w-10 h-10 mb-4 items-center justify-center rounded-full bg-primary-200 text-blue-300 font-bold"
                >
                  {index + 1}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-300 leading-relaxed">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  )
}
