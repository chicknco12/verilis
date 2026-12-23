export default function ProductDeliveryPage() { return <main className="mx-auto max-w-7xl px-6 py-32 md:px-10"><p className="text-xs tracking-[.3em] text-electric">PRODUCT & DELIVERY TRANSFORMATION</p><h1 className="font-display mt-7 max-w-4xl text-5xl font-semibold leading-[1.03] md:text-7xl">Move from delivering projects to creating value.</h1><p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">VRLS helps organizations develop product-oriented operating models, improve delivery flow and connect prioritization to customer and business outcomes.</p><div className="mt-20 grid gap-0 border-y border-border md:grid-cols-2">{['Product operating models','Product ownership','Value streams','Portfolio prioritization','Cross-functional teams','Delivery flow','Product metrics','Continuous improvement'].map((item, i) => <div key={item} className="border-b border-border py-6 md:px-8"><span className="mr-5 text-xs text-electric">0{i + 1}</span><span className="font-display text-xl">{item}</span></div>)}</div></main> }

export const metadata = {
  title: 'Product and delivery transformation',
  description: 'Move from project funding to product ownership, customer outcomes and continuous improvement.',
  alternates: { canonical: '/expertise/product-delivery' },
}
