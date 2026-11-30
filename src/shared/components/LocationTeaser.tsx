import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'

import { brand, paths, t } from '../brand'
import { DirectionsButtons } from './DirectionsButtons'
import { DistancesList } from './DistancesList'
import { GpsCopy } from './GpsCopy'
import { MapBlock } from './MapBlock'

export function LocationTeaser() {
  return (
    <section aria-labelledby="loc-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <h2 id="loc-title" className="max-w-3xl text-[1.75rem] font-extrabold leading-tight tracking-tight text-navy lg:text-4xl">
        {t.home.location.h2}
      </h2>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
        <MapBlock className="aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]" />

        <div className="min-w-0">
          <p className="flex gap-3 text-lg font-semibold text-navy">
            <MapPin className="mt-1 h-6 w-6 shrink-0 text-green" aria-hidden="true" />
            {brand.address.full}
          </p>
          <GpsCopy className="mt-6" />
          <DirectionsButtons className="mt-6" />
          <DistancesList onlyKey className="mt-8" />
          <Link to={paths.ubicacion} className="mt-6 inline-flex min-h-12 items-center gap-2 text-lg font-bold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:decoration-navy">
            {t.home.location.link}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
