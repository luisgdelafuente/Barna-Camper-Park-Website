import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { Header } from '../shared/components/Header'
import { AboutStory } from '../shared/components/AboutStory'
import { ValuesList } from '../shared/components/ValuesList'
import { ContactBlock } from '../shared/components/ContactBlock'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'
import { CookieBar } from '../shared/components/CookieBar'

export default function SobreNosotros() {
  return (
    <BrandProviders path={paths.sobreNosotros}>
      <Seo title={t.about.meta.title} description={t.about.meta.description} path={paths.sobreNosotros} />
      <Header />
      <main id="contenido">
        <AboutStory />
        <ValuesList />
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="max-w-xl">
            <ContactBlock title={t.about.contactH2} />
          </div>
        </section>
      </main>
      <Footer />
      <MobileActionBar />
      <CookieBar />
    </BrandProviders>
  )
}
