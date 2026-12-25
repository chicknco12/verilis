import { pageMeta } from '@/lib/virellis/meta'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { content } from '@/lib/virellis/content'
import { slugify } from '@/lib/virellis/slug'

const articles = content.insights.articles
export function generateStaticParams() {
  return articles.map(article => ({ slug: slugify(article.title) }))
}

function getArticle(slug) {
  const article = articles.find(item => slugify(item.title) === slug)
  if (!article) notFound()
  return article
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { title, excerpt } = getArticle(slug)
  return pageMeta('/insights/' + slug, title, excerpt)
}

export default async function InsightArticle({ params }) {
  const { slug } = await params
  const article = getArticle(slug)
  return (
    <main className="mx-auto max-w-3xl px-6 py-32 md:px-10">
      <article>
        <Link href="/insights" className="link-underline text-sm text-electric">← All insights</Link>
        <p className="mt-10 text-xs tracking-[.15em] text-electric">{article.category} · {article.read}</p>
        <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{article.title}</h1>
        <p className="mt-7 text-xl leading-relaxed text-muted-foreground">{article.excerpt}</p>
        <h2 className="mt-12 border-t border-border pt-10 text-3xl font-medium tracking-tight">{article.heading}</h2>
        {article.paragraphs.map(text => <p key={text} className="mt-6 text-lg leading-[1.8]">{text}</p>)}
      </article>
      <div className="mt-16 border-t border-border pt-10">
        <p className="text-2xl">Facing a similar challenge?</p>
        <Link href="/contact" className="link-underline mt-4 inline-block text-electric">Let’s talk →</Link>
      </div>
    </main>
  )
}
