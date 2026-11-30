import React from 'react'

import { brand, t } from '../brand'
import { Flag } from './Flag'
import { Stars } from './Stars'

export function ReviewsBlock() {
  const sources = [
    { name: t.home.reviews.google, r: brand.ratings.google, word: t.home.reviews.reviewsWord, href: brand.links.googleReviews },
    { name: t.home.reviews.park4night, r: brand.ratings.park4night, word: t.home.reviews.opinionsWord, href: brand.links.park4night },
  ]
  return (
    <section aria-labelledby="reviews-title" className="bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14 lg:py-20">
        <div>
          <h2 id="reviews-title" className="text-[1.75rem] font-extrabold tracking-tight text-navy lg:text-4xl">
            {t.home.reviews.h2}
          </h2>
          <dl className="mt-8 space-y-6">
            {sources.map((s) => (
              <div key={s.name} className="border-t border-line pt-5">
                <dt className="text-base font-semibold text-navy">{s.name}</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-4xl font-extrabold tabular-nums text-navy">
                    {s.r.value.toLocaleString('es-ES')}
                  </span>
                  <span className="text-base">/ {s.r.best}</span>
                  <Stars value={s.r.value} />
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="w-full text-base underline underline-offset-4 hover:text-navy">
                    <span className="tabular-nums">{s.r.count}</span> {s.word}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm font-semibold text-green">{t.home.reviews.verified}</p>
        </div>

        <ul className="grid gap-5 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {t.reviews.map((r) => (
            <li key={r.name} className="flex flex-col rounded-2xl bg-paper p-6">
              <Stars value={r.rating} />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-navy">
                <p>{r.text}</p>
              </blockquote>
              <footer className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <Flag code={r.country} label={r.countryName} />
                <div className="min-w-0 text-sm">
                  <p className="font-bold text-navy">{r.name}</p>
                  <p>
                    {r.countryName} · {r.date} · {r.source}
                  </p>
                </div>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
