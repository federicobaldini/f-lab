import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Surfaces, Nucleation and Phase Diagrams',
  summary: 'Surface tension and wetting, homogeneous and heterogeneous nucleation, and binary phase diagrams.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/thermodynamics/phase-transitions'],
  tags: ['surface tension', 'nucleation', 'wetting', 'eutectic', 'binary phase diagram'],
  outline: [
    'Surface energy; Young’s law; drops and bubbles',
    'Homogeneous and heterogeneous nucleation; snowflakes',
    'Binary phase diagrams; eutectics; steel',
  ],
})
