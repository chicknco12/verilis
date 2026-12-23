
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { content } from '@/lib/virellis/content'
import { Reveal, Counter } from '@/components/virellis/ui'

export const metadata = { alternates: { canonical: '/' } }
const services = ['/agile-consulting', '/change-management', '/expertise/organizational-transformation', '/expertise/product-delivery']

const App = () => {
  return (
    <main>
      <section className="home-intro">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="intro-copy">
            <p className="practice-label">{content.hero.eyebrow}</p>
            <h1>Make change<br />work in the<br /><span>real world.</span></h1>
            <p className="intro-summary">{content.hero.subtitle}</p>
            <div className="intro-links">
              <Link href="/agile-consulting" className="btn-gold">Agile consulting <ArrowRight size={17}/></Link>
              <Link href="/change-management" className="btn-ghost">Change management <ArrowRight size={17}/></Link>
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

      {/* CAPABILITIES PREVIEW */}
      <section className="relative pt-20 md:pt-24 bg-paper">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <p className="text-[11px] tracking-[0.45em] text-gold/80">{content.studio.eyebrow}</p>
            <h2 className="font-display mt-5 text-3xl md:text-5xl font-semibold leading-[1.1] tracking-tight">{content.studio.title}</h2>
            <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">{content.studio.subtitle}</p>
          </Reveal>
          <div className="mt-16 divide-y divide-border border-y border-border">
            {content.domains.slice(0, 4).map((d, i) => {
              return (
                <Reveal key={d.name} delay={i * 0.06}>
                  <Link href={services[i]} className="group grid gap-4 py-8 md:grid-cols-[100px_1fr_1.2fr_auto] md:items-center">
                    <span className="text-xs tracking-[0.25em] text-electric">{d.n}</span>
                    <h3 className="font-display text-2xl font-medium tracking-tight">{d.name}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-electric" />
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-paper">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] p-10 md:p-16 text-center" style={{ background: 'linear-gradient(135deg, #f8f7ff 0%, #ebe7ff 100%)' }}>
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/20 blur-[80px]" />
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight">Ready to make change stick?</h2>
              <p className="mx-auto mt-5 max-w-xl text-muted-foreground">Start with the work, the people and the decisions that will make the difference.</p>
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
