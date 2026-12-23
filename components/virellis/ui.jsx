'use client'

import {
  Compass, ShieldCheck, Sparkles, Rocket, Database, RefreshCcw, LayoutDashboard, Users,
} from 'lucide-react'

export const ICONS = { Compass, ShieldCheck, Sparkles, Rocket, Database, RefreshCcw, LayoutDashboard, Users }

export function Counter({ value, prefix = '', suffix = '', decimals = 0 }) {
  return <span>{prefix}{value.toFixed(decimals)}{suffix}</span>
}

export function Reveal({ children, className }) {
  return <div className={className}>{children}</div>
}

export function PageHeader({ eyebrow, title, subtitle, center = false }) {
  return (
    <section className="relative pt-36 md:pt-44 pb-8">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[900px] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.5) 45%, rgba(255,255,255,0) 72%)' }} />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
          <p className="text-[11px] tracking-[0.45em] text-gold/80">{eyebrow}</p>
          <h1 className="font-display mt-5 text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight">{title}</h1>
          {subtitle && (
            <p className={`mt-6 text-muted-foreground leading-relaxed ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{subtitle}</p>
          )}
        </Reveal>
      </div>
    </section>
  )
}
