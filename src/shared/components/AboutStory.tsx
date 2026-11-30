import React from 'react'

import { brand, t } from '../brand'
import { PhotoSlot } from './PhotoSlot'

export function AboutStory() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:pt-16">
      <div className="min-w-0">
        <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-[2.5rem] lg:text-[3rem]">{t.about.h1}</h1>
        <p className="mt-5 text-xl font-semibold leading-snug text-navy">{t.about.lead}</p>
        <div className="mt-5 space-y-4 text-lg leading-relaxed">
          {t.about.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <PhotoSlot src={brand.images.team} alt={t.about.photo.alt} tag={t.about.photo.tag} ratio="aspect-[3/2]" priority />
    </section>
  )
}
