import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { Header } from '../shared/components/Header'
import { LegalContent } from '../shared/components/LegalContent'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'

export default function AvisoLegal() {
  const doc = t.legal.avisoLegal
  return (
    <BrandProviders path={paths.avisoLegal}>
      <Seo title={doc.meta.title} description={doc.meta.description} path={paths.avisoLegal} />
      <Header />
      <main id="contenido">
        <LegalContent doc={doc} />
      </main>
      <Footer />
      <MobileActionBar />
    </BrandProviders>
  )
}
