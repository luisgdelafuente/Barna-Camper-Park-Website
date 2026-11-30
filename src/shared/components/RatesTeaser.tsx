import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck } from 'lucide-react'

import { paths, t } from '../brand'
import { Price } from './Price'

export function RatesTeaser() {
  return (
    <section aria-labelledby="rates-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <h2 id="rates-title" className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">
        {t.home.rates.h2}
      </h2>

      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {t.rates.plans.map((plan) => (
          <li
            key={plan.id}
            className={`grid content-start rounded-2xl md:row-span-3 md:grid-rows-subgrid md:gap-0 border-2 bg-surface p-6 ${plan.featured ? 'border-navy' : 'border-line'}`}
          >
            <div>
              <h3 className="text-xl font-bold text-navy">{plan.name}</h3>
              <p className="mt-1 text-base">{plan.duration}</p>
            </div>
            <Price amount={plan.price} unit={plan.unit} className="mt-5" />
            <p className="mt-4 text-base leading-relaxed">{plan.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-green-soft p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <p className="flex items-start gap-3 text-lg font-bold text-green">
          <BadgeCheck className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          {t.home.rates.guarantee}
        </p>
        <Link to={paths.tarifas} className="inline-flex min-h-12 shrink-0 items-center gap-2 text-lg font-bold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:decoration-navy">
          {t.home.rates.link}
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
