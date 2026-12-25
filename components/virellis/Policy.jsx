import Link from 'next/link'

export default function Policy({ title, summary, sections }) {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:pt-44">
      <p className="practice-label">VIRELLIS · WEBSITE INFORMATION</p>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{summary}</p>
      <p className="mt-5 text-sm text-muted-foreground">Updated 24 December 2026</p>
      {sections.map(([heading, ...paragraphs]) => (
        <section className="mt-9 border-t pt-7" key={heading}>
          <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2>
          {paragraphs.map(text => <p key={text} className="mt-4 leading-7 text-[#49465a]">{text}</p>)}
        </section>
      ))}
      <p className="mt-9 border-t pt-7 leading-7">Questions? Email <a className="text-electric underline" href="mailto:hello@vrls.ca">hello@vrls.ca</a> or <Link className="text-electric underline" href="/contact">contact Virellis</Link>.</p>
    </main>
  )
}
