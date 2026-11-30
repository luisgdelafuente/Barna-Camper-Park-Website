import React from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

import { brand, paths, t } from '../brand'
import { ActionLink } from './ActionLink'

export function BookingSuccess({ headingRef, email }: { headingRef: React.RefObject<HTMLHeadingElement>; email: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      role="status"
      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
      className="mx-auto max-w-2xl rounded-2xl border-2 border-green bg-surface p-6 text-center sm:p-10"
    >
      <CheckCircle2 className="mx-auto h-16 w-16 text-green" aria-hidden="true" />
      <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-3xl font-extrabold text-navy focus:outline-none">
        {t.booking.success.title}
      </h2>
      <p className="mt-3 text-xl font-semibold text-navy">{t.booking.success.text}</p>
      {email && <p className="mt-2 break-all text-base">{email}</p>}
      <p className="mt-4 text-base">{t.booking.success.detail}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ActionLink to={paths.home} variant="outline">
          {t.booking.success.again}
        </ActionLink>
        <ActionLink href={brand.contact.whatsappHrefWithText(t.actions.whatsappMessage)} variant="green">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {t.actions.whatsappLong}
        </ActionLink>
      </div>
    </motion.div>
  )
}
