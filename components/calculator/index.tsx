'use client'

import { useReducer, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight,
  ChevronLeft,
  Monitor,
  Volume2,
  Lightbulb,
  Tent,
  Layers,
  Tablet,
  Truck,
  Check,
  FileText,
} from 'lucide-react'
import {
  EVENT_TYPE_LABELS,
  LED_TYPE_LABELS,
  LIGHT_LEVEL_LABELS,
  ORG_TYPE_LABELS,
  SOUND_CAPACITY_LABELS,
  calculatePrice,
  type EventType,
  type LedType,
  type LightLevel,
  type OrgType,
  type SoundCapacity,
} from '@/lib/pricing'
import { formatPrice } from '@/lib/utils'
import { initialState, calculatorReducer } from './reducer'
import type { CalculatorState } from './types'

const GUEST_STEPS = [50, 100, 300, 500, 1000, 2000, 5000]

function AnimatedPrice({ value }: { value: number }) {
  const [display, setDisplay] = useState(value)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const start = display
    const end = value
    const duration = 600
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(start + (end - start) * eased))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return <>{formatPrice(display)}</>
}

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-8" aria-label="Шаг калькулятора">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
              i + 1 < current
                ? 'bg-teal-600 text-white'
                : i + 1 === current
                ? 'bg-teal-500 text-white ring-4 ring-teal-500/30'
                : 'bg-white/10 text-white/40'
            }`}
            aria-current={i + 1 === current ? 'step' : undefined}
          >
            {i + 1 < current ? <Check className="w-4 h-4" /> : i + 1}
          </div>
          {i < total - 1 && (
            <div
              className={`w-12 h-0.5 mx-1 transition-all duration-300 ${
                i + 1 < current ? 'bg-teal-600' : 'bg-white/10'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}

function Step1({ state, dispatch }: StepProps) {
  const eventTypes = Object.entries(EVENT_TYPE_LABELS) as [EventType, string][]

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-white/70 mb-3">
          Тип мероприятия
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {eventTypes.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => dispatch({ type: 'SET_EVENT_TYPE', payload: key })}
              className={`px-3 py-2.5 rounded-lg text-sm font-medium border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                state.eventType === key
                  ? 'bg-teal-600 border-teal-500 text-white'
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-white/70 mb-3">
          Формат проведения
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { value: 'indoor', label: 'Indoor', desc: 'В помещении' },
              { value: 'outdoor', label: 'Outdoor', desc: 'На улице (+20%)' },
            ] as const
          ).map(({ value, label, desc }) => (
            <button
              key={value}
              type="button"
              onClick={() => dispatch({ type: 'SET_LOCATION', payload: value })}
              className={`p-4 rounded-xl border-2 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                state.location === value
                  ? 'bg-teal-600/20 border-teal-500 text-white'
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
              }`}
            >
              <div className="font-semibold text-base">{label}</div>
              <div className="text-xs mt-1 opacity-70">{desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Step2({ state, dispatch }: StepProps) {
  const guestIndex = GUEST_STEPS.indexOf(state.guestCount)
  const currentIndex = guestIndex === -1 ? 1 : guestIndex

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">
          Количество гостей:{' '}
          <span className="text-teal-400 font-bold">
            {state.guestCount >= 5000 ? '5 000+' : state.guestCount.toLocaleString('ru-RU')}
          </span>
        </label>
        <div className="relative mt-4 px-1">
          <input
            type="range"
            min={0}
            max={GUEST_STEPS.length - 1}
            step={1}
            value={currentIndex}
            onChange={(e) =>
              dispatch({
                type: 'SET_GUEST_COUNT',
                payload: GUEST_STEPS[Number(e.target.value)],
              })
            }
            className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-teal-500"
            aria-label="Количество гостей"
          />
          <div className="flex justify-between mt-2 text-xs text-white/40">
            {GUEST_STEPS.map((v) => (
              <span key={v}>{v >= 5000 ? '5000+' : v}</span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-white/70 mb-3">
          Тип организации
        </label>
        <div className="grid grid-cols-2 gap-2">
          {(Object.entries(ORG_TYPE_LABELS) as [OrgType, string][]).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => dispatch({ type: 'SET_ORG_TYPE', payload: key })}
              className={`px-3 py-2.5 rounded-lg text-sm font-medium border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                state.orgType === key
                  ? 'bg-teal-600 border-teal-500 text-white'
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">
          Количество дней: <span className="text-teal-400 font-bold">{state.days}</span>
        </label>
        <div className="flex items-center gap-3 mt-2">
          <button
            type="button"
            onClick={() => dispatch({ type: 'SET_DAYS', payload: state.days - 1 })}
            disabled={state.days <= 1}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center text-white font-bold transition-colors"
            aria-label="Уменьшить на 1 день"
          >
            −
          </button>
          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-500 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((state.days / 14) * 100, 100)}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: 'SET_DAYS', payload: state.days + 1 })}
            disabled={state.days >= 30}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center text-white font-bold transition-colors"
            aria-label="Увеличить на 1 день"
          >
            +
          </button>
        </div>
        {state.days >= 3 && (
          <p className="text-xs text-teal-400 mt-2">
            При аренде от 3 дней — скидка до 15% (обсуждается индивидуально)
          </p>
        )}
      </div>
    </div>
  )
}

