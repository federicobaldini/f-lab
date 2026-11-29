import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Design Principles',
  summary: 'Rigidity, fragility and immobility, and the SOLID principles.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/software-engineering/uml-modelling'],
  tags: ['SOLID', 'single responsibility', 'open-closed principle', 'Liskov substitution', 'dependency inversion'],
  outline: [
    'Symptoms of bad design',
    'SRP, OCP, LSP, ISP, DIP with examples',
  ],
})
