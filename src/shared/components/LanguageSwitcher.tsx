import React, { useState } from 'react'

import { t } from '../brand'

/** Visual only: ES is the one built locale; the others just take the highlight. */
export function LanguageSwitcher() {
  const [active, setActive] = useState(t.header.activeLanguage)
  return (
    <div role="group" aria-label={t.header.languageAria} className="flex rounded-lg border border-white/25 p-0.5">
      {t.header.languages.map((lang) => {
        const on = lang.code === active
        return (
          <button
            key={lang.code}
            type="button"
            lang={lang.code.toLowerCase()}
            aria-pressed={on}
            aria-label={lang.label}
            onClick={() => setActive(lang.code)}
            className={`min-h-10 min-w-10 rounded-md px-2 text-sm font-bold tabular-nums transition-colors duration-150 ease-out ${
              on ? 'bg-white text-navy' : 'text-white hover:bg-white/10'
            }`}
          >
            {lang.code}
          </button>
        )
      })}
    </div>
  )
}
