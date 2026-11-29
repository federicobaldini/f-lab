import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Galilean Relativity and the Postulates',
  summary: 'Galilean relativity, the problem of the ether, the Michelson–Morley experiment and Einstein’s two postulates.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/classical-mechanics/newton-laws', 'physics/electromagnetism/maxwell-equations'],
  tags: ['relativity principle', 'ether', 'Michelson-Morley', 'speed of light'],
  outline: [
    'Galilean relativity and invariance of Newton’s second law',
    'Ether, aberration, Fizeau, Michelson–Morley',
    'Einstein’s postulates',
  ],
})
