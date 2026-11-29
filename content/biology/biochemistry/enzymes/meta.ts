import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Enzymes and Enzyme Kinetics',
  summary: 'Catalysis, Michaelis–Menten kinetics, Lineweaver–Burk plots, inhibition and regulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/biochemistry/amino-acids-and-proteins', 'chemistry/chemical-kinetics/rate-laws'],
  tags: ['enzyme', 'Michaelis-Menten', 'enzyme inhibition', 'catalysis', 'Lineweaver-Burk'],
  outline: [
    'Catalysis and transition-state stabilisation',
    'Michaelis–Menten from the steady state',
    'Competitive, uncompetitive, mixed inhibition; allosteric regulation',
  ],
})
