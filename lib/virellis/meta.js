export function pageMeta(path, title, description) {
  const image = '/social/' + (path.slice(1).replaceAll('/', '-') || 'home') + '.jpg'
  const full = title.includes('Virellis') ? title : title + ' | Virellis'
  return {
    title: { absolute: full }, description, alternates: { canonical: path },
    openGraph: {
      type: path.startsWith('/insights/') ? 'article' : 'website',
      title: full, description, url: path, siteName: 'Virellis', locale: 'en_CA',
      images: [{ url: image, width: 1200, height: 630, alt: full }],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [image] },
  }
}
