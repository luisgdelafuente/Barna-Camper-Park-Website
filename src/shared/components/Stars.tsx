import React from 'react'
import { Star } from 'lucide-react'

import { t } from '../brand'

export function Stars({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${value.toLocaleString('es-ES')} ${t.home.reviews.outOf}`}>
      {Array.from({ length: max }, (_, i) => {
        const fill = Math.min(1, Math.max(0, value - i))
        return (
          <span key={i} className="relative h-5 w-5" aria-hidden="true">
            <Star className="absolute inset-0 h-5 w-5 text-line" fill="currentColor" strokeWidth={0} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="h-5 w-5 text-amber" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        )
      })}
    </span>
  )
}
