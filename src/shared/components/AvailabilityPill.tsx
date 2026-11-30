import React from 'react'

import { brand, t } from '../brand'

/** Static "live-style" availability. Value from brand.ts. */
export function AvailabilityPill() {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full bg-green-soft px-4 py-2 text-base font-semibold text-green">
      <span className="relative flex h-3 w-3" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-green opacity-40 motion-safe:animate-ping" />
        <span className="relative h-3 w-3 rounded-full bg-green" />
      </span>
      <span className="tabular-nums">{t.availability.today(brand.availabilityToday)}</span>
    </p>
  )
}
