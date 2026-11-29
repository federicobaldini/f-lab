import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Stellar Structure and Classification',
  summary: 'Spectral classes, the HR diagram, hydrostatic equilibrium and thermonuclear energy generation.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/astrophysics/radiation-processes', 'physics/nuclear-and-particle-physics/fission-and-fusion'],
  tags: ['stellar structure', 'HR diagram', 'spectral class', 'nucleosynthesis'],
  outline: [
    'Spectral classification; Hertzsprung–Russell diagram',
    'Hydrostatic equilibrium; energy transport',
    'pp chain and CNO cycle',
  ],
})
