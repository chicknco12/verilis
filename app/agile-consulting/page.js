import PracticePage from '@/components/virellis/PracticePage'
import { content } from '@/lib/virellis/content'

export default function AgileConsultingPage() {
  return <PracticePage practice={content.agileConsulting} />
}

export const metadata = {
  title: 'Agile consulting',
  description: 'Improve how teams prioritise work, collaborate and deliver useful products in complex organisations.',
  alternates: { canonical: '/agile-consulting' },
}
