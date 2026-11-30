import { addDays, differenceInCalendarDays, format, getDay, parseISO, isValid } from 'date-fns'
import { es } from 'date-fns/locale'

import { brand } from '../brand'

export const todayISO = () => format(new Date(), 'yyyy-MM-dd')

export const addDaysISO = (iso: string, n: number) => {
  const d = parseISO(iso)
  return format(addDays(isValid(d) ? d : new Date(), n), 'yyyy-MM-dd')
}

export const nightsBetween = (a: string, b: string) => {
  const da = parseISO(a)
  const db = parseISO(b)
  if (!isValid(da) || !isValid(db)) return 0
  return differenceInCalendarDays(db, da)
}

export const formatDateLong = (iso: string) => {
  const d = parseISO(iso)
  return isValid(d) ? format(d, "EEE d 'de' MMMM", { locale: es }) : '—'
}

export type Quote = {
  nights: number
  weekend: boolean
  base: number
  xl: number
  total: number
}

/**
 * All-inclusive quote from brand.ts rates. A Friday arrival for exactly
 * two nights uses the weekend rate. XL pitches add a per-night supplement.
 */
export function quote(arrival: string, departure: string, isXl: boolean): Quote {
  const nights = Math.max(0, nightsBetween(arrival, departure))
  const d = parseISO(arrival)
  const weekend = nights === 2 && isValid(d) && getDay(d) === 5
  const base = weekend ? brand.rates.weekend : nights * brand.rates.night
  const xl = isXl ? nights * brand.rates.xlSupplement : 0
  return { nights, weekend, base, xl, total: base + xl }
}
