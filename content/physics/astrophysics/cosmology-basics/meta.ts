import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Expanding Universe',
  summary: 'Hubble’s constant, the cosmic microwave background and the basic cosmological models.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/astrophysics/galaxies'],
  tags: ['Hubble constant', 'cosmic microwave background', 'Big Bang', 'cosmological model'],
  outline: [
    'Hubble’s law and the measurement of H₀',
    'CMB and nucleosynthesis',
    'Basic cosmological models (link to general relativity)',
  ],
})
