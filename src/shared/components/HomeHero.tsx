import React from 'react'

import { brand, t } from '../brand'
import { AvailabilityPill } from './AvailabilityPill'
import { BookingWidget } from './BookingWidget'
import { PhotoSlot } from './PhotoSlot'

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:pb-16 lg:pt-14">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <AvailabilityPill />
          <h1 id="hero-title" className="mt-4 text-[2rem] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-[2.6rem] lg:text-[3.1rem]">
            {t.home.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink lg:text-xl">{t.home.sub}</p>
          <p className="mt-5 flex flex-wrap items-baseline gap-x-2 text-navy">
            <span className="text-base font-medium">{t.home.fromPrice}</span>
            <span className="text-3xl font-extrabold tabular-nums">
              {brand.rates.night} {t.common.currency}
            </span>
            <span className="text-base font-medium">
              {t.common.perNight} · {t.common.ivaIncluded}
            </span>
          </p>
        </div>

        <div className="min-w-0 lg:col-span-5 lg:row-span-2">
          <div className="lg:sticky lg:top-24">
            <BookingWidget />
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <PhotoSlot src={brand.images.hero} alt={t.home.heroPhoto.alt} tag={t.home.heroPhoto.tag} ratio="aspect-[16/10]" priority />
        </div>
      </div>
    </section>
  )
}
