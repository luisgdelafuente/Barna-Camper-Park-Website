import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { Header } from '../shared/components/Header'
import { PageHeading } from '../shared/components/PageHeading'
import { SitePlan } from '../shared/components/SitePlan'
import { PhotoGallery } from '../shared/components/PhotoGallery'
import { AmenitiesGrid } from '../shared/components/AmenitiesGrid'
import { AccessSteps } from '../shared/components/AccessSteps'
import { FinalCta } from '../shared/components/FinalCta'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'
import { CookieBar } from '../shared/components/CookieBar'

export default function Instalaciones() {
  return (
    <BrandProviders path={paths.instalaciones}>
      <Seo title={t.instalaciones.meta.title} description={t.instalaciones.meta.description} path={paths.instalaciones} />
      <Header />
      <main id="contenido">
        <PageHeading title={t.instalaciones.h1} intro={t.instalaciones.intro} />
        <SitePlan />
        <AmenitiesGrid />
        <PhotoGallery />
        <AccessSteps />
        <FinalCta title={t.instalaciones.cta.title} text={t.instalaciones.cta.text} />
      </main>
      <Footer />
      <MobileActionBar />
      <CookieBar />
    </BrandProviders>
  )
}
