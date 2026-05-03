'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const FAQ_ITEMS = [
  {
    q: 'Какое минимальное время аренды оборудования?',
    a: 'Минимальная аренда — 1 день. Для длительных мероприятий (от 3 дней) предоставляем скидку до 15%. Условия обговариваются индивидуально в зависимости от объёма заказа.',
  },
  {
    q: 'Включён ли монтаж и демонтаж в стоимость?',
    a: 'Монтаж и демонтаж рассчитываются отдельно — обычно 20% от стоимости оборудования. Наша команда устанавливает всё «под ключ»: от разгрузки техники до финального техтеста перед началом мероприятия.',
  },
  {
    q: 'Работаете ли вы за пределами Бишкека?',
    a: 'Да, мы реализуем проекты по всему Кыргызстану, а также в Казахстане и ОАЭ. Стоимость логистики рассчитывается отдельно в зависимости от направления и объёма оборудования.',
  },
  {
    q: 'За сколько дней нужно бронировать оборудование?',
    a: 'Рекомендуем бронировать минимум за 7–14 дней. На крупные мероприятия (от 1000 человек, сложный свет/звук) — минимум за 30 дней. Это позволяет нам обеспечить наличие нужной техники и провести предварительное техническое совещание.',
  },
  {
    q: 'Какую предоплату вы требуете?',
    a: 'Стандартные условия: 50% при подписании договора, остаток — за день до мероприятия. Для постоянных клиентов условия гибкие — возможна оплата по факту или расчёт в течение 5 банковских дней после мероприятия.',
  },
  {
    q: 'Что входит в комплект LED-экрана?',
    a: 'В комплект входит всё необходимое: модули экрана, контроллер сигнала, медиасервер, кабельная инфраструктура, несущая конструкция, оператор на время мероприятия и техническая поддержка на весь период аренды.',
  },
  {
    q: 'Можно ли арендовать оборудование без оператора?',
    a: 'Звуковое и световое оборудование предоставляется только с нашим инженером — это требование безопасности и гарантия качества. LED-экраны также сдаются с оператором: это условие для сохранности дорогостоящего оборудования и стабильной работы во время шоу.',
  },
  {
    q: 'Какие способы оплаты вы принимаете?',
    a: 'Принимаем безналичный расчёт по договору (для юридических лиц), банковский перевод, оплату картой. Работаем как с НДС, так и без НДС. Для государственных структур выставляем все необходимые закрывающие документы.',
  },
  {
    q: 'Что произойдёт при плохой погоде на outdoor-мероприятии?',
    a: 'Наше outdoor-оборудование сертифицировано по стандарту защиты IP65, что обеспечивает работу в условиях дождя и пыли. При экстремальных погодных условиях (ураган, сильный ливень) по договорённости мероприятие переносится — в договоре прописаны чёткие условия форс-мажора и порядок переноса дат.',
  },
  {
    q: 'Можете ли вы помочь с разработкой контента для LED-экранов?',
    a: 'Да, у нас есть собственная команда дизайнеров и motion-художников. Мы создаём анимационные заставки, видео-интро, интерактивный контент, брендированные трансляции и графику для LED-экранов. Контент-пакет рассчитывается отдельно по техническому заданию.',
  },
]

function FAQItem({ item, index }: { item: (typeof FAQ_ITEMS)[number]; index: number }) {
  const [open, setOpen] = useState(false)
  const id = `faq-${index}`

  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all duration-200 ${
        open ? 'border-teal-500/40 bg-teal-600/5' : 'border-white/8 bg-white/[0.025]'
      }`}
    >
      <button
        type="button"
        id={`${id}-trigger`}
        aria-expanded={open}
        aria-controls={`${id}-content`}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-inset"
      >
        <span className="font-semibold text-white text-sm leading-snug pr-2">{item.q}</span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-200 mt-0.5 ${
            open ? 'bg-teal-600 text-white' : 'bg-white/10 text-white/50'
          }`}
          aria-hidden="true"
        >
          {open ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={`${id}-content`}
            role="region"
            aria-labelledby={`${id}-trigger`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-0">
              <div className="h-px bg-white/8 mb-4" />
              <p className="text-sm text-white/60 leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-600/15 border border-teal-500/25 rounded-full px-4 py-1.5 text-sm text-teal-400 font-medium mb-4">
            Частые вопросы
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
            Всё, что вы хотели спросить
          </h2>
          <p className="text-white/50">
            Остались вопросы? Напишите нам — ответим в течение часа.
          </p>
        </div>

        <div
          className="space-y-3"
          role="list"
          aria-label="Часто задаваемые вопросы"
        >
          {FAQ_ITEMS.map((item, i) => (
            <div key={i} role="listitem">
              <FAQItem item={item} index={i} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-white/40 text-sm mb-4">Не нашли ответ на свой вопрос?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
          >
            Задать вопрос
          </a>
        </div>
      </div>
    </section>
  )
}
