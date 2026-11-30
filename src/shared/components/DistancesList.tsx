import React from 'react'

import { t } from '../brand'
import { Icon } from './Icon'

/** Distances to named landmarks, as plain text. `onlyKey` shows the 4 key ones. */
export function DistancesList({ onlyKey = false, className = '' }: { onlyKey?: boolean; className?: string }) {
  const items = onlyKey ? t.distances.filter((d) => d.key) : t.distances
  return (
    <ul className={`divide-y divide-line border-y border-line ${className}`}>
      {items.map((d) => (
        <li key={d.text} className="flex items-center gap-4 py-3.5">
          <Icon name={d.icon} className="h-6 w-6 shrink-0 text-green" />
          <span className="text-base font-medium text-navy">{d.text}</span>
        </li>
      ))}
    </ul>
  )
}
