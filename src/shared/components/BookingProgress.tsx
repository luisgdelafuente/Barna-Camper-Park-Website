import React from 'react'
import { Check } from 'lucide-react'

import { t } from '../brand'

export function BookingProgress({ step }: { step: number }) {
  const total = t.booking.steps.length
  return (
    <div>
      <p className="text-base font-bold text-navy tabular-nums">{t.booking.progress(step, total)}</p>
      <ol className="mt-3 grid grid-cols-3 gap-2">
        {t.booking.steps.map((label, i) => {
          const n = i + 1
          const done = n < step
          const current = n === step
          return (
            <li key={label} aria-current={current ? 'step' : undefined} className="min-w-0">
              <span className={`block h-2 rounded-full transition-colors duration-200 ease-out ${done || current ? 'bg-navy' : 'bg-line'}`} />
              <span className={`mt-2 flex items-center gap-1.5 text-sm leading-tight ${current ? 'font-bold text-navy' : done ? 'font-semibold text-navy' : 'text-ink'}`}>
                {done && <Check className="h-4 w-4 shrink-0 text-green" strokeWidth={3} aria-hidden="true" />}
                <span className="min-w-0">{label}</span>
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
