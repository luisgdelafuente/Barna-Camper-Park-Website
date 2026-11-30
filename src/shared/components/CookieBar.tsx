import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import { paths, t } from '../brand'

const KEY = 'bcp-cookies'

/** Slim bottom bar. Never blocks content; sits above the phone action bar. */
export function CookieBar({ show = true }: { show?: boolean }) {
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) === '1'
    } catch {
      return false
    }
  })
  if (!show || hidden) return null

  const dismiss = () => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* ignore */
    }
    setHidden(true)
  }

  return (
    <div
      role="region"
      aria-label={t.cookieBar.aria}
      className="fixed inset-x-0 bottom-[4.75rem] z-30 border-t border-line bg-surface/95 px-4 py-2.5 backdrop-blur md:bottom-0"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 text-sm text-navy">
        <p className="min-w-0 flex-1">
          {t.cookieBar.text}{' '}
          <Link to={paths.cookies} className="font-semibold underline underline-offset-2">
            {t.cookieBar.more}
          </Link>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={dismiss} className="min-h-10 rounded-lg px-3 font-semibold text-navy hover:bg-paper">
            {t.cookieBar.reject}
          </button>
          <button type="button" onClick={dismiss} className="min-h-10 rounded-lg bg-navy px-4 font-semibold text-white hover:bg-navy-hover">
            {t.cookieBar.accept}
          </button>
        </div>
      </div>
    </div>
  )
}
