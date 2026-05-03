'use client'

import { motion } from 'framer-motion'
import {
  Presentation,
  BarChart3,
  User,
  Building2,
  Music2,
  Heart,
  Trophy,
  Package,
} from 'lucide-react'

const EVENT_TYPES = [
  {
    icon: Presentation,
    label: 'Конференции',
    desc: 'Бизнес-форумы, отраслевые съезды',
    color: 'teal',
  },
  {
    icon: BarChart3,
    label: 'Выставки',
    desc: 'Экспозиции, стенды, промо-зоны',
    color: 'blue',
  },
  {
    icon: User,
    label: 'Частные события',
    desc: 'Юбилеи, семейные торжества',
    color: 'purple',
  },
  {
    icon: Building2,
    label: 'Корпоративы',
    desc: 'Тимбилдинги, гала-ужины',
    color: 'indigo',
  },
  {
    icon: Music2,
    label: 'Концерты',
    desc: 'Сценические шоу, фестивали',
    color: 'rose',
  },
  {
    icon: Heart,
    label: 'Свадьбы',
    desc: 'Премиальное оформление торжеств',
    color: 'pink',
  },
  {
    icon: Trophy,
    label: 'Спортивные события',
    desc: 'Турниры, соревнования, награждения',
    color: 'amber',
  },
  {
    icon: Package,
    label: 'Презентации',
    desc: 'Запуск продуктов, пресс-конференции',
    color: 'emerald',
  },
]

const COLOR_MAP: Record<string, string> = {
  teal: 'bg-teal-600/20 border-teal-500/25 text-teal-400',
  blue: 'bg-blue-600/20 border-blue-500/25 text-blue-400',
  purple: 'bg-purple-600/20 border-purple-500/25 text-purple-400',
  indigo: 'bg-indigo-600/20 border-indigo-500/25 text-indigo-400',
  rose: 'bg-rose-600/20 border-rose-500/25 text-rose-400',
  pink: 'bg-pink-600/20 border-pink-500/25 text-pink-400',
  amber: 'bg-amber-600/20 border-amber-500/25 text-amber-400',
  emerald: 'bg-emerald-600/20 border-emerald-500/25 text-emerald-400',
}

const ICON_BG: Record<string, string> = {
  teal: 'bg-teal-600',
  blue: 'bg-blue-600',
  purple: 'bg-purple-600',
  indigo: 'bg-indigo-600',
  rose: 'bg-rose-600',
  pink: 'bg-pink-600',
  amber: 'bg-amber-500',
  emerald: 'bg-emerald-600',
}

export default function EventTypes() {
  return (
    <section id="events" className="py-20 lg:py-24 relative overflow-hidden">
      {/* Subtle bg accent */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal-900/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-600/15 border border-teal-500/25 rounded-full px-4 py-1.5 text-sm text-teal-400 font-medium mb-4">
            Типы мероприятий
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
            Оборудуем события любого масштаба
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            От камерной презентации на 50 человек до open-air концерта на 10 000 гостей.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
          {EVENT_TYPES.map((event, i) => {
            const Icon = event.icon
            return (
              <motion.div
                key={event.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`group flex flex-col items-center text-center p-5 rounded-2xl border bg-white/[0.03] hover:bg-white/[0.06] border-white/8 hover:border-white/15 transition-all duration-300 cursor-default`}
              >
                <div
                  className={`w-12 h-12 ${ICON_BG[event.color]} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-white text-sm mb-1">{event.label}</h3>
                <p className="text-xs text-white/45 leading-snug">{event.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
