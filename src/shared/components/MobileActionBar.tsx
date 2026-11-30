import React from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, MessageCircle, Navigation } from 'lucide-react'

import { brand, paths, t } from '../brand'

/** Phone-only sticky bar: Reservar · Cómo llegar · WhatsApp. */
export function MobileActionBar() {
  return (
    <nav
      aria-label={t.mobileBar.aria}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <ul className="grid grid-cols-3 gap-2">
        <li>
          <Link to={paths.reservar} className={`${item} focus-on-amber bg-amber text-navy`}>
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            {t.mobileBar.book}
          </Link>
        </li>
        <li>
          <a href={brand.links.googleMaps} target="_blank" rel="noopener noreferrer" className={`${item} bg-navy text-white`}>
            <Navigation className="h-5 w-5" aria-hidden="true" />
            {t.mobileBar.directions}
          </a>
        </li>
        <li>
          <a
            href={brand.contact.whatsappHrefWithText(t.actions.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${item} bg-green text-white`}
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t.mobileBar.whatsapp}
          </a>
        </li>
      </ul>
    </nav>
  )
}

const item =
  'flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl text-[0.82rem] font-bold leading-tight whitespace-nowrap active:scale-[0.97] transition-transform duration-100 ease-out'
