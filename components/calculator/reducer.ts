import type { CalculatorAction, CalculatorState } from './types'

export const initialState: CalculatorState = {
  step: 1,
  eventType: '',
  location: 'indoor',
  guestCount: 100,
  orgType: 'commercial',
  days: 1,
  includeDelivery: false,
  led: { enabled: false, type: 'p391_indoor_outdoor', area: 10 },
  stage: { enabled: false, area: 20 },
  sound: { enabled: false, capacity: 'up_to_500' },
  light: { enabled: false, level: 'medium' },
  tent: { enabled: false, area: 100 },
  ledPoster: { enabled: false, count: 2 },
}

export function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction,
): CalculatorState {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, step: action.payload }
    case 'NEXT_STEP':
      return { ...state, step: Math.min(state.step + 1, 4) as 1 | 2 | 3 | 4 }
    case 'PREV_STEP':
      return { ...state, step: Math.max(state.step - 1, 1) as 1 | 2 | 3 | 4 }
    case 'SET_EVENT_TYPE':
      return { ...state, eventType: action.payload }
    case 'SET_LOCATION':
      return { ...state, location: action.payload }
    case 'SET_GUEST_COUNT':
      return { ...state, guestCount: action.payload }
    case 'SET_ORG_TYPE':
      return { ...state, orgType: action.payload }
    case 'SET_DAYS':
      return { ...state, days: Math.max(1, action.payload) }
    case 'SET_INCLUDE_DELIVERY':
      return { ...state, includeDelivery: action.payload }
    case 'TOGGLE_LED':
      return { ...state, led: { ...state.led, enabled: !state.led.enabled } }
    case 'SET_LED_TYPE':
      return { ...state, led: { ...state.led, type: action.payload } }
    case 'SET_LED_AREA':
      return { ...state, led: { ...state.led, area: Math.max(1, action.payload) } }
    case 'TOGGLE_STAGE':
      return { ...state, stage: { ...state.stage, enabled: !state.stage.enabled } }
    case 'SET_STAGE_AREA':
      return { ...state, stage: { ...state.stage, area: Math.max(1, action.payload) } }
    case 'TOGGLE_SOUND':
      return { ...state, sound: { ...state.sound, enabled: !state.sound.enabled } }
    case 'SET_SOUND_CAPACITY':
      return { ...state, sound: { ...state.sound, capacity: action.payload } }
    case 'TOGGLE_LIGHT':
      return { ...state, light: { ...state.light, enabled: !state.light.enabled } }
    case 'SET_LIGHT_LEVEL':
      return { ...state, light: { ...state.light, level: action.payload } }
    case 'TOGGLE_TENT':
      return { ...state, tent: { ...state.tent, enabled: !state.tent.enabled } }
    case 'SET_TENT_AREA':
      return { ...state, tent: { ...state.tent, area: Math.max(1, action.payload) } }
    case 'TOGGLE_LED_POSTER':
      return { ...state, ledPoster: { ...state.ledPoster, enabled: !state.ledPoster.enabled } }
    case 'SET_LED_POSTER_COUNT':
      return {
        ...state,
        ledPoster: { ...state.ledPoster, count: Math.max(1, action.payload) },
      }
    case 'RESET':
      return initialState
    default:
      return state
  }
}
