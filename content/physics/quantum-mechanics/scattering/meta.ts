import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Scattering Theory',
  summary: 'Cross sections, the Born approximation, partial waves and Coulomb scattering.',
  level: 'undergraduate',
  status: 'planned',
  order: 14,
  prerequisites: ['physics/quantum-mechanics/hydrogen-atom', 'math/fourier-analysis/fourier-transform'],
  tags: ['scattering', 'cross section', 'Born approximation', 'partial waves', 'Rutherford'],
  outline: [
    'Differential and total cross sections',
    'Born approximation; Yukawa and Coulomb',
    'Partial-wave expansion; phase shifts',
  ],
})
