import { brand, t } from '../brand'

/** Campground / LocalBusiness JSON-LD, built only from brand.ts. */
export function campgroundSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Campground', 'LocalBusiness'],
    '@id': `${brand.siteUrl}/#business`,
    name: brand.name,
    description: t.schema.description,
    url: brand.siteUrl,
    telephone: brand.contact.phone,
    email: brand.contact.email,
    image: [brand.images.hero, brand.images.aerial, brand.images.service],
    address: {
      '@type': 'PostalAddress',
      streetAddress: brand.address.street,
      postalCode: brand.address.postalCode,
      addressLocality: brand.address.locality,
      addressRegion: brand.address.region,
      addressCountry: brand.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: brand.geo.lat,
      longitude: brand.geo.lng,
    },
    hasMap: brand.links.googleMaps,
    openingHours: brand.openingHoursSchema,
    priceRange: brand.priceRange,
    currenciesAccepted: brand.currency,
    petsAllowed: true,
    maximumAttendeeCapacity: brand.capacity.total,
    amenityFeature: t.schema.amenities.map((name) => ({
      '@type': 'LocationFeatureSpecification',
      name,
      value: true,
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: brand.ratings.google.value,
      reviewCount: brand.ratings.google.count,
      bestRating: brand.ratings.google.best,
    },
  }
}

/** FAQPage JSON-LD: direct answer first, then the detail. */
export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: `${item.a} ${item.detail}` },
    })),
  }
}
