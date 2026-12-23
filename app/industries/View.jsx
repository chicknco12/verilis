import Link from 'next/link'
import { byId } from '@/lib/virellis/services'


import { content } from '@/lib/virellis/content'
import { Reveal, Counter, PageHeader } from '@/components/virellis/ui'

const examples = {
  Government: ['strategy', 'Plan a public service redesign around application delays, approval steps and the needs of people using the service.'],
  'Financial Services': ['delivery', 'Coordinate a banking platform rollout across operations, risk and engineering with shared milestones and decision owners.'],
  Healthcare: ['change', 'Help clinical and administrative teams practise new scheduling and referral workflows before a system goes live.'],
  Technology: ['agile', 'Reduce the wait between a product decision and a release by resolving cross-team dependencies earlier.'],
  Retail: ['product', 'Plan an ERP migration around order fulfilment, stock accuracy and peak trading periods.'],
  Telecommunications: ['ai', 'Test whether automated routing can reduce support queues while giving agents a clear way to handle exceptions.'],
  Consulting: ['delivery', 'Give client sponsors and delivery partners a common view of scope, risk and decisions across workstreams.'],
}

const App = () => {
  return (
    <main>
      <PageHeader
        eyebrow="INDUSTRIES"
        title="Digital transformation by industry"
        subtitle="Explore examples of the problems our consultants can help your team solve."
      />

      {/* INDUSTRY GRID */}
      <section className="relative py-16 md:py-20 bg-paper">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.industries.map((ind, i) => (
              <Reveal key={ind} delay={(i % 3) * 0.08}>
                <div className="card-domain rounded-2xl p-7 h-full">
                  <div className="font-display text-xs tracking-[0.3em] text-gold/80">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{ind}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {examples[ind][1]}
                  </p>
                  <Link href={byId[examples[ind][0]].href} className="mt-5 block text-sm font-medium text-electric">{byId[examples[ind][0]].name} ↗</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="relative py-24 bg-[#F4F6F8]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <p className="text-[11px] tracking-[0.45em] text-gold/80">{content.metrics.eyebrow}</p>
            <h2 className="font-display mt-5 text-3xl md:text-4xl font-semibold tracking-tight">{content.metrics.title}</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {content.metrics.items.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.08}>
                <div className="glass rounded-2xl p-7">
                  <div className="font-display text-3xl md:text-4xl font-semibold text-gold-gradient">
                    {m.display ? m.display : <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} decimals={m.decimals} />}
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">{m.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
