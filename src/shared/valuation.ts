// The instant-estimate model, shared by the valuation page (live estimate as
// you type) and the Worker (POST /api/valuations). Figures are samples: swap
// in your own comparable-sales data. Areas are in square metres and prices in
// Egyptian pounds.

import type { FieldErrors } from './validation'
import { EMAIL_RE } from './validation'

export const VALUATION_AREAS = [
  { id: 'sidi-gaber', label: 'Sidi Gaber', psf: 74_000 },
  { id: 'smouha', label: 'Smouha', psf: 80_000 },
  { id: 'gleem', label: 'Gleem', psf: 108_000 },
  { id: 'roushdy', label: 'Roushdy', psf: 95_000 },
  { id: 'san-stefano', label: 'San Stefano', psf: 128_000 },
  { id: 'sidi-bishr', label: 'Sidi Bishr', psf: 64_000 },
  { id: 'montaza', label: 'Montaza', psf: 92_000 },
] as const

export const VALUATION_TYPES = [
  { id: 'apartment', label: 'Apartment', factor: 1 },
  { id: 'duplex', label: 'Duplex', factor: 1.04 },
  { id: 'penthouse', label: 'Penthouse', factor: 1.22 },
  { id: 'villa', label: 'Villa', factor: 1.3 },
] as const

const CONDITION: Record<string, number> = { 'needs-work': 0.86, good: 1, renovated: 1.08, new: 1.14 }
const EXTRAS: Record<string, number> = { view: 0.1, parking: 0.03, outdoor: 0.04, suite: 0.06 }

export type ValuationInput = {
  area: string
  type: string
  sqft: number
  beds: number
  baths: number
  condition: string
  extras: string[]
}

export type Estimate = { low: number; mid: number; high: number; psf: number }

export function estimate(input: ValuationInput): Estimate | null {
  const area = VALUATION_AREAS.find((a) => a.id === input.area)
  const type = VALUATION_TYPES.find((t) => t.id === input.type)
  if (!area || !type || !(input.sqft >= 40 && input.sqft <= 1500)) return null
  const cond = CONDITION[input.condition] ?? 1
  const extras = input.extras.reduce((sum, e) => sum + (EXTRAS[e] ?? 0), 0)
  // Rooms matter a little beyond floor area: a bedroom adds 1.5%, a bath 1%.
  const rooms = 1 + Math.max(0, input.beds - 2) * 0.015 + Math.max(0, input.baths - 1) * 0.01
  const mid = area.psf * type.factor * cond * (1 + extras) * rooms * input.sqft
  const round = (n: number) => Math.round(n / 10_000) * 10_000
  return { low: round(mid * 0.93), mid: round(mid), high: round(mid * 1.07), psf: Math.round(mid / input.sqft) }
}

export function validateValuation(raw: Record<string, unknown>): {
  value: ValuationInput & { name: string; email: string; address: string }
  errors: FieldErrors
} {
  const errors: FieldErrors = {}
  const s = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
  const n = (v: unknown) => (typeof v === 'number' ? v : s(v) === '' ? NaN : Number(s(v)))
  const area = s(raw.area)
  if (!VALUATION_AREAS.some((a) => a.id === area)) errors.area = 'Choose your neighbourhood.'
  const type = s(raw.type)
  if (!VALUATION_TYPES.some((t) => t.id === type)) errors.type = 'Choose the type of home.'
  const sqft = n(raw.sqft)
  if (!Number.isFinite(sqft) || sqft < 40 || sqft > 1500) errors.sqft = 'Enter the floor area in square metres (40–1,500).'
  const beds = n(raw.beds)
  if (!Number.isInteger(beds) || beds < 0 || beds > 12) errors.beds = 'Choose the number of bedrooms.'
  const baths = n(raw.baths)
  if (!Number.isInteger(baths) || baths < 1 || baths > 12) errors.baths = 'Choose the number of bathrooms.'
  const condition = s(raw.condition)
  if (!(condition in CONDITION)) errors.condition = 'Choose the condition.'
  const extras = Array.isArray(raw.extras) ? raw.extras.filter((e): e is string => typeof e === 'string' && e in EXTRAS) : []
  const name = s(raw.name)
  if (name.length < 2) errors.name = 'Enter your name.'
  const email = s(raw.email)
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  const address = s(raw.address)
  if (address.length < 5) errors.address = 'Enter the street address.'
  return { value: { area, type, sqft, beds, baths, condition, extras, name, email, address }, errors }
}
