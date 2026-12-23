import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { content } from '@/lib/virellis/content'
import { slugify } from '@/lib/virellis/slug'
export default function InsightsPage() { return <main className="mx-auto max-w-7xl px-6 py-32 md:px-10"><p className="text-xs tracking-[.3em] text-electric">INSIGHTS</p><h1 className="font-display mt-7 max-w-4xl text-5xl font-semibold leading-[1.03] md:text-7xl">Ideas for organizations navigating change.</h1><p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">Perspectives on organizational agility, transformation, leadership, product delivery and change.</p><div className="mt-20 divide-y divide-border border-y border-border">{content.insights.articles.map(article => <Link key={article.title} href={`/insights/${slugify(article.title)}`} className="group grid gap-4 py-8 md:grid-cols-[120px_1fr_1.3fr_auto] md:items-center"><div className="text-xs tracking-[.15em] text-electric">{article.category}</div><h2 className="font-display text-2xl font-medium leading-snug">{article.title}</h2><p className="text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p><div className="flex items-center gap-3 text-xs text-muted-foreground">{article.read}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-electric" /></div></Link>)}</div></main> }

export const metadata = {
  title: 'Insights',
  description: 'Practical advice for leaders on agility, governance, culture, AI adoption and programme delivery.',
  alternates: { canonical: '/insights' },
}
