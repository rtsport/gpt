'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle } from 'lucide-react'
import type { CalculatorState } from '@/components/calculator/types'
import { EVENT_TYPE_LABELS } from '@/lib/pricing'

const contactSchema = z.object({
  name: z.string().min(2, 'Введите имя (минимум 2 символа)'),
  phone: z
    .string()
    .min(9, 'Введите корректный номер телефона')
    .regex(/^[\+\d\s\-\(\)]+$/, 'Некорректный формат номера'),
  email: z.string().email('Введите корректный email').or(z.literal('')),
  eventType: z.string().optional(),
  eventDate: z.string().optional(),
  message: z.string().optional(),
})

type ContactFormData = z.infer<typeof contactSchema>

const CONTACT_INFO = [
  {
    icon: Phone,
    label: 'Телефон',
    value: '+996 700 000 000',
    href: 'tel:+996700000000',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+996 700 000 000',
    href: 'https://wa.me/996700000000',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@arailed.kg',
    href: 'mailto:info@arailed.kg',
  },
  {
    icon: MapPin,
    label: 'Адрес',
    value: 'г. Бишкек, ул. Манаса 40, офис 201',
    href: '#',
  },
]

interface ContactProps {
  prefillData?: CalculatorState | null
  onClose?: () => void
}

export default function Contact({ prefillData, onClose }: ContactProps) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  useEffect(() => {
    if (prefillData?.eventType) {
      setValue(
        'eventType',
        EVENT_TYPE_LABELS[prefillData.eventType as keyof typeof EVENT_TYPE_LABELS] ?? '',
      )
      setValue(
        'message',
        `Расчёт из калькулятора:\n` +
          `- Тип: ${EVENT_TYPE_LABELS[prefillData.eventType as keyof typeof EVENT_TYPE_LABELS]}\n` +
          `- Формат: ${prefillData.location === 'indoor' ? 'Indoor' : 'Outdoor'}\n` +
          `- Гостей: ${prefillData.guestCount}\n` +
          `- Дней: ${prefillData.days}`,
      )
    }
  }, [prefillData, setValue])

  const onSubmit = async (data: ContactFormData) => {
    // In production, send to FORM_HANDLER_URL from env
    await new Promise((resolve) => setTimeout(resolve, 1200))
    console.log('Form data:', data)
  }

  if (isSubmitSuccessful) {
    return (
      <section id="contact" className="py-20 lg:py-28">
        <div className="container mx-auto px-4 max-w-lg text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-20 h-20 bg-teal-600/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-teal-400" />
            </div>
            <h3 className="text-2xl font-black text-white">Заявка отправлена!</h3>
            <p className="text-white/60">
              Мы свяжемся с вами в течение одного рабочего часа. Спасибо!
            </p>
            <button
              type="button"
              onClick={() => {
                reset()
                onClose?.()
              }}
              className="mt-4 text-teal-400 hover:text-teal-300 font-medium transition-colors"
            >
              Отправить ещё одну заявку
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-900/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-teal-600/15 border border-teal-500/25 rounded-full px-4 py-1.5 text-sm text-teal-400 font-medium mb-4">
            Контакты
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
            Давайте обсудим ваш проект
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Оставьте заявку — мы перезвоним в течение часа и подготовим коммерческое предложение
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-start gap-4 p-4 bg-white/5 border border-white/8 rounded-xl hover:border-white/15 transition-all group"
              >
                <div className="w-10 h-10 bg-teal-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600/30 transition-colors">
                  <Icon className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-0.5">{label}</div>
                  <div className="text-sm font-medium text-white">{value}</div>
                </div>
              </a>
            ))}

            {/* Map placeholder */}
            <div
              className="h-48 bg-white/5 border border-white/8 rounded-xl flex items-center justify-center relative overflow-hidden"
              aria-label="Карта расположения офиса"
            >
              <div className="absolute inset-0 opacity-20">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(13,148,136,0.3) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(13,148,136,0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: '30px 30px',
                  }}
                />
              </div>
              <div className="relative text-center">
                <MapPin className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                <p className="text-xs text-white/40">Бишкек, ул. Манаса 40</p>
                <p className="text-xs text-teal-500 mt-1">
                  {/* 2GIS map embed can be added here */}
                  Карта 2GIS
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 lg:p-8 space-y-5"
              noValidate
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-white/60 mb-2"
                  >
                    Ваше имя <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Иван Иванов"
                    {...register('name')}
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-rose-500/50 focus:ring-rose-500/30'
                        : 'border-white/10 focus:ring-teal-500/40 focus:border-teal-500/40'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-400 mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-white/60 mb-2"
                  >
                    Телефон <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+996 700 000 000"
                    {...register('phone')}
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 transition-all ${
                      errors.phone
                        ? 'border-rose-500/50 focus:ring-rose-500/30'
                        : 'border-white/10 focus:ring-teal-500/40 focus:border-teal-500/40'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-rose-400 mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-white/60 mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="ivan@company.kg"
                  {...register('email')}
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 transition-all ${
                    errors.email
                      ? 'border-rose-500/50 focus:ring-rose-500/30'
                      : 'border-white/10 focus:ring-teal-500/40 focus:border-teal-500/40'
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-rose-400 mt-1">{errors.email.message}</p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-event-type"
                    className="block text-xs font-medium text-white/60 mb-2"
                  >
                    Тип мероприятия
                  </label>
                  <input
                    id="contact-event-type"
                    type="text"
                    placeholder="Конференция, концерт..."
                    {...register('eventType')}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500/40 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-event-date"
                    className="block text-xs font-medium text-white/60 mb-2"
                  >
                    Дата мероприятия
                  </label>
                  <input
                    id="contact-event-date"
                    type="date"
                    {...register('eventDate')}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500/40 transition-all [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-white/60 mb-2"
                >
                  Сообщение / техническое задание
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Расскажите о вашем мероприятии: площадка, количество гостей, пожелания по оборудованию..."
                  {...register('message')}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500/40 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Отправляем...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Отправить заявку
                  </>
                )}
              </button>

              <p className="text-xs text-white/30 text-center">
                Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
