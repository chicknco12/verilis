'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { Search, X, ArrowUpRight } from 'lucide-react'
import { content } from '@/lib/virellis/content'
import { services } from '@/lib/virellis/services'
import { slugify } from '@/lib/virellis/slug'

const pages = [
  ['Small business consulting', '/small-business', 'online on-site in person digital transformation health check readiness checklist automation quotes invoicing'],
  ['Privacy policy', '/privacy-policy', 'cookies analytics data'],
  ['Terms and conditions', '/terms', 'website terms pricing'],
  ...services.map(s => [s.name, s.href, [s.title, s.summary, s.scenario, ...s.work.flat()].join(' ')]),
  ...content.insights.articles.map(a => [a.title, '/insights/' + slugify(a.title), [a.category, a.excerpt, ...a.paragraphs].join(' ')]),
  ['Digital transformation services', '/services', 'expertise'],
  ['Industries', '/industries', content.industries.join(' ')],
  ['Our approach', '/approach', 'method'],
  ['About Virellis', '/about', 'leadership'],
  ['Insights', '/insights', 'articles'],
  ['Contact us', '/contact', 'email request discovery call'],
  ['Home', '/', 'Virellis'],
]

const words = text => text.toLowerCase().replace(/programme/g, 'program').replace(/isation/g, 'ization').match(/[a-z0-9]+/g) || []
const index = pages.map(([title, href, body]) => ({ title, href, terms: words(title + ' ' + body) }))

export default function SiteSearch({ onOpen }) {
  const dialog = useRef(null)
  const [query, setQuery] = useState('')
  const terms = words(query)
  const results = terms.length
    ? index.filter(item => terms.every(term => item.terms.some(word => word.startsWith(term))))
    : index.slice(0, 6)

  return (
    <>
      <button aria-label="Search site" className="grid h-11 w-11 place-items-center rounded-full hover:bg-secondary" onClick={() => {
        onOpen()
        dialog.current.showModal()
        dialog.current.querySelector('input').focus()
      }}><Search size={19}/></button>
      <dialog aria-label="Search Virellis" ref={dialog} onClose={() => setQuery('')}
        className="mx-auto mt-[12vh] max-h-[76dvh] w-[92vw] max-w-xl rounded-2xl bg-paper p-5 text-foreground shadow-xl backdrop:bg-black/40">
        <div className="flex items-center gap-3 border-b pb-4">
          <Search size={20}/>
          <input type="search" aria-label="Search services and insights" className="min-w-0 flex-1 p-1" placeholder="Search services and insights" value={query} onChange={e => setQuery(e.target.value)} />
          <button aria-label="Close search" className="p-2" onClick={() => dialog.current.close()}><X size={19}/></button>
        </div>
        <p role="status" className="py-4 text-sm text-muted-foreground">{terms.length ? results.length + ' results' : 'Explore services'}</p>
        <div className="max-h-[48dvh] overflow-y-auto">
          {results.map(item => (
            <Link key={item.href} className="flex items-center justify-between gap-2 rounded-lg p-3 hover:bg-secondary focus-visible:bg-secondary" href={item.href} onClick={() => dialog.current.close()}>
              {item.title}<ArrowUpRight size={16} className="shrink-0 text-electric"/>
            </Link>
          ))}
          {!results.length && <p className="pb-4">Try “ERP”, “AI” or “coaching”, or <Link href="/contact" onClick={() => dialog.current.close()} className="text-electric underline">contact us</Link>.</p>}
        </div>
      </dialog>
    </>
  )
}
