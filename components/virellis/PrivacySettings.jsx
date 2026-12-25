'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { chooseAnalytics, countEvent, preferenceKey } from '@/lib/virellis/metrics'

export default function PrivacySettings() {
  const path = usePathname()
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const trigger = useRef(null)
  const banner = useRef(null)

  useEffect(() => {
    try {
      const choice = localStorage.getItem(preferenceKey)
      setEnabled(choice === 'yes')
      setVisible(!choice && path !== '/privacy-policy')
    } catch { setVisible(false) }
    countEvent('visit')
  }, [path])

  function decide(allow) {
    chooseAnalytics(allow)
    if (allow && !enabled) countEvent('visit')
    setEnabled(allow)
    setVisible(false)
    if (banner.current?.contains(document.activeElement)) trigger.current.focus({ preventScroll: true })
  }

  return (
    <>
      <button ref={trigger} className="underline underline-offset-4" onClick={() => {
        setVisible(true)
        requestAnimationFrame(() => banner.current?.focus({ preventScroll: true }))
      }}>Privacy settings</button>
      {visible && (
        <aside aria-label="Cookie and privacy choices" tabIndex={-1} ref={banner}
          className="privacy-banner fixed inset-x-3 bottom-3 z-[60] mx-auto max-h-[55dvh] max-w-3xl overflow-auto rounded-2xl border bg-paper p-5 text-left text-sm text-foreground shadow-xl md:flex md:items-center md:gap-5">
          <div>
            <p className="font-semibold">Optional analytics {enabled && '· On'}</p>
            <p className="mt-1 leading-5 text-muted-foreground">We remember your choice in this browser. May we count visits, downloads and enquiries by traffic source? No advertising cookies. <Link href="/privacy-policy" onClick={() => setVisible(false)} className="underline text-electric">Privacy policy</Link></p>
          </div>
          <div className="mt-4 flex shrink-0 gap-2 md:mt-0">
            <button onClick={() => decide(false)} className="btn-ghost min-h-11 flex-1 rounded-full px-5">Decline</button>
            <button onClick={() => decide(true)} className="btn-ghost min-h-11 flex-1 rounded-full px-5">Allow</button>
          </div>
        </aside>
      )}
    </>
  )
}
