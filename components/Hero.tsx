'use client'

import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'

const TRUST_ITEMS = [
  '1 000+ проектов',
  'с 2019 года',
  'Кыргызстан',
  'Казахстан',
  'ОАЭ',
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Главный экран"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(13,148,136,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(13,148,136,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-gradient-radial from-teal-900/30 via-transparent to-transparent" />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-28 pb-20">
        <div className="max-w-4xl">
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 bg-teal-600/15 border border-teal-500/25 rounded-full px-4 py-1.5 text-sm text-teal-400 font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              Полный цикл — от идеи до монтажа «под ключ»
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight text-white mb-6"
          >
            Аренда оборудования
            <br />
            <span className="text-teal-400">для мероприятий</span>
            <br />
            в Бишкеке
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-lg lg:text-xl text-white/60 mb-10 max-w-2xl leading-relaxed"
          >
            LED-экраны · Сцены и подиумы · Звуковое оборудование · Свет ·
            Шатры · LED-постеры. Комплексные решения для концертов, форумов,
            свадеб и корпоративных событий.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="#calculator"
              className="group inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-7 py-4 rounded-xl transition-all duration-200 text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080e1a]"
            >
              Рассчитать стоимость
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/25 text-white font-semibold px-7 py-4 rounded-xl transition-all duration-200 text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <MessageCircle className="w-4 h-4" />
              Связаться с нами
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.7, delay: 0.65 }}
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {TRUST_ITEMS.map((item, i) => (
                <div key={item} className="flex items-center gap-2">
                  {i > 0 && (
                    <span className="w-1 h-1 rounded-full bg-teal-600 hidden sm:block" />
                  )}
                  <span className="text-sm text-white/50 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080e1a] to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase">Листать</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-teal-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
