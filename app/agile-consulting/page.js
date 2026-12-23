import PracticePage, { serviceMetadata } from '@/components/virellis/PracticePage'

export const metadata = serviceMetadata('agile')

export default function Page() {
  return <PracticePage id="agile" />
}
