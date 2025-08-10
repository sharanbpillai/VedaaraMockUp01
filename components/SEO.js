import Head from 'next/head'
export default function SEO({ title, description, url, image }){
  const siteTitle = 'Vedaara Exports — Ethical, Organic & Sustainable Products from India'
  return (
    <Head>
      <title>{title ? `${title} | Vedaara Exports` : siteTitle}</title>
      <meta name="description" content={description || 'Certified organic moringa, turmeric, spice extracts and eco-handicrafts, export-ready from India.'} />
      <meta property="og:title" content={title || siteTitle} />
      <meta property="og:description" content={description || ''} />
      <meta property="og:url" content={url || 'https://www.vedaaraexports.com'} />
      <meta property="og:type" content="website" />
      {image && <meta property="og:image" content={image} />}
      <link rel="canonical" href={url || 'https://www.vedaaraexports.com'} />
    </Head>
  )
}
