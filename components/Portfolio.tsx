'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Monitor, Volume2, Layers, Lightbulb } from 'lucide-react'

const PROJECTS = [
  {
    title: 'IT-форум Бишкек 2023',
    client: 'Министерство цифрового развития КР',
    type: 'Конференция',
    equipment: ['LED P3.91 · 40 м²', 'Звук 500+', 'Свет средний'],
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80&auto=format&fit=crop',
    tag: 'Государственный',
    tagColor: 'bg-blue-600/30 text-blue-300 border-blue-500/30',
  },
  {
    title: 'Корпоратив Samsung KG',
    client: 'Samsung Electronics Центральная Азия',
    type: 'Корпоратив',
    equipment: ['LED P2.5 · 24 м²', 'Свет премиум', 'LED-постеры × 6'],
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80&auto=format&fit=crop',
    tag: 'Корпоративный',
    tagColor: 'bg-teal-600/30 text-teal-300 border-teal-500/30',
  },
  {
    title: 'Open Air Festival «Лето на Иссык-Куле»',
    client: 'Eventpro.kg',
    type: 'Концерт',
    equipment: ['LED P4.81 · 80 м²', 'Звук 2000+', 'Сцена 200 м²', 'Шатры 1500 м²'],
    image:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80&auto=format&fit=crop',
    tag: 'Концерт',
    tagColor: 'bg-rose-600/30 text-rose-300 border-rose-500/30',
  },
  {
    title: 'Выставка строительных технологий',
    client: 'BuildExpo Bishkek',
    type: 'Выставка',
    equipment: ['LED P3.91 · 60 м²', 'LED-постеры × 12', 'Свет базовый'],
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80&auto=format&fit=crop',
    tag: 'Выставка',
    tagColor: 'bg-amber-600/30 text-amber-300 border-amber-500/30',
  },
  {
    title: 'Свадьба в шатре · Аламедин',
    client: 'Частный заказ',
    type: 'Свадьба',
    equipment: ['LED P2.5 · 16 м²', 'Звук 300', 'Свет средний', 'Шатёр 400 м²'],
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80&auto=format&fit=crop',
    tag: 'Свадьба',
    tagColor: 'bg-pink-600/30 text-pink-300 border-pink-500/30',
  },
  {
    title: 'Презентация BMW 7 Series',
    client: 'AutoHouse Bishkek',
    type: 'Презентация продукта',
    equipment: ['LED P2.5 · 30 м²', 'Свет премиум', 'LED-постеры × 4'],
    image:
      'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600&q=80&auto=format&fit=crop',
    tag: 'Презентация',
    tagColor: 'bg-purple-600/30 text-purple-300 border-purple-500/30',
  },
  {
    title: 'ЧМ по борьбе · Бишкек',
    client: 'Национальная федерация борьбы КР',
    type: 'Спортивное событие',
    equipment: ['LED P3.91 · 50 м²', 'Звук 1000+', 'Свет средний'],
    image:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80&auto=format&fit=crop',
    tag: 'Спорт',
    tagColor: 'bg-emerald-600/30 text-emerald-300 border-emerald-500/30',
  },
  {
    title: 'EXPO Dubai — стенд ARAILED TRADING',
    client: 'ARAILED TRADING FZCO',
    type: 'Международная выставка',
    equipment: ['LED P2.5 · 45 м²', 'Свет премиум', 'LED-постеры × 8'],
    image:
      'https://images.unsplash.com/photo-1526307616774-60d0098f7642?w=600&q=80&auto=format&fit=crop',
    tag: 'Международный',
    tagColor: 'bg-indigo-600/30 text-indigo-300 border-indigo-500/30',
  },
]

const EQUIPMENT_ICONS: Record<string, React.ElementType> = {
  LED: Monitor,
  Звук: Volume2,
  Сцена: Layers,
  Свет: Lightbulb,
}

function getEquipmentIcon(eq: string) {
  for (const [key, Icon] of Object.entries(EQUIPMENT_ICONS)) {
    if (eq.includes(key)) return Icon
  }
  return Monitor
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-teal-600/15 border border-teal-500/25 rounded-full px-4 py-1.5 text-sm text-teal-400 font-medium mb-4">
            Портфолио
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
            Выбранные проекты
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Более 1 000 реализованных мероприятий — от Бишкека до Дубая
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group relative bg-white/5 border border-white/8 rounded-2xl overflow-hidden hover:border-white/15 transition-all duration-300"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080e1a] via-[#080e1a]/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full border ${project.tagColor}`}
                  >
                    {project.tag}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-white text-sm mb-1 leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-white/40 mb-3">{project.client}</p>

                <div className="flex flex-col gap-1">
                  {project.equipment.map((eq) => {
                    const Icon = getEquipmentIcon(eq)
                    return (
                      <div key={eq} className="flex items-center gap-1.5">
                        <Icon className="w-3 h-3 text-teal-500 flex-shrink-0" />
                        <span className="text-xs text-white/50">{eq}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-6 py-3 rounded-xl transition-all duration-200"
          >
            Обсудить ваш проект
          </a>
        </div>
      </div>
    </section>
  )
}
