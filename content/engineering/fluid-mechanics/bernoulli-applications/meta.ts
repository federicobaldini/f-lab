import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Bernoulli in Practice',
  summary: 'Efflux, flow measurement (Venturi, orifice, Pitot) and energy lines.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/continuum-mechanics/ideal-fluids'],
  tags: ['Bernoulli equation', 'Venturi meter', 'Pitot tube', 'energy line'],
  outline: [
    'Efflux from orifices',
    'Venturi, orifice plate, Pitot',
    'Hydraulic grade and energy lines',
  ],
})
