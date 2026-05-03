'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Услуги', href: '#services' },
  { label: 'Мероприятия', href: '#events' },
  { label: 'Калькулятор', href: '#calculator' },
  { label: 'Портфолио', href: '#portfolio' },
  { label: 'О нас', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#080e1a]/90 backdrop-blur-lg border-b border-white/5 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav
          className="container mx-auto px-4 flex items-center justify-between"
          aria-label="Основная навигация"
        >
          <a
            href="#hero"
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
            aria-label="ARAY LED — на главную"
          >
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="font-black text-lg tracking-tight text-white">
              ARAY<span className="text-teal-400"> LED</span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-8" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+996700000000"
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              +996 700 000 000
            </a>
            <a
              href="#contact"
              className="bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              Связаться
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 z-40 bg-[#080e1a]/97 backdrop-blur-xl border-b border-white/10 pt-20 pb-8 px-6"
          >
            <ul className="space-y-1" role="list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={handleLinkClick}
                    className="block py-3 text-lg font-medium text-white/80 hover:text-white transition-colors border-b border-white/5"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href="tel:+996700000000"
                className="text-center py-3 text-white/60 border border-white/10 rounded-xl"
              >
                +996 700 000 000
              </a>
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="text-center bg-teal-600 hover:bg-teal-500 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Связаться с нами
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
