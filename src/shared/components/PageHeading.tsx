import React from 'react'

/** The page's single H1 and its one-line intro. */
export function PageHeading({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:pb-10 lg:pt-16">
      <h1 className="max-w-4xl text-[2rem] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-[2.5rem] lg:text-[3rem]">{title}</h1>
      {intro && <p className="mt-4 max-w-3xl text-lg leading-relaxed lg:text-xl">{intro}</p>}
      {children}
    </div>
  )
}
