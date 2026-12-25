import { pageMeta } from '@/lib/virellis/meta'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { content } from '@/lib/virellis/content'
import { Reveal, Counter } from '@/components/virellis/ui'

import ServiceList from '@/components/virellis/ServiceList'

export const metadata = pageMeta('/', 'Digital Transformation Consulting in Edmonton', 'Virellis helps small businesses and enterprise teams in Edmonton and across Alberta modernise systems, automate workflows and adopt AI.')

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Virellis',
  url: 'https://vrls.ca/',
  publisher: { '@id': 'https://vrls.ca/#organisation' },
}

const App = () => {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <section className="home-intro">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="intro-copy">
            <p className="practice-label">{content.hero.eyebrow}</p>
            <h1>Making digital <br />transformation <br />work in the <br /><span>real world.</span></h1>
            <p className="intro-summary">{content.hero.subtitle}</p>
            <div className="intro-links">
              <Link href="/services" className="btn-gold">Explore expertise <ArrowRight size={17}/></Link>
              <Link href="/contact" className="btn-ghost">Start a conversation <ArrowUpRight size={17}/></Link>
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Experience" className="border-y border-border">
        <dl className="experience mx-auto max-w-7xl px-6 md:px-10">
          {content.metrics.items.map(m => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.display || <Counter {...m} />}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-16 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#f4f1ff] p-7 md:p-10">
          <div>
            <p className="practice-label">FOR SMALL BUSINESSES</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Still doing paperwork after hours?</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">Start with a free checklist or explore the $495 CAD Digital Business Health Check.</p>
          </div>
          <Link href="/small-business" className="btn-gold inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium">Small business services <ArrowRight size={16}/></Link>
        </div>
      </section>

      {/* CAPABILITIES PREVIEW */}
      <section className="relative pt-20 md:pt-24 bg-paper">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <p className="text-[11px] tracking-[0.45em] text-gold/80">{content.studio.eyebrow}</p>
            <h2 className="font-display mt-5 text-3xl md:text-5xl font-semibold leading-[1.1] tracking-tight">{content.studio.title}</h2>
            <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">{content.studio.subtitle}</p>
          </Reveal>
          <ServiceList />
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-paper">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] p-10 md:p-16 text-center" style={{ background: 'linear-gradient(135deg, #f8f7ff 0%, #ebe7ff 100%)' }}>
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/20 blur-[80px]" />
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight">What’s holding your project back?</h2>
              <p className="mx-auto mt-5 max-w-xl text-muted-foreground">Tell us what you’re trying to change and where progress has slowed. We’ll use the call to identify a practical first step.</p>
              <Link href="/contact" className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium">
                Request a discovery call <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

export default App
