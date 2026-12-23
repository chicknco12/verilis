import './globals.css'
import { Providers } from './providers'
import SiteChrome from '@/components/virellis/SiteChrome'

export const metadata = {
  metadataBase: new URL('https://vrls.ca'),
  title: { default: 'Virellis | Agile Consulting and Change Management', template: '%s | Virellis' },
  description:
    'Virellis helps complex organisations build agile ways of working and lead change that lasts. Practical consulting for delivery, operating models and adoption.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <body>
        <Providers>
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  )
}
