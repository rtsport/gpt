// Baseline rental rates per day (KGS)

export const LED_PRICES: Record<LedType, number> = {
  p25_indoor: 8000,
  p391_indoor_outdoor: 6000,
  p481_outdoor: 5000,
}

export const LED_TYPE_LABELS: Record<LedType, string> = {
  p25_indoor: 'P2.5 Indoor',
  p391_indoor_outdoor: 'P3.91 Indoor/Outdoor',
  p481_outdoor: 'P4.81 Outdoor',
}

export const STAGE_PRICE_PER_SQM = 2500

export const SOUND_PRICES: Record<SoundCapacity, number> = {
  up_to_100: 25000,
  up_to_500: 60000,
  up_to_1000: 120000,
  above_1000: 250000,
}

export const SOUND_CAPACITY_LABELS: Record<SoundCapacity, string> = {
  up_to_100: 'до 100 чел.',
  up_to_500: '100–500 чел.',
  up_to_1000: '500–1000 чел.',
  above_1000: 'более 1000 чел.',
}

export const LIGHT_PRICES: Record<LightLevel, number> = {
  basic: 30000,
  medium: 80000,
  premium: 180000,
}

export const LIGHT_LEVEL_LABELS: Record<LightLevel, string> = {
  basic: 'Базовый',
  medium: 'Средний',
  premium: 'Премиум',
}

export const TENT_PRICE_PER_SQM = 800
export const LED_POSTER_PRICE_PER_UNIT = 8000
export const ASSEMBLY_RATE = 0.2
export const DELIVERY_BISHKEK = 15000

export const OUTDOOR_MULTIPLIER = 0.2

export const ORG_TYPE_ADJUSTMENTS: Record<OrgType, number> = {
  government: 0.1,
  commercial: 0,
  ngo: -0.1,
  private: 0,
}

export const ORG_TYPE_LABELS: Record<OrgType, string> = {
  government: 'Государственная',
  commercial: 'Коммерческая',
  ngo: 'НКО',
  private: 'Частное лицо',
}

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  conference: 'Конференция',
  exhibition: 'Выставка',
  concert: 'Концерт',
  corporate: 'Корпоратив',
  wedding: 'Свадьба',
  private: 'Частное мероприятие',
  sport: 'Спортивное событие',
  presentation: 'Презентация',
}

export type LedType = 'p25_indoor' | 'p391_indoor_outdoor' | 'p481_outdoor'
export type SoundCapacity = 'up_to_100' | 'up_to_500' | 'up_to_1000' | 'above_1000'
export type LightLevel = 'basic' | 'medium' | 'premium'
export type OrgType = 'government' | 'commercial' | 'ngo' | 'private'
export type EventType =
  | 'conference'
  | 'exhibition'
  | 'concert'
  | 'corporate'
  | 'wedding'
  | 'private'
  | 'sport'
  | 'presentation'
export type Location = 'indoor' | 'outdoor'

export interface PriceLineItem {
  name: string
  quantity: string
  unitPrice: number
  total: number
}

export interface PriceBreakdown {
  items: PriceLineItem[]
  equipmentSubtotal: number
  assemblyTotal: number
  deliveryTotal: number
  outdoorSurcharge: number
  orgAdjustment: number
  total: number
}

export interface CalculatorInputs {
  eventType: EventType | ''
  location: Location
  guestCount: number
  orgType: OrgType
  days: number
  includeDelivery: boolean
  led: { enabled: boolean; type: LedType; area: number }
  stage: { enabled: boolean; area: number }
  sound: { enabled: boolean; capacity: SoundCapacity }
  light: { enabled: boolean; level: LightLevel }
  tent: { enabled: boolean; area: number }
  ledPoster: { enabled: boolean; count: number }
}

export function calculatePrice(inputs: CalculatorInputs): PriceBreakdown {
  const { location, orgType, days, includeDelivery } = inputs
  const items: PriceLineItem[] = []

  if (inputs.led.enabled && inputs.led.area > 0) {
    const rate = LED_PRICES[inputs.led.type]
    const total = rate * inputs.led.area * days
    items.push({
      name: `LED-экран (${LED_TYPE_LABELS[inputs.led.type]})`,
      quantity: `${inputs.led.area} м² × ${days} дн.`,
      unitPrice: rate,
      total,
    })
  }

  if (inputs.stage.enabled && inputs.stage.area > 0) {
    const total = STAGE_PRICE_PER_SQM * inputs.stage.area * days
    items.push({
      name: 'Подиум / сцена модульная',
      quantity: `${inputs.stage.area} м² × ${days} дн.`,
      unitPrice: STAGE_PRICE_PER_SQM,
      total,
    })
  }

  if (inputs.sound.enabled) {
    const rate = SOUND_PRICES[inputs.sound.capacity]
    const total = rate * days
    items.push({
      name: `Звуковое оборудование (${SOUND_CAPACITY_LABELS[inputs.sound.capacity]})`,
      quantity: `${days} дн.`,
      unitPrice: rate,
      total,
    })
  }

  if (inputs.light.enabled) {
    const rate = LIGHT_PRICES[inputs.light.level]
    const total = rate * days
    items.push({
      name: `Световое оборудование — ${LIGHT_LEVEL_LABELS[inputs.light.level]}`,
      quantity: `${days} дн.`,
      unitPrice: rate,
      total,
    })
  }

  if (inputs.tent.enabled && inputs.tent.area > 0) {
    const total = TENT_PRICE_PER_SQM * inputs.tent.area * days
    items.push({
      name: 'Шатры / тенты',
      quantity: `${inputs.tent.area} м² × ${days} дн.`,
      unitPrice: TENT_PRICE_PER_SQM,
      total,
    })
  }

  if (inputs.ledPoster.enabled && inputs.ledPoster.count > 0) {
    const total = LED_POSTER_PRICE_PER_UNIT * inputs.ledPoster.count * days
    items.push({
      name: 'LED-постеры',
      quantity: `${inputs.ledPoster.count} шт × ${days} дн.`,
      unitPrice: LED_POSTER_PRICE_PER_UNIT,
      total,
    })
  }

  const equipmentSubtotal = items.reduce((sum, item) => sum + item.total, 0)
  const assemblyTotal = Math.round(equipmentSubtotal * ASSEMBLY_RATE)
  const deliveryTotal = includeDelivery ? DELIVERY_BISHKEK : 0

  const outdoorSurcharge =
    location === 'outdoor'
      ? Math.round((equipmentSubtotal + assemblyTotal) * OUTDOOR_MULTIPLIER)
      : 0

  const baseForOrgAdj = equipmentSubtotal + assemblyTotal
  const orgAdjustment = Math.round(baseForOrgAdj * ORG_TYPE_ADJUSTMENTS[orgType])

  const total = equipmentSubtotal + assemblyTotal + deliveryTotal + outdoorSurcharge + orgAdjustment

  return {
    items,
    equipmentSubtotal,
    assemblyTotal,
    deliveryTotal,
    outdoorSurcharge,
    orgAdjustment,
    total: Math.max(total, 0),
  }
}
