import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

import { paths, t } from '../brand'
import { ActionLink } from './ActionLink'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 bg-navy text-white">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-semibold focus:text-navy"
      >
        {t.common.skipToContent}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:h-[4.5rem]">
        <Logo />

        <nav aria-label={t.header.navAria} className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {t.header.nav.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={paths[item.key]}
                  className={({ isActive }) =>
                    `block whitespace-nowrap rounded-lg px-3 py-2 text-[0.95rem] font-medium transition-colors duration-150 ease-out ${
                      isActive ? 'bg-white/10 text-white underline decoration-amber decoration-2 underline-offset-8' : 'text-white hover:bg-white/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden xl:block">
          <LanguageSwitcher />
        </div>

        <div className="ml-auto hidden sm:block xl:ml-0">
          <ActionLink to={paths.reservar}>{t.header.cta}</ActionLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? t.header.menuClose : t.header.menuOpen}
          className="ml-auto flex h-12 w-12 items-center justify-center rounded-xl text-white hover:bg-white/10 sm:ml-0 xl:hidden"
        >
          {open ? <X className="h-7 w-7" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="menu-movil" className="border-t border-white/15 bg-navy xl:hidden">
          <nav aria-label={t.header.navAria} className="mx-auto max-w-7xl px-4 pb-6 pt-2 sm:px-6">
            <ul className="divide-y divide-white/10">
              {t.header.nav.map((item) => (
                <li key={item.key}>
                  <NavLink
                    to={paths[item.key]}
                    className={({ isActive }) =>
                      `flex min-h-14 items-center text-lg font-semibold ${isActive ? 'text-amber' : 'text-white'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <LanguageSwitcher />
              <div className="sm:hidden">
                <ActionLink to={paths.reservar}>{t.header.cta}</ActionLink>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
