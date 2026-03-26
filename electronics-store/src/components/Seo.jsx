import { Helmet } from 'react-helmet-async'

export function Seo({ title, description, path = '' }) {
  const site = 'NexaTech'
  const fullTitle = title ? `${title} | ${site}` : `${site} — Electronics Store`
  const desc =
    description ||
    'Shop premium phones, laptops, audio, and accessories. Persistent cart, dark mode, and fast checkout preview.'
  const url = typeof window !== 'undefined' ? window.location.origin + path : ''

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {url ? <meta property="og:url" content={url} /> : null}
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  )
}
