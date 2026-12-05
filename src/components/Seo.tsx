import { useLocation } from 'react-router-dom'
import { site } from '../config/site'

interface SeoProps {
  /** Page title without the brand suffix. Omit on the homepage. */
  title?: string
  description?: string
  /** Absolute or root-relative image path for social cards. */
  image?: string
  type?: 'website' | 'article'
}

/**
 * Per-page metadata. React 19 hoists <title>, <meta> and <link> into <head> automatically.
 */
export function Seo({ title, description = site.description, image = '/og.png', type = 'website' }: SeoProps) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title} — ${site.brand}` : `${site.brand} — ${site.role}`
  const abs = (path: string) => (site.url && path.startsWith('/') ? site.url + path : path)
  const url = site.url ? site.url + pathname : undefined

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={abs(image)} />
      <meta property="og:site_name" content={site.brand} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={abs(image)} />
      {url && <meta property="og:url" content={url} />}
      {url && <link rel="canonical" href={url} />}
    </>
  )
}
