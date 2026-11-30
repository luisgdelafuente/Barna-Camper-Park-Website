import React, { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'

import { brand, t } from '../brand'

type Status = 'idle' | 'copied' | 'error'

/** GPS shown as text, with a copy button announced through aria-live. */
export function GpsCopy({ large = false, className = '' }: { large?: boolean; className?: string }) {
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    if (status !== 'copied') return
    const id = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(id)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brand.geo.text)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className={className}>
      <p className="text-base font-semibold text-ink">
        {t.ubicacion.gpsH2} <span className="font-normal">({t.ubicacion.gpsLabel})</span>
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <p className={`select-all font-extrabold tabular-nums tracking-tight text-navy ${large ? 'text-[2rem] sm:text-5xl' : 'text-[1.75rem] sm:text-3xl'}`}>
          {brand.geo.text}
        </p>
        <button
          type="button"
          onClick={copy}
          className={`inline-flex min-h-12 items-center gap-2 rounded-xl border-2 px-4 text-base font-semibold transition-colors duration-150 ease-out ${
            status === 'copied' ? 'border-green bg-green text-white' : 'border-navy bg-surface text-navy hover:bg-navy hover:text-white'
          }`}
        >
          {status === 'copied' ? <Check className="h-5 w-5" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
          {status === 'copied' ? t.ubicacion.copied : t.ubicacion.copy}
        </button>
      </div>
      <p aria-live="polite" role="status" className="text-sm font-semibold">
        {status === 'copied' && <span className="sr-only">{t.ubicacion.copiedAnnounce}</span>}
        {status === 'error' && <span className="mt-2 block text-danger">{t.ubicacion.copyError}</span>}
      </p>
    </div>
  )
}
