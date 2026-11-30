import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { paths, t } from '../brand'
import { addDaysISO, nightsBetween, todayISO } from '../lib/booking'

/** Quick check on Home. Sends the values to /reservar as query params. */
export function BookingWidget() {
  const navigate = useNavigate()
  const [arrival, setArrival] = useState(todayISO())
  const [departure, setDeparture] = useState(addDaysISO(todayISO(), 1))
  const [vehicle, setVehicle] = useState(t.vehicles[0].value)
  const [error, setError] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (nightsBetween(arrival, departure) < 1) {
      setError(t.booking.errors.dates)
      return
    }
    const q = new URLSearchParams({ llegada: arrival, salida: departure, vehiculo: vehicle })
    navigate(`${paths.reservar}?${q.toString()}`)
  }

  return (
    <form
      onSubmit={submit}
      aria-labelledby="widget-title"
      className="rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(27,47,75,0.06),0_12px_32px_-12px_rgba(27,47,75,0.18)] sm:p-6"
    >
      <h2 id="widget-title" className="text-xl font-bold text-navy">
        {t.home.widget.title}
      </h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <Field label={t.home.widget.arrival} id="w-llegada">
          <input
            id="w-llegada"
            type="date"
            required
            min={todayISO()}
            value={arrival}
            onChange={(e) => {
              setArrival(e.target.value)
              setError('')
              if (nightsBetween(e.target.value, departure) < 1) setDeparture(addDaysISO(e.target.value, 1))
            }}
            className={input}
          />
        </Field>
        <Field label={t.home.widget.departure} id="w-salida">
          <input
            id="w-salida"
            type="date"
            required
            min={addDaysISO(arrival, 1)}
            value={departure}
            onChange={(e) => {
              setDeparture(e.target.value)
              setError('')
            }}
            className={input}
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label={t.home.widget.vehicle} id="w-vehiculo">
          <select id="w-vehiculo" value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={`${input} appearance-auto`}>
            {t.vehicles.map((v) => (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <p aria-live="polite" className="min-h-0 text-base font-semibold text-danger">
        {error && <span className="mt-3 block">{error}</span>}
      </p>

      <button
        type="submit"
        className="focus-on-amber mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-amber px-6 text-lg font-bold text-navy transition-[background-color,transform] duration-150 ease-out hover:bg-amber-hover active:scale-[0.99]"
      >
        {t.home.widget.submit}
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </button>
      <p className="mt-3 text-center text-sm text-ink">{t.home.widget.note}</p>
    </form>
  )
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-base font-semibold text-navy">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
    </div>
  )
}

const input =
  'block min-h-12 w-full min-w-0 rounded-xl border-2 border-line bg-surface px-3 text-base text-navy tabular-nums hover:border-ink/40 focus:border-navy focus:outline-none focus-visible:outline-3 focus-visible:outline-amber'
