import React from 'react'

import { t } from '../brand'
import { Icon } from './Icon'

export function TrustBar() {
  return (
    <section aria-label={t.home.trust.aria} className="border-y border-line bg-surface">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-x-6 gap-y-4 px-4 py-6 min-[440px]:grid-cols-2 sm:px-6 md:grid-cols-3 lg:grid-cols-5">
        {t.home.trust.items.map((item) => (
          <li key={item.label} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-soft text-green">
              <Icon name={item.icon} className="h-6 w-6" />
            </span>
            <span className="text-base font-semibold leading-snug text-navy">{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
