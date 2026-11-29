import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Acids and Bases',
  summary: 'Brønsted–Lowry acids and bases, pH, weak acids, buffers and titrations.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['chemistry/general-chemistry/chemical-equilibrium'],
  tags: ['pH', 'acid', 'base', 'buffer', 'titration'],
  outline: [
    'Brønsted–Lowry; autoionisation of water; pH',
    'Weak acids and bases; Ka, Kb',
    'Buffers and titrations',
  ],
})
