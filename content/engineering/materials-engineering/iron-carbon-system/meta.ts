import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Iron–Carbon System',
  summary: 'The Fe–C diagram, steels and cast irons, microstructures and alloying elements; designation of steels.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/materials-engineering/solidification'],
  tags: ['iron-carbon diagram', 'steel', 'cast iron', 'pearlite', 'stainless steel'],
  outline: [
    'Fe–C diagram; ferrite, austenite, cementite',
    'Steels and cast irons; microstructure vs carbon',
    'Alloying elements; stainless steels; designation',
  ],
})
