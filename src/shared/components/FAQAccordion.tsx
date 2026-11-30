import React, { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

type Item = { id: string; q: string; a: string; detail: string }

/**
 * Accessible accordion: real <button>s with aria-expanded / aria-controls,
 * ↑ ↓ Home End move between questions. Answers stay in the DOM so they can
 * be read and quoted; the direct one-sentence reply always comes first.
 */
export function FAQAccordion({ items, defaultOpen = [], headingLevel = 3 }: { items: Item[]; defaultOpen?: string[]; headingLevel?: 2 | 3 }) {
  const [open, setOpen] = useState<string[]>(defaultOpen)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const H = `h${headingLevel}` as 'h2' | 'h3'

  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = items.length - 1
    const map: Record<string, number> = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }
    if (e.key in map) {
      e.preventDefault()
      refs.current[map[e.key]]?.focus()
    }
  }

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {items.map((item, i) => {
        const isOpen = open.includes(item.id)
        return (
          <div key={item.id}>
            <H className="m-0">
              <button
                ref={(el) => {
                  refs.current[i] = el
                }}
                type="button"
                id={`faq-btn-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKey(e, i)}
                className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-lg font-bold text-navy hover:bg-paper sm:px-6"
              >
                <span>{item.q}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-6 w-6 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </H>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-btn-${item.id}`}
              className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden" {...(!isOpen ? { 'aria-hidden': true } : {})}>
                <div className="px-5 pb-6 sm:px-6">
                  <p className="text-lg font-semibold text-navy">{item.a}</p>
                  <p className="mt-2 text-base leading-relaxed">{item.detail}</p>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
