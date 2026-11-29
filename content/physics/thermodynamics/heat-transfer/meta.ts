import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Heat Transfer',
  summary: 'Conduction (Fourier’s law), convection and radiation, and the heat equation.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/thermodynamics/first-law'],
  tags: ['heat conduction', 'Fourier law', 'convection', 'radiation', 'heat equation'],
  outline: [
    'Fourier’s law and the heat equation',
    'Convection (Newton’s law of cooling)',
    'Thermal radiation; Stefan–Boltzmann',
  ],
})
