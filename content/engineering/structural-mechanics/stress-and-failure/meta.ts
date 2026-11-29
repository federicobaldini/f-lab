import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Stress, Strain and Failure Criteria',
  summary: 'Stress state, principal stresses and Mohr’s circle, Hooke’s law, and the Rankine, Tresca and von Mises criteria.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/continuum-mechanics/linear-elasticity'],
  tags: ['Mohr circle', 'von Mises', 'Tresca', 'principal stress', 'failure criterion'],
  outline: [
    'Principal stresses; Mohr’s circle; figure: Mohr circle construction',
    'Stress–strain diagram; Saint-Venant principle',
    'Rankine, Tresca, von Mises',
  ],
})
