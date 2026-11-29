import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Polymer Solid State',
  summary: 'Amorphous polymers and the glass transition, crystallisation and melting, and structure–property relations.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['chemistry/polymers/molar-mass', 'physics/thermodynamics/phase-transitions'],
  tags: ['glass transition', 'crystallinity', 'semicrystalline polymer', 'rubber elasticity'],
  outline: [
    'Glass transition',
    'Crystallisation and melting',
    'Rubber elasticity; structure–property relations',
  ],
})
