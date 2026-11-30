import React from 'react'
import { Link } from 'react-router-dom'

import { brand, paths, t } from '../brand'

/** Text wordmark with a minimal van-on-road mark. Text comes from brand.ts. */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const text = tone === 'light' ? 'text-white' : 'text-navy'
  return (
    <Link to={paths.home} aria-label={t.header.homeAria} className={`flex items-center gap-2.5 ${text}`}>
      <svg viewBox="0 0 40 28" className="h-7 w-10 shrink-0" aria-hidden="true">
        <rect x="2" y="4" width="30" height="15" rx="3.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <path d="M32 9h3.5l2.5 4.5V19h-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        <rect x="6" y="8" width="8" height="5" rx="1" fill="var(--brand-amber)" />
        <circle cx="10" cy="20" r="2.8" fill="currentColor" />
        <circle cx="29" cy="20" r="2.8" fill="currentColor" />
        <path d="M1 26h38" stroke="var(--brand-amber)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 4" />
      </svg>
      <span className="text-lg font-extrabold leading-none tracking-tight">{brand.name}</span>
    </Link>
  )
}
