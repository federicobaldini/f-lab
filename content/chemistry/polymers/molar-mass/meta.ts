import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Molar Mass and Chains in Solution',
  summary: 'Number- and weight-average molar masses, end-group analysis, osmometry, viscometry, light scattering and GPC.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/polymers/polymer-structure'],
  tags: ['molar mass distribution', 'gel permeation chromatography', 'light scattering', 'random coil'],
  outline: [
    'Averages and dispersity',
    'Random-coil statistics',
    'Osmometry, viscometry, light scattering, GPC',
  ],
})
