'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { services } from '@/lib/virellis/services'
import PrivacySettings from './PrivacySettings'
import SiteSearch from './SiteSearch'
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react'
import { content } from '@/lib/virellis/content'
import LogoMark from './Logo'

const FOOTER_LINKS = Object.fromEntries([
  ...content.nav.map(item => [item.label, item.href]),
  ...services.map(item => [item.name, item.href]),
])

export default function SiteChrome({ children }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const nav = useRef(null)
  const expertise = useRef(null)
  function close() {
    setMenuOpen(false)
    setExpanded(false)
  }
  useEffect(close, [pathname])
  useEffect(() => {
    const dismiss = e => { if (!nav.current.contains(e.target)) close() }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])

  const links = content.nav.map(item => (
    <Link key={item.href} href={item.href} onClick={close} aria-current={pathname === item.href ? 'page' : undefined}
      className={`link-underline block py-3 text-sm lg:py-1 ${pathname === item.href ? 'text-electric' : 'text-muted-foreground hover:text-foreground'}`}>
      {item.label}
    </Link>
  ))
  const serviceLinks = services.map(item => (
    <Link key={item.id} href={item.href} onClick={close} aria-current={pathname === item.href ? 'page' : undefined}
      className="block rounded-lg px-3 py-2.5 text-sm hover:bg-secondary aria-[current=page]:text-electric">
      {item.name}
    </Link>
  ))

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Nav */}
      <nav ref={nav} aria-label="Main" onKeyDown={event => {
        if (expanded && event.key === 'Escape') {
          setExpanded(false)
          expertise.current.focus()
        }
        if (menuOpen && event.key === 'Escape') {
          setMenuOpen(false)
          toggle.current.focus()
        }
      }} className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mt-3 flex items-center justify-between rounded-full glass px-4 py-2">
            <Link href="/" className="flex items-center gap-2.5 group">
              <LogoMark className="h-7 w-7" />
              <span className="font-display text-sm font-semibold tracking-[0.28em] text-ink">{content.brand.name}</span>
            </Link>
            <div className="hidden xl:flex items-center gap-5">
              <div className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false) }}>
                <button ref={expertise} className="flex items-center gap-1 text-sm" aria-expanded={expanded} aria-controls="expertise-list" onClick={() => setExpanded(!expanded)}>
                  Expertise <ChevronDown size={15}/>
                </button>
                <div hidden={!expanded} id="expertise-list" className="absolute -left-4 top-10 w-80 rounded-2xl border bg-paper p-3 shadow-lg">
                  <Link href="/services" onClick={close} className="mb-2 block border-b px-3 py-3 text-sm font-medium text-electric">All services →</Link>
                  {serviceLinks}
                </div>
              </div>
              {links.slice(1)}
            </div>
            <div className="flex items-center gap-1">
              <SiteSearch onOpen={close} />
              <Link href="/contact" className="btn-gold hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium">
                Start a conversation <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <button ref={toggle} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)} className="xl:hidden flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground" aria-label="Menu">
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="xl:hidden mt-2 max-h-[calc(100dvh-110px)] overflow-y-auto rounded-2xl border bg-paper px-5 py-3 shadow-lg">
              {links[0]}
              <div className="border-l border-border">{serviceLinks}</div>
              {links.slice(1)}
            </div>
          )}
        </div>
      </nav>

      {/* Page content */}
      <div className="relative">
        {children}

        {/* Footer */}
        <footer className="relative border-t border-border bg-paper py-16">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              <div>
                <div className="flex items-center gap-2.5">
                  <LogoMark className="h-7 w-7" />
                  <span className="font-display text-lg font-semibold tracking-[0.24em]">{content.brand.name}</span>
                </div>
                <p className="mt-4 max-w-xs text-sm text-muted-foreground">{content.footer.tagline}</p>
              </div>
              {content.footer.columns.map((c) => (
                <div key={c.title}>
                  <div className="text-xs tracking-[0.3em] text-muted-foreground">{c.title.toUpperCase()}</div>
                  <ul className="mt-4 space-y-2.5">
                    {(c.title === 'Practice' ? services.map(service => service.name) : c.links).map((l) => {
                      const href = FOOTER_LINKS[l]
                      return (
                        <li key={l}>
                          {href ? (
                            <Link href={href} className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</Link>
                          ) : (
                            <a href={`mailto:${content.contact.email}`} className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</a>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground">
              <span>{'\u00A9'} {new Date().getFullYear()} Virellis. {content.brand.tagline}</span>
              <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm">
                <Link className="underline underline-offset-4" href="/privacy-policy">Privacy policy</Link>
                <Link className="underline underline-offset-4" href="/terms">Terms and conditions</Link>
                <PrivacySettings />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
