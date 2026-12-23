import './globals.css'
import { Providers } from './providers'
import SiteChrome from '@/components/virellis/SiteChrome'

export const metadata = {
  metadataBase: new URL('https://vrls.ca'),
  verification: { google: 'WxjDtZMWzCBbexw6-wf6dnoAkRVl_zio7HWq2iIzG80' },
  title: { default: 'Digital Transformation Consulting | Virellis', template: '%s | Virellis' },
  description:
    'Virellis helps organisations plan and deliver digital transformation, modernise enterprise systems, adopt AI and support teams through change.',
}

const organisation = {
  '@context': 'https://schema.org', '@type': 'Organization',
  '@id': 'https://vrls.ca/#organisation', name: 'Virellis',
  url: 'https://vrls.ca/', email: 'hello@vrls.ca', description: metadata.description,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
        <Providers>
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  )
}
