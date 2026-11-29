import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Marine Animal Diversity',
  summary: 'Benthos, plankton and nekton: zonation, adaptations, vertical migration and extreme marine environments.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/zoology/invertebrates', 'biology/zoology/chordates'],
  tags: ['benthos', 'plankton', 'nekton', 'marine biology', 'deep sea'],
  outline: [
    'Benthos and zonation; reef builders',
    'Plankton; vertical migration',
    'Nekton; deep sea and polar environments',
  ],
})