const EQUIPMENT_ITEMS = [
  {
    key: 'led',
    icon: Monitor,
    label: 'LED-экран',
    desc: 'Для сцен, конференций, наружной рекламы',
  },
  {
    key: 'stage',
    icon: Layers,
    label: 'Подиум / Сцена',
    desc: 'Модульные конструкции, фермы (truss)',
  },
  {
    key: 'sound',
    icon: Volume2,
    label: 'Звуковое оборудование',
    desc: 'Line arrays, мониторы, микрофоны',
  },
  {
    key: 'light',
    icon: Lightbulb,
    label: 'Световое оборудование',
    desc: 'Moving heads, заливка, лазеры',
  },
  { key: 'tent', icon: Tent, label: 'Шатры / Тенты', desc: 'Для outdoor-мероприятий' },
  {
    key: 'ledPoster',
    icon: Tablet,
    label: 'LED-постеры',
    desc: 'Мобильные digital signage стойки',
  },
] as const

type EquipmentKey = (typeof EQUIPMENT_ITEMS)[number]['key']

function Step3({ state, dispatch }: StepProps) {
  const isEnabled = (key: EquipmentKey): boolean => {
    return state[key].enabled
  }

  const toggleMap: Record<EquipmentKey, () => void> = {
    led: () => dispatch({ type: 'TOGGLE_LED' }),
    stage: () => dispatch({ type: 'TOGGLE_STAGE' }),
    sound: () => dispatch({ type: 'TOGGLE_SOUND' }),
    light: () => dispatch({ type: 'TOGGLE_LIGHT' }),
    tent: () => dispatch({ type: 'TOGGLE_TENT' }),
    ledPoster: () => dispatch({ type: 'TOGGLE_LED_POSTER' }),
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-white/50">
        Выберите нужное оборудование и настройте параметры
      </p>

      {EQUIPMENT_ITEMS.map(({ key, icon: Icon, label, desc }) => (
        <div
          key={key}
          className={`rounded-xl border transition-all duration-200 overflow-hidden ${
            isEnabled(key)
              ? 'border-teal-500/50 bg-teal-600/10'
              : 'border-white/10 bg-white/5'
          }`}
        >
          <button
            type="button"
            onClick={toggleMap[key]}
            className="w-full flex items-center gap-3 p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-inset"
            aria-expanded={isEnabled(key)}
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                isEnabled(key) ? 'bg-teal-600 text-white' : 'bg-white/10 text-white/50'
              }`}
            >
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-white text-sm">{label}</div>
              <div className="text-xs text-white/50 mt-0.5">{desc}</div>
            </div>
            <div
              className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 transition-all ${
                isEnabled(key) ? 'bg-teal-500 border-teal-500' : 'border-white/30'
              }`}
            >
              {isEnabled(key) && <Check className="w-3 h-3 text-white" />}
            </div>
          </button>

          <AnimatePresence>
            {isEnabled(key) && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-0 border-t border-white/10">
                  <EquipmentConfig equipmentKey={key} state={state} dispatch={dispatch} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}

      <div className="flex items-center gap-3 p-4 rounded-xl border border-white/10 bg-white/5">
        <button
          type="button"
          onClick={() => dispatch({ type: 'SET_INCLUDE_DELIVERY', payload: !state.includeDelivery })}
          className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
            state.includeDelivery ? 'bg-teal-500 border-teal-500' : 'border-white/30'
          }`}
          aria-checked={state.includeDelivery}
          role="checkbox"
        >
          {state.includeDelivery && <Check className="w-3 h-3 text-white" />}
        </button>
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-white/50" />
          <div>
            <div className="text-sm font-medium text-white">Доставка по Бишкеку</div>
            <div className="text-xs text-white/50">+15 000 сом</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function EquipmentConfig({
  equipmentKey,
  state,
  dispatch,
}: {
  equipmentKey: EquipmentKey
  state: CalculatorState
  dispatch: StepProps['dispatch']
}) {
  switch (equipmentKey) {
    case 'led':
      return (
        <div className="space-y-3 pt-3">
          <div>
            <label className="text-xs text-white/50 mb-2 block">Тип панели</label>
            <div className="grid grid-cols-1 gap-1.5">
              {(Object.entries(LED_TYPE_LABELS) as [LedType, string][]).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => dispatch({ type: 'SET_LED_TYPE', payload: k })}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    state.led.type === k
                      ? 'bg-teal-600 border-teal-500 text-white'
                      : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-2 block">
              Площадь: <span className="text-teal-400">{state.led.area} м²</span>
            </label>
            <input
              type="range"
              min={4}
              max={200}
              step={1}
              value={state.led.area}
              onChange={(e) =>
                dispatch({ type: 'SET_LED_AREA', payload: Number(e.target.value) })
              }
              className="w-full accent-teal-500"
              aria-label="Площадь LED-экрана"
            />
            <div className="flex justify-between text-xs text-white/30 mt-1">
              <span>4 м²</span>
              <span>200 м²</span>
            </div>
          </div>
        </div>
      )

    case 'stage':
      return (
        <div className="pt-3">
          <label className="text-xs text-white/50 mb-2 block">
            Площадь: <span className="text-teal-400">{state.stage.area} м²</span>
          </label>
          <input
            type="range"
            min={4}
            max={500}
            step={4}
            value={state.stage.area}
            onChange={(e) =>
              dispatch({ type: 'SET_STAGE_AREA', payload: Number(e.target.value) })
            }
            className="w-full accent-teal-500"
            aria-label="Площадь сцены"
          />
          <div className="flex justify-between text-xs text-white/30 mt-1">
            <span>4 м²</span>
            <span>500 м²</span>
          </div>
        </div>
      )

    case 'sound':
      return (
        <div className="pt-3">
          <label className="text-xs text-white/50 mb-2 block">Мощность по аудитории</label>
          <div className="grid grid-cols-2 gap-1.5">
            {(Object.entries(SOUND_CAPACITY_LABELS) as [SoundCapacity, string][]).map(
              ([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => dispatch({ type: 'SET_SOUND_CAPACITY', payload: k })}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    state.sound.capacity === k
                      ? 'bg-teal-600 border-teal-500 text-white'
                      : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  {label}
                </button>
              ),
            )}
          </div>
        </div>
      )

    case 'light':
      return (
        <div className="pt-3">
          <label className="text-xs text-white/50 mb-2 block">Уровень светового райдера</label>
          <div className="grid grid-cols-3 gap-1.5">
            {(Object.entries(LIGHT_LEVEL_LABELS) as [LightLevel, string][]).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => dispatch({ type: 'SET_LIGHT_LEVEL', payload: k })}
                className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  state.light.level === k
                    ? 'bg-teal-600 border-teal-500 text-white'
                    : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )

    case 'tent':
      return (
        <div className="pt-3">
          <label className="text-xs text-white/50 mb-2 block">
            Площадь: <span className="text-teal-400">{state.tent.area} м²</span>
          </label>
          <input
            type="range"
            min={25}
            max={2000}
            step={25}
            value={state.tent.area}
            onChange={(e) =>
              dispatch({ type: 'SET_TENT_AREA', payload: Number(e.target.value) })
            }
            className="w-full accent-teal-500"
            aria-label="Площадь шатров"
          />
          <div className="flex justify-between text-xs text-white/30 mt-1">
            <span>25 м²</span>
            <span>2000 м²</span>
          </div>
        </div>
      )

    case 'ledPoster':
      return (
        <div className="pt-3">
          <label className="text-xs text-white/50 mb-2 block">
            Количество: <span className="text-teal-400">{state.ledPoster.count} шт.</span>
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: 'SET_LED_POSTER_COUNT',
                  payload: state.ledPoster.count - 1,
                })
              }
              disabled={state.ledPoster.count <= 1}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center text-white font-bold"
            >
              −
            </button>
            <span className="text-teal-400 font-bold text-xl w-8 text-center">
              {state.ledPoster.count}
            </span>
            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: 'SET_LED_POSTER_COUNT',
                  payload: state.ledPoster.count + 1,
                })
              }
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold"
            >
              +
            </button>
          </div>
        </div>
      )

    default:
      return null
  }
}

function Step4({
  state,
  onOpenContact,
}: {
  state: CalculatorState
  onOpenContact: (data: CalculatorState) => void
}) {
  const breakdown = calculatePrice(state)

  return (
    <div className="space-y-6">
      <div className="text-center py-4">
        <div className="text-sm text-white/50 mb-1">Ориентировочная стоимость</div>
        <div className="text-5xl font-black text-teal-400 tabular-nums tracking-tight">
          <AnimatedPrice value={breakdown.total} />
        </div>
        <div className="text-lg text-white/60 mt-1">сом</div>
        {state.days > 1 && (
          <div className="text-sm text-white/40 mt-1">
            за {state.days} дня / ~{formatPrice(Math.round(breakdown.total / state.days))} сом/день
          </div>
        )}
      </div>

      {breakdown.items.length > 0 ? (
        <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10">
            <h3 className="text-sm font-semibold text-white">Детализация</h3>
          </div>
          <div className="divide-y divide-white/5">
            {breakdown.items.map((item, i) => (
              <div key={i} className="px-4 py-3 flex justify-between items-start gap-4">
                <div>
                  <div className="text-sm text-white">{item.name}</div>
                  {item.quantity && (
                    <div className="text-xs text-white/40 mt-0.5">{item.quantity}</div>
                  )}
                </div>
                <div className="text-sm font-medium text-teal-400 whitespace-nowrap">
                  {formatPrice(item.total)} ₸
                </div>
              </div>
            ))}

            <div className="px-4 py-3 flex justify-between items-center bg-white/5">
              <span className="text-sm text-white/60">Монтаж / демонтаж (20%)</span>
              <span className="text-sm text-white/60">
                {formatPrice(breakdown.assemblyTotal)} ₸
              </span>
            </div>

            {breakdown.deliveryTotal > 0 && (
              <div className="px-4 py-3 flex justify-between items-center">
                <span className="text-sm text-white/60">Доставка по Бишкеку</span>
                <span className="text-sm text-white/60">
                  {formatPrice(breakdown.deliveryTotal)} ₸
                </span>
              </div>
            )}

            {breakdown.outdoorSurcharge > 0 && (
              <div className="px-4 py-3 flex justify-between items-center">
                <span className="text-sm text-yellow-400/80">Надбавка outdoor (+20%)</span>
                <span className="text-sm text-yellow-400/80">
                  +{formatPrice(breakdown.outdoorSurcharge)} ₸
                </span>
              </div>
            )}

            {breakdown.orgAdjustment !== 0 && (
              <div className="px-4 py-3 flex justify-between items-center">
                <span
                  className={`text-sm ${
                    breakdown.orgAdjustment > 0 ? 'text-orange-400/80' : 'text-green-400/80'
                  }`}
                >
                  {breakdown.orgAdjustment > 0 ? 'Надбавка' : 'Скидка'}{' '}
                  {ORG_TYPE_LABELS[state.orgType]}
                </span>
                <span
                  className={`text-sm font-medium ${
                    breakdown.orgAdjustment > 0 ? 'text-orange-400/80' : 'text-green-400/80'
                  }`}
                >
                  {breakdown.orgAdjustment > 0 ? '+' : ''}
                  {formatPrice(breakdown.orgAdjustment)} ₸
                </span>
              </div>
            )}

            <div className="px-4 py-4 flex justify-between items-center bg-teal-600/10 border-t border-teal-500/20">
              <span className="font-semibold text-white">Итого</span>
              <span className="font-black text-teal-400 text-lg">
                {formatPrice(breakdown.total)} сом
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-white/40 text-sm">
          Выберите оборудование на шаге 3, чтобы увидеть смету
        </div>
      )}

      <p className="text-xs text-white/40 text-center leading-relaxed">
        Стоимость ориентировочная. Финальное предложение формируется после уточнения деталей
        — габаритов, технического задания и логистики.
      </p>

      <button
        type="button"
        onClick={() => onOpenContact(state)}
        className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold py-4 rounded-xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
      >
        <FileText className="w-5 h-5" />
        Получить точное КП
      </button>
    </div>
  )
}

interface StepProps {
  state: CalculatorState
  dispatch: React.Dispatch<import('./types').CalculatorAction>
}

interface CalculatorProps {
  onOpenContact: (data: CalculatorState) => void
}

const STEP_TITLES = [
  'Тип и формат',
  'Аудитория и сроки',
  'Оборудование',
  'Смета',
]

export default function Calculator({ onOpenContact }: CalculatorProps) {
  const [state, dispatch] = useReducer(calculatorReducer, initialState)
  const breakdown = calculatePrice(state)
  const canProceedStep1 = state.eventType !== ''

  return (
    <section id="calculator" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-teal-glow opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 max-w-5xl relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-600/20 border border-teal-500/30 rounded-full px-4 py-1.5 text-sm text-teal-400 font-medium mb-4">
            Калькулятор стоимости
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
            Рассчитайте стоимость аренды
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Укажите параметры мероприятия — получите предварительную смету за 2 минуты
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 lg:p-8">
              <StepIndicator current={state.step} total={4} />

              <div className="mb-6">
                <h3 className="text-lg font-bold text-white">
                  Шаг {state.step}: {STEP_TITLES[state.step - 1]}
                </h3>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={state.step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {state.step === 1 && <Step1 state={state} dispatch={dispatch} />}
                  {state.step === 2 && <Step2 state={state} dispatch={dispatch} />}
                  {state.step === 3 && <Step3 state={state} dispatch={dispatch} />}
                  {state.step === 4 && (
                    <Step4 state={state} onOpenContact={onOpenContact} />
                  )}
                </motion.div>
              </AnimatePresence>

              {state.step < 4 && (
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'PREV_STEP' })}
                    disabled={state.step === 1}
                    className="flex items-center gap-2 text-sm text-white/50 hover:text-white disabled:opacity-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Назад
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'NEXT_STEP' })}
                    disabled={state.step === 1 && !canProceedStep1}
                    className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 rounded-xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    Далее
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {state.step === 4 && (
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'RESET' })}
                    className="text-xs text-white/30 hover:text-white/60 transition-colors"
                  >
                    Начать заново
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 lg:sticky lg:top-24">
            <div className="bg-gradient-to-br from-teal-900/40 to-slate-900/40 backdrop-blur-sm border border-teal-500/20 rounded-2xl p-6">
              <div className="text-xs text-white/40 uppercase tracking-widest mb-3">
                Предварительная стоимость
              </div>
              <div className="text-4xl font-black text-teal-400 tabular-nums">
                <AnimatedPrice value={breakdown.total} />
              </div>
              <div className="text-white/40 text-sm mt-1">сом{state.days > 1 ? ` / ${state.days} дн.` : ''}</div>

              <div className="mt-6 space-y-2">
                {breakdown.items.slice(0, 4).map((item, i) => (
                  <div key={i} className="flex justify-between text-xs gap-2">
                    <span className="text-white/50 truncate">{item.name}</span>
                    <span className="text-white/70 whitespace-nowrap">
                      {formatPrice(item.total)}
                    </span>
                  </div>
                ))}
                {breakdown.items.length > 4 && (
                  <div className="text-xs text-white/30">
                    +{breakdown.items.length - 4} позиций...
                  </div>
                )}
                {breakdown.items.length === 0 && (
                  <div className="text-xs text-white/30 py-2">
                    Добавьте оборудование, чтобы увидеть смету
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-xs">
                <span className="text-white/40">Монтаж/демонтаж</span>
                <span className="text-white/60">{formatPrice(breakdown.assemblyTotal)}</span>
              </div>
              {breakdown.deliveryTotal > 0 && (
                <div className="mt-2 flex justify-between text-xs">
                  <span className="text-white/40">Доставка</span>
                  <span className="text-white/60">{formatPrice(breakdown.deliveryTotal)}</span>
                </div>
              )}
            </div>

            <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-white/40 leading-relaxed">
              Расчёт носит ориентировочный характер. Финальная стоимость зависит от конкретных
              технических условий, сроков монтажа и логистики.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
