import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Maxwell’s Equations in the Frequency Domain',
  summary: 'Phasor form, complex permittivity, boundary conditions, Poynting and uniqueness theorems, the Helmholtz equation.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/electromagnetism/maxwell-equations'],
  tags: ['Helmholtz equation', 'complex permittivity', 'phasor', 'uniqueness theorem'],
  outline: [
    'Phasor Maxwell equations; constitutive relations',
    'Complex Poynting theorem',
    'Helmholtz equation; uniqueness',
  ],
})
