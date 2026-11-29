import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Steel Transformations and Heat Treatments',
  summary: 'Pearlitic, bainitic and martensitic transformations, TTT and CCT curves, annealing, quenching, tempering and surface hardening.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/materials-engineering/iron-carbon-system', 'physics/thermodynamics/heat-transfer'],
  tags: ['martensite', 'TTT diagram', 'quenching', 'tempering', 'carburizing'],
  outline: [
    'TTT and CCT curves',
    'Annealing, normalising, quench and temper',
    'Surface hardening: induction, carburising, nitriding',
  ],
})
