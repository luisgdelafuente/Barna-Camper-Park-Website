import React from 'react'
import { Clock, Mail, MessageCircle, Phone } from 'lucide-react'

import { brand, t } from '../brand'
import { ActionLink } from './ActionLink'

/** Phone, WhatsApp, email and hours. Sits beside a form or an FAQ. */
export function ContactBlock({ title = t.booking.contactH2 }: { title?: string }) {
  return (
    <aside aria-labelledby="contact-title" className="h-fit rounded-2xl bg-surface p-6 sm:p-7 lg:sticky lg:top-24">
      <h2 id="contact-title" className="text-xl font-bold text-navy">
        {title}
      </h2>
      <div className="mt-5 grid gap-3">
        <ActionLink href={brand.contact.whatsappHrefWithText(t.actions.whatsappMessage)} variant="green" className="w-full">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {t.actions.whatsappLong}
        </ActionLink>
        <ActionLink href={brand.contact.phoneHref} variant="outline" className="w-full">
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span className="tabular-nums">{brand.contact.phone}</span>
        </ActionLink>
      </div>
      <ul className="mt-6 space-y-3 text-base text-navy">
        <li className="flex gap-3">
          <Mail className="mt-1 h-5 w-5 shrink-0 text-green" aria-hidden="true" />
          <a href={brand.contact.emailHref} className="break-all underline underline-offset-4">
            {brand.contact.email}
          </a>
        </li>
        <li className="flex gap-3">
          <Clock className="mt-1 h-5 w-5 shrink-0 text-green" aria-hidden="true" />
          <span>
            {t.hours.reception}
            <br />
            <span className="font-semibold">{t.hours.access}</span>
          </span>
        </li>
      </ul>
    </aside>
  )
}
