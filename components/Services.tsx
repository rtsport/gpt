'use client'

import { motion } from 'framer-motion'
import { Monitor, Layers, Volume2, Lightbulb, Tent, Tablet } from 'lucide-react'

const SERVICES = [
  {
    icon: Monitor,
    title: 'LED-экраны',
    desc: 'Аренда светодиодных экранов любого разрешения — от камерных конференций до масштабных сценических инсталляций. Форматы P2.5, P3.91, P4.81.',
    tags: ['P2.5 Indoor', 'P3.91 Indoor/Outdoor', 'P4.81 Outdoor'],
    gradient: 'from-teal-600/20 to-teal-800/10',
    iconBg: 'bg-teal-600',
  },
  {
    icon: Layers,
    title: 'Сцены и подиумы',
    desc: 'Модульные алюминиевые сцены, фермовые конструкции (truss), подиумы под любые конфигурации залов и площадок.',
    tags: ['Модульные сцены', 'Truss-фермы', 'Подиумы'],
    gradient: 'from-blue-600/20 to-blue-900/10',
    iconBg: 'bg-blue-600',
  },
  {
    icon: Volume2,
    title: 'Звуковое оборудование',
    desc: 'Профессиональные line array системы, сабвуферы, мониторы, беспроводные микрофоны. Уровень L-Acoustics, d&b audiotechnik, ADMARK.',
    tags: ['Line Array', 'Мониторы', 'Беспроводные микрофоны'],
    gradient: 'from-violet-600/20 to-violet-900/10',
    iconBg: 'bg-violet-600',
  },
  {
    icon: Lightbulb,
    title: 'Световое оборудование',
    desc: 'Moving heads, прожекторы заливки, строб-системы, лазерные установки, дым-машины, LED-бары. Базовый, средний и премиум райдеры.',
    tags: ['Moving Heads', 'Лазеры', 'Дым-машины'],
    gradient: 'from-amber-600/20 to-amber-900/10',
    iconBg: 'bg-amber-500',
  },
  {
    icon: Tent,
    title: 'Шатры и тенты',
    desc: 'Мобильные шатровые конструкции для outdoor-мероприятий. Защита от осадков, боковые секции, различные площади от 50 до 2000 м².',
    tags: ['Outdoor', 'Боковые секции', 'IP-защита'],
    gradient: 'from-emerald-600/20 to-emerald-900/10',
    iconBg: 'bg-emerald-600',
  },
  {
    icon: Tablet,
    title: 'LED-постеры',
    desc: 'Мобильные стойки с яркими LED-дисплеями для digital signage, навигации и брендирования на мероприятии.',
    tags: ['Digital Signage', 'Мобильные', 'Яркость 1000+ нит'],
    gradient: 'from-rose-600/20 to-rose-900/10',
    iconBg: 'bg-rose-600',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
}

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-teal-600/15 border border-teal-500/25 rounded-full px-4 py-1.5 text-sm text-teal-400 font-medium mb-4">
            Наши услуги
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
            Полный арсенал для вашего мероприятия
          </h2>
          <p className="text-white/50 max-w-xl mx-auto leading-relaxed">
            Собственный парк оборудования, профессиональная команда инженеров,
            монтаж и техническая поддержка в день мероприятия.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className={`group relative bg-gradient-to-br ${service.gradient} border border-white/8 rounded-2xl p-6 hover:border-white/15 transition-all duration-300 overflow-hidden`}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.02] transition-colors duration-300 rounded-2xl" />

                <div
                  className={`w-11 h-11 ${service.iconBg} rounded-xl flex items-center justify-center mb-5 shadow-lg`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>

                <h3 className="text-lg font-bold text-white mb-3">{service.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed mb-4">{service.desc}</p>

                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-white/8 text-white/50 rounded-full border border-white/8"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
          >
            Рассчитать стоимость аренды
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
