import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { Header } from '../shared/components/Header'
import { LegalContent } from '../shared/components/LegalContent'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'

export default function Cookies() {
  const doc = t.legal.cookies
  return (
    <BrandProviders path={paths.cookies}>
      <Seo title={doc.meta.title} description={doc.meta.description} path={paths.cookies} />
      <Header />
      <main id="contenido">
        <LegalContent doc={doc} />
      </main>
      <Footer />
      <MobileActionBar />
    </BrandProviders>
  )
}
