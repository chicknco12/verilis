import { content } from '@/lib/virellis/content'
import { slugify } from '@/lib/virellis/slug'

export default function sitemap() {
  const paths = [
    '',
    '/services',
    '/industries',
    '/about',
    '/approach',
    '/contact',
    '/insights',
    '/agile-consulting',
    '/change-management',
    '/expertise/organizational-transformation',
    '/expertise/product-delivery',
    ...content.insights.articles.map(article => '/insights/' + slugify(article.title)),
  ]
  return paths.map(path => ({ url: 'https://vrls.ca' + path }))
}
