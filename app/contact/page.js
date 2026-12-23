import { Suspense } from 'react'
import Enquiry from './Enquiry'

export default function ContactPage() {
  const formsEnabled = process.env.NETLIFY === 'true' || process.env.ENABLE_NETLIFY_FORMS === 'true'
  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-6 pb-24 pt-32 md:px-10 lg:grid-cols-2 lg:gap-20 lg:pt-44">
      <section>
        <p className="practice-label">CONTACT</p>
        <h1 className="mt-7 text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-6xl lg:text-[clamp(2.5rem,4.6vw,3.75rem)]">
          Let’s talk about your digital transformation.
        </h1>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
          Talk to Virellis about modernising your systems, automating manual work or helping your teams adopt AI. Tell us where you’re starting and what you want to improve.
        </p>
        <a href="mailto:hello@vrls.ca" className="link-underline mt-6 inline-block text-lg font-medium text-electric">hello@vrls.ca</a>
      </section>
      <Suspense fallback={<p>Loading enquiry form…</p>}><Enquiry formsEnabled={formsEnabled} /></Suspense>
    </main>
  )
}

export const metadata = {
  title: { absolute: 'Contact Virellis | Digital Transformation Consulting' },
  description: 'Request a discovery call with Virellis to discuss your digital transformation strategy, enterprise system upgrades, AI adoption or process automation.',
  alternates: { canonical: '/contact' },
}
