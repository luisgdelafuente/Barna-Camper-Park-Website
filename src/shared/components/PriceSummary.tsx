import React from 'react'
import { PlugZap, PawPrint } from 'lucide-react'

import { t } from '../brand'
import type { Quote } from '../lib/booking'

/** Live, all-inclusive price for the current choices. */
export function PriceSummary({ quote, isXl, electricity, pet }: { quote: Quote; isXl: boolean; electricity: boolean; pet: boolean }) {
  const s = t.booking.summary
  const eur = (n: number) => `${n} ${t.common.currency}`
  return (
    <section aria-labelledby="summary-title" aria-live="polite" className="rounded-2xl border-2 border-navy bg-surface p-6">
      <h2 id="summary-title" className="text-xl font-bold text-navy">
        {s.h2}
      </h2>
      {quote.nights < 1 ? (
        <p className="mt-4 text-base">{s.empty}</p>
      ) : (
        <>
          <dl className="mt-4 space-y-2 text-base">
            <div className="flex justify-between gap-4">
              <dt>{s.pitch}</dt>
              <dd className="text-right font-semibold text-navy">{isXl ? s.pitchXl : s.pitchStandard}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>
                {quote.weekend ? s.weekend : s.base} · <span className="tabular-nums">{s.nights(quote.nights)}</span>
              </dt>
              <dd className="font-semibold tabular-nums text-navy">{eur(quote.base)}</dd>
            </div>
            {quote.xl > 0 && (
              <div className="flex justify-between gap-4">
                <dt>{s.xl}</dt>
                <dd className="font-semibold tabular-nums text-navy">{eur(quote.xl)}</dd>
              </div>
            )}
          </dl>
          <div className="mt-4 flex items-end justify-between gap-4 border-t-2 border-navy pt-4">
            <p className="text-lg font-bold text-navy">{s.total}</p>
            <p className="text-right">
              <span className="block text-4xl font-extrabold leading-none tabular-nums text-navy">{eur(quote.total)}</span>
              <span className="mt-1 block text-sm font-semibold text-green">{t.common.ivaIncluded}</span>
            </p>
          </div>
          <ul className="mt-5 space-y-2 text-base">
            <li className="flex items-center gap-2">
              <PlugZap className="h-5 w-5 shrink-0 text-green" aria-hidden="true" />
              {electricity ? s.electricityIncluded : s.noElectricity}
            </li>
            {pet && (
              <li className="flex items-center gap-2">
                <PawPrint className="h-5 w-5 shrink-0 text-green" aria-hidden="true" />
                {s.petFree}
              </li>
            )}
          </ul>
          <p className="mt-4 rounded-lg bg-green-soft px-3 py-2 text-base font-semibold text-green">{s.payLater}</p>
        </>
      )}
    </section>
  )
}
