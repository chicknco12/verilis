import PracticePage, { serviceMetadata } from '@/components/virellis/PracticePage'

export const metadata = serviceMetadata('ai')

export default function Page() {
  return <PracticePage id="ai" />
}
