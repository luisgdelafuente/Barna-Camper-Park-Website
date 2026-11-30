import React from 'react'
import { MessageCircle } from 'lucide-react'

import { brand, paths, t } from '../brand'
import { ActionLink } from './ActionLink'

/** Navy closing band with the two actions that matter. Copy is overridable per page. */
export function FinalCta({ title = t.home.finalCta.title, text = t.home.finalCta.text }: { title?: string; text?: string }) {
  return (
    <section aria-labelledby="cta-title" className="bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-[1.75rem] font-extrabold leading-tight tracking-tight lg:text-[2.25rem]">
            {title}
          </h2>
          <p className="mt-3 text-lg text-white/90">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <ActionLink to={paths.reservar} size="lg">
            {t.actions.book}
          </ActionLink>
          <ActionLink href={brand.contact.whatsappHrefWithText(t.actions.whatsappMessage)} variant="white" size="lg">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t.actions.whatsapp}
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
