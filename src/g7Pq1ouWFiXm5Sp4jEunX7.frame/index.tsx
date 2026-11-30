import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { Header } from '../shared/components/Header'
import { PageHeading } from '../shared/components/PageHeading'
import { BookingSteps, type SubmitMode, type BookingStatus } from '../shared/components/BookingSteps'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'

type Props = Partial<typeof args>

export default function Reservar(props: Props) {
  const { step, status, envio } = { ...args, ...props }
  return (
    <BrandProviders path={paths.reservar}>
      <Seo title={t.booking.meta.title} description={t.booking.meta.description} path={paths.reservar} />
      <Header />
      <main id="contenido">
        <PageHeading title={t.booking.h1} intro={t.booking.intro} />
        <BookingSteps
          key={`${step}-${status}`}
          initialStep={step as 1 | 2 | 3}
          initialStatus={status as BookingStatus}
          submitMode={envio as SubmitMode}
        />
      </main>
      <Footer />
      <MobileActionBar />
    </BrandProviders>
  )
}

export const args = {
  step: 1,
  status: 'idle',
  envio: 'simular-exito',
}

export const argTypes = {
  step: { control: 'radio', options: [1, 2, 3] },
  status: { control: 'select', options: ['idle', 'sending', 'success', 'error'] },
  envio: { control: 'radio', options: ['simular-exito', 'simular-error', 'api-real'] },
}
