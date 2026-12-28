import { APP_LINKS } from '@/constants'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Brand */}
          <div>
            <a href="#top" className="inline-block mb-4">
              <Image
                src="/logo.png"
                alt="Cortiq"
                width={108}
                height={48}
                className="h-12 w-auto"
              />
            </a>
            <p className="text-gray-400 leading-relaxed">
              AI scriptwriting for short-form video.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            <a
              href={APP_LINKS.SIGNUP}
              target="_blank"
              rel="noopener"
              className="py-2 text-gray-300 hover:text-white transition-colors duration-300"
            >
              Open Cortiq
            </a>
            <a
              href={APP_LINKS.MAKER}
              target="_blank"
              rel="noopener"
              className="py-2 text-gray-300 hover:text-white transition-colors duration-300"
            >
              rehanshakir.com
            </a>
            <a
              href={APP_LINKS.PP}
              target="_blank"
              rel="noopener"
              className="py-2 text-gray-300 hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href={APP_LINKS.TOS}
              target="_blank"
              rel="noopener"
              className="py-2 text-gray-300 hover:text-white transition-colors duration-300"
            >
              Terms of Service
            </a>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between gap-2 text-gray-400 text-sm">
          <p>© 2025 Cortiq. All rights reserved.</p>
          <p>A personal project by Rehan Shakir.</p>
        </div>
      </div>
    </footer>
  )
}
