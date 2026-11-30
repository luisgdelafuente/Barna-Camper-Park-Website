import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { brand, paths, t } from '../brand'
import { PhotoSlot } from './PhotoSlot'

export function FacilitiesTeaser() {
  return (
    <section aria-labelledby="fac-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="fac-title" className="max-w-2xl text-[1.75rem] font-extrabold leading-tight tracking-tight text-navy lg:text-4xl">
          {t.home.facilities.h2}
        </h2>
        <Link to={paths.instalaciones} className="inline-flex min-h-12 items-center gap-2 text-lg font-bold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:decoration-navy">
          {t.home.facilities.link}
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>

      <ul className="mt-10 grid gap-8 md:grid-cols-3">
        {t.home.facilities.cards.map((card) => (
          <li key={card.title} className="flex flex-col">
            <PhotoSlot src={brand.images[card.image]} alt={card.alt} tag={card.tag} />
            <h3 className="mt-5 text-xl font-bold text-navy">{card.title}</h3>
            <p className="mt-2 text-base leading-relaxed">{card.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
