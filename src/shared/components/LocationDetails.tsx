import React from 'react'
import { MapPin } from 'lucide-react'

import { brand, t } from '../brand'
import { DirectionsButtons } from './DirectionsButtons'
import { GpsCopy } from './GpsCopy'
import { MapBlock } from './MapBlock'

/** Map + the two things a driver needs: GPS to paste, and the address. */
export function LocationDetails() {
  return (
    <section aria-labelledby="gps-title" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
        <div className="min-w-0">
          <MapBlock className="aspect-[4/3] lg:aspect-[16/11]" />
          <DirectionsButtons className="mt-4" />
        </div>

        <div className="min-w-0 space-y-8">
          <div className="rounded-2xl bg-surface p-6 sm:p-8">
            <h2 id="gps-title" className="sr-only">
              {t.ubicacion.gpsH2}
            </h2>
            <GpsCopy large />
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy">{t.ubicacion.addressH2}</h2>
            <address className="mt-3 flex gap-3 text-lg not-italic text-navy">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-green" aria-hidden="true" />
              <span>
                {brand.address.street}
                <br />
                {brand.address.postalCode} {brand.address.locality}
                <br />
                {brand.address.region}
              </span>
            </address>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy">{t.ubicacion.route.h2}</h2>
            <p className="mt-2 text-base leading-relaxed">{t.ubicacion.route.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
