import React from 'react'

import { t } from '../brand'
import { DistancesList } from './DistancesList'

export function NearbyAndAccess() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="min-w-0">
          <h2 className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">{t.ubicacion.nearbyH2}</h2>
          <DistancesList className="mt-8" />
        </div>
        <div className="min-w-0">
          <h2 className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">{t.ubicacion.accessH2}</h2>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8">
            {t.ubicacion.access.map((a) => (
              <div key={a.label} className="min-w-0 border-t-2 border-navy pt-3">
                <dt className="text-base font-semibold">{a.label}</dt>
                <dd className="mt-1 text-2xl font-extrabold leading-tight tabular-nums text-navy">{a.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
