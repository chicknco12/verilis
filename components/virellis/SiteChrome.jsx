'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { content } from '@/lib/virellis/content'
import LogoMark from './Logo'

const FOOTER_LINKS = {
  'Agile Consulting': '/agile-consulting',
  'Change Management': '/change-management',
  'Services': '/services',
  'Delivery Coaching': '/services',
  'Insights': '/insights',
  'Industries': '/industries',
  'About': '/about',
  'Approach': '/approach',
  'Contact': '/contact',
  'Discovery Call': '/contact',
  'Engagement Brief': '/contact',
}

export default function SiteChrome({ children }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef(null)
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Nav */}
      <nav aria-label="Main" onKeyDown={event => {
        if (menuOpen && event.key === 'Escape') {
          setMenuOpen(false)
          toggle.current.focus()
        }
      }} className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mt-4 flex items-center justify-between rounded-full glass px-5 py-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <LogoMark className="h-7 w-7" />
              <span className="font-display text-sm font-semibold tracking-[0.28em] text-ink">{content.brand.name}</span>
            </Link>
            <div className="hidden lg:flex items-center gap-8">
              {content.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href} onClick={() => setMenuOpen(false)} aria-current={pathname === item.href ? "page" : undefined}
                  className={`link-underline text-[13px] tracking-wide transition-colors ${isActive(item.href) ? 'text-electric' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Link href="/contact" className="btn-gold hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium">
                Start a conversation <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <button ref={toggle} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)} className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground" aria-label="Menu">
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="lg:hidden mt-2 rounded-2xl glass p-3"
              >
                {content.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href} onClick={() => setMenuOpen(false)} aria-current={pathname === item.href ? "page" : undefined}
                    className={`block rounded-xl px-4 py-2.5 text-sm ${isActive(item.href) ? 'text-electric bg-gold/10' : 'text-muted-foreground'}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Page content */}
      <div className="relative z-10">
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
                    {c.links.map((l) => {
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
              <span className="tracking-[0.3em]">ORGANIZATIONAL TRANSFORMATION & AGILITY HEADQUARTERS</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
