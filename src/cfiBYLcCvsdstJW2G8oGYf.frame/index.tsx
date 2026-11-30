import React from 'react'

import { paths, t } from '../shared/brand'
import { BrandProviders } from '../shared/site/BrandProviders'
import { Seo } from '../shared/site/Seo'
import { campgroundSchema } from '../shared/site/schema'
import { Header } from '../shared/components/Header'
import { HomeHero } from '../shared/components/HomeHero'
import { TrustBar } from '../shared/components/TrustBar'
import { FacilitiesTeaser } from '../shared/components/FacilitiesTeaser'
import { HowItWorks } from '../shared/components/HowItWorks'
import { RatesTeaser } from '../shared/components/RatesTeaser'
import { ReviewsBlock } from '../shared/components/ReviewsBlock'
import { LocationTeaser } from '../shared/components/LocationTeaser'
import { FAQTeaser } from '../shared/components/FAQTeaser'
import { FinalCta } from '../shared/components/FinalCta'
import { Footer } from '../shared/components/Footer'
import { MobileActionBar } from '../shared/components/MobileActionBar'
import { CookieBar } from '../shared/components/CookieBar'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { cookieBar } = { ...args, ...props }
  return (
    <BrandProviders path={paths.home}>
      <Seo title={t.home.meta.title} description={t.home.meta.description} path={paths.home} jsonLd={[campgroundSchema()]} />
      <Header />
      <main id="contenido">
        <HomeHero />
        <TrustBar />
        <FacilitiesTeaser />
        <HowItWorks />
        <RatesTeaser />
        <ReviewsBlock />
        <LocationTeaser />
        <FAQTeaser />
        <FinalCta />
      </main>
      <Footer />
      <MobileActionBar />
      <CookieBar show={cookieBar} />
    </BrandProviders>
  )
}

export const args = {
  cookieBar: true,
}

export const argTypes = {
  cookieBar: { control: 'boolean' },
}
