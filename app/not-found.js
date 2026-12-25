import Link from 'next/link'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <main className="home-intro">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="practice-label">404 · PAGE NOT FOUND</p>
        <h1>Let’s get you<br /><span>back on track.</span></h1>
        <p className="intro-summary">This page may have moved. Explore our services, return home or use the search button above.</p>
        <div className="intro-links">
          <Link href="/" className="btn-gold">Return home</Link>
          <Link href="/services" className="btn-ghost">Explore services</Link>
        </div>
        <Link className="mt-5 inline-block text-sm text-electric underline" href="/contact">Contact Virellis</Link>
      </div>
    </main>
  )
}
