import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/virellis/services'

export default function ServiceList() {
  return (
    <ol className="mt-12 divide-y divide-border border-y border-border">
      {services.map((service, index) => (
        <li key={service.id}>
          <Link href={service.href} className="group grid grid-cols-[1fr_auto] gap-4 py-7 md:grid-cols-[60px_1fr_1.2fr_auto] md:items-center lg:gap-8">
            <span className="hidden text-sm tracking-widest text-electric md:block">0{index + 1}</span>
            <h3 className="text-2xl font-medium tracking-tight group-hover:text-electric">{service.name}</h3>
            <p className="col-span-2 text-base leading-relaxed text-muted-foreground md:col-span-1">{service.summary}</p>
            <ArrowUpRight className="col-start-2 row-start-1 h-5 w-5 text-electric md:col-start-4" />
          </Link>
        </li>
      ))}
    </ol>
  )
}
