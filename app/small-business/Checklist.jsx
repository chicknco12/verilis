'use client'

import { Download } from 'lucide-react'
import { countEvent } from '@/lib/virellis/metrics'

export default function Checklist() {
  return <a className="inline-flex items-center gap-2 font-medium text-electric underline underline-offset-4"
    href="/virellis-readiness-checklist.pdf" download onClick={() => countEvent('checklist')}>
    <Download size={18} /> Download the free checklist (PDF)
  </a>
}
