import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Classical Ideal Gas',
  summary: 'Distinguishable and indistinguishable particles, the Gibbs factor, equipartition and the Maxwell–Boltzmann distribution.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/statistical-mechanics/canonical-ensemble'],
  tags: ['ideal gas', 'equipartition theorem', 'Maxwell-Boltzmann', 'Gibbs paradox'],
  outline: [
    'Monatomic and polyatomic ideal gases',
    'Indistinguishability and the Gibbs paradox',
    'Equipartition theorem and its failure',
  ],
})
