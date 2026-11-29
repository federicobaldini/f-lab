import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Chemical Equilibrium',
  summary: 'The equilibrium constant and reaction quotient, Le Chatelier’s principle, heterogeneous equilibria and the solubility product.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['chemistry/general-chemistry/chemical-thermodynamics'],
  tags: ['equilibrium constant', 'Le Chatelier', 'reaction quotient', 'solubility product'],
  outline: [
    'Chemical potential; K and Q; ΔG° = −RT ln K',
    'Le Chatelier: temperature, pressure, concentration',
    'Homogeneous and heterogeneous equilibria; Ksp',
  ],
})
