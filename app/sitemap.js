import { services } from '@/lib/virellis/services'
import { content } from '@/lib/virellis/content'
import { slugify } from '@/lib/virellis/slug'

export default function sitemap() {
  const paths = [
    '',
    '/services',
    '/small-business',
    '/privacy-policy',
    '/terms',
    '/industries',
    '/about',
    '/approach',
    '/contact',
    '/insights',
    ...services.map(service => service.href),
    ...content.insights.articles.map(article => '/insights/' + slugify(article.title)),
  ]
  return paths.map(path => ({ url: 'https://vrls.ca' + (path || '/') }))
}
