import { categories, channels, events } from '@/lib/virellis/metrics'

export function POST(request) {
  const params = new URL(request.url).searchParams
  const event = params.get('event')
  const channel = params.get('channel')
  const category = params.get('category')
  if (request.headers.get('sec-fetch-site') !== 'same-origin' ||
      !events.includes(event) || !channels.includes(channel) || !categories.includes(category)) {
    return new Response(null, { status: 400 })
  }
  // One structured count per event in the hosting provider's function logs.
  console.info('virellis_metric', JSON.stringify({ event, channel, category }))
  return new Response(null, { status: 204 })
}
