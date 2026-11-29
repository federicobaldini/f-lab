import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radiation and Energy Balance',
  summary: 'Emission, absorption and scattering, simple planetary energy-balance models and the greenhouse effect.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/atmospheric-physics/atmospheric-structure', 'physics/thermodynamics/heat-transfer'],
  tags: ['radiative transfer', 'energy balance', 'greenhouse effect', 'albedo'],
  outline: [
    'Emission, absorption, scattering',
    'Planetary energy balance; greenhouse effect',
    'The climate system',
  ],
})
