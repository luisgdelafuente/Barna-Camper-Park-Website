import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { campgroundSchema } from '../shared/site/schema'
import { Header } from '../shared/components/Header'
import { PageHeading } from '../shared/components/PageHeading'
import { LocationDetails } from '../shared/components/LocationDetails'
import { NearbyAndAccess } from '../shared/components/NearbyAndAccess'
import { FinalCta } from '../shared/components/FinalCta'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'
import { CookieBar } from '../shared/components/CookieBar'

export default function Ubicacion() {
  return (
    <BrandProviders path={paths.ubicacion}>
      <Seo title={t.ubicacion.meta.title} description={t.ubicacion.meta.description} path={paths.ubicacion} jsonLd={[campgroundSchema()]} />
      <Header />
      <main id="contenido">
        <PageHeading title={t.ubicacion.h1} intro={t.ubicacion.intro} />
        <LocationDetails />
        <NearbyAndAccess />
        <FinalCta />
      </main>
      <Footer />
      <MobileActionBar />
      <CookieBar />
    </BrandProviders>
  )
}
