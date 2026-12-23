import { Suspense } from 'react'
import Enquiry from './Enquiry'

export default function ContactPage() {
  const formsEnabled = process.env.NETLIFY === 'true' || process.env.ENABLE_NETLIFY_FORMS === 'true'
  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-6 pb-24 pt-32 md:px-10 lg:grid-cols-2 lg:gap-20 lg:pt-44">
      <section>
        <p className="practice-label">CONTACT</p>
        <h1 className="mt-7 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          Let’s talk about what’s changing.
        </h1>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
          What’s getting in the way of your team’s work? Share a few details and suggest a time for a discovery call.
        </p>
        <a href="mailto:hello@vrls.ca" className="link-underline mt-6 inline-block text-lg font-medium text-electric">hello@vrls.ca</a>
      </section>
      <Suspense fallback={<p>Loading enquiry form…</p>}><Enquiry formsEnabled={formsEnabled} /></Suspense>
    </main>
  )
}

export const metadata = {
  title: 'Request a discovery call',
  description: 'Tell Virellis about your delivery or change management challenge and request a conversation.',
  alternates: { canonical: '/contact' },
}
