'use client'

import Link from 'next/link'
import { countEvent } from '@/lib/virellis/metrics'
import { useState } from 'react'
import { services } from '@/lib/virellis/services'
import { useSearchParams } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

const options = [
  { id: 'small-business', name: 'Small business consultation' },
  { id: 'health-check', name: 'Digital Business Health Check ($495 CAD)' },
  ...services,
]

const fields = 'mt-2 block w-full rounded-xl border border-[#cdc8de] bg-paper p-3 text-base font-normal'
const address = 'hello@vrls.ca'

export default function Enquiry({ formsEnabled }) {
  const params = useSearchParams()
  const selected = options.find(item => item.id === params.get('service'))?.name
  const [status, setStatus] = useState('idle')

  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const data = new FormData(event.currentTarget)
    if (data.get('bot-field')) return
    if (!formsEnabled || status === 'error') {
      const body = ['helpWith', 'preferredTime', 'message', 'name', 'organization', 'email'].map(key => data.get(key).trim()).filter(Boolean).join('\n\n')
      window.location.href = 'mailto:' + address + '?subject=Discovery%20call%20request&body=' + encodeURIComponent(body)
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('/netlify-contact-form.html', {
        method: 'POST',
        body: new URLSearchParams(data),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error()
      countEvent('enquiry')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="min-w-0 rounded-3xl bg-[#f6f4ff] p-6 md:p-9">
      <h2 className="text-2xl font-semibold tracking-tight">Request a free 20-minute call</h2>
      {status === 'sent' ? (
        <p role="status" className="mt-5">Thank you. We received your request and will arrange a time by email.</p>
      ) : (
        <form method="post" action="/netlify-contact-form.html" onSubmit={submit} name="contact" className="mt-6 space-y-5 text-sm font-medium">
          <input type="hidden" name="form-name" value="contact" />
          <label hidden>Leave this blank<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          <label className="block">Name
            <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} className={fields} />
          </label>
          <label className="block">Email
            <input name="email" autoComplete="email" type="email" required maxLength={254} className={fields} />
          </label>
          <label className="block">Organisation (optional)
            <input name="organization" autoComplete="organization" maxLength={100} className={fields} />
          </label>
          <label className="block">Service of interest
            <select name="helpWith" key={selected} defaultValue={selected || 'Not sure yet'} className={fields + ' min-w-0 w-full'}>
              <option>Not sure yet</option>
              {options.map(service => <option key={service.id}>{service.name}</option>)}
            </select>
          </label>
          <label className="block">Preferred time and time zone (optional)
            <input name="preferredTime" maxLength={120} placeholder="e.g. Tuesday after 2 pm ET" className={fields} />
          </label>
          <p className="font-normal text-muted-foreground">We’ll confirm a time by email. This request is free and doesn’t commit you to paid work.</p>
          <label className="block">What would you like to discuss?
            <textarea name="message" required maxLength={1000} rows={4} className={fields} />
          </label>
          <p className="text-sm font-normal leading-relaxed text-muted-foreground">
            We use your details to reply and arrange your call. Netlify processes submissions and may store them in the US. Please omit confidential information. For questions about overseas processing, see our <Link className="underline text-electric" href="/privacy-policy">privacy policy</Link> or email the Virellis privacy contact at hello@vrls.ca.
          </p>
          {status === 'error' && <p role="alert">We couldn’t confirm delivery. Your details are still here.</p>}
          {(!formsEnabled || status === 'error') && (
            <p className="font-normal text-muted-foreground">Review and send your request in your email app, or email {address} directly.</p>
          )}
          <button disabled={status === 'sending'} className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3">
            {status === 'sending' ? 'Sending…' : !formsEnabled || status === 'error' ? 'Open email draft' : 'Send request'} <ArrowUpRight size={16}/>
          </button>
        </form>
      )}
    </section>
  )
}
