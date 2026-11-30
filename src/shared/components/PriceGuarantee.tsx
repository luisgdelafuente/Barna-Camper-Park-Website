import React from 'react'
import { BadgeCheck } from 'lucide-react'

import { t } from '../brand'

/** The guarantee, then the small print — which is not small. */
export function PriceGuarantee() {
  return (
    <section aria-labelledby="guarantee-title" className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:pb-20">
      <div className="flex gap-4 rounded-2xl bg-green p-6 text-white sm:p-8">
        <BadgeCheck className="h-9 w-9 shrink-0" aria-hidden="true" />
        <div>
          <h2 id="guarantee-title" className="text-2xl font-extrabold leading-tight">
            {t.tarifas.highlight.title}
          </h2>
          <p className="mt-2 text-lg text-white">{t.tarifas.highlight.text}</p>
        </div>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-lg font-bold text-navy">{t.tarifas.notesH2}</h2>
        <ul className="mt-3 space-y-2 text-base text-navy">
          {t.tarifas.notes.map((n) => (
            <li key={n} className="flex gap-2">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
