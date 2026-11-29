import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Step-Growth Polymerisation',
  summary: 'Polycondensation kinetics and the Carothers equation.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/polymers/polymer-structure', 'chemistry/chemical-kinetics/rate-laws'],
  tags: ['step-growth polymerisation', 'Carothers equation', 'polycondensation'],
  outline: [
    'Mechanism and kinetics',
    'Carothers equation; molar-mass distribution',
  ],
})
