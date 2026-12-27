'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { APP_LINKS } from '@/constants'
import Image from 'next/image'

interface HeaderProps {
  isScrolled: boolean
}

const navigationItems = [
  { label: 'Sources', sectionId: 'sources' },
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'Features', sectionId: 'features' },
]

export default function Header({ isScrolled }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
          isScrolled
            ? 'bg-gray-900 shadow-soft border-gray-800'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-row items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <a href="#top" className="flex items-center">
                <Image
                  src="/logo.png"
                  alt="Cortiq"
                  width={90}
                  height={40}
                  priority
                  className="h-10 w-auto"
                />
              </a>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={`#${item.sectionId}`}
                  className="relative group px-4 py-2 rounded-lg transition-colors duration-300"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="relative z-10 text-gray-300 group-hover:text-white font-medium transition-colors duration-300">
                    {item.label}
                  </span>

                  {/* Hover Background */}
                  <div className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

                  {/* Active Indicator */}
                  <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full group-hover:w-4/5 group-hover:left-[10%] transition-all duration-300" />
                </motion.a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-3 relative z-10">
              <motion.a
                href={APP_LINKS.MAKER}
                className="relative group px-4 py-2 text-gray-300 hover:text-white font-medium transition-colors duration-300 rounded-lg"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                target="_blank"
                rel="noopener"
              >
                <span className="relative z-10">By Rehan Shakir</span>
                <div className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </motion.a>

              <motion.a
                href={APP_LINKS.DEMO}
                className="relative group px-6 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-semibold overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                target="_blank"
                rel="noopener"
              >
                <span className="relative z-10">Try the demo</span>

                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Shine Effect */}
                <div className="absolute inset-0 -top-1 -bottom-1 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-colors duration-200"
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="fixed inset-0 bg-black/60" onClick={closeMobileMenu} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-80 max-w-[85vw] bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl border-l border-gray-700"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
                  <Image
                    src="/logo.png"
                    alt="Cortiq"
                    width={72}
                    height={32}
                    className="h-8 w-auto"
                  />
                  <button
                    onClick={closeMobileMenu}
                    className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors duration-200"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-6 py-8 space-y-2">
                  {navigationItems.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={`#${item.sectionId}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="w-full px-4 py-3 text-lg font-medium text-gray-300 hover:text-white hover:bg-gray-700/30 rounded-xl transition-colors duration-200 flex items-center space-x-3"
                      onClick={closeMobileMenu}
                    >
                      <span className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span>{item.label}</span>
                    </motion.a>
                  ))}
                </nav>

                {/* CTA Section */}
                <div className="p-6 border-t border-gray-700/50 space-y-4 bg-gray-800/30">
                  <a
                    href={APP_LINKS.MAKER}
                    className="block w-full text-center py-3 text-gray-300 hover:text-white font-medium transition-colors duration-200 border border-gray-600 rounded-xl hover:border-gray-500"
                    onClick={closeMobileMenu}
                    target="_blank"
                    rel="noopener"
                  >
                    By Rehan Shakir
                  </a>
                  <a
                    href={APP_LINKS.DEMO}
                    className="block w-full text-center py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-colors duration-200 shadow-lg"
                    onClick={closeMobileMenu}
                    target="_blank"
                    rel="noopener"
                  >
                    Try the demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
