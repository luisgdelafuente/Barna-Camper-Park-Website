import React from 'react'

import { t } from '../brand'
import { NumberedSteps } from './NumberedSteps'

export function AccessSteps() {
  return (
    <section aria-labelledby="access-title" className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 id="access-title" className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">
          {t.instalaciones.access.h2}
        </h2>
        <NumberedSteps steps={t.instalaciones.access.steps} className="mt-10" />
      </div>
    </section>
  )
}
