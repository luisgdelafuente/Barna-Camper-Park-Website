import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { faqSchema } from '../shared/site/schema'
import { Header } from '../shared/components/Header'
import { PageHeading } from '../shared/components/PageHeading'
import { FAQAccordion } from '../shared/components/FAQAccordion'
import { ContactBlock } from '../shared/components/ContactBlock'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'
import { CookieBar } from '../shared/components/CookieBar'

type Props = Partial<typeof args>

export default function FAQ(props: Props) {
  const { firstOpen } = { ...args, ...props }
  return (
    <BrandProviders path={paths.faq}>
      <Seo title={t.faq.meta.title} description={t.faq.meta.description} path={paths.faq} jsonLd={[faqSchema()]} />
      <Header />
      <main id="contenido">
        <PageHeading title={t.faq.h1} intro={t.faq.intro} />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
          <FAQAccordion key={String(firstOpen)} items={t.faq.items} headingLevel={2} defaultOpen={firstOpen ? [t.faq.items[0].id] : []} />
          <ContactBlock />
        </div>
      </main>
      <Footer />
      <MobileActionBar />
      <CookieBar />
    </BrandProviders>
  )
}

export const args = {
  firstOpen: true,
}

export const argTypes = {
  firstOpen: { control: 'boolean' },
}
