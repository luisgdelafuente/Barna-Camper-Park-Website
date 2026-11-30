import React from 'react'
import { Helmet } from 'react-helmet-async'

import { brand, t } from '../brand'

type Props = {
  title: string
  description: string
  path: string
  jsonLd?: object[]
}

/** Per-page title, description, Open Graph and optional JSON-LD. */
export function Seo({ title, description, path, jsonLd = [] }: Props) {
  const url = `${brand.siteUrl}${path === '/' ? '' : path}`
  return (
    <Helmet htmlAttributes={{ lang: t.lang.slice(0, 2) }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={brand.name} />
      <meta property="og:locale" content={t.lang.replace('-', '_')} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={brand.images.hero} />
      <meta name="geo.position" content={`${brand.geo.lat};${brand.geo.lng}`} />
      <meta name="geo.placename" content={brand.address.locality} />
      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  )
}
