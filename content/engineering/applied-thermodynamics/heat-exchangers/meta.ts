import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Heat Exchangers',
  summary: 'Overall heat-transfer coefficient, LMTD and ε–NTU methods.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/applied-thermodynamics/convection'],
  tags: ['heat exchanger', 'LMTD', 'effectiveness-NTU', 'overall heat transfer coefficient'],
  outline: [
    'Types; overall coefficient; fouling',
    'LMTD method',
    'ε–NTU method; figure: temperature profiles counter vs parallel flow',
  ],
})
