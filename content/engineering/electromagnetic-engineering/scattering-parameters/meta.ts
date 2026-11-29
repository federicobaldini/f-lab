import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Scattering Parameters and Microwave Networks',
  summary: 'Incident and reflected waves, the S matrix, power dividers, couplers and filters; VNA measurements.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/electromagnetic-engineering/smith-chart-and-matching'],
  tags: ['S-parameters', 'scattering matrix', 'directional coupler', 'vector network analyser'],
  outline: [
    'Waves and the S matrix; reciprocity and losslessness',
    'Dividers, couplers, hybrids, filters',
    'VNA measurement',
  ],
})
