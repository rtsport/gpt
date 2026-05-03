import type {
  EventType,
  LedType,
  LightLevel,
  Location,
  OrgType,
  SoundCapacity,
} from '@/lib/pricing'

export interface CalculatorState {
  step: 1 | 2 | 3 | 4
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

export type CalculatorAction =
  | { type: 'SET_STEP'; payload: 1 | 2 | 3 | 4 }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'SET_EVENT_TYPE'; payload: EventType | '' }
  | { type: 'SET_LOCATION'; payload: Location }
  | { type: 'SET_GUEST_COUNT'; payload: number }
  | { type: 'SET_ORG_TYPE'; payload: OrgType }
  | { type: 'SET_DAYS'; payload: number }
  | { type: 'SET_INCLUDE_DELIVERY'; payload: boolean }
  | { type: 'TOGGLE_LED' }
  | { type: 'SET_LED_TYPE'; payload: LedType }
  | { type: 'SET_LED_AREA'; payload: number }
  | { type: 'TOGGLE_STAGE' }
  | { type: 'SET_STAGE_AREA'; payload: number }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'SET_SOUND_CAPACITY'; payload: SoundCapacity }
  | { type: 'TOGGLE_LIGHT' }
  | { type: 'SET_LIGHT_LEVEL'; payload: LightLevel }
  | { type: 'TOGGLE_TENT' }
  | { type: 'SET_TENT_AREA'; payload: number }
  | { type: 'TOGGLE_LED_POSTER' }
  | { type: 'SET_LED_POSTER_COUNT'; payload: number }
  | { type: 'RESET' }
