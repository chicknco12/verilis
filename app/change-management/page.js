import PracticePage from '@/components/virellis/PracticePage'
import { content } from '@/lib/virellis/content'

export default function ChangeManagementPage() {
  return <PracticePage practice={content.changeManagement} />
}

export const metadata = {
  title: 'Change management',
  description: 'Prepare leaders and teams for change, support adoption and measure new habits at work.',
  alternates: { canonical: '/change-management' },
}
