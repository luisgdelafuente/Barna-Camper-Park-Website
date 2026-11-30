import React from 'react'

import { t } from '../brand'
import { Icon } from './Icon'

export function ValuesList() {
  return (
    <section aria-labelledby="values-title" className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 id="values-title" className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">
          {t.about.valuesH2}
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {t.about.values.map((v) => (
            <li key={v.title} className="border-t-2 border-navy pt-5">
              <Icon name={v.icon} className="h-8 w-8 text-green" />
              <h3 className="mt-4 text-xl font-bold text-navy">{v.title}</h3>
              <p className="mt-2 text-base leading-relaxed">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
