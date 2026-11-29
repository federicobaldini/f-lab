import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'HTML and CSS',
  summary: 'Document structure, semantic markup and style sheets.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/web-technologies/http-and-uri'],
  tags: ['HTML', 'CSS', 'markup', 'DOM'],
  outline: [
    'HTML document structure',
    'CSS selectors, cascade and layout',
  ],
})
