import { pageMeta } from '@/lib/virellis/meta'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { byId } from '@/lib/virellis/services'
import { content } from '@/lib/virellis/content'
import { slugify } from '@/lib/virellis/slug'

export function serviceMetadata(id) {
  const service = byId[id]
  return pageMeta(service.href, service.title, service.summary)
}

export default function PracticePage({ id }) {
  const service = byId[id]
  const related = byId[service.related]
  const article = content.insights.articles.find(item => item.category === service.article)
  const url = 'https://vrls.ca' + service.href
  const schema = {
    '@context': 'https://schema.org', '@type': 'Service', url,
    name: service.name, serviceType: service.title, description: service.summary,
    provider: { '@id': 'https://vrls.ca/#organisation' },
  }
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className="bg-gradient-to-br from-paper to-[#f2efff]">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-32 md:px-10 md:pb-24 md:pt-44">
          <Link className="practice-label" href="/services">DIGITAL TRANSFORMATION SERVICES</Link>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-tight md:text-7xl">{service.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{service.summary}</p>
          <Link href={'/contact?service=' + id} className="btn-gold mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium">
            Request a discovery call <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-[1fr_1.25fr] lg:gap-24 lg:py-24">
        <div>
          <p className="practice-label">A COMMON CHALLENGE</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">{service.question}</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{service.scenario}</p>
        </div>
        <div>
          <h2 className="practice-label">WHAT WE DELIVER</h2>
          {service.work.map(([title, body]) => (
            <div key={title} className="mt-6 border-t border-border pt-6">
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <div className="rounded-3xl bg-[#f6f4ff] p-7 md:p-12">
          <h2 className="text-3xl font-semibold tracking-tight">How to measure progress</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{service.measure}</p>
          <Link href={'/contact?service=' + id} className="mt-6 inline-flex items-center gap-2 font-medium text-electric">Discuss your project <ArrowUpRight size={18}/></Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Link href={related.href}><span className="practice-label mb-2">RELATED SERVICE</span>{related.name} ↗</Link>
          <Link href={'/insights/' + slugify(article.title)}><span className="practice-label mb-2">INSIGHT</span>{article.title} ↗</Link>
        </div>
      </section>
    </main>
  )
}
