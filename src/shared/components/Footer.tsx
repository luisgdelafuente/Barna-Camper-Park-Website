import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

import { brand, paths, t } from '../brand'
import { ActionLink } from './ActionLink'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="bg-navy pb-28 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_0.8fr]">
          <div>
            <Logo />
            <address className="mt-6 space-y-3 not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                <span>
                  {brand.address.full}
                  <br />
                  <span className="tabular-nums">GPS {brand.geo.text}</span>
                </span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                <a href={brand.contact.phoneHref} className="tabular-nums underline-offset-4 hover:underline">
                  {brand.contact.phone}
                </a>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                <a href={brand.contact.emailHref} className="break-all underline-offset-4 hover:underline">
                  {brand.contact.email}
                </a>
              </p>
              <p className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                <span>
                  {t.hours.reception}
                  <br />
                  {t.hours.access}
                </span>
              </p>
            </address>
            <ActionLink href={brand.contact.whatsappHrefWithText(t.actions.whatsappMessage)} variant="green" className="mt-6">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {t.actions.whatsappLong}
            </ActionLink>
          </div>

          <div>
            <h2 className="text-base font-bold text-amber">{t.footer.sitemapH2}</h2>
            <ul className="mt-4 space-y-1">
              {t.footer.sitemap.map((l) => (
                <li key={l.key}>
                  <Link to={paths[l.key]} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold text-amber">{t.footer.legalH2}</h2>
            <ul className="mt-4 space-y-1">
              {t.footer.legal.map((l) => (
                <li key={l.key}>
                  <Link to={paths[l.key]} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm leading-relaxed text-white/85 md:col-span-2 lg:col-span-1">{t.footer.crawler}</p>
        </div>

        <p className="mt-12 border-t border-white/15 pt-6 text-sm text-white/80">{t.footer.copyright(2025)}</p>
      </div>
    </footer>
  )
}
