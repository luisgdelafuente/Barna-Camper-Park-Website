import React from 'react'
import { Camera } from 'lucide-react'

type Props = {
  src: string
  alt: string
  /** Visible label, e.g. "Foto real: estación de vaciado". */
  tag: string
  caption?: string
  ratio?: string
  priority?: boolean
  className?: string
}

/** A labelled on-site photo slot. Swap `src` in brand.ts for the real photo. */
export function PhotoSlot({ src, alt, tag, caption, ratio = 'aspect-[4/3]', priority, className = '' }: Props) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className={`relative overflow-hidden rounded-2xl bg-line ${ratio}`}>
        <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover" />
        <span className="absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-md bg-navy/90 px-2.5 py-1 text-xs font-semibold text-white">
          <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{tag}</span>
        </span>
      </div>
      {caption && <figcaption className="mt-3 text-base text-ink">{caption}</figcaption>}
    </figure>
  )
}
