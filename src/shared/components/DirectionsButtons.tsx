import React from 'react'
import { Navigation } from 'lucide-react'

import { brand, t } from '../brand'
import { ActionLink } from './ActionLink'

/** Deep links built from the brand.ts coordinates. */
export function DirectionsButtons({ className = '' }: { className?: string }) {
  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      <ActionLink href={brand.links.googleMaps} variant="navy" className="w-full">
        <Navigation className="h-5 w-5" aria-hidden="true" />
        {t.actions.googleMaps}
      </ActionLink>
      <ActionLink href={brand.links.waze} variant="outline" className="w-full">
        <Navigation className="h-5 w-5" aria-hidden="true" />
        {t.actions.waze}
      </ActionLink>
    </div>
  )
}
