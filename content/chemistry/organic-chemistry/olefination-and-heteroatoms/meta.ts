import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sulfur, Silicon and Phosphorus Reagents',
  summary: 'Ylides and the Wittig, Julia and Peterson olefinations; dithianes and umpolung.',
  level: 'undergraduate',
  status: 'planned',
  order: 13,
  prerequisites: ['chemistry/organic-chemistry/enolate-chemistry'],
  tags: ['Wittig reaction', 'ylide', 'olefination', 'umpolung'],
  outline: [
    'Phosphonium ylides; Wittig and Horner–Wadsworth–Emmons',
    'Julia and Peterson olefinations',
    'Dithianes and umpolung',
  ],
})
