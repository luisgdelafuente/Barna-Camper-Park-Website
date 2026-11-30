import React from 'react'

import { brand, t } from '../brand'
import { PhotoSlot } from './PhotoSlot'

export function PhotoGallery() {
  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <h2 id="gallery-title" className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">
        {t.instalaciones.gallery.h2}
      </h2>
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {t.instalaciones.gallery.items.map((g) => (
          <li key={g.tag}>
            <PhotoSlot src={brand.images[g.image]} alt={g.alt} tag={g.tag} caption={g.caption} />
          </li>
        ))}
      </ul>
    </section>
  )
}
