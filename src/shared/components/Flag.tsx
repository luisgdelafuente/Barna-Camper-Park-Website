import React from 'react'

import { brand } from '../brand'

/** Country flag drawn from stripe colours in brand.ts. */
export function Flag({ code, label }: { code: keyof typeof brand.flags; label: string }) {
  const f = brand.flags[code]
  return (
    <span
      role="img"
      aria-label={label}
      className={`flex h-6 w-9 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-line ${f.dir === 'v' ? 'flex-row' : 'flex-col'}`}
    >
      {f.stripes.map((c, i) => (
        <span key={i} className="flex-1" style={{ background: c }} />
      ))}
    </span>
  )
}
