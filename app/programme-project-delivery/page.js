import PracticePage, { serviceMetadata } from '@/components/virellis/PracticePage'

export const metadata = serviceMetadata('delivery')

export default function Page() {
  return <PracticePage id="delivery" />
}
