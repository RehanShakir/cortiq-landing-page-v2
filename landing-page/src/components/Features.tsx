'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { BarChart3, LayoutGrid, Target, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: BarChart3,
    title: '🧠 AI-Driven Story Engine',
    description: 'Looks at the pacing, emotional arc and hook-to-reward timing of a video before it writes a new story.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: TrendingUp,
    title: '✍️ Hook Generator',
    description: 'Finds the line that opens a video, and drafts new openings when you ask for them.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Target,
    title: '🎭 Emotion Layering',
    description: 'Adds conflict, curiosity, and empathy to your stories. No generic AI fluff.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: LayoutGrid,
    title: '🗂️ Boards and Collections',
    description: 'Keeps the sources, chats and scripts for one idea on one board, and sorts boards into collections.',
    color: 'from-orange-500 to-orange-600',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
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

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" className="py-24 bg-gray-800">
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
              ✨ Feature Highlights
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Written to keep people watching
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Cortiq studies what makes a video work, then uses it in the new script.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature) => {
              const IconComponent = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="group relative"
                >
                  <div className="relative p-8 bg-gray-900 rounded-3xl shadow-soft border border-gray-700 group-hover:border-blue-500/40 hover:shadow-large transition-[transform,box-shadow,border-color] duration-500 group-hover:-translate-y-3 h-full overflow-hidden">
                    {/* Icon with gradient background */}
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Hover effect background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`} />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
