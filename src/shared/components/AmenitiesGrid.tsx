import React from 'react'

import { t } from '../brand'
import { Icon } from './Icon'

export function AmenitiesGrid() {
  return (
    <section aria-labelledby="amen-title" className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 id="amen-title" className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">
          {t.instalaciones.amenities.h2}
        </h2>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.instalaciones.amenities.items.map((a) => (
            <li key={a.title} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-soft text-green">
                <Icon name={a.icon} className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold leading-snug text-navy">{a.title}</h3>
                <p className="mt-1 text-base">{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
