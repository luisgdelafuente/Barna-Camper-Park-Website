import React from 'react'

import { brand, t } from '../brand'

/**
 * Schematic plan of the area: entrance + barrier, three pitch rows,
 * two 8 m lanes, service station and turning area. Every label is also
 * repeated in the HTML legend so it stays readable on a phone.
 */
export function SitePlan() {
  const p = t.instalaciones.plan
  const std = Array.from({ length: 16 })
  const xl = Array.from({ length: 12 })
  const rowX = 110
  const rowW = 420

  return (
    <section aria-labelledby="plan-title" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <div className="grid gap-8 rounded-2xl border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12">
        <div className="min-w-0">
          <h2 id="plan-title" className="text-2xl font-extrabold tracking-tight text-navy lg:text-3xl">
            {p.h2}
          </h2>
          <p className="mt-2 text-base">{p.intro}</p>

          <svg viewBox="0 0 640 420" role="img" aria-label={p.aria} className="mt-6 h-auto w-full font-sans">
            {/* site + fence */}
            <rect x="10" y="10" width="620" height="400" rx="14" className="fill-paper stroke-navy" strokeWidth="3" strokeDasharray="10 6" />

            {/* lanes: A (top), B (bottom), left connector, right turning area */}
            <rect x="20" y="92" width="600" height="56" className="fill-line" />
            <rect x="10" y="306" width="620" height="56" className="fill-line" />
            <rect x="20" y="92" width="84" height="270" className="fill-line" />
            <rect x="536" y="20" width="84" height="342" rx="6" className="fill-line" />
            <text x="578" y="182" textAnchor="middle" className="fill-navy text-[15px] font-bold" transform="rotate(-90 578 182)">
              {p.turning}
            </text>

            {/* lane labels */}
            <text x="320" y="126" textAnchor="middle" className="fill-navy text-[16px] font-bold">
              ← {p.lane} →
            </text>
            <text x="320" y="340" textAnchor="middle" className="fill-navy text-[16px] font-bold">
              ← {p.lane} →
            </text>

            {/* row 1: standard, facing lane A */}
            {std.map((_, i) => (
              <rect key={`a${i}`} x={rowX + (i * rowW) / 16 + 1} y="24" width={rowW / 16 - 2} height="64" rx="2" className="fill-surface stroke-navy" strokeWidth="1.5" />
            ))}
            {/* row 2: standard, back to back with XL */}
            {std.map((_, i) => (
              <rect key={`b${i}`} x={rowX + (i * rowW) / 16 + 1} y="152" width={rowW / 16 - 2} height="64" rx="2" className="fill-surface stroke-navy" strokeWidth="1.5" />
            ))}
            {/* row 3: XL, facing lane B */}
            {xl.map((_, i) => (
              <rect key={`c${i}`} x={rowX + (i * rowW) / 12 + 1} y="220" width={rowW / 12 - 2} height="82" rx="2" className="fill-amber-soft stroke-amber" strokeWidth="2" />
            ))}

            {/* bottom strip: entrance, service, reception, pets */}
            <rect x="10" y="306" width="6" height="56" className="fill-paper" />
            <line x1="10" y1="300" x2="10" y2="368" className="stroke-amber" strokeWidth="7" strokeLinecap="round" />
            <line x1="22" y1="312" x2="22" y2="356" className="stroke-navy" strokeWidth="3" />
            <text x="22" y="392" className="fill-navy text-[16px] font-bold">
              ↑ {p.entrance}
            </text>

            <rect x="220" y="368" width="150" height="34" rx="6" className="fill-green" />
            <text x="295" y="390" textAnchor="middle" className="fill-white text-[13px] font-bold">
              {p.service}
            </text>
            <rect x="380" y="368" width="96" height="34" rx="6" className="fill-navy" />
            <text x="428" y="390" textAnchor="middle" className="fill-white text-[13px] font-bold">
              {p.reception}
            </text>
            <rect x="486" y="368" width="134" height="34" rx="6" className="fill-green-soft stroke-green" strokeWidth="1.5" />
            <text x="553" y="390" textAnchor="middle" className="fill-green text-[13px] font-bold">
              {p.pets}
            </text>
          </svg>
        </div>

        <ul className="min-w-0 space-y-5 self-center">
          <Legend swatch="border-navy bg-surface" title={p.legendStandard(brand.capacity.standard.count)} />
          <Legend swatch="border-amber bg-amber-soft" title={p.legendXl(brand.capacity.xl.count)} />
          <Legend swatch="border-green bg-green" title={`${p.service} · ${p.legendService}`} />
          <Legend swatch="border-line bg-line" title={`${p.lane} · ${p.turning}`} />
          <Legend swatch="border-amber bg-amber" title={p.entrance} />
        </ul>
      </div>
    </section>
  )
}

function Legend({ swatch, title }: { swatch: string; title: string }) {
  return (
    <li className="flex items-center gap-4">
      <span aria-hidden="true" className={`h-8 w-8 shrink-0 rounded-md border-2 ${swatch}`} />
      <span className="text-lg font-semibold leading-snug text-navy">{title}</span>
    </li>
  )
}
