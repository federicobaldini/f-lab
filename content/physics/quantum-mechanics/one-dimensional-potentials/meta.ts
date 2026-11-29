import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'One-Dimensional Potentials',
  summary: 'Infinite and finite wells, steps and barriers, tunnelling, reflection and transmission coefficients.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/quantum-mechanics/schrodinger-equation'],
  tags: ['potential well', 'tunnelling', 'transmission coefficient', 'bound state'],
  outline: [
    'Infinite and finite square wells; bound states',
    'Steps and barriers; tunnelling',
    'Figure: wave packet hitting a barrier',
  ],
})
