import React from 'react'

type Doc = { h1: string; updated: string; sections: { h2: string; p: string }[] }

export function LegalContent({ doc }: { doc: Doc }) {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-10 sm:px-6 lg:pt-16">
      <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2.5rem]">{doc.h1}</h1>
      <p className="mt-3 text-base">{doc.updated}</p>
      {doc.sections.map((s) => (
        <section key={s.h2} className="mt-10">
          <h2 className="text-xl font-bold text-navy">{s.h2}</h2>
          <p className="mt-3 text-lg leading-relaxed">{s.p}</p>
        </section>
      ))}
    </article>
  )
}
