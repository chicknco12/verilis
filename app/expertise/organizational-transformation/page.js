const layers = ['Strategy', 'Leadership', 'Operating Model', 'Ways of Working', 'Teams', 'Outcomes']
export default function OrganizationalTransformationPage() { return <main className="mx-auto max-w-7xl px-6 py-32 md:px-10"><p className="text-xs tracking-[.3em] text-electric">ORGANIZATIONAL TRANSFORMATION</p><h1 className="font-display mt-7 max-w-4xl text-5xl font-semibold leading-[1.03] md:text-7xl">Transform the system, not just the teams.</h1><p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">Agile teams cannot thrive when governance, funding, leadership behaviour and decision-making stay unchanged. VRLS treats transformation as one connected organizational system.</p><div className="mt-20 max-w-3xl divide-y divide-border border-y border-border">{layers.map((layer, i) => <div key={layer} className="flex items-center gap-8 py-7"><span className="text-xs text-electric">0{i + 1}</span><h2 className="font-display text-3xl font-medium">{layer}</h2></div>)}</div></main> }

export const metadata = {
  title: 'Organisational transformation',
  description: 'Align leadership, funding, decision-making and team structures with your strategy.',
  alternates: { canonical: '/expertise/organizational-transformation' },
}
