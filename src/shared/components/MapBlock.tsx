import React from 'react'

import { brand, t } from '../brand'

/** OpenStreetMap embed centred on the brand.ts coordinates. */
export function MapBlock({ className = '' }: { className?: string }) {
  return (
    <div className={`relative min-w-0 overflow-hidden rounded-2xl border border-line bg-line ${className}`}>
      <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-base font-semibold text-navy">
        {t.ubicacion.map.placeholder}
      </p>
      <iframe
        title={t.ubicacion.map.title}
        src={brand.links.osmEmbed}
        loading="lazy"
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  )
}
