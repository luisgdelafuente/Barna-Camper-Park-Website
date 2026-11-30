import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AlertCircle, ArrowLeft, ArrowRight, Loader2, MessageCircle } from 'lucide-react'

import { brand, paths, t } from '../brand'
import { addDaysISO, formatDateLong, nightsBetween, quote, todayISO } from '../lib/booking'
import { BookingProgress } from './BookingProgress'
import { ChoiceGroup, Field, inputCls } from './BookingFields'
import { BookingSuccess } from './BookingSuccess'
import { ContactBlock } from './ContactBlock'
import { PriceSummary } from './PriceSummary'

export type BookingStatus = 'idle' | 'sending' | 'success' | 'error'
export type SubmitMode = 'simular-exito' | 'simular-error' | 'api-real'
type Step = 1 | 2 | 3

type Props = {
  initialStep?: Step
  initialStatus?: BookingStatus
  /** Canvas only: simulate the response, or really POST to /api/contact. */
  submitMode?: SubmitMode
}

/** 3-step booking REQUEST. Posts JSON to /api/contact; no payment. */
export function BookingSteps({ initialStep = 1, initialStatus = 'idle', submitMode = 'api-real' }: Props) {
  const [params] = useSearchParams()
  const reduce = useReducedMotion()
  const sample = initialStep > 1 || initialStatus !== 'idle' ? t.booking.sample : null

  const [step, setStep] = useState<Step>(initialStep)
  const [status, setStatus] = useState<BookingStatus>(initialStatus)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [data, setData] = useState(() => {
    const arrival = params.get('llegada') || todayISO()
    const dep = params.get('salida')
    return {
      arrival,
      departure: dep && nightsBetween(arrival, dep) > 0 ? dep : addDaysISO(arrival, 1),
      vehicle: t.vehicles.some((v) => v.value === params.get('vehiculo')) ? (params.get('vehiculo') as string) : t.vehicles[0].value,
      length: t.booking.lengthOptions[0].value,
      electricity: 'si',
      name: sample?.name ?? '',
      email: sample?.email ?? '',
      phone: sample?.phone ?? '',
      plate: sample?.plate ?? '',
      people: sample?.people ?? '2',
      pet: 'no',
      comments: sample?.comments ?? '',
      privacy: initialStep === 3 && initialStatus !== 'idle',
    }
  })

  const q = useMemo(() => quote(data.arrival, data.departure, data.length === '8a10'), [data.arrival, data.departure, data.length])
  const headingRef = useRef<HTMLHeadingElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    headingRef.current?.focus()
  }, [step, status])

  const set = (k: keyof typeof data) => (v: string | boolean) => {
    setData((d) => ({ ...d, [k]: v }))
    setErrors((e) => {
      const { [k]: _, ...rest } = e
      return rest
    })
  }

  const validate = (s: Step) => {
    const e: Record<string, string> = {}
    if (s === 1 && q.nights < 1) e.departure = t.booking.errors.dates
    if (s === 2) {
      ;(['name', 'email', 'phone', 'plate'] as const).forEach((k) => {
        if (!String(data[k]).trim()) e[k] = t.booking.errors.required
      })
      if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) e.email = t.booking.errors.email
    }
    if (s === 3 && !data.privacy) e.privacy = t.booking.errors.privacy
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => validate(step) && setStep((s) => (s < 3 ? ((s + 1) as Step) : s))
  const back = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) return next()
    if (!validate(3)) return
    setStatus('sending')
    try {
      if (submitMode === 'api-real') {
        const res = await fetch(brand.links.contactApi, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'booking_request', ...data, nights: q.nights, total: q.total, currency: brand.currency }),
        })
        if (!res.ok) throw new Error(String(res.status))
      } else {
        await new Promise((r) => setTimeout(r, 900))
        if (submitMode === 'simular-error') throw new Error('simulated')
      }
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <BookingSuccess headingRef={headingRef} email={data.email} />
      </div>
    )
  }

  const stepTitle = t.booking.steps[step - 1]
  const lengthLabel = t.booking.lengthOptions.find((o) => o.value === data.length)

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-10">
      <form onSubmit={submit} noValidate className="min-w-0 rounded-2xl border border-line bg-surface p-5 sm:p-8">
        <BookingProgress step={step} />

        <h2 ref={headingRef} tabIndex={-1} className="mt-8 text-2xl font-extrabold text-navy focus:outline-none">
          {stepTitle}
        </h2>

        <p role="alert" aria-live="assertive" className="text-base font-semibold text-danger">
          {Object.keys(errors).length > 0 && <span className="mt-3 block">{t.booking.errors.fixFields}</span>}
        </p>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={reduce ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mt-6"
          >
            {step === 1 && (
              <div className="grid gap-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="arrival" label={t.booking.fields.arrival}>
                    <input
                      id="arrival"
                      type="date"
                      min={todayISO()}
                      value={data.arrival}
                      onChange={(e) => {
                        set('arrival')(e.target.value)
                        if (nightsBetween(e.target.value, data.departure) < 1) set('departure')(addDaysISO(e.target.value, 1))
                      }}
                      className={inputCls(false)}
                    />
                  </Field>
                  <Field id="departure" label={t.booking.fields.departure} error={errors.departure}>
                    <input
                      id="departure"
                      type="date"
                      min={addDaysISO(data.arrival, 1)}
                      value={data.departure}
                      onChange={(e) => set('departure')(e.target.value)}
                      aria-invalid={!!errors.departure}
                      aria-describedby={errors.departure ? 'departure-error' : undefined}
                      className={inputCls(!!errors.departure)}
                    />
                  </Field>
                </div>
                <ChoiceGroup name="vehicle" legend={t.booking.fields.vehicle} value={data.vehicle} onChange={set('vehicle')} options={t.vehicles} columns={3} />
                <ChoiceGroup name="length" legend={t.booking.fields.length} value={data.length} onChange={set('length')} options={t.booking.lengthOptions} columns={2} />
                <ChoiceGroup
                  name="electricity"
                  legend={t.booking.fields.electricity}
                  value={data.electricity}
                  onChange={set('electricity')}
                  options={[
                    { value: 'si', label: t.booking.yes },
                    { value: 'no', label: t.booking.no },
                  ]}
                  columns={2}
                />
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label={t.booking.fields.name} error={errors.name} className="sm:col-span-2">
                  <input id="name" autoComplete="name" value={data.name} onChange={(e) => set('name')(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={inputCls(!!errors.name)} />
                </Field>
                <Field id="email" label={t.booking.fields.email} error={errors.email}>
                  <input id="email" type="email" autoComplete="email" inputMode="email" value={data.email} onChange={(e) => set('email')(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={inputCls(!!errors.email)} />
                </Field>
                <Field id="phone" label={t.booking.fields.phone} error={errors.phone}>
                  <input id="phone" type="tel" autoComplete="tel" inputMode="tel" value={data.phone} onChange={(e) => set('phone')(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} className={inputCls(!!errors.phone)} />
                </Field>
                <Field id="plate" label={t.booking.fields.plate} hint={t.booking.fields.plateHint} error={errors.plate}>
                  <input id="plate" value={data.plate} onChange={(e) => set('plate')(e.target.value.toUpperCase())} aria-invalid={!!errors.plate} aria-describedby={errors.plate ? 'plate-error' : 'plate-hint'} className={`${inputCls(!!errors.plate)} uppercase tracking-wider`} />
                </Field>
                <Field id="people" label={t.booking.fields.people}>
                  <select id="people" value={data.people} onChange={(e) => set('people')(e.target.value)} className={inputCls(false)}>
                    {['1', '2', '3', '4', '5', '6'].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <ChoiceGroup
                    name="pet"
                    legend={t.booking.fields.pet}
                    value={data.pet}
                    onChange={set('pet')}
                    options={[
                      { value: 'si', label: t.booking.yes },
                      { value: 'no', label: t.booking.no },
                    ]}
                    columns={2}
                  />
                </div>
                <Field id="comments" label={t.booking.fields.comments} hint={t.booking.fields.commentsHint} className="sm:col-span-2">
                  <textarea id="comments" rows={3} value={data.comments} onChange={(e) => set('comments')(e.target.value)} aria-describedby="comments-hint" className={`${inputCls(false)} py-3`} />
                </Field>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-6">
                <ReviewGroup title={t.booking.summary.stay} onEdit={() => setStep(1)}>
                  <Row k={t.booking.fields.arrival} v={formatDateLong(data.arrival)} />
                  <Row k={t.booking.fields.departure} v={formatDateLong(data.departure)} />
                  <Row k={t.booking.fields.vehicle} v={t.vehicles.find((v) => v.value === data.vehicle)?.label ?? ''} />
                  <Row k={t.booking.fields.length} v={lengthLabel ? `${lengthLabel.label} · ${lengthLabel.hint}` : ''} />
                  <Row k={t.booking.fields.electricity} v={data.electricity === 'si' ? t.booking.yes : t.booking.no} />
                </ReviewGroup>
                <ReviewGroup title={t.booking.summary.you} onEdit={() => setStep(2)}>
                  <Row k={t.booking.fields.name} v={data.name} />
                  <Row k={t.booking.fields.email} v={data.email} />
                  <Row k={t.booking.fields.phone} v={data.phone} />
                  <Row k={t.booking.fields.plate} v={data.plate} />
                  <Row k={t.booking.fields.people} v={data.people} />
                  <Row k={t.booking.fields.pet} v={data.pet === 'si' ? t.booking.yes : t.booking.no} />
                  {data.comments && <Row k={t.booking.fields.comments} v={data.comments} />}
                </ReviewGroup>

                <div>
                  <label className="flex min-h-12 cursor-pointer items-start gap-3 text-base text-navy">
                    <input
                      type="checkbox"
                      checked={data.privacy}
                      onChange={(e) => set('privacy')(e.target.checked)}
                      aria-invalid={!!errors.privacy}
                      aria-describedby={errors.privacy ? 'privacy-error' : undefined}
                      className="mt-0.5 h-6 w-6 shrink-0 accent-[var(--brand-navy)]"
                    />
                    <span>
                      {t.booking.fields.privacy}{' '}
                      <a href={paths.privacidad} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                        {t.booking.fields.privacyLink}
                      </a>
                    </span>
                  </label>
                  {errors.privacy && (
                    <p id="privacy-error" className="mt-2 flex items-center gap-2 text-base font-semibold text-danger">
                      <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                      {errors.privacy}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <div role="alert" className="rounded-xl border-2 border-danger bg-danger-soft p-5">
                    <p className="flex items-center gap-2 text-lg font-bold text-danger">
                      <AlertCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
                      {t.booking.error.title}
                    </p>
                    <p className="mt-2 text-base text-navy">{t.booking.error.text}</p>
                    <a
                      href={brand.contact.whatsappHrefWithText(t.actions.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-12 items-center gap-2 font-semibold text-navy underline underline-offset-4"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      {t.actions.whatsappLong}
                    </a>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 1 ? (
            <button type="button" onClick={back} disabled={status === 'sending'} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-base font-semibold text-navy hover:bg-paper disabled:opacity-50">
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              {t.booking.back}
            </button>
          ) : (
            <span />
          )}
          <button
            type="submit"
            disabled={status === 'sending'}
            aria-busy={status === 'sending'}
            className="focus-on-amber inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-amber px-7 text-lg font-bold text-navy transition-[background-color,transform] duration-150 ease-out hover:bg-amber-hover active:scale-[0.99] disabled:cursor-wait disabled:opacity-80"
          >
            {status === 'sending' ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                {t.booking.sending}
              </>
            ) : step < 3 ? (
              <>
                {t.booking.next}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </>
            ) : status === 'error' ? (
              t.booking.error.retry
            ) : (
              t.booking.submit
            )}
          </button>
        </div>
        <p aria-live="polite" className="sr-only">
          {status === 'sending' ? t.booking.sending : ''}
        </p>
      </form>

      <div className="grid h-fit gap-6 lg:sticky lg:top-24">
        <PriceSummary quote={q} isXl={data.length === '8a10'} electricity={data.electricity === 'si'} pet={data.pet === 'si'} />
        <ContactBlock />
      </div>
    </div>
  )
}

function ReviewGroup({ title, onEdit, children }: { title: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-line">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <h3 className="text-lg font-bold text-navy">{title}</h3>
        <button type="button" onClick={onEdit} className="min-h-10 rounded-lg px-3 font-semibold text-navy underline underline-offset-4 hover:bg-paper">
          {t.booking.edit}
        </button>
      </div>
      <dl className="divide-y divide-line px-5">{children}</dl>
    </section>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:gap-4">
      <dt className="text-base">{k}</dt>
      <dd className="break-words text-base font-semibold text-navy">{v}</dd>
    </div>
  )
}
