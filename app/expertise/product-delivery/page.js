import PracticePage, { serviceMetadata } from '@/components/virellis/PracticePage'

export const metadata = serviceMetadata('product')

export default function Page() {
  return <PracticePage id="product" />
}
