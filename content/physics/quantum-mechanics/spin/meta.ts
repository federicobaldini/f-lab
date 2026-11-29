import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Spin and the Addition of Angular Momenta',
  summary: 'Spin ½, Stern–Gerlach, Pauli spinors, Clebsch–Gordan coefficients and the Wigner–Eckart theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['physics/quantum-mechanics/angular-momentum', 'physics/quantum-mechanics/two-state-systems'],
  tags: ['spin', 'Stern-Gerlach', 'Clebsch-Gordan', 'Wigner-Eckart', 'spinor'],
  outline: [
    'Spin ½ and Pauli theory',
    'Addition of angular momenta; Clebsch–Gordan coefficients',
    'Tensor operators; Wigner–Eckart theorem',
  ],
})
