import React from 'react'

import { t } from '../brand'

/** Price shown upfront, always with "IVA incluido". */
export function Price({ amount, unit = '', className = '', size = 'lg' }: { amount: number; unit?: string; className?: string; size?: 'lg' | 'xl' }) {
  return (
    <div className={className}>
      <p className="flex items-baseline gap-1 text-navy">
        <span className={`font-extrabold tabular-nums tracking-tight ${size === 'xl' ? 'text-5xl' : 'text-[2.6rem]'} leading-none`}>
          {amount}&nbsp;{t.common.currency}
        </span>
        {unit && <span className="text-lg font-semibold">{unit}</span>}
      </p>
      <p className="mt-2 text-sm font-semibold text-green">{t.common.ivaIncluded}</p>
    </div>
  )
}
