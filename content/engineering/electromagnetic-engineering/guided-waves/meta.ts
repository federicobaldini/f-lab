import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Waveguides and Planar Lines',
  summary: 'TEM, TE, TM and quasi-TEM modes, rectangular waveguides, coaxial cables, microstrip and stripline.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/electromagnetic-engineering/transmission-lines', 'math/partial-differential-equations/special-functions'],
  tags: ['waveguide', 'microstrip', 'TE mode', 'cutoff frequency', 'coaxial cable'],
  outline: [
    'Mode classification; cutoff',
    'Rectangular waveguide; coax; two-wire',
    'Microstrip and stripline design',
  ],
})
