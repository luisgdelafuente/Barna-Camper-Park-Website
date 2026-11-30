import React from 'react'

type Step = { title: string; text: string }

/** A real sequence: numbered, joined by a line, vertical on phones. */
export function NumberedSteps({ steps, className = '' }: { steps: Step[]; className?: string }) {
  const cols = steps.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'
  return (
    <ol className={`relative grid gap-8 ${cols} md:gap-6 ${className}`}>
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-4 md:flex-col md:gap-0">
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute left-6 top-12 h-[calc(100%-1rem)] w-0.5 bg-line md:left-12 md:top-6 md:h-0.5 md:w-[calc(100%-1.5rem)]" />
          )}
          <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-xl font-extrabold tabular-nums text-white">
            {i + 1}
          </span>
          <div className="min-w-0 md:mt-5 md:pr-6">
            <h3 className="text-xl font-bold text-navy">{step.title}</h3>
            <p className="mt-2 text-base leading-relaxed">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
