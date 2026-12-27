'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FileText, Globe, Layers, Video } from 'lucide-react'

const sources = [
  {
    icon: Video,
    value: 'YouTube',
    label: 'Videos and Shorts',
    description: 'Paste a link. Cortiq transcribes the video before it writes a word.',
  },
  {
    icon: Globe,
    value: 'Web pages',
    label: 'Articles, posts, product pages',
    description: 'Paste an address. Cortiq opens the page in a browser and reads the text.',
  },
  {
    icon: FileText,
    value: 'Files',
    label: 'PDF, Word and plain text',
    description: 'Upload your notes or research, up to 10 MB a file, and write from those.',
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

export default function Sources() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="sources" className="py-24 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800">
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
              <Layers className="w-4 h-4 mr-2" />
              Sources
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Start from something real
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Give Cortiq something to read, and the script is about that.
            </p>
          </motion.div>

          {/* Sources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {sources.map((source) => {
              const IconComponent = source.icon
              return (
                <motion.div
                  key={source.value}
                  variants={itemVariants}
                  className="group relative"
                >
                  <div className="relative h-full p-8 bg-gray-800 rounded-3xl shadow-soft border border-gray-700 hover:shadow-large transition-[transform,box-shadow] duration-500 group-hover:-translate-y-3 overflow-hidden">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-primary-200 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-blue-300" />
                    </div>

                    {/* Name */}
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {source.value}
                    </h3>

                    {/* Label */}
                    <p className="text-lg font-semibold text-white mb-2">
                      {source.label}
                    </p>

                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed">
                      {source.description}
                    </p>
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
