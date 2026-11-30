import React, { useEffect } from 'react'
import { MemoryRouter, useInRouterContext, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

import { cssVars, t } from '../brand'

/**
 * Not a layout: only the context a page needs to render on its own.
 * - writes the brand.ts colour tokens as CSS variables Tailwind reads
 * - gives react-helmet-async its provider
 * - supplies a router when a page is opened outside the site's router
 */
export function BrandProviders({ path, children }: { path: string; children: React.ReactNode }) {
  const inRouter = useInRouterContext()

  useEffect(() => {
    const root = document.documentElement
    Object.entries(cssVars).forEach(([k, v]) => root.style.setProperty(k, v))
    root.lang = t.lang.slice(0, 2)
  }, [])

  const content = (
    <HelmetProvider>
      <div style={cssVars as React.CSSProperties} className="min-h-full bg-paper font-sans text-ink">
        {children}
      </div>
    </HelmetProvider>
  )

  if (inRouter) return content
  return (
    <MemoryRouter initialEntries={[path]}>
      <ScrollToTop />
      {content}
    </MemoryRouter>
  )
}

/** Resets scroll on every route change, like a real page load. */
export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
