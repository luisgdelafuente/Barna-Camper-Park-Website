import React from 'react'
import { AlertCircle } from 'lucide-react'

export function Field({
  id,
  label,
  hint,
  error,
  className = '',
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className="block text-base font-semibold text-navy">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 text-sm">
          {hint}
        </p>
      )}
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-base font-semibold text-danger">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

type Option = { value: string; label: string; hint?: string }

/** Big radio cards: thumb-friendly, real radios underneath. */
export function ChoiceGroup({
  name,
  legend,
  value,
  onChange,
  options,
  columns = 2,
}: {
  name: string
  legend: string
  value: string
  onChange: (v: string) => void
  options: Option[]
  columns?: 2 | 3
}) {
  const cols = columns === 3 ? 'grid-cols-1 min-[480px]:grid-cols-3' : 'grid-cols-2'
  return (
    <fieldset className="min-w-0">
      <legend className="text-base font-semibold text-navy">{legend}</legend>
      <div className={`mt-2 grid gap-2 ${cols}`}>
        {options.map((o) => {
          const on = o.value === value
          return (
            <label
              key={o.value}
              className={`flex min-h-12 cursor-pointer flex-col justify-center rounded-xl border-2 px-4 py-2.5 transition-colors duration-150 ease-out has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber ${
                on ? 'border-navy bg-navy text-white' : 'border-line bg-surface text-navy hover:border-navy'
              }`}
            >
              <input type="radio" name={name} value={o.value} checked={on} onChange={() => onChange(o.value)} className="sr-only" />
              <span className="text-base font-bold">{o.label}</span>
              {o.hint && <span className={`text-sm ${on ? 'text-white' : 'text-ink'}`}>{o.hint}</span>}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export const inputCls = (invalid: boolean) =>
  `block min-h-12 w-full min-w-0 rounded-xl border-2 bg-surface px-3 text-base text-navy tabular-nums focus:outline-none focus-visible:outline-3 focus-visible:outline-amber ${
    invalid ? 'border-danger' : 'border-line hover:border-ink/40 focus:border-navy'
  }`
