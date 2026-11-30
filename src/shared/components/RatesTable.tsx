import React from 'react'
import { Check, Minus } from 'lucide-react'

import { t } from '../brand'
import { Price } from './Price'

/** Cards on phones, a real comparison table from md up. */
export function RatesTable() {
  const { plans, features } = t.rates
  return (
    <section aria-labelledby="table-title" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
      <h2 id="table-title" className="sr-only">
        {t.tarifas.tableH2}
      </h2>

      {/* phones */}
      <ul className="grid gap-5 md:hidden">
        {plans.map((plan) => (
          <li key={plan.id} className={`rounded-2xl border-2 bg-surface p-5 ${plan.featured ? 'border-navy' : 'border-line'}`}>
            <h3 className="text-xl font-bold text-navy">{plan.name}</h3>
            <p className="text-base">{plan.duration}</p>
            <Price amount={plan.price} unit={plan.unit} className="mt-4" />
            <p className="mt-3 text-base">{plan.text}</p>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {features.map((f) => (
                <li key={f.key} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="text-base text-navy">{f.label}</span>
                  <Mark on={plan.includes[f.key]} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* tablet + desktop */}
      <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{t.tarifas.tableCaption}</caption>
          <thead>
            <tr className="align-top">
              <th scope="col" className="w-[28%] p-6 text-base font-semibold text-ink">
                {t.tarifas.featureHeader}
              </th>
              {plans.map((plan) => (
                <th key={plan.id} scope="col" className={`p-6 font-normal ${plan.featured ? 'bg-paper' : ''}`}>
                  <span className="block text-xl font-bold text-navy">{plan.name}</span>
                  <span className="block text-base">{plan.duration}</span>
                  <Price amount={plan.price} unit={plan.unit} className="mt-4" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((f) => (
              <tr key={f.key} className="border-t border-line">
                <th scope="row" className="px-6 py-4 text-base font-semibold text-navy">
                  {f.label}
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className={`px-6 py-4 ${plan.featured ? 'bg-paper' : ''}`}>
                    <Mark on={plan.includes[f.key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Mark({ on }: { on: boolean }) {
  return on ? (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-green text-white">
      <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
      <span className="sr-only">{t.common.included}</span>
    </span>
  ) : (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink">
      <Minus className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">{t.common.notIncluded}</span>
    </span>
  )
}
