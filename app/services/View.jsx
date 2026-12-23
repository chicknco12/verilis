import ServiceList from '@/components/virellis/ServiceList'
import { content } from '@/lib/virellis/content'
import { Reveal, PageHeader } from '@/components/virellis/ui'
import DeliveryFramework from '@/components/virellis/DeliveryFramework'
import GovernanceRoom from '@/components/virellis/GovernanceRoom'

export default function Services() {
  return (
    <main>
      <PageHeader eyebrow={content.studio.eyebrow} title={content.studio.title} subtitle={content.studio.subtitle} />

      <section aria-label="Services" className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <ServiceList />
      </section>

      {/* DELIVERY FRAMEWORK */}
      <section className="relative py-24 md:py-28 bg-[#F4F6F8]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <p className="text-[11px] tracking-[0.45em] text-gold/80">{content.framework.eyebrow}</p>
            <h2 className="font-display mt-5 text-3xl md:text-5xl font-semibold leading-[1.1] tracking-tight">{content.framework.title}</h2>
            <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">{content.framework.subtitle}</p>
          </Reveal>
          <div className="mt-12"><DeliveryFramework /></div>
        </div>
      </section>

      {/* GOVERNANCE ROOM */}
      <section className="relative py-24 md:py-28 bg-paper">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <p className="text-[11px] tracking-[0.45em] text-gold/80">{content.governance.eyebrow}</p>
            <h2 className="font-display mt-5 text-3xl md:text-5xl font-semibold leading-[1.1] tracking-tight">{content.governance.title}</h2>
            <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">{content.governance.subtitle}</p>
          </Reveal>
          <div className="mt-12"><GovernanceRoom /></div>
        </div>
      </section>
    </main>
  )
}
