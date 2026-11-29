import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'XML and Schemas',
  summary: 'XML and XHTML, DTDs and XML Schema, and DOM and SAX parsing.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/web-technologies/html-and-css', 'engineering/algorithms-and-data-structures/grammars'],
  tags: ['XML', 'XML Schema', 'DTD', 'DOM', 'SAX'],
  outline: [
    'XML syntax; XHTML',
    'DTD vs XML Schema',
    'DOM and SAX parsers',
  ],
})
