import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { Header } from '../shared/components/Header'
import { PageHeading } from '../shared/components/PageHeading'
import { RatesTable } from '../shared/components/RatesTable'
import { PriceGuarantee } from '../shared/components/PriceGuarantee'
import { FinalCta } from '../shared/components/FinalCta'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'
import { CookieBar } from '../shared/components/CookieBar'

export default function Tarifas() {
  return (
    <BrandProviders path={paths.tarifas}>
      <Seo title={t.tarifas.meta.title} description={t.tarifas.meta.description} path={paths.tarifas} />
      <Header />
      <main id="contenido">
        <PageHeading title={t.tarifas.h1} intro={t.tarifas.intro} />
        <RatesTable />
        <PriceGuarantee />
        <FinalCta title={t.tarifas.cta.title} text={t.tarifas.cta.text} />
      </main>
      <Footer />
      <MobileActionBar />
      <CookieBar />
    </BrandProviders>
  )
}
