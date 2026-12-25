import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { pageMeta } from '@/lib/virellis/meta'
import Checklist from './Checklist'

export const metadata = pageMeta('/small-business', 'Digital Transformation for Small Businesses', 'Simplify quotes, invoicing and follow-up with Virellis. We work online or at your location by arrangement. Explore our $495 CAD Digital Business Health Check.')

const examples = [
  ['Trades and contractors', 'Quotes go quiet after you send them.', 'Give each open estimate a follow-up date and an owner. Check how many quotes are waiting for a reply.', '/ai-automation'],
  ['Bookkeeping firms', 'Month-end starts with chasing documents.', 'Use a shared intake checklist and reminders for missing items. Track how long it takes to receive a complete file.', '/expertise/product-delivery'],
  ['Property managers', 'Maintenance requests disappear into inboxes.', 'Route each request to a named person and send a status update. Review open repairs by age each week.', '/expertise/organizational-transformation'],
]
const questions = [
  ['Do I need to buy new software?', 'No. We look at the tools you already use first. If a new subscription could help, we explain the trade-offs before you decide.'],
  ['What should I bring?', 'Choose one process that eats up time. Bring a list of your tools and a recent example with personal and confidential information removed.'],
  ['Can you implement the improvements?', 'Yes. We can scope a separate project for automation, software setup or team training. You can also use the plan with your own team.'],
  ['Where do we meet?', 'We start with a free 20-minute call. We can then work online or meet at your location. If you’d like an on-site visit, tell us where you’re based and what you need so we can confirm availability.'],
]

export default function SmallBusiness() {
  return (
    <main>
      <section className="bg-gradient-to-br from-paper to-[#f0edff]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-32 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-24 lg:pt-44">
          <div>
            <p className="practice-label">SMALL BUSINESS CONSULTING</p>
            <h1 className="mt-6 text-[clamp(2.4rem,5vw,4.8rem)] font-semibold leading-[1.03] tracking-[-.055em]">Spend less time <span className="text-electric">chasing paperwork.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">We help small businesses simplify quoting, invoicing and follow-up. We work online and can come to your workplace when you need hands-on support.</p>
            <Link href="/contact?service=small-business" className="btn-gold my-7 inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm font-medium">Request a free 20-minute call <ArrowUpRight size={18}/></Link>
            <div><Checklist /></div>
          </div>
          <section className="rounded-3xl border border-[#e0dafa] bg-paper p-6 shadow-sm md:p-10">
            <h2 className="text-2xl font-semibold tracking-tight">Digital Business Health Check</h2>
            <p className="my-5 flex items-baseline gap-3"><strong className="text-5xl font-semibold tracking-tight text-electric">$495</strong> CAD · One-time fee</p>
            <ul className="space-y-4 border-y py-6">
              {['A 60-minute review of your workflow and tools', 'Three to five opportunities to reduce repetitive work', 'A prioritised 90-day plan and implementation estimate'].map(item =>
                <li key={item} className="flex gap-3"><Check className="mt-1 shrink-0 text-electric" size={18}/>{item}</li>)}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">We credit the $495 fee toward an implementation project of $2,500 CAD or more booked within 30 days of the review. Software and implementation cost extra. We confirm applicable taxes before you commit.</p>
            <Link href="/contact?service=health-check" className="btn-ghost mt-6 inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium">Ask about the Health Check <ArrowUpRight size={16}/></Link>
          </section>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <p className="practice-label">EXAMPLES</p>
        <h2 className="mt-5 text-4xl font-semibold tracking-tight">Where could you save time?</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {examples.map(([industry, issue, solution, href]) => (
            <article className="border-t pt-6" key={industry}>
              <p className="text-sm font-medium text-electric">{industry}</p>
              <h3 className="my-4 text-2xl font-semibold tracking-tight">{issue}</h3>
              <p className="leading-relaxed text-muted-foreground">{solution}</p>
              <Link className="mt-5 inline-block text-sm font-medium underline" href={href}>Explore the service ↗</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <h2 className="mb-6 text-3xl font-semibold tracking-tight">Before your call</h2>
        {questions.map(([q, a]) => <details key={q} className="border-t py-5"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-3 leading-relaxed text-muted-foreground">{a}</p></details>)}
      </section>
    </main>
  )
}
