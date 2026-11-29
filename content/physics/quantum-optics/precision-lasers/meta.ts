import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Precision Lasers and Frequency Combs',
  summary: 'Ultrastable lasers, optical frequency combs, optical clocks and atom interferometry.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/quantum-optics/laser-cooling'],
  tags: ['frequency comb', 'optical clock', 'atom interferometry', 'ultrastable laser'],
  outline: [
    'Ultrastable lasers',
    'Frequency combs; absolute frequency measurement',
    'Degenerate gases, optical clocks, atom interferometry (overview)',
  ],
})
