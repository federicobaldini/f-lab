import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fine and Hyperfine Structure',
  summary: 'Spin–orbit coupling, relativistic corrections, the Lamb shift and hyperfine splitting of hydrogen.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/quantum-mechanics/spin', 'physics/quantum-mechanics/time-independent-perturbation'],
  tags: ['fine structure', 'spin-orbit coupling', 'Lamb shift', 'hyperfine structure', '21 cm line'],
  outline: [
    'Spin–orbit interaction; Dirac equation corrections',
    'Fine structure; Lamb shift',
    'Hyperfine structure; 21 cm line',
  ],
})
