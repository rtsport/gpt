'use client'

import { motion } from 'framer-motion'
import { Award, Globe, Package, Users } from 'lucide-react'

const STATS = [
  { value: '1 000+', label: 'реализованных проектов', icon: Package },
  { value: '6 лет', label: 'на рынке event-оборудования', icon: Award },
  { value: '3 страны', label: 'Кыргызстан, Казахстан, ОАЭ', icon: Globe },
  { value: '30+', label: 'штатных специалистов', icon: Users },
]

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-teal-900/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-teal-600/15 border border-teal-500/25 rounded-full px-4 py-1.5 text-sm text-teal-400 font-medium mb-6">
              О компании
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-6 leading-tight">
              ОсОО «Арай ЛЭД» —
              <br />
              <span className="text-teal-400">надёжный партнёр</span>
              <br />
              для ваших событий
            </h2>

            <div className="space-y-4 text-white/60 leading-relaxed text-sm lg:text-base">
              <p>
                С 2019 года мы оснащаем мероприятия в Кыргызстане и за его пределами
                профессиональным оборудованием. За это время реализовали более 1 000 проектов —
                от государственных форумов до частных торжеств.
              </p>
              <p>
                В 2022 году открыли представительство в Дубае —
                {' '}<strong className="text-white">ARAILED TRADING FZCO</strong>{' '}
                — для работы с международными клиентами и участия в выставках EXPO уровня.
              </p>
              <p>
                Весь парк оборудования — в собственности компании. Это позволяет нам
                гарантировать техническое состояние, гибко управлять стоимостью и оперативно
                реагировать на нестандартные запросы.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Обсудить проект
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-6 py-3 rounded-xl transition-all"
              >
                Смотреть портфолио
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {STATS.map(({ value, label, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                className="bg-white/5 border border-white/8 rounded-2xl p-6 hover:border-white/15 transition-colors"
              >
                <div className="w-10 h-10 bg-teal-600/20 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-teal-400" />
                </div>
                <div className="text-2xl lg:text-3xl font-black text-white mb-1">{value}</div>
                <div className="text-xs text-white/50 leading-snug">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
