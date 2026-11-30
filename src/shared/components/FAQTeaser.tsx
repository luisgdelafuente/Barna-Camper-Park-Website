import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { paths, t } from '../brand'
import { FAQAccordion } from './FAQAccordion'

export function FAQTeaser() {
  const items = t.home.faq.ids.map((id) => t.faq.items.find((q) => q.id === id)!).filter(Boolean)
  return (
    <section aria-labelledby="faq-title" className="bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14 lg:py-20">
        <div>
          <h2 id="faq-title" className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">
            {t.home.faq.h2}
          </h2>
          <Link to={paths.faq} className="mt-4 inline-flex min-h-12 items-center gap-2 text-lg font-bold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:decoration-navy">
            {t.home.faq.link}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
        <FAQAccordion items={items} />
      </div>
    </section>
  )
}
